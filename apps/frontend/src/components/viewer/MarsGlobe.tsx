"use client";

import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// Famous Mars locations with coordinates (20 locations)
const marsLocations = [
  { name: 'Olympus Mons', lat: 18.65, lon: -133.8, description: 'Largest volcano in solar system - 21km high' },
  { name: 'Valles Marineris', lat: -14, lon: -59, description: 'Massive canyon system - 4000km long' },
  { name: 'Hellas Basin', lat: -42.4, lon: 70, description: 'Deepest impact crater - 7km deep' },
  { name: 'Gale Crater', lat: -5.4, lon: 137.8, description: 'Curiosity rover location since 2012' },
  { name: 'North Polar Cap', lat: 85, lon: 0, description: 'Water ice cap - seasonal changes' },
  { name: 'South Polar Cap', lat: -85, lon: 0, description: 'CO2 and water ice cap' },
  { name: 'Tharsis Bulge', lat: 0, lon: -100, description: 'Massive volcanic plateau' },
  { name: 'Alba Mons', lat: 40.5, lon: -109.9, description: 'Widest volcano on Mars' },
  { name: 'Elysium Mons', lat: 25, lon: 147, description: 'Second tallest volcano' },
  { name: 'Arsia Mons', lat: -9, lon: -120, description: 'Tharsis volcano - 20km high' },
  { name: 'Pavonis Mons', lat: 0.8, lon: -113, description: 'Central Tharsis volcano' },
  { name: 'Ascraeus Mons', lat: 11.9, lon: -104, description: 'Northern Tharsis volcano' },
  { name: 'Jezero Crater', lat: 18.5, lon: 77.5, description: 'Perseverance rover location' },
  { name: 'Syrtis Major', lat: 8.4, lon: 69.5, description: 'Dark albedo feature' },
  { name: 'Argyre Basin', lat: -50, lon: -43, description: 'Large impact basin' },
  { name: 'Isidis Basin', lat: 12.9, lon: 87.0, description: 'Ancient impact basin' },
  { name: 'Utopia Planitia', lat: 50, lon: 110, description: 'Largest impact basin' },
  { name: 'Acidalia Planitia', lat: 50, lon: -30, description: 'Northern plains region' },
  { name: 'Chryse Planitia', lat: 28, lon: -40, description: 'Viking 1 landing site' },
  { name: 'Noctis Labyrinthus', lat: -7, lon: -100, description: 'Complex canyon system' },
];

