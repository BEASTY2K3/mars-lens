"use client";

import { useState } from "react";
import { Search, MapPin, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { parseCoordinates } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

// Mock Mars features database
const MARS_FEATURES = [
  { name: "Olympus Mons", lat: 18.65, lon: -133.8, type: "Volcano", description: "Largest volcano in the solar system" },
  { name: "Valles Marineris", lat: -13.9, lon: -59.2, type: "Canyon", description: "Massive canyon system" },
  { name: "Gale Crater", lat: -5.4, lon: 137.8, type: "Crater", description: "Curiosity rover landing site" },
  { name: "Jezero Crater", lat: 18.38, lon: 77.58, type: "Crater", description: "Perseverance rover landing site" },
  { name: "Hellas Planitia", lat: -42.7, lon: 70.0, type: "Impact Basin", description: "Largest visible impact crater" },
  { name: "Tharsis Montes", lat: 1.0, lon: -112.0, type: "Volcanic Region", description: "Chain of massive volcanoes" },
  { name: "Polar Ice Cap (North)", lat: 85.0, lon: 0.0, type: "Ice Cap", description: "North polar ice cap" },
  { name: "Polar Ice Cap (South)", lat: -85.0, lon: 0.0, type: "Ice Cap", description: "South polar ice cap" },
];

export default function SemanticSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof MARS_FEATURES>([]);
  const [isSearching, setIsSearching] = useState(false);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!query.trim()) return;

    setIsSearching(true);

    // Try coordinate parsing first
    const coords = parseCoordinates(query);
    if (coords) {
      toast({
        title: "Coordinates found",
        description: `Navigating to ${coords.lat.toFixed(2)}°, ${coords.lon.toFixed(2)}°`,
      });
      setResults([]);
      setIsSearching(false);
      // TODO: Pan map to coordinates
      return;
    }

    // Search features by name
    const searchResults = MARS_FEATURES.filter((feature) =>
      feature.name.toLowerCase().includes(query.toLowerCase()) ||
      feature.type.toLowerCase().includes(query.toLowerCase()) ||
      feature.description.toLowerCase().includes(query.toLowerCase())
    );

    setTimeout(() => {
      setResults(searchResults);
      setIsSearching(false);
      
      if (searchResults.length === 0) {
        toast({
          title: "No results",
          description: "Try searching for Olympus Mons, Valles Marineris, or coordinates",
          variant: "destructive",
        });
      }
    }, 500);
  };

  const handleFeatureClick = (feature: typeof MARS_FEATURES[0]) => {
    toast({
      title: `Navigating to ${feature.name}`,
      description: feature.description,
    });
    // TODO: Pan map to feature coordinates
  };

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg p-4 text-white">
      <h2 className="text-lg font-bold mb-4 text-mars-red">Semantic Search</h2>

      {/* Search Input */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder='Try "Olympus Mons" or "18.65, -133.8"'
            className="pl-10 bg-black/50 border-gray-600"
          />
        </div>
        <Button
          onClick={handleSearch}
          className="bg-mars-red hover:bg-mars-orange"
        >
          {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
        </Button>
      </div>

      {/* Search Examples */}
      <div className="mb-4 p-3 bg-white/5 rounded border border-gray-700">
        <div className="text-xs text-gray-400 mb-2">Try searching for:</div>
        <div className="flex flex-wrap gap-2">
          {["Olympus Mons", "Valles Marineris", "18.65, -133.8", "Crater"].map((example) => (
            <button
              key={example}
              onClick={() => {
                setQuery(example);
                setTimeout(handleSearch, 100);
              }}
              className="text-xs px-2 py-1 bg-mars-red/20 hover:bg-mars-red/40 rounded border border-mars-red/30 transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-semibold text-gray-300 mb-2">
            Found {results.length} result{results.length !== 1 ? 's' : ''}
          </div>
          {results.map((feature) => (
            <div
              key={feature.name}
              onClick={() => handleFeatureClick(feature)}
              className="p-3 bg-white/5 rounded border border-gray-700 hover:border-mars-red cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium text-sm">{feature.name}</div>
                  <div className="text-xs text-gray-400 mt-1">{feature.description}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs px-2 py-0.5 bg-mars-orange/20 rounded border border-mars-orange/30">
                      {feature.type}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {feature.lat.toFixed(2)}°, {feature.lon.toFixed(2)}°
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Search Info */}
      <div className="mt-4 p-3 bg-purple-900/20 rounded border border-purple-500/30 text-xs text-gray-300">
        <p><strong>AI-Powered Search:</strong> Natural language queries coming soon!</p>
        <p className="mt-1 text-gray-500">e.g., &quot;Show me craters with dark streaks near Olympus Mons&quot;</p>
      </div>
    </div>
  );
}
