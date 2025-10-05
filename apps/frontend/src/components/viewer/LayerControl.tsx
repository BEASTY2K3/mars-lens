"use client";

import { useTileStore } from "@/lib/stores/tile-store";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

export default function LayerControl() {
  const { baseLayers, overlayLayers, activeBaseLayer, activeOverlays, setActiveBaseLayer, toggleOverlay } = useTileStore();

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg p-4 text-white">
      <h2 className="text-lg font-bold mb-4 text-mars-red">Layer Control</h2>

      {/* Base Layers */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3 text-gray-300">Base Layers</h3>
        <div className="space-y-2">
          {baseLayers.map((layer) => (
            <div
              key={layer.id}
              onClick={() => setActiveBaseLayer(layer.id)}
              className={`p-3 rounded cursor-pointer transition-all ${
                activeBaseLayer === layer.id
                  ? 'bg-mars-red/30 border border-mars-red'
                  : 'bg-white/5 border border-gray-700 hover:border-mars-red/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-sm">{layer.name}</div>
                  {layer.description && (
                    <div className="text-xs text-gray-400 mt-1">{layer.description}</div>
                  )}
                </div>
                {activeBaseLayer === layer.id && (
                  <Eye className="w-4 h-4 text-mars-red ml-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Overlay Layers */}
      <div>
        <h3 className="text-sm font-semibold mb-3 text-gray-300">Overlay Layers</h3>
        <div className="space-y-2">
          {overlayLayers.map((layer) => {
            const isActive = activeOverlays.includes(layer.id);
            return (
              <div
                key={layer.id}
                onClick={() => toggleOverlay(layer.id)}
                className={`p-3 rounded cursor-pointer transition-all ${
                  isActive
                    ? 'bg-mars-orange/30 border border-mars-orange'
                    : 'bg-white/5 border border-gray-700 hover:border-mars-orange/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{layer.name}</div>
                    {layer.description && (
                      <div className="text-xs text-gray-400 mt-1">{layer.description}</div>
                    )}
                  </div>
                  {isActive ? (
                    <Eye className="w-4 h-4 text-mars-orange ml-2" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-gray-500 ml-2" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-900/20 rounded border border-blue-500/30 text-xs text-gray-300">
        <p>💡 <strong>Tip:</strong> Click base layers to switch, click overlays to toggle visibility.</p>
      </div>
    </div>
  );
}
