"use client";

import { useState } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TimeSlider() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // Mock temporal data (Mars years/seasons)
  const timePoints = [
    { id: 0, label: 'MY 28 - Ls 0° (Spring)', date: '2006-04-27' },
    { id: 1, label: 'MY 28 - Ls 90° (Summer)', date: '2006-10-16' },
    { id: 2, label: 'MY 28 - Ls 180° (Fall)', date: '2007-04-07' },
    { id: 3, label: 'MY 28 - Ls 270° (Winter)', date: '2007-09-26' },
    { id: 4, label: 'MY 29 - Ls 0° (Spring)', date: '2008-03-15' },
  ];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    // TODO: Implement auto-advance logic
  };

  return (
    <div className="bg-black/90 backdrop-blur border border-mars-red/30 rounded-lg p-4 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-mars-red">Mars Time Machine</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">Speed:</span>
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="bg-black/50 border border-gray-600 rounded px-2 py-1 text-xs"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
        </div>
      </div>

      {/* Timeline */}
      <div className="mb-4">
        <div className="relative">
          <input
            type="range"
            min={0}
            max={timePoints.length - 1}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #CD5C5C 0%, #CD5C5C ${(currentTime / (timePoints.length - 1)) * 100}%, #374151 ${(currentTime / (timePoints.length - 1)) * 100}%, #374151 100%)`
            }}
          />
          <div className="flex justify-between mt-2">
            {timePoints.map((point, idx) => (
              <div
                key={point.id}
                className={`text-xs ${idx === currentTime ? 'text-mars-red font-bold' : 'text-gray-500'}`}
              >
                •
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current Time Info */}
      <div className="mb-4 p-3 bg-white/5 rounded border border-gray-700">
        <div className="text-sm font-semibold">{timePoints[currentTime].label}</div>
        <div className="text-xs text-gray-400 mt-1">Earth Date: {timePoints[currentTime].date}</div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentTime(Math.max(0, currentTime - 1))}
          disabled={currentTime === 0}
          className="border-mars-red/50"
        >
          <SkipBack className="w-4 h-4" />
        </Button>
        
        <Button
          variant="default"
          size="sm"
          onClick={handlePlayPause}
          className="bg-mars-red hover:bg-mars-orange"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentTime(Math.min(timePoints.length - 1, currentTime + 1))}
          disabled={currentTime === timePoints.length - 1}
          className="border-mars-red/50"
        >
          <SkipForward className="w-4 h-4" />
        </Button>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-900/20 rounded border border-blue-500/30 text-xs text-gray-300">
        <p>🕐 <strong>Mars Year (MY):</strong> Mars completes one orbit around the Sun</p>
        <p className="mt-1">📅 <strong>Ls (Solar Longitude):</strong> Position in Mars orbit (seasons)</p>
      </div>
    </div>
  );
}
