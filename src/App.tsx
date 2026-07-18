import { useState } from 'react';
import { Menu, Play, X, Wind, Shield } from 'lucide-react';
import { BackgroundVideo } from './components/BackgroundVideo';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black font-sans text-white overflow-x-hidden relative">
      <BackgroundVideo 
        src="https://website-assets-precious-ogungbile.s3.eu-north-1.amazonaws.com/Beautiful_let_the_transition.mp4" 
      />
      
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
        <div className="flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 256 256" fill="none">
            <path d="M 256 64 L 256 128 L 192.5 128 L 160 95 L 128 64 L 96 95 L 63.5 128 L 64 128 L 128 192 L 128 256 L 64.5 256 L 32 223 L 0 192 L 0 64 L 64 0 L 192 0 Z M 256 192 L 256 256 L 192.5 256 L 128 192 L 128 128 L 192 128 Z" fill="#ffffff" />
          </svg>
        </div>

        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md rounded-full px-2 py-1.5 items-center gap-1 border border-white/20">
          <button className="bg-white text-gray-900 text-sm font-medium px-4 py-1.5 rounded-full">Aircraft</button>
          <button className="text-gray-200 text-sm font-medium px-4 py-1.5 rounded-full hover:text-white transition-colors">Heritage</button>
          <button className="text-gray-200 text-sm font-medium px-4 py-1.5 rounded-full hover:text-white transition-colors">Technology</button>
          <button className="text-gray-200 text-sm font-medium px-4 py-1.5 rounded-full hover:text-white transition-colors">Services</button>
          <button className="text-gray-200 text-sm font-medium px-4 py-1.5 rounded-full hover:text-white transition-colors">Contact</button>
        </div>

        <button className="hidden md:flex bg-white text-gray-900 text-sm font-medium px-5 py-2 rounded-full items-center gap-2 hover:bg-gray-200 transition-colors">
          <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
          Book Charter
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white p-1 z-50 relative">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-xl pt-20 pb-6 px-5 shadow-lg flex flex-col gap-1 md:hidden border-b border-white/10">
          {['Aircraft', 'Heritage', 'Technology', 'Services', 'Contact'].map((item) => (
            <button key={item} className="text-gray-200 text-base font-medium py-3 border-b border-white/10 text-left hover:text-white transition-colors">
              {item}
            </button>
          ))}
          <button className="mt-4 bg-white text-gray-900 text-sm font-medium px-5 py-3 rounded-full flex items-center gap-2 justify-center hover:bg-gray-200 transition-colors">
            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
            Book Charter
          </button>
        </div>
      )}

      <div 
        id="scroll-container" 
        className="h-screen w-full overflow-y-auto snap-y snap-mandatory scroll-smooth relative z-10"
        style={{ 
          maskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 100%)', 
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 50%, transparent 100%)' 
        }}
      >
        <div id="scroll-content" className="flex flex-col">
          <section className="snap-start relative w-full h-screen flex items-start justify-center pt-32 sm:pt-40 md:pt-48 z-10">
            <div className="flex flex-col items-center text-center px-5 max-w-2xl">
              <p className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-gray-300 uppercase mb-3 sm:mb-4">
                Bluehorn Aviation
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-6 sm:mb-8 tracking-tight drop-shadow-lg">
                Elevating the Future<br />of Flight.
              </h1>
              <div className="flex items-center gap-3 sm:gap-4 justify-center">
                <button className="bg-white text-gray-900 text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-200 transition-colors">
                  Explore Fleet
                </button>
                <button className="flex items-center gap-2 text-white text-sm font-medium hover:text-gray-300 transition-colors px-4 py-2.5 bg-black/20 backdrop-blur-md rounded-full border border-white/20">
                  <Play className="fill-white text-white" size={14} />
                  View Showcase
                </button>
              </div>
            </div>
          </section>

          {/* About Us Section */}
          <section className="snap-start relative w-full min-h-screen flex flex-col justify-center py-24 md:py-32 px-5 sm:px-8 md:px-12 lg:px-24 max-w-7xl mx-auto z-10">
            <div className="flex flex-col items-start text-left max-w-3xl">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-gray-300 uppercase mb-4">Our Heritage</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 tracking-tight drop-shadow-md">
                Redefining the boundaries of aerospace engineering.
              </h2>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-8 drop-shadow">
                We started with a simple vision: to make private aviation more efficient, accessible, and breathtaking. Our aerospace team has spent over a decade perfecting aerodynamic performance that fits your demanding lifestyle.
              </p>
              <button className="text-white font-medium border-b border-white pb-1 hover:text-gray-300 hover:border-gray-300 transition-colors">
                Read our full story
              </button>
            </div>
          </section>

          {/* Features Section */}
          <section className="snap-start relative w-full min-h-screen flex flex-col justify-center py-24 md:py-32 px-5 sm:px-8 md:px-12 lg:px-24 z-10">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-gray-300 uppercase mb-4">Aviation Technology</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6 max-w-2xl tracking-tight drop-shadow-md">
                Precision. Performance. Reliability.
              </h2>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-16 max-w-2xl drop-shadow">
                Every component has been engineered from the ground up to provide maximum aerodynamic efficiency with uncompromising safety. It's engineering that elevates you.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full text-left">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-3xl flex flex-col justify-between h-auto md:h-[400px]">
                  <div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-8 border border-white/30">
                      <Wind className="text-white" size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight drop-shadow-md">Advanced Aerodynamics</h3>
                    <p className="text-gray-200 text-lg leading-relaxed drop-shadow">Optimized airframe design reduces drag coefficient, significantly improving fuel efficiency and cruising speed across all altitudes.</p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 md:p-12 rounded-3xl flex flex-col justify-between h-auto md:h-[400px]">
                  <div>
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-8 border border-white/30">
                      <Shield className="text-white" size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight drop-shadow-md">Next-Gen Propulsion</h3>
                    <p className="text-gray-200 text-lg leading-relaxed drop-shadow">State-of-the-art turbine systems deliver unmatched thrust-to-weight ratios while minimizing environmental impact and acoustic footprint.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="snap-start relative w-full min-h-screen flex flex-col justify-center py-24 md:py-32 px-5 sm:px-8 md:px-12 lg:px-24 max-w-7xl mx-auto z-10">
            <div className="flex flex-col md:flex-row gap-8 md:gap-24 mb-16">
              <div className="md:w-1/2">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight drop-shadow-md">
                  By the numbers.
                </h2>
              </div>
              <div className="md:w-1/2 flex items-end">
                <p className="text-gray-200 text-base md:text-lg leading-relaxed drop-shadow">
                  Our commitment to quality isn't just a promise, it's measured. From rigorous lab testing to real-world deployment, the results speak for themselves.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-4 border-t border-b border-white/20 py-16 mb-16">
              <div className="flex flex-col">
                <span className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter drop-shadow-md">99.9<span className="text-3xl text-gray-400">%</span></span>
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest mt-2 drop-shadow">Reliability</span>
              </div>
              <div className="flex flex-col">
                <span className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter drop-shadow-md">0.8<span className="text-3xl text-gray-400">M</span></span>
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest mt-2 drop-shadow">Cruising Mach</span>
              </div>
              <div className="flex flex-col">
                <span className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter drop-shadow-md">4K<span className="text-3xl text-gray-400">nm</span></span>
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest mt-2 drop-shadow">Max Range</span>
              </div>
              <div className="flex flex-col">
                <span className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter drop-shadow-md">15<span className="text-3xl text-gray-400">yr</span></span>
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest mt-2 drop-shadow">Excellence</span>
              </div>
              <div className="flex flex-col">
                <span className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter drop-shadow-md">∞</span>
                <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest mt-2 drop-shadow">Horizons</span>
              </div>
            </div>

            <div className="text-center flex flex-col items-center">
              <p className="text-xs font-medium tracking-wide text-gray-400 uppercase mb-8 drop-shadow">Certified by global aviation authorities</p>
              <div className="flex flex-wrap gap-8 md:gap-16 items-center justify-center opacity-70">
                <span className="font-bold tracking-widest text-xl text-white">FAA</span>
                <span className="font-serif italic text-xl text-white">EASA</span>
                <span className="font-mono text-xl text-white">ICAO</span>
                <span className="font-semibold text-xl tracking-tight text-white">AERO<span className="font-light">CERT</span></span>
              </div>
            </div>
          </section>
          
          {/* Spacer section to allow the last content section to scroll into the solid part of the mask */}
          <div className="snap-start h-[50vh] w-full shrink-0"></div>
        </div>
      </div>
    </div>
  );
}
