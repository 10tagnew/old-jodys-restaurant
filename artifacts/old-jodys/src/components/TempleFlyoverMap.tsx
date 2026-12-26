import { useEffect, useRef, useState } from 'react';
import type { Map as MapboxMap } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

import { mapsHref } from '@/data';
import { templeRoute } from '@/lib/temple-route';

const token = (import.meta.env.VITE_MAPBOX_TOKEN as string | undefined)?.trim();

const home: [number, number] = [-97.346524, 31.084982];
const downtown: [number, number] = [-97.344654, 31.096428];

const stops = [
  { label: 'Old Jody’s', caption: 'Old Jody’s, 1219 South 1st St', center: home, zoom: 18.2, pitch: 66, bearing: -20 },
  { label: 'South 1st St', caption: 'South 1st Street, off I-35 Exit 301', center: [-97.346, 31.0905] as [number, number], zoom: 16, pitch: 62, bearing: 6 },
  { label: 'Downtown Temple', caption: 'Downtown Temple, Santa Fe Plaza', center: downtown, zoom: 16.4, pitch: 60, bearing: 24 },
];

const FLIGHT_MS = 7000;
const HOLD_MS = 2800;

/** What the buttons can ask of the running map. */
type Tour = { play: () => void; pause: () => void; show: (index: number) => void; replay: () => void };

function marker(label: string) {
  const element = document.createElement('div');
  element.className = 'map-marker';
  const dot = document.createElement('span');
  dot.className = 'map-marker-dot';
  element.append(dot, label);
  return element;
}

function Fallback({ failed }: { failed: boolean }) {
  return (
    <div className="map-fallback aspect-[4/3] md:aspect-[16/9]" data-testid="map-fallback">
      <p className="map-coordinates">31.0850° N, 97.3465° W · Temple, TX</p>
      <p className="map-note">
        {failed
          ? 'The 3D flyover couldn’t load just now. Directions still work.'
          : 'Live 3D flyover activates as soon as VITE_MAPBOX_TOKEN is configured.'}
      </p>
      <a className="pill" href={mapsHref} target="_blank" rel="noreferrer" data-testid="link-map-directions">
        Get Directions
      </a>
    </div>
  );
}

