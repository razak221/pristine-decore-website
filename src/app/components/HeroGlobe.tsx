import React, { useEffect, useRef, useState } from "react";

// Lazy load the heavy Globe library only when needed
const Globe = React.lazy(() => import("react-globe.gl"));

export function HeroGlobe() {
  const globeEl = useRef<any>();
  const [width, setWidth] = useState(800);
  const [isClient, setIsClient] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setWidth(window.innerWidth > 1024 ? 900 : window.innerWidth > 768 ? 700 : 500);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (globeEl.current && isClient && !isMobile) {
      const controls = globeEl.current.controls() as any;
      if (controls) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.4; // Slower = less CPU
        controls.enableZoom = false;
      }
      globeEl.current.pointOfView({ lat: 12.9716, lng: 77.5946, altitude: 1.8 }, 1000);
    }
  }, [isClient, isMobile]);

  // Don't render on mobile — saves huge CPU/GPU
  if (!isClient || isMobile) return null;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-y-[45%] -translate-x-1/2 md:translate-x-[-15%] opacity-90 pointer-events-none z-0 mix-blend-screen drop-shadow-[0_0_50px_rgba(212,175,55,0.15)]"
    >
      <React.Suspense fallback={null}>
        <Globe
          ref={globeEl}
          width={width}
          height={width}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundColor="rgba(0,0,0,0)"
          showAtmosphere={true}
          atmosphereColor="#d4af37"
          atmosphereAltitude={0.15}
          htmlElementsData={[{ lat: 12.9716, lng: 77.5946 }]}
          htmlElement={() => {
            const el = document.createElement('div');
            el.innerHTML = `
              <div style="background: rgba(212,175,55,0.15); backdrop-filter: blur(8px); border: 1px solid rgba(212,175,55,0.5); padding: 4px 12px; border-radius: 20px; color: #d4af37; font-weight: 600; font-family: 'Outfit', sans-serif; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; transform: translate(-50%, -50%); display: flex; align-items: center; gap: 8px; box-shadow: 0 0 20px rgba(212,175,55,0.4);">
                <span style="width: 8px; height: 8px; background: #d4af37; border-radius: 50%; display: inline-block; box-shadow: 0 0 10px #d4af37;"></span>
                Bangalore
              </div>
            `;
            return el;
          }}
        />
      </React.Suspense>
    </div>
  );
}
