"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Settings, Search, Layers, Clock, MessageSquare, Scan } from "lucide-react";
import { Button } from "@/components/ui/button";
import SemanticSearch from "@/components/ai/SemanticSearch";
import LayerControl from "@/components/viewer/LayerControl";
import TimeSlider from "@/components/viewer/TimeSlider";
import CuriosityChat from "@/components/ai/CuriosityChat";
import FeatureDetector from "@/components/ai/FeatureDetector";
import TileConfigPanel from "@/components/viewer/TileConfigPanel";

// Dynamic import to avoid SSR issues with Leaflet
const MarsViewer = dynamic(() => import("@/components/viewer/MarsViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-mars-dark">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-mars-red border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-white">Loading Mars Explorer...</p>
      </div>
    </div>
  ),
});

export default function ExplorePage() {
  const [activePanel, setActivePanel] = useState<string | null>(null);
  const [viewportBounds, setViewportBounds] = useState<any>(null);

  const togglePanel = (panel: string) => {
    setActivePanel(activePanel === panel ? null : panel);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-mars-dark">
      {/* Main Viewer */}
      <div className="absolute inset-0">
        <MarsViewer onViewportChange={setViewportBounds} />
      </div>

      {/* Top Control Bar */}
      <div className="absolute top-0 left-0 right-0 z-[1000] p-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">
              Mars<span className="text-mars-red">Lens</span>
            </h1>
            <span className="text-xs text-gray-400 bg-black/50 px-2 py-1 rounded">
              Gigapixel Explorer
            </span>
          </div>

          <div className="flex gap-2">
            <Button
              variant={activePanel === "search" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("search")}
              className={activePanel === "search" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
            <Button
              variant={activePanel === "layers" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("layers")}
              className={activePanel === "layers" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <Layers className="w-4 h-4 mr-2" />
              Layers
            </Button>
            <Button
              variant={activePanel === "time" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("time")}
              className={activePanel === "time" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <Clock className="w-4 h-4 mr-2" />
              Time
            </Button>
            <Button
              variant={activePanel === "detector" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("detector")}
              className={activePanel === "detector" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <Scan className="w-4 h-4 mr-2" />
              AI Detect
            </Button>
            <Button
              variant={activePanel === "chat" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("chat")}
              className={activePanel === "chat" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              AI Chat
            </Button>
            <Button
              variant={activePanel === "config" ? "default" : "outline"}
              size="sm"
              onClick={() => togglePanel("config")}
              className={activePanel === "config" ? "bg-mars-red hover:bg-mars-rust" : "bg-black/70 border-mars-red/70 hover:bg-mars-red/20"}
            >
              <Settings className="w-4 h-4 mr-2" />
              Config
            </Button>
          </div>
        </div>
      </div>

      {/* Side Panels */}
      {activePanel === "search" && (
        <div className="absolute top-20 right-4 z-[1100] w-96">
          <SemanticSearch />
        </div>
      )}

      {activePanel === "layers" && (
        <div className="absolute top-20 right-4 z-[1100] w-80">
          <LayerControl />
        </div>
      )}

      {activePanel === "time" && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-[1100] w-[600px]">
          <TimeSlider />
        </div>
      )}

      {activePanel === "detector" && (
        <div className="absolute top-20 right-4 z-[1100] w-96">
          <FeatureDetector viewportBounds={viewportBounds} />
        </div>
      )}

      {activePanel === "chat" && (
        <div className="absolute top-20 right-4 z-[1100] w-96 h-[600px]">
          <CuriosityChat viewportBounds={viewportBounds} />
        </div>
      )}

      {activePanel === "config" && (
        <div className="absolute top-20 right-4 z-[1100] w-[500px]">
          <TileConfigPanel />
        </div>
      )}

      {/* Bottom Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-[1000] p-2 bg-gradient-to-t from-black/80 to-transparent">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div>
            NASA Space Apps Challenge 2025 | MarsLens v1.0
          </div>
          <div className="flex gap-4">
            <span>Multimodal AI Exploration Platform</span>
            <span>•</span>
            <span>4 Input Modalities</span>
            <span>•</span>
            <span>5 Output Modalities</span>
          </div>
        </div>
      </div>
    </div>
  );
}
