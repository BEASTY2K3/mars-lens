"use client";

import { useState } from "react";
import { useTileStore } from "@/lib/stores/tile-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TileConfigPanel() {
  const { baseLayers, overlayLayers, addBaseLayer, addOverlayLayer, removeBaseLayer, removeOverlayLayer } = useTileStore();
  const { toast } = useToast();
  
  const [newLayer, setNewLayer] = useState({
    name: '',
    url: '',
    attribution: '',
    type: 'base' as 'base' | 'overlay',
  });

  const handleAddLayer = () => {
    if (!newLayer.name || !newLayer.url) {
      toast({
        title: "Missing fields",
        description: "Please provide both name and URL",
        variant: "destructive",
      });
      return;
    }

    const layer = {
      id: `custom-${Date.now()}`,
      name: newLayer.name,
      url: newLayer.url,
      attribution: newLayer.attribution || 'Custom Layer',
      opacity: newLayer.type === 'overlay' ? 0.7 : 1,
    };

    if (newLayer.type === 'base') {
      addBaseLayer(layer);
    } else {
      addOverlayLayer(layer);
    }

    toast({
      title: "Layer added",
      description: `${newLayer.name} has been added successfully`,
    });

    setNewLayer({ name: '', url: '', attribution: '', type: 'base' });
  };

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg p-4 text-white max-h-[600px] overflow-y-auto">
      <h2 className="text-lg font-bold mb-4 text-mars-red">Tile Configuration</h2>

      {/* Add New Layer */}
      <div className="mb-6 p-4 bg-white/5 rounded border border-mars-orange/20">
        <h3 className="text-sm font-semibold mb-3">Add Custom Tile Layer</h3>
        
        <div className="space-y-3">
          <div>
            <Label htmlFor="layer-type" className="text-xs text-gray-400">Layer Type</Label>
            <select
              id="layer-type"
              value={newLayer.type}
              onChange={(e) => setNewLayer({ ...newLayer, type: e.target.value as 'base' | 'overlay' })}
              className="w-full mt-1 bg-black/50 border border-gray-600 rounded px-3 py-2 text-sm"
            >
              <option value="base">Base Layer</option>
              <option value="overlay">Overlay Layer</option>
            </select>
          </div>

          <div>
            <Label htmlFor="layer-name" className="text-xs text-gray-400">Layer Name</Label>
            <Input
              id="layer-name"
              value={newLayer.name}
              onChange={(e) => setNewLayer({ ...newLayer, name: e.target.value })}
              placeholder="e.g., Mars CTX Mosaic"
              className="mt-1 bg-black/50 border-gray-600"
            />
          </div>

          <div>
            <Label htmlFor="layer-url" className="text-xs text-gray-400">Tile URL Template</Label>
            <Input
              id="layer-url"
              value={newLayer.url}
              onChange={(e) => setNewLayer({ ...newLayer, url: e.target.value })}
              placeholder="https://example.com/tiles/{z}/{x}/{y}.png"
              className="mt-1 bg-black/50 border-gray-600 font-mono text-xs"
            />
            <p className="text-xs text-gray-500 mt-1">Use {'{z}'}, {'{x}'}, {'{y}'} placeholders</p>
          </div>

          <div>
            <Label htmlFor="layer-attribution" className="text-xs text-gray-400">Attribution (optional)</Label>
            <Input
              id="layer-attribution"
              value={newLayer.attribution}
              onChange={(e) => setNewLayer({ ...newLayer, attribution: e.target.value })}
              placeholder="NASA/USGS"
              className="mt-1 bg-black/50 border-gray-600"
            />
          </div>

          <Button
            onClick={handleAddLayer}
            size="sm"
            className="w-full bg-mars-red hover:bg-mars-orange"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Layer
          </Button>
        </div>
      </div>

      {/* Base Layers List */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold mb-2 text-gray-300">Base Layers</h3>
        <div className="space-y-2">
          {baseLayers.map((layer) => (
            <div
              key={layer.id}
              className="flex items-start justify-between p-3 bg-white/5 rounded border border-gray-700 hover:border-mars-red/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{layer.name}</div>
                <div className="text-xs text-gray-400 truncate font-mono">{layer.url || 'No URL'}</div>
                {layer.description && (
                  <div className="text-xs text-gray-500 mt-1">{layer.description}</div>
                )}
              </div>
              {layer.id.startsWith('custom-') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeBaseLayer(layer.id)}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Overlay Layers List */}
      <div>
        <h3 className="text-sm font-semibold mb-2 text-gray-300">Overlay Layers</h3>
        <div className="space-y-2">
          {overlayLayers.map((layer) => (
            <div
              key={layer.id}
              className="flex items-start justify-between p-3 bg-white/5 rounded border border-gray-700 hover:border-mars-orange/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm">{layer.name}</div>
                <div className="text-xs text-gray-400 truncate font-mono">{layer.url || 'No URL'}</div>
                {layer.description && (
                  <div className="text-xs text-gray-500 mt-1">{layer.description}</div>
                )}
              </div>
              {layer.id.startsWith('custom-') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeOverlayLayer(layer.id)}
                  className="ml-2 text-red-400 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Preset Tile Sources */}
      <div className="mt-6 p-4 bg-blue-900/20 rounded border border-blue-500/30">
        <h3 className="text-sm font-semibold mb-2">📚 Recommended Tile Sources</h3>
        <div className="text-xs text-gray-300 space-y-1">
          <p><strong>NASA Trek:</strong> trek.nasa.gov/tiles/Mars/...</p>
          <p><strong>USGS Astrogeology:</strong> astrowebmaps.wr.usgs.gov/...</p>
          <p><strong>OpenPlanetary:</strong> cartocdn.com/opmbuilder/...</p>
          <p className="text-gray-500 mt-2">Check documentation for full URLs</p>
        </div>
      </div>
    </div>
  );
}
