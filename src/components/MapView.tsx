import { motion, AnimatePresence } from "motion/react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const OLDEST_BAR_LOCATION: [number, number] = [-34.576161, -58.461937];
const PAPIWEB_LOCATION: [number, number] = [-34.4751612, -58.5558244];

// Custom icon replicating the glowing amber UI
const customIcon = L.divIcon({
  className: "bg-transparent border-none",
  html: `
    <div class="relative group cursor-pointer w-full h-full flex items-center justify-center pointer-events-auto">
      <div class="absolute inset-0 bg-amber-500/20 rounded-full animate-ping"></div>
      <div class="relative w-12 h-12 bg-black border border-amber-500/50 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-transform duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-amber-500">
          <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
      <div class="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        The Oldest Bar
      </div>
    </div>
  `,
  iconSize: [48, 48],
  iconAnchor: [24, 24],
});

const papiwebIcon = L.divIcon({
  className: "bg-transparent border-none",
  html: `
    <div class="relative group cursor-pointer w-full h-full flex items-center justify-center pointer-events-auto">
      <div class="relative w-12 h-12 bg-black border border-cyan-400/60 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.45)] transition-transform duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-cyan-400">
          <path d="M12 2v20"></path>
          <path d="m17 5-5-3-5 3 5 3 5-3Z"></path>
          <path d="m17 19-5 3-5-3 5-3 5 3Z"></path>
          <path d="m7 8 5 3 5-3"></path>
          <path d="m7 16 5-3 5 3"></path>
        </svg>
      </div>
      <div class="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-black/80 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Papiweb desarrollos informáticos
      </div>
    </div>
  `,
  iconSize: [48, 48],
  iconAnchor: [24, 24],
});

interface MapViewProps {
  onPoiClick: () => void;
  showVideo: boolean;
}

export function MapView({ onPoiClick, showVideo }: MapViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative w-full h-screen bg-[#0a0a0a]"
    >
      <AnimatePresence>
        {!showVideo && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="absolute top-8 left-8 z-[1000] bg-black/50 backdrop-blur-md border border-white/10 p-4 rounded-xl max-w-sm pointer-events-none"
          >
            <h2 className="text-white text-lg font-light tracking-wide mb-1">Explorando Belgrano</h2>
            <p className="text-neutral-400 text-sm">Acércate al marcador para descubrir la historia de The Oldest Bar.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <MapContainer
        center={[-34.52566, -58.50888]}
        zoom={12}
        zoomControl={false}
        className="w-full h-full z-0"
        style={{ background: "#0a0a0a" }}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        <Marker
          position={OLDEST_BAR_LOCATION}
          icon={customIcon}
          eventHandlers={{ click: onPoiClick }}
        />
        <Marker position={PAPIWEB_LOCATION} icon={papiwebIcon}>
          <Popup>
            <div className="space-y-1">
              <strong className="block">Papiweb desarrollos informáticos</strong>
              <a className="block" href="tel:1124532418">1124532418</a>
              <a className="block" href="mailto:mgenialive@gmail.com">mgenialive@gmail.com</a>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </motion.div>
  );
}