function LocationMarker({ location, onClick }: { location: typeof marsLocations[0], onClick: () => void }) {
  // Convert lat/lon to 3D position on sphere
  const radius = 2.05; // Slightly above globe surface
  const phi = (90 - location.lat) * (Math.PI / 180);
  const theta = (location.lon + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return (
    <mesh position={[x, y, z]} onClick={onClick}>
      <sphereGeometry args={[0.05, 16, 16]} />
      <meshBasicMaterial color="#FF6B35" />
      <Html distanceFactor={10}>
        <div className="bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap pointer-events-none">
          {location.name}
        </div>
      </Html>
    </mesh>
  );
}

function MarsGlobeModel({ onLocationClick }: { onLocationClick: (loc: typeof marsLocations[0]) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Rotate the globe slowly
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  // Create Mars texture
  const marsTexture = useRef(
    new THREE.TextureLoader().load(
      'https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg',
      undefined,
      undefined,
      () => {
        console.log('Mars texture loaded');
      }
    )
  ).current;

  return (
    <group>
      {/* Main Mars sphere - completely solid */}
      <mesh ref={meshRef} rotation={[0.2, 0, 0]}>
        <sphereGeometry args={[2, 128, 128]} />
        <meshStandardMaterial
          map={marsTexture}
          roughness={0.95}
          metalness={0}
          emissive="#331100"
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Location markers */}
      {marsLocations.map((loc) => (
        <LocationMarker key={loc.name} location={loc} onClick={() => onLocationClick(loc)} />
      ))}
    </group>
  );
}

interface MarsGlobeProps {
  onZoomIn?: () => void;
}

export default function MarsGlobe({ onZoomIn }: MarsGlobeProps) {
  const [selectedLocation, setSelectedLocation] = useState<typeof marsLocations[0] | null>(null);
  const [showMarkers, setShowMarkers] = useState(true);

  const handleLocationClick = (location: typeof marsLocations[0]) => {
    setSelectedLocation(location);
  };

  return (
    <div className="w-full h-full relative bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* Maximum uniform lighting - completely eliminates all shadows */}
        <ambientLight intensity={2.5} />
        <hemisphereLight intensity={1.5} groundColor="#ffffff" />
        <directionalLight position={[10, 10, 10]} intensity={2.5} />
        <directionalLight position={[-10, -10, -10]} intensity={2.5} />
        <directionalLight position={[10, -10, 10]} intensity={2.5} />
        <directionalLight position={[-10, 10, -10]} intensity={2.5} />
        <directionalLight position={[0, 10, 0]} intensity={2} />
        <directionalLight position={[0, -10, 0]} intensity={2} />
        <pointLight position={[0, 0, 0]} intensity={1.5} />
        <pointLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={1} />

        {/* Stars background */}
        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        {/* Mars Globe with optional location markers */}
        {showMarkers ? (
          <MarsGlobeModel onLocationClick={handleLocationClick} />
        ) : (
          <group>
            <mesh rotation={[0.2, 0, 0]}>
              <sphereGeometry args={[2, 64, 64]} />
              <meshStandardMaterial
                map={new THREE.TextureLoader().load('https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg')}
                roughness={0.9}
                metalness={0.1}
              />
            </mesh>
          </group>
        )}

        {/* Camera controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3}
          maxDistance={10}
          autoRotate={false}
        />
      </Canvas>

      {/* Selected Location Popup */}
      {selectedLocation && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 bg-black/90 backdrop-blur border-2 border-mars-orange rounded-lg p-4 max-w-sm">
          <button
            onClick={() => setSelectedLocation(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-white"
          >
            ✕
          </button>
          <h3 className="text-xl font-bold text-mars-orange mb-2">{selectedLocation.name}</h3>
          <p className="text-sm text-gray-300 mb-2">{selectedLocation.description}</p>
          <div className="text-xs text-gray-400 space-y-1">
            <p>Latitude: {selectedLocation.lat} degrees</p>
            <p>Longitude: {selectedLocation.lon} degrees</p>
          </div>
        </div>
      )}

      {/* Control Buttons */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        <button
          onClick={() => setShowMarkers(!showMarkers)}
          className="bg-mars-orange hover:bg-mars-rust text-white px-4 py-2 rounded-lg font-semibold shadow-lg transition-all hover:scale-105 text-sm"
        >
          {showMarkers ? 'Hide Markers' : 'Show Markers'}
        </button>
        <button
          onClick={onZoomIn}
          className="bg-mars-red hover:bg-mars-rust text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-all hover:scale-105"
        >
          Zoom In to Explore Surface
        </button>
      </div>

      {/* Info Overlay */}
      <div className="absolute top-8 left-8 z-10 bg-black/80 backdrop-blur p-4 rounded-lg border border-mars-red/30 max-w-sm">
        <h2 className="text-xl font-bold text-mars-red mb-2">Mars - The Red Planet</h2>
        <div className="text-sm text-gray-300 space-y-1">
          <p>• <strong>Diameter:</strong> 6,779 km</p>
          <p>• <strong>Distance from Sun:</strong> 227.9 million km</p>
          <p>• <strong>Day Length:</strong> 24.6 hours (1 Sol)</p>
          <p>• <strong>Year Length:</strong> 687 Earth days</p>
          <p>• <strong>Surface Temp:</strong> -63°C average</p>
          <p>• <strong>Gravity:</strong> 38% of Earth</p>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Drag to rotate - Scroll to zoom - Click button to explore surface
        </p>
      </div>

      {/* Famous Locations Overlay */}
      {showMarkers && (
        <div className="absolute top-8 right-8 z-10 bg-black/80 backdrop-blur p-4 rounded-lg border border-mars-orange/30 max-w-xs">
          <h3 className="text-lg font-bold text-mars-orange mb-2">20 Clickable Locations</h3>
          <div className="text-xs text-gray-300 space-y-1 mb-2">
            <p><strong>Orange markers</strong> on globe</p>
            <p><strong>Click markers</strong> for details</p>
          </div>
          <div className="text-xs text-gray-300 space-y-1 border-t border-gray-700 pt-2 max-h-48 overflow-y-auto">
            <p>- <strong>Olympus Mons</strong> - Largest volcano</p>
            <p>- <strong>Valles Marineris</strong> - Giant canyon</p>
            <p>- <strong>Hellas Basin</strong> - Deepest crater</p>
            <p>- <strong>Gale Crater</strong> - Curiosity rover</p>
            <p>- <strong>Jezero Crater</strong> - Perseverance rover</p>
            <p>- <strong>Tharsis Bulge</strong> - Volcanic plateau</p>
            <p>- <strong>Elysium Mons</strong> - Second tallest volcano</p>
            <p>- <strong>Polar Caps</strong> - Water ice regions</p>
            <p>- <strong>+ 12 more locations</strong></p>
          </div>
          <p className="text-xs text-mars-orange mt-2 font-semibold">
            Click orange dots to explore all 20 locations
          </p>
        </div>
      )}
    </div>
  );
}
