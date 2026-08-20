/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LandingView } from "./components/LandingView";
import { MapView } from "./components/MapView";
import { VideoOverlay } from "./components/VideoOverlay";

export default function App() {
  const [view, setView] = useState<"landing" | "map">("landing");
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="w-full h-screen bg-black overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        {view === "landing" && (
          <motion.div key="landing" className="absolute inset-0">
            <LandingView onStart={() => setView("map")} />
          </motion.div>
        )}
        
        {view === "map" && (
          <motion.div key="map" className="absolute inset-0">
            <MapView onPoiClick={() => setShowVideo(true)} showVideo={showVideo} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showVideo && (
          <motion.div key="video" className="fixed inset-0 z-50">
            <VideoOverlay onClose={() => setShowVideo(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 left-0 right-0 z-40 text-center pointer-events-none">
        <span className="text-[10px] md:text-xs text-white/30 tracking-[0.2em] font-light">
          Papiweb desarrollos informáticos
        </span>
      </div>
    </div>
  );
}
