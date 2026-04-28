import { useEffect, useState, Suspense, lazy } from 'react';
import Lenis from 'lenis';
import Preloader from './components/Preloader';
import Header from './components/Header';
import Hero3D from './components/Hero3D';
import VideoScroll from './components/VideoScroll';

// Lazy load heavy components if needed, but for a landing page, better keep them ready
// or use Suspense below

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2500);

    return () => {
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  // Placeholder video URL - user mentioned they will provide one.
  // I'll use a high-quality space video link for now.
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-nebula-in-space-4061-large.mp4";

  return (
    <main className="relative bg-luxury-black">
      <Preloader isLoaded={isLoaded} />
      
      <Header />
      
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Hero3D />
          
          <VideoScroll videoUrl={videoUrl} />
          
          <section className="min-h-screen py-32 px-8 flex items-center justify-center bg-luxury-black">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-24">
                <div className="flex flex-col gap-8">
                    <span className="text-xs uppercase tracking-widest text-white/30">01 / Engineering</span>
                    <h2 className="text-5xl md:text-7xl font-display font-light text-gradient">
                        PRECISION <br /> IN MOTION
                    </h2>
                    <p className="text-lg text-white/60 font-light leading-relaxed">
                        Every pixel, every frame, every transition is meticulously crafted to evoke a sense of absolute perfection. Our engine utilizes advanced shaders and real-time processing to deliver a seamless ocular symphony.
                    </p>
                </div>
                <div className="relative aspect-video glass rounded-2xl overflow-hidden group">
                     {/* Placeholder for tech visual */}
                     <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center">
                        <div className="w-1/2 h-px bg-white/20 group-hover:w-3/4 transition-all duration-700" />
                     </div>
                </div>
            </div>
          </section>

          <footer className="w-full h-48 px-12 pb-12 flex items-end justify-between z-20 bg-luxury-black">
            <div className="flex gap-8">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">Frame Index</span>
                <span className="text-sm font-mono text-white/80">042 // 900</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">Latitude</span>
                <span className="text-sm font-mono text-white/80">45.523° N</span>
              </div>
            </div>

            {/* Scroll Timeline Visualizer */}
            <div className="hidden md:flex flex-1 mx-20 items-center gap-2">
              <div className="h-[2px] bg-white w-1/4"></div>
              <div className="w-3 h-3 rounded-full border border-white bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
              <div className="h-[1px] bg-white/20 flex-1"></div>
            </div>

            <div className="text-right flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white">Unveiling 2025</span>
              <span className="text-[9px] opacity-40 uppercase">Limited Production Serial No. 001-050</span>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
