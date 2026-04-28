import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useScroll, useTransform } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

interface VideoScrollProps {
  videoUrl: string;
}

export default function VideoScroll({ videoUrl }: VideoScrollProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !containerRef.current) return;

    const handleLoadedMetadata = () => {
      setIsVideoReady(true);
      
      // Initialize GSAP scroll trigger for video playback
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5, // Smoothing seeking
          pin: true,
          // invalidateOnRefresh: true,
        },
      });

      // Seeking video
      tl.fromTo(
        video,
        { currentTime: 0 },
        { 
          currentTime: video.duration || 10,
          ease: 'none',
        }
      );
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    // In case it's already loaded
    if (video.readyState >= 1) handleLoadedMetadata();

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [videoUrl]);

  return (
    <section ref={containerRef} id="video-section" className="relative h-[600vh] bg-luxury-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Background Noise/Texture */}
        <div className="absolute inset-0 z-1 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        
        {/* Video layer */}
        <video
          ref={videoRef}
          src={videoUrl}
          playsInline
          muted
          preload="auto"
          className="w-full h-full object-cover opacity-60"
        />
        
        {/* Cinematic Overlays */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/80" />
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_10vw_rgba(0,0,0,0.8)]" />

        {/* Dynamic Text Reveal System */}
        <div className="absolute inset-0 z-20 pointer-events-none">
            <ScrollContent />
        </div>
      </div>
    </section>
  );
}

function ScrollContent() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!container.current) return;

        const steps = container.current.querySelectorAll('.step-content');
        
        steps.forEach((step, i) => {
            gsap.fromTo(step, 
                { opacity: 0, y: 100, filter: 'blur(10px)' },
                { 
                    opacity: 1, 
                    y: 0,
                    filter: 'blur(0px)',
                    scrollTrigger: {
                        trigger: step,
                        containerAnimation: undefined, // because it's sticky
                        start: `top center+=${i * 100}%`, // stagger by mapping to scroll progress
                        end: `top center-=${200 - i * 100}%`,
                        scrub: true,
                        // This logic is simplified for the demo, 
                        // usually we calculate precise offset based on total parent height
                    }
                }
            );
        });

        // Better way: use the overall scrub to reveal parts
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#video-section",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        tl.to(".step-1", { opacity: 1, y: 0, duration: 1 })
          .to(".step-1", { opacity: 0, y: -50, duration: 1 }, "+=0.5")
          .to(".step-2", { opacity: 1, y: 0, duration: 1 }, "-=0.2")
          .to(".step-2", { opacity: 0, y: -50, duration: 1 }, "+=0.5")
          .to(".step-3", { opacity: 1, y: 0, duration: 1 }, "-=0.2");

    }, []);

    return (
        <div ref={container} className="w-full h-full flex items-center justify-center relative">
            <div className="step-1 opacity-0 translate-y-20 absolute flex flex-col items-center text-center gap-4">
                <span className="text-[10px] tracking-[0.6em] text-white/30 uppercase">Sequence 01</span>
                <h2 className="text-4xl md:text-7xl font-display font-light text-glow leading-tight">
                    DIMENSIONAL <br /> <span className="font-bold">DRIFT</span>
                </h2>
            </div>

            <div className="step-2 opacity-0 translate-y-20 absolute flex flex-col items-center text-center gap-4">
                <span className="text-[10px] tracking-[0.6em] text-white/30 uppercase">Sequence 02</span>
                <h2 className="text-4xl md:text-7xl font-display font-light text-glow leading-tight">
                    PHOTONIC <br /> <span className="font-bold">RESONANCE</span>
                </h2>
            </div>

            <div className="step-3 opacity-0 translate-y-20 absolute flex flex-col items-center text-center gap-4">
                <span className="text-[10px] tracking-[0.6em] text-white/30 uppercase">Sequence 03</span>
                <h2 className="text-4xl md:text-7xl font-display font-light text-glow leading-tight">
                    SINGULARITY <br /> <span className="font-bold">ACHIEVED</span>
                </h2>
            </div>
        </div>
    )
}