export default function TempleFlyoverMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const tourRef = useRef<Tour | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const container = canvasRef.current;
    if (!token || !root || !container) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let map: MapboxMap | undefined;
    let cancelled = false;
    let loading = false;
    let loaded = false;
    let visible = false;
    let wantsPlay = !reduced.matches;
    let current = 0;
    let timer: number | undefined;
    let deadline: number | undefined;

    const halt = () => {
      window.clearTimeout(timer);
      map?.stop();
    };

    /** Dragging and rotating are only for a paused map. */
    const explore = (on: boolean) => {
      if (!map) return;
      for (const handler of [map.dragPan, map.dragRotate, map.touchZoomRotate, map.doubleClickZoom, map.keyboard]) {
        if (on) handler.enable();
        else handler.disable();
      }
    };

    const go = (index: number) => {
      current = index;
      setStop(index);
      const { center, zoom, pitch, bearing } = stops[index];
      const camera = { center, zoom, pitch, bearing };
      if (reduced.matches) map?.jumpTo(camera);
      else map?.flyTo({ ...camera, duration: FLIGHT_MS, curve: 1.2, essential: true });
    };

    const queue = (wait: number) => {
      timer = window.setTimeout(() => {
        const next = (current + 1) % stops.length;
        go(next);
        // With reduced motion the tour steps through once and ends at home.
        if (reduced.matches && next === 0) stopPlaying();
        else queue(HOLD_MS + (reduced.matches ? 0 : FLIGHT_MS));
      }, wait);
    };

    const run = () => {
      halt();
      if (!loaded || !visible || !wantsPlay) return;
      go(current);
      queue(HOLD_MS + (reduced.matches ? 0 : FLIGHT_MS / 2));
    };

    const startPlaying = () => {
      wantsPlay = true;
      setPlaying(true);
      explore(false);
      run();
    };

    function stopPlaying() {
      wantsPlay = false;
      setPlaying(false);
      halt();
      explore(true);
    }

    const fail = () => {
      if (cancelled) return;
      halt();
      window.clearTimeout(deadline);
      map?.remove();
      map = undefined;
      tourRef.current = null;
      setFailed(true);
    };

    const start = async () => {
      loading = true;
      try {
        const { default: mapboxgl } = await import('mapbox-gl');
        if (cancelled) return;
        map = new mapboxgl.Map({
          accessToken: token,
          container,
          style: 'mapbox://styles/mapbox/standard',
          config: {
            basemap: { lightPreset: 'dusk', show3dObjects: true, showRoadLabels: true, showPointOfInterestLabels: false },
          },
          center: stops[0].center,
          zoom: stops[0].zoom,
          pitch: stops[0].pitch,
          bearing: stops[0].bearing,
          antialias: true,
          scrollZoom: false,
          // On touch screens one finger keeps scrolling the page.
          cooperativeGestures: window.matchMedia('(pointer: coarse)').matches,
        });
        deadline = window.setTimeout(fail, 20_000);

        // A refused token or style is fatal; a missed tile later on is not.
        map.on('error', (event) => {
          const status = (event.error as { status?: number } | undefined)?.status;
          if (!loaded && (status === 401 || status === 403 || status === 404)) fail();
        });

        map.once('style.load', () => {
          if (!map) return;
          window.clearTimeout(deadline);
          const styles = getComputedStyle(document.documentElement);
          const cream = styles.getPropertyValue('--color-cream').trim();
          const blue = styles.getPropertyValue('--color-blue').trim();

          map.addSource('temple-route', {
            type: 'geojson',
            data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: templeRoute } },
          });
          const layout = { 'line-cap': 'round' as const, 'line-join': 'round' as const };
          map.addLayer({
            id: 'temple-route-casing', type: 'line', source: 'temple-route', slot: 'middle', layout,
            paint: { 'line-color': blue, 'line-width': 7, 'line-opacity': 0.85, 'line-emissive-strength': 1 },
          });
          map.addLayer({
            id: 'temple-route-dash', type: 'line', source: 'temple-route', slot: 'middle', layout,
            paint: { 'line-color': cream, 'line-width': 2.5, 'line-dasharray': [2, 2.5], 'line-emissive-strength': 1 },
          });

          new mapboxgl.Marker({ element: marker('Old Jody’s · Est. 1958'), anchor: 'left', offset: [-12, 0] })
            .setLngLat(home)
            .addTo(map);
          new mapboxgl.Marker({ element: marker('Downtown Temple · 0.8 mi North'), anchor: 'left', offset: [-12, 0] })
            .setLngLat(downtown)
            .addTo(map);

          loaded = true;
          setReady(true);
          if (wantsPlay) startPlaying();
          else explore(true);
        });

        tourRef.current = {
          play: startPlaying,
          pause: stopPlaying,
          show: (index) => {
            stopPlaying();
            go(index);
          },
          replay: () => {
            halt();
            current = 0;
            setStop(0);
            const { center, zoom, pitch, bearing } = stops[0];
            map?.jumpTo({ center, zoom, pitch, bearing });
            startPlaying();
          },
        };
      } catch {
        fail();
      }
    };

    // Load the map (a billed map load) only once the visitor gets near it.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loading) void start();
      },
      { rootMargin: '300px' },
    );
    const inView = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.35;
        if (visible) run();
        else halt();
      },
      { threshold: [0, 0.35] },
    );
    near.observe(root);
    inView.observe(root);

    return () => {
      cancelled = true;
      near.disconnect();
      inView.disconnect();
      halt();
      window.clearTimeout(deadline);
      map?.remove();
      tourRef.current = null;
    };
  }, []);

  if (!token || failed) return <Fallback failed={failed} />;

  return (
    <div ref={rootRef}>
      <div className="map-frame aspect-[4/3] md:aspect-[16/9]">
        <div ref={canvasRef} className="map-canvas" role="region" aria-label="3D map from Old Jody’s to Downtown Temple" />
        {!ready && <p className="map-loading">Warming up the flyover</p>}
      </div>
      <div className="map-controls">
        <div className="map-buttons">
          {stops.map((item, index) => (
            <button
              key={item.label}
              type="button"
              className="pill pill-small"
              aria-pressed={stop === index}
              disabled={!ready}
              onClick={() => tourRef.current?.show(index)}
              data-testid={`button-stop-${index + 1}`}
            >
              0{index + 1} {item.label}
            </button>
          ))}
          <button
            type="button"
            className="pill pill-small"
            disabled={!ready}
            onClick={() => (playing ? tourRef.current?.pause() : tourRef.current?.play())}
            data-testid="button-play"
          >
            {playing ? 'Pause Flyover' : 'Play Flyover'}
          </button>
          <button
            type="button"
            className="pill pill-small"
            disabled={!ready}
            onClick={() => tourRef.current?.replay()}
            data-testid="button-replay"
          >
            Replay
          </button>
        </div>
        <p className="map-caption" aria-live="polite">{stops[stop].caption}</p>
      </div>
    </div>
  );
}
