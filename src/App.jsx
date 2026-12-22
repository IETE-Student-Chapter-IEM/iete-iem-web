import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import ScrollManager from "./components/layout/ScrollManager";
import ScrollProgress from "./components/layout/ScrollProgress";
import HomePage from "./pages/HomePage";

const JoinUs = lazy(() => import("./pages/JoinUs"));

const PAGE_TRANSITION = {
  duration: 0.24,
  ease: [0.22, 1, 0.36, 1],
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={PAGE_TRANSITION}
      >
        <Suspense fallback={<div className="min-h-screen bg-paper" />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/join-us" element={<JoinUs />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        <Navbar />
        <ScrollManager />
        <AnimatedRoutes />
      </MotionConfig>
    </BrowserRouter>
  );
}
