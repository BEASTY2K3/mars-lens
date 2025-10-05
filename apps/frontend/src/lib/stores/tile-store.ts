import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface TileLayer {
  id: string;
  name: string;
  url: string;
  attribution?: string;
  tms?: boolean;
  opacity?: number;
  description?: string;
}

interface TileStore {
  baseLayers: TileLayer[];
  overlayLayers: TileLayer[];
  activeBaseLayer: string;
  activeOverlays: string[];
  
  setBaseLayers: (layers: TileLayer[]) => void;
  setOverlayLayers: (layers: TileLayer[]) => void;
  setActiveBaseLayer: (id: string) => void;
  toggleOverlay: (id: string) => void;
  addBaseLayer: (layer: TileLayer) => void;
  addOverlayLayer: (layer: TileLayer) => void;
  removeBaseLayer: (id: string) => void;
  removeOverlayLayer: (id: string) => void;
  updateLayer: (id: string, updates: Partial<TileLayer>) => void;
}

// Default tile configurations with live NASA data
const defaultBaseLayers: TileLayer[] = [
  {
    id: 'mars-viking-color',
    name: 'Mars Viking Color Mosaic',
    url: 'https://cartocdn-gusc.global.ssl.fastly.net/opmbuilder/api/v1/map/named/opm-mars-basemap-v0-2/all/{z}/{x}/{y}.png',
    attribution: 'NASA/USGS via OpenPlanetary',
    description: 'Global color mosaic from Viking Orbiter missions',
  },
  {
    id: 'mars-mola-color',
    name: 'Mars MOLA Elevation Color',
    url: 'https://trek.nasa.gov/tiles/Mars/EQ/Mars_MOLA_blend200ppx_HRSC_ClrShade_clon0dd_200mpp_lzw/1.0.0/default/default028mm/{z}/{y}/{x}.jpg',
    attribution: 'NASA/GSFC/MOLA Team',
    tms: true,
    description: 'Elevation data with color shading - shows terrain height',
  },
  {
    id: 'mars-themis-day',
    name: 'Mars THEMIS Daytime IR',
    url: 'https://trek.nasa.gov/tiles/Mars/EQ/Mars_THEMIS_DayIR_Mosaic_ASU_100m/1.0.0/default/default028mm/{z}/{y}/{x}.jpg',
    attribution: 'NASA/JPL/ASU',
    tms: true,
    description: 'Thermal infrared imagery - shows temperature variations',
  },
  {
    id: 'mars-ctx-mosaic',
    name: 'Mars CTX Global Mosaic',
    url: 'https://trek.nasa.gov/tiles/Mars/EQ/Mars_MGS_MOLA_ClrShade_merge_200ppx_HRSC_ClrShade_200mpp_lzw/1.0.0/default/default028mm/{z}/{y}/{x}.jpg',
    attribution: 'NASA/JPL/MSSS',
    tms: true,
    description: 'Context Camera global mosaic - 6m/pixel where available',
  },
  {
    id: 'mars-hirise-color',
    name: 'Mars HiRISE Color (Selected Areas)',
    url: 'https://trek.nasa.gov/tiles/Mars/EQ/Mars_HiRISE_DEM_Color_Mosaic_25cm/1.0.0/default/default028mm/{z}/{y}/{x}.jpg',
    attribution: 'NASA/JPL/University of Arizona',
    tms: true,
    description: 'Ultra high-resolution color imagery - 25cm/pixel in select areas',
  },
];

const defaultOverlayLayers: TileLayer[] = [
  {
    id: 'mars-mola-elevation',
    name: 'MOLA Elevation',
    url: '',
    attribution: 'NASA/GSFC',
    opacity: 0.6,
    description: 'Mars Orbiter Laser Altimeter elevation data',
  },
];

export const useTileStore = create<TileStore>()(
  persist(
    (set) => ({
      baseLayers: defaultBaseLayers,
      overlayLayers: defaultOverlayLayers,
      activeBaseLayer: 'mars-viking-color',
      activeOverlays: [],

      setBaseLayers: (layers) => set({ baseLayers: layers }),
      setOverlayLayers: (layers) => set({ overlayLayers: layers }),
      setActiveBaseLayer: (id) => set({ activeBaseLayer: id }),
      
      toggleOverlay: (id) =>
        set((state) => ({
          activeOverlays: state.activeOverlays.includes(id)
            ? state.activeOverlays.filter((layerId) => layerId !== id)
            : [...state.activeOverlays, id],
        })),

      addBaseLayer: (layer) =>
        set((state) => ({
          baseLayers: [...state.baseLayers, layer],
        })),

      addOverlayLayer: (layer) =>
        set((state) => ({
          overlayLayers: [...state.overlayLayers, layer],
        })),

      removeBaseLayer: (id) =>
        set((state) => ({
          baseLayers: state.baseLayers.filter((l) => l.id !== id),
          activeBaseLayer: state.activeBaseLayer === id ? state.baseLayers[0]?.id : state.activeBaseLayer,
        })),

      removeOverlayLayer: (id) =>
        set((state) => ({
          overlayLayers: state.overlayLayers.filter((l) => l.id !== id),
          activeOverlays: state.activeOverlays.filter((layerId) => layerId !== id),
        })),

      updateLayer: (id, updates) =>
        set((state) => ({
          baseLayers: state.baseLayers.map((l) =>
            l.id === id ? { ...l, ...updates } : l
          ),
          overlayLayers: state.overlayLayers.map((l) =>
            l.id === id ? { ...l, ...updates } : l
          ),
        })),
    }),
    {
      name: 'marslens-tile-storage',
    }
  )
);
