"use client";

import { useState, useEffect } from "react";
import { Scan, Zap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Detection {
  id: string;
  type: string;
  confidence: number;
  bbox: [number, number, number, number];
  description: string;
}

interface FeatureDetectorProps {
  viewportBounds?: any;
}

export default function FeatureDetector({ viewportBounds }: FeatureDetectorProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [autoScan, setAutoScan] = useState(false);

  const runDetection = async () => {
    setIsScanning(true);
    
    // Mock AI detection (replace with actual API call)
    setTimeout(() => {
      const mockDetections: Detection[] = [
        {
          id: '1',
          type: 'Impact Crater',
          confidence: 0.94,
          bbox: [0.2, 0.3, 0.4, 0.5],
          description: 'Large impact crater with ejecta blanket',
        },
        {
          id: '2',
          type: 'Channel',
          confidence: 0.87,
          bbox: [0.5, 0.2, 0.7, 0.6],
          description: 'Ancient water channel formation',
        },
        {
          id: '3',
          type: 'Dune Field',
          confidence: 0.91,
          bbox: [0.1, 0.6, 0.3, 0.8],
          description: 'Active sand dune formations',
        },
      ];

      setDetections(mockDetections);
      setIsScanning(false);
    }, 2000);
  };

  useEffect(() => {
    if (autoScan && viewportBounds) {
      const timer = setTimeout(runDetection, 1000);
      return () => clearTimeout(timer);
    }
  }, [viewportBounds, autoScan]);

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg p-4 text-white">
      <h2 className="text-lg font-bold mb-4 text-mars-red">🧠 Neural Feature Detector</h2>

      {/* Controls */}
      <div className="flex gap-2 mb-4">
        <Button
          onClick={runDetection}
          disabled={isScanning}
          className="flex-1 bg-mars-red hover:bg-mars-orange"
        >
          {isScanning ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <Scan className="w-4 h-4 mr-2" />
              Scan Viewport
            </>
          )}
        </Button>
        <Button
          variant={autoScan ? "default" : "outline"}
          onClick={() => setAutoScan(!autoScan)}
          className={autoScan ? "bg-mars-orange" : "border-mars-red/50"}
        >
          <Zap className="w-4 h-4" />
        </Button>
      </div>

      {/* Auto-scan indicator */}
      {autoScan && (
        <div className="mb-4 p-2 bg-mars-orange/20 rounded border border-mars-orange/30 text-xs text-center">
          ⚡ Auto-scan enabled - detecting features as you explore
        </div>
      )}

      {/* Detections */}
      {detections.length > 0 && (
        <div className="space-y-2">
          <div className="text-sm font-semibold text-gray-300 mb-2">
            Detected {detections.length} feature{detections.length !== 1 ? 's' : ''}
          </div>
          {detections.map((detection) => (
            <div
              key={detection.id}
              className="p-3 bg-white/5 rounded border border-gray-700 hover:border-mars-red cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="font-medium text-sm">{detection.type}</div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span className="text-xs text-gray-400">
                    {(detection.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
              <div className="text-xs text-gray-400">{detection.description}</div>
              <div className="mt-2">
                <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-mars-red to-mars-orange"
                    style={{ width: `${detection.confidence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="mt-4 p-3 bg-purple-900/20 rounded border border-purple-500/30 text-xs text-gray-300">
        <p><strong>AI Models:</strong> YOLOv8 + GeoFoundation (IBM/NASA)</p>
        <p className="mt-1 text-gray-500">Real-time detection of craters, channels, dunes, ice, and more</p>
      </div>

      {/* Model Stats */}
      {isScanning && (
        <div className="mt-4 p-3 bg-black/50 rounded border border-gray-700">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-gray-400">Processing...</span>
            <span className="text-mars-red">GPU Accelerated</span>
          </div>
          <div className="w-full h-1 bg-gray-700 rounded-full overflow-hidden">
            <div className="h-full bg-mars-red animate-pulse" style={{ width: '60%' }} />
          </div>
        </div>
      )}
    </div>
  );
}
