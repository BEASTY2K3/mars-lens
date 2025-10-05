"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTileStore } from "@/lib/stores/tile-store";
import { formatMarsCoordinates } from "@/lib/utils";

const MarsGlobe = dynamic(() => import("./MarsGlobe"), {
  ssr: false,
});

interface MarsViewerProps {
  onViewportChange?: (bounds: any) => void;
}

export default function MarsViewer({ onViewportChange }: MarsViewerProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [coordinates, setCoordinates] = useState({ lat: 0, lon: 0 });
  const [zoom, setZoom] = useState(2);
  const [showGlobe, setShowGlobe] = useState(true);

  const { baseLayers, overlayLayers, activeBaseLayer, activeOverlays } = useTileStore();

  useEffect(() => {
    if (!containerRef.current) return;
    if (showGlobe) return; // Don't initialize map when showing globe
    if (mapRef.current) return; // Already initialized

    // Initialize map with Mars projection (simple equirectangular for now)
    const map = L.map(containerRef.current, {
      center: [0, 0],
      zoom: 2,
      minZoom: 1,
      maxZoom: 12,
      maxBounds: [[-90, -180], [90, 180]],
      attributionControl: false,
    });

    // Add default base layer if available
    const defaultBase = baseLayers.find((l) => l.id === activeBaseLayer);
    if (defaultBase && defaultBase.url) {
      L.tileLayer(defaultBase.url, {
        attribution: defaultBase.attribution || 'NASA/USGS',
        tms: defaultBase.tms || false,
      }).addTo(map);
    } else {
      // Fallback: simple grid for testing
      L.tileLayer('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', {
        attribution: 'No tile source configured',
      }).addTo(map);
    }

    // Add scale control
    L.control.scale({ imperial: false, metric: true }).addTo(map);

    // Add custom attribution
    L.control.attribution({ position: 'bottomright', prefix: 'MarsLens' }).addTo(map);

    // Track mouse position
    map.on('mousemove', (e: L.LeafletMouseEvent) => {
      setCoordinates({ lat: e.latlng.lat, lon: e.latlng.lng });
    });

    // Track zoom
    map.on('zoomend', () => {
      setZoom(map.getZoom());
    });

    // Track viewport changes
    map.on('moveend', () => {
      if (onViewportChange) {
        onViewportChange({
          bounds: map.getBounds(),
          center: map.getCenter(),
          zoom: map.getZoom(),
        });
      }
    });

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showGlobe]);

  // Update base layer when changed
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;
    
    // Remove all existing layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });

    // Add new base layer
    const baseLayer = baseLayers.find((l) => l.id === activeBaseLayer);
    if (baseLayer && baseLayer.url) {
      L.tileLayer(baseLayer.url, {
        attribution: baseLayer.attribution || 'NASA/USGS',
        tms: baseLayer.tms || false,
      }).addTo(map);
    }

    // Add active overlay layers
    activeOverlays.forEach((overlayId) => {
      const overlay = overlayLayers.find((l) => l.id === overlayId);
      if (overlay && overlay.url) {
        L.tileLayer(overlay.url, {
          attribution: overlay.attribution || '',
          opacity: overlay.opacity || 0.7,
          tms: overlay.tms || false,
        }).addTo(map);
      }
    });
  }, [activeBaseLayer, activeOverlays, baseLayers, overlayLayers]);

  return (
    <div className="relative w-full h-full">
      {showGlobe ? (
        <MarsGlobe onZoomIn={() => setShowGlobe(false)} />
      ) : (
        <>
          <div ref={containerRef} className="w-full h-full" />
          
          {/* Coordinate Display */}
          <div className="absolute bottom-4 left-4 z-[1000] bg-black/80 text-white px-3 py-2 rounded text-sm font-mono">
            <div className="flex gap-4">
              <span>{formatMarsCoordinates(coordinates.lat, coordinates.lon)}</span>
              <span>•</span>
              <span>Zoom: {zoom}</span>
              <button
                onClick={() => setShowGlobe(true)}
                className="ml-4 text-mars-red hover:text-mars-orange transition-colors"
                title="Return to globe view"
              >
                Globe View
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
