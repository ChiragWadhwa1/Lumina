import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [intensity, setIntensity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = 600; // Distance to full brightness
      // Calculate 0.0 to 1.0 based on scroll
      const val = Math.min(Math.max(scrollY / maxScroll, 0), 1);
      setIntensity(val);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[150vh] bg-[#050507]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
         
         {/* Background Ambient Glow (Subtle) */}
         <div className="absolute inset-0 bg-gradient-to-b from-gray-900/20 to-black pointer-events-none" />

         {/* Text Fade Out on Scroll */}
         <div 
            className="absolute top-16 md:top-24 z-30 text-center transition-all duration-500 ease-out"
            style={{ 
                opacity: 1 - intensity * 1.5,
                transform: `translateY(${-intensity * 50}px)`
            }}
         >
            <h1 className="text-5xl md:text-8xl font-bold text-white mb-2 tracking-tight">Lumina.</h1>
            <p className="text-gray-400 text-lg md:text-xl font-light tracking-wide">Titanium. So strong. So light.</p>
         </div>

         {/* Scene Container */}
         <div className="relative w-full max-w-7xl h-[60vh] md:h-[80vh] flex items-center justify-center perspective-1000 mt-10 md:mt-0">
            
            {/* Composition Wrapper */}
            <div className="relative flex items-center justify-center w-full h-full transition-transform duration-700 ease-out"
                 style={{ transform: `scale(${1 + intensity * 0.05})` }}
            >
                
                {/* iPhone Front View (Added based on request) */}
                <div 
                    className="absolute left-[-20px] md:left-[15%] top-[10%] w-[260px] md:w-[380px] z-10 transition-all duration-500 ease-out"
                    style={{ 
                        transform: `translateX(${-intensity * 30}px) rotateY(15deg) translateZ(-50px)`,
                        filter: `brightness(${0.3 + intensity * 0.7})`, // Starts dark, gets lit by flash
                        opacity: 1
                    }}
                >
                    <img 
                        src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-natural-titanium-select-202309?wid=5120&hei=2880&fmt=p-jpg&qlt=80"
                        alt="iPhone 15 Pro Front"
                        className="w-full h-auto object-contain drop-shadow-2xl"
                    />
                </div>

                {/* iPhone Back View (Main Subject with Flash) */}
                <div className="relative z-20 w-[280px] md:w-[400px] transition-transform duration-700 ease-out ml-10 md:ml-32"
                >
                    {/* iPhone Back Image */}
                    <img 
                        src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-natural-titanium-select-202309_AV2?wid=5120&hei=2880&fmt=p-jpg&qlt=80"
                        alt="iPhone 15 Pro Back"
                        className="w-full h-auto object-contain drop-shadow-2xl"
                    />
                    
                    {/* Flashlight Source */}
                    <div 
                        className="absolute top-[17%] left-[23%] w-3 h-3 md:w-4 md:h-4 rounded-full bg-white blur-[1px] transition-opacity duration-100"
                        style={{ 
                            opacity: intensity > 0.1 ? Math.min(intensity * 1.5, 1) : 0,
                            boxShadow: `0 0 ${30 * intensity}px ${15 * intensity}px rgba(255, 255, 255, 0.9)`
                        }}
                    ></div>
                    
                    {/* Flashlight Beam (Volumetric Cone) */}
                    <div 
                        className="absolute top-[17%] left-[23%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[1000px] md:h-[1000px] rounded-full pointer-events-none transition-opacity duration-75"
                        style={{ 
                            background: `radial-gradient(circle at center, rgba(255,255,255,${0.5 * intensity}) 0%, rgba(200,220,255,${0.08 * intensity}) 25%, transparent 60%)`,
                            mixBlendMode: 'overlay',
                            opacity: intensity,
                            zIndex: 50
                        }}
                    ></div>
                </div>

                {/* AirPods (Illuminated Subject) */}
                <div className="absolute right-[5%] bottom-[15%] md:right-[20%] md:bottom-[5%] w-[160px] md:w-[220px] z-30 transition-all duration-300">
                     <img 
                        src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MTJV3?wid=1144&hei=1144&fmt=jpeg&qlt=90&.v=1694014871985" 
                        alt="AirPods Pro"
                        className="w-full h-auto object-contain drop-shadow-2xl transform -rotate-12"
                        style={{ 
                            // Start dark/shadowed, become bright/clear
                            filter: `brightness(${0.2 + (intensity * 0.8)}) contrast(${1 + intensity * 0.1}) drop-shadow(0 20px 30px rgba(0,0,0,${0.5 + intensity * 0.5}))`,
                            transform: `translateY(${30 * (1 - intensity)}px) rotate(-12deg)`
                        }}
                     />
                </div>
            </div>

         </div>
         
         {/* Flashlight Text Label that appears when lit */}
         <div 
            className="absolute bottom-10 md:bottom-20 text-white/80 text-xs md:text-sm font-mono tracking-[0.2em] uppercase transition-all duration-500 delay-100"
            style={{ 
                opacity: intensity > 0.8 ? 1 : 0,
                transform: `translateY(${intensity > 0.8 ? 0 : 20}px)`
            }}
         >
            Adaptive True Tone Flash
         </div>
      </div>
    </section>
  );
};

export default Hero;