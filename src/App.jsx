import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.glass-panel');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x > 0 && x < rect.width && y > 0 && y < rect.height) {
          card.style.border = `1px solid rgba(176, 38, 255, 0.4)`;
        } else {
          card.style.border = `1px solid rgba(255, 255, 255, 0.08)`;
        }
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="dark text-[#e0e3e5] bg-[#101415] min-h-screen font-body-md overflow-x-hidden">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/10 bg-gradient-to-b from-background to-transparent shadow-[0_0_40px_rgba(176,38,255,0.15)]">
        <div className="flex justify-between items-center px-margin-desktop py-base max-w-container-max mx-auto h-20">
          <div className="font-display-lg text-headline-lg-mobile tracking-tighter text-primary flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
            LaunchPad
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-primary font-bold border-b-2 border-primary pb-1 font-body-md text-body-md" href="#">Missions</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Technology</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Fleet</a>
            <a className="text-on-surface-variant hover:text-primary transition-colors font-body-md text-body-md" href="#">Pricing</a>
          </div>
          <button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-xl font-bold active:scale-95 transition-all neon-glow-purple hover:bg-opacity-90">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-container/20 blur-[120px] rounded-full orb-animation"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-container/10 blur-[150px] rounded-full orb-animation" style={{ animationDelay: '-3s' }}></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-gutter items-center">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed">Next Generation Aerospace</span>
            </div>
            <h1 className="font-display-lg text-display-lg-mobile lg:text-display-lg text-white mb-6 leading-tight">
              Launching the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary-container">Future of Space</span> Tech
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
              Command every aspect of your orbital enterprise with our end-to-end mission control platform. Precision telemetry, automated logistics, and global satellite networking.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-primary-container text-on-primary-container rounded-xl font-bold text-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-all neon-glow-purple group">
                Get Started
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button className="px-8 py-4 bg-white/5 backdrop-blur-md text-white border border-white/10 rounded-xl font-bold text-lg flex items-center gap-2 hover:bg-white/10 active:scale-95 transition-all">
                <span className="material-symbols-outlined">play_circle</span>
                Watch Demo
              </button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="glass-panel p-4 rounded-3xl relative overflow-hidden">
              <div className="scanline"></div>
              <img alt="Satellite View" className="rounded-2xl w-full aspect-square object-cover opacity-80 mix-blend-lighten" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmDWR5Ac62QcXi6Iqk5WoobD_E9Xu3p2tJaa_xjzOIqjXbCU7KJCLEdPBAEihipELA4o8XDtVjaDLVxQwBm0DpzgMYVHv7psM8yvCmFfaJ1pNrYniKrWFVfvCm_K6ogK9eQqXLgTXxkwF3FaTeebQl_IViynFUmqNQli-M0rD_hLwrd-Zl52FKH0NtDhBfQg9fSXgovKPlIt5iUmZg6RzZR5ZmYgeFQnF_R4v2vR10GIXurz_8Di3AaAbDoK9UKH7vx9R6wuWYIqU" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="font-label-sm text-label-sm text-secondary">TELEMETRY_LINK_04</span>
                    <span className="font-label-sm text-label-sm text-primary">STABLE</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-primary-container h-full w-2/3"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="text-[10px] text-white/40 uppercase">Altitude: 408km</div>
                    <div className="text-[10px] text-white/40 uppercase">Velocity: 7.6km/s</div>
                    <div className="text-[10px] text-white/40 uppercase">Fuel: 92.4%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-white mb-4">Mastering the Orbit</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Our modular infrastructure provides the technical backbone for modern space operations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Feature 1 */}
          <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-secondary-container group hover:translate-y-[-8px] transition-all duration-300">
            <div className="w-14 h-14 bg-primary-container/20 rounded-2xl flex items-center justify-center mb-8 neon-glow-purple">
              <span className="material-symbols-outlined text-primary-container text-3xl">satellite_alt</span>
            </div>
            <h3 className="font-headline-lg-mobile text-white mb-4">Satellite Deployment</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Precision insertion into any orbital plane. Our automated deployment sequencing ensures zero-fault release and immediate telemetry lock.
            </p>
            <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-primary-container font-label-sm text-label-sm uppercase">Learn More</span>
              <span className="material-symbols-outlined text-primary-container">trending_flat</span>
            </div>
          </div>
          {/* Feature 2 */}
          <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-primary-container group hover:translate-y-[-8px] transition-all duration-300">
            <div className="w-14 h-14 bg-primary-container/20 rounded-2xl flex items-center justify-center mb-8 neon-glow-purple">
              <span className="material-symbols-outlined text-primary-container text-3xl">hub</span>
            </div>
            <h3 className="font-headline-lg-mobile text-white mb-4">Orbital Logistics</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Intelligent resource allocation and maneuvering. Optimize fuel consumption and maximize mission lifespan with AI-driven pathfinding.
            </p>
            <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-primary-container font-label-sm text-label-sm uppercase">Learn More</span>
              <span className="material-symbols-outlined text-primary-container">trending_flat</span>
            </div>
          </div>
          {/* Feature 3 */}
          <div className="glass-panel p-8 rounded-3xl border-t-2 border-t-secondary-container group hover:translate-y-[-8px] transition-all duration-300">
            <div className="w-14 h-14 bg-primary-container/20 rounded-2xl flex items-center justify-center mb-8 neon-glow-purple">
              <span className="material-symbols-outlined text-primary-container text-3xl">public</span>
            </div>
            <h3 className="font-headline-lg-mobile text-white mb-4">Deep Space Networking</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
              Ultra-low latency communication relays across the solar system. High-bandwidth laser data links for 4K video and massive data transfers.
            </p>
            <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
              <span className="text-primary-container font-label-sm text-label-sm uppercase">Learn More</span>
              <span className="material-symbols-outlined text-primary-container">trending_flat</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-section-gap px-margin-desktop bg-surface-container-lowest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-container/5 to-transparent"></div>
        <div className="relative z-10 max-w-container-max mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-headline-lg text-headline-lg-mobile lg:text-headline-lg text-white mb-4">Mission Plans</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Scaled for startups, explorers, and galactic conglomerates.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
            {/* Plan 1 */}
            <div className="glass-panel p-10 rounded-3xl flex flex-col border border-white/10">
              <span className="font-label-sm text-label-sm text-secondary uppercase mb-2">Beta Exploration</span>
              <h3 className="font-headline-lg-mobile text-white mb-4">Explorer</h3>
              <div className="text-4xl font-bold text-white mb-8">$1,499<span className="text-lg font-normal text-on-surface-variant">/mission</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> 1 CubeSat Deployment</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Basic Telemetry</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Shared Radio Link</li>
                <li className="flex items-center gap-3 text-white/30"><span className="material-symbols-outlined text-sm">cancel</span> High-Bandwidth Laser</li>
              </ul>
              <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5 transition-all">Select Plan</button>
            </div>
            {/* Plan 2 (Featured) */}
            <div className="glass-panel p-10 rounded-3xl flex flex-col border-2 border-primary-container relative scale-105 shadow-[0_0_50px_rgba(176,38,255,0.2)] bg-surface-container-low">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Most Deployed</div>
              <span className="font-label-sm text-label-sm text-primary uppercase mb-2">Operational Fleet</span>
              <h3 className="font-headline-lg-mobile text-white mb-4">Commander</h3>
              <div className="text-4xl font-bold text-white mb-8">$5,999<span className="text-lg font-normal text-on-surface-variant">/mission</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> 5 Concurrent Deployments</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> 24/7 AI-Pathfinding</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Dedicated Laser Link</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Priority Ground Control</li>
              </ul>
              <button className="w-full py-4 rounded-xl bg-primary-container text-on-primary-container font-bold neon-glow-purple hover:scale-105 active:scale-95 transition-all">Select Plan</button>
            </div>
            {/* Plan 3 */}
            <div className="glass-panel p-10 rounded-3xl flex flex-col border border-white/10">
              <span className="font-label-sm text-label-sm text-secondary uppercase mb-2">Infinite Scope</span>
              <h3 className="font-headline-lg-mobile text-white mb-4">Enterprise</h3>
              <div className="text-4xl font-bold text-white mb-8">Custom<span className="text-lg font-normal text-on-surface-variant">/annual</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Unlimited Fleet Size</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> White-label Ground Ops</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Custom Hardware Integration</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> On-site Mission Planners</li>
              </ul>
              <button className="w-full py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5 transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-section-gap px-margin-desktop relative overflow-hidden">
        <div className="max-w-container-max mx-auto text-center relative z-10">
          <div className="glass-panel p-16 rounded-[40px] border-primary-container/20">
            <h2 className="font-display-lg text-display-lg-mobile lg:text-headline-lg text-white mb-8">Join the Next Frontier</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
              The stars are no longer the limit. Start building your orbital future with LaunchPad today. No hardware required.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="px-10 py-5 bg-primary-container text-on-primary-container rounded-2xl font-bold text-xl neon-glow-purple hover:scale-105 active:scale-95 transition-all">
                Initiate Mission
              </button>
              <button className="px-10 py-5 bg-transparent border border-white/20 text-white rounded-2xl font-bold text-xl hover:bg-white/5 transition-all">
                Talk to an Engineer
              </button>
            </div>
          </div>
        </div>
        {/* Decorative bg */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-container/5 blur-[120px] rounded-full -z-10"></div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest w-full py-section-gap border-t border-outline-variant/30">
        <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-gutter max-w-container-max mx-auto">
          <div className="flex flex-col gap-4">
            <div className="font-display-lg text-headline-lg-mobile text-primary tracking-tighter">LaunchPad</div>
            <p className="text-on-surface-variant font-body-md text-body-md max-w-xs">Elevating humanity through accessible, high-performance aerospace infrastructure.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors font-body-md text-body-md hover:translate-y-[-2px] transition-transform" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors font-body-md text-body-md hover:translate-y-[-2px] transition-transform" href="#">Terms of Service</a>
            <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors font-body-md text-body-md hover:translate-y-[-2px] transition-transform" href="#">Mission Control</a>
            <a className="text-on-surface-variant hover:text-secondary-fixed transition-colors font-body-md text-body-md hover:translate-y-[-2px] transition-transform" href="#">Contact</a>
          </div>
          <div className="text-on-surface-variant font-body-md text-body-md text-center md:text-right">
            © 2024 LaunchPad Aerospace. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
