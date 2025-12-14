'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial } from '@react-three/drei';
import {
  Moon, Sun, Music, Menu, X, ArrowRight, Play, Calendar, Wifi,
  Coffee, Star, Leaf, Droplet, Thermometer
} from 'lucide-react';
import * as THREE from 'three';

// --- Types & Interfaces ---

type Mode = 'day' | 'night';

interface TeaRecipe {
  id: number;
  name: string;
  category: 'Focus' | 'Calm' | 'Restore' | 'Savor';
  parts: string[];
  desc: string;
}

interface Theme {
  bg: string;
  text: string;
  accent: string;
  nav: string;
  border: string;
}

interface LogoMarkProps {
  color?: string;
  className?: string;
}

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'ghost' | 'active';
  onClick?: () => void;
  className?: string;
}

interface FeatureCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  mode: Mode;
}

interface TeaMenuProps {
  mode: Mode;
  theme: Theme;
}

interface KineticSculptureProps {
  mode: Mode;
}

interface ExperienceSceneProps {
  mode: Mode;
}

// --- Tea Data ---
const teaRecipes: TeaRecipe[] = [
  // Green Tea (Focus)
  { id: 1, name: "Citrus Zen", category: "Focus", parts: ["2 parts Green Tea", "1 part Aloysia", "1 part Lemongrass"], desc: "A classic morning lifter. Cuts grassiness with zest." },
  { id: 2, name: "Purple Haze", category: "Focus", parts: ["3 parts Green Tea", "1 part Aloysia", "Tiny pinch Lavender"], desc: "Sophisticated and aromatic. Use lavender sparingly." },
  { id: 3, name: "Sweet Spice", category: "Focus", parts: ["3 parts Green Tea", "1 petal Star Anise", "1 pinch Licorice"], desc: "Warming natural sweetness without sugar." },
  { id: 4, name: "Brain Fog Clearer", category: "Focus", parts: ["3 parts Green Tea", "1 part Sage", "1 part Aloysia"], desc: "Sage is traditionally used for memory and clarity." },

  // Bedtime (Calm)
  { id: 5, name: "Deep Sleep", category: "Calm", parts: ["3 parts Chamomile", "1 part Aloysia", "Tiny pinch Lavender"], desc: "The ultimate relaxation trio." },
  { id: 6, name: "Sweet Dreams", category: "Calm", parts: ["2 parts Chamomile", "1 part Licorice", "1 part Lemongrass"], desc: "Dessert-like and coating for the throat." },
  { id: 7, name: "Evening Garden", category: "Calm", parts: ["2 parts Chamomile", "1 part Rose Hips", "1 part Aloysia"], desc: "Gentle floral mix, not too perfumey." },

  // Medicinal (Restore)
  { id: 8, name: "Singer’s Rescue", category: "Restore", parts: ["1 part Sage", "1 part Thyme", "1 part Licorice"], desc: "Savory throat coat. Antiseptic and soothing." },
  { id: 9, name: "Immunity Boost", category: "Restore", parts: ["2 parts Rose Hips", "1 part Thyme", "1 part Lemongrass"], desc: "High Vitamin C met with antimicrobial thyme." },
  { id: 10, name: "Digestive Aid", category: "Restore", parts: ["1 part Star Anise", "2 parts Lemongrass", "1 part Aloysia"], desc: "Settles the stomach after a heavy meal." },

  // Flavor (Savor)
  { id: 11, name: "Triple Citrus", category: "Savor", parts: ["2 parts Aloysia", "2 parts Lemongrass", "1 part Rose Hips"], desc: "Caffeine-free zest. Tart and refreshing." },
  { id: 12, name: "Licorice Whip", category: "Savor", parts: ["2 parts Licorice", "2 parts Aloysia", "1 petal Star Anise"], desc: "For the sweet tooth. Very rich." },
  { id: 13, name: "Provencal", category: "Savor", parts: ["1 part Lavender", "1 part Thyme", "1 part Rose Hips"], desc: "Savory, floral, and reminiscent of the countryside." },
];

// --- Brand Assets ---

const LogoMark: React.FC<LogoMarkProps> = ({ color = "currentColor", className = "" }) => (
  <svg viewBox="0 0 50 50" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 10 V40 H35" stroke={color} strokeWidth="2" strokeLinecap="square" />
  </svg>
);

// --- 3D Components ---

function KineticSculpture({ mode }: KineticSculptureProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.1;
    meshRef.current.rotation.y = t * 0.15;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={mode === 'day' ? "#e5e5e0" : "#1a1a1a"}
          roughness={0.2}
          metalness={mode === 'day' ? 0.1 : 0.8}
          distort={0.3}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

function ExperienceScene({ mode }: ExperienceSceneProps) {
  return (
    <div className="absolute inset-0 z-0 opacity-40 pointer-events-none transition-opacity duration-1000">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={mode === 'day' ? 0.8 : 0.2} />
        <pointLight position={[10, 10, 10]} intensity={1} color={mode === 'day' ? "#fff" : "#d4af37"} />
        <KineticSculpture mode={mode} />
        <Environment preset={mode === 'day' ? "studio" : "city"} />
      </Canvas>
    </div>
  );
}

// --- UI Components ---

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', onClick, className = "" }) => {
  const baseStyle = "px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm tracking-wide";
  const variants = {
    primary: "bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200",
    outline: "border border-current hover:bg-black/5 dark:hover:bg-white/10",
    ghost: "hover:bg-black/5 dark:hover:bg-white/10",
    active: "bg-stone-500 text-white"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, desc, mode }) => (
  <div className={`p-8 rounded-2xl backdrop-blur-md transition-all duration-500 border ${mode === 'day'
    ? 'bg-white/40 border-stone-200 hover:bg-white/60'
    : 'bg-black/40 border-white/10 hover:bg-white/5'
    }`}>
    <Icon className="w-6 h-6 mb-4 opacity-70" />
    <h3 className="text-lg font-serif mb-2 tracking-wide">{title}</h3>
    <p className="text-sm opacity-60 leading-relaxed">{desc}</p>
  </div>
);

// --- Tea Menu Component ---
const TeaMenu: React.FC<TeaMenuProps> = ({ mode, theme }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Focus', 'Calm', 'Restore', 'Savor'];

  const filteredTeas = filter === 'All'
    ? teaRecipes
    : teaRecipes.filter(t => t.category === filter);

  return (
    <section id="tea-bar" className={`py-24 relative z-10 ${mode === 'day' ? 'bg-[#f0f0eb]' : 'bg-[#0f0f0f]'} transition-colors duration-1000`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <span className={`text-xs uppercase tracking-[0.3em] ${theme.accent} block mb-4`}>The Apothecary</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Alchemist's Shelf</h2>
          <p className="max-w-xl opacity-70 leading-relaxed mb-8">
            Our curated library of blends. Ratios designed for the individual infuser.
            Complimentary for all members.
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest border transition-all ${filter === cat
                  ? (mode === 'day' ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-black border-white')
                  : (mode === 'day' ? 'border-stone-300 hover:border-stone-800' : 'border-white/20 hover:border-white')
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeas.map((tea) => (
            <div key={tea.id} className={`p-6 rounded-xl border transition-all duration-300 group ${mode === 'day'
              ? 'bg-white border-stone-200 hover:border-stone-400 hover:shadow-lg hover:shadow-stone-200/50'
              : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10'
              }`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-serif">{tea.name}</h3>
                <Leaf size={16} className={`opacity-40 ${tea.parts[0].includes("Green Tea") ? "text-green-500" : "text-stone-500"}`} />
              </div>
              <ul className="text-sm opacity-80 space-y-2 mb-6 font-medium">
                {tea.parts.map((part, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-current opacity-40"></span>
                    {part}
                  </li>
                ))}
              </ul>
              <p className="text-xs opacity-60 italic border-t pt-4 border-current border-opacity-10">
                "{tea.desc}"
              </p>
            </div>
          ))}
        </div>

        {/* Brewing Guide Footer */}
        <div className={`mt-12 p-6 rounded-xl flex flex-col md:flex-row gap-6 items-start md:items-center text-sm ${mode === 'day' ? 'bg-stone-200/50' : 'bg-white/5'
          }`}>
          <div className="flex items-center gap-3">
            <Thermometer className="opacity-50" size={20} />
            <div>
              <span className="block font-bold uppercase text-xs tracking-wider mb-1">Temperature</span>
              <span className="opacity-70">Green Tea: 80°C (Not boiling) <br /> Herbals: 100°C</span>
            </div>
          </div>
          <div className="w-px h-8 bg-current opacity-10 hidden md:block"></div>
          <div className="flex items-center gap-3">
            <Droplet className="opacity-50" size={20} />
            <div>
              <span className="block font-bold uppercase text-xs tracking-wider mb-1">Small Infuser Tip</span>
              <span className="opacity-70">Don't overstuff. Use max 1.5 tsp. Crush Star Anise & Rose Hips.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main Page Component ---

export default function LeganiApp() {
  const [mode, setMode] = useState<Mode>('day');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  // Handle Scroll for Navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Theme Classes
  const theme: Theme = {
    bg: mode === 'day' ? 'bg-[#f5f5f0]' : 'bg-[#0a0a0a]',
    text: mode === 'day' ? 'text-[#1c1c1c]' : 'text-[#e5e5e5]',
    accent: mode === 'day' ? 'text-stone-500' : 'text-stone-400',
    nav: mode === 'day' ? 'bg-[#f5f5f0]/80' : 'bg-[#0a0a0a]/80',
    border: mode === 'day' ? 'border-stone-200' : 'border-white/10'
  };

  const toggleMode = () => setMode(prev => prev === 'day' ? 'night' : 'day');

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${theme.bg} ${theme.text} font-sans selection:bg-stone-500 selection:text-white overflow-x-hidden`}>

      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <ExperienceScene mode={mode} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-500 ${scrolled ? theme.nav + ' ' + theme.border : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer z-50">
            <span className={`font-serif tracking-[0.2em] text-lg transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>LEGANI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium">
            <a href="#space" className="hover:opacity-50 transition-opacity">The Space</a>
            <a href="#tea-bar" className="hover:opacity-50 transition-opacity">Tea Bar</a>
            <a href="#events" className="hover:opacity-50 transition-opacity">Calendar</a>
            <a href="#membership" className="hover:opacity-50 transition-opacity">Membership</a>
            <button onClick={toggleMode} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              {mode === 'day' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Button variant="primary">Book Now</Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4 z-50">
            <button onClick={toggleMode}>
              {mode === 'day' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className={`fixed inset-0 z-40 bg-black/95 text-white flex flex-col items-center justify-center gap-8 text-2xl font-serif md:hidden`}>
          <a href="#space" onClick={() => setMenuOpen(false)}>The Space</a>
          <a href="#tea-bar" onClick={() => setMenuOpen(false)}>Tea Menu</a>
          <a href="#events" onClick={() => setMenuOpen(false)}>Calendar</a>
          <a href="#membership" onClick={() => setMenuOpen(false)}>Membership</a>
        </div>
      )}

      {/* Hero Section */}
      <main className="relative z-10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 min-h-[70vh] flex flex-col justify-center">

          <div className="max-w-4xl transition-all duration-1000">
            <p className={`text-sm md:text-base uppercase tracking-[0.3em] mb-6 ${theme.accent}`}>
              {mode === 'day' ? 'Jerusalem • Est. 2025' : 'Culture • Music • Soul'}
            </p>
            <h1 className="text-5xl md:text-8xl font-serif font-light leading-[0.95] mb-8">
              {mode === 'day' ? (
                <>
                  Focus in <br />
                  <span className="italic opacity-60">Silence.</span>
                </>
              ) : (
                <>
                  Connect in <br />
                  <span className="italic opacity-60">Rhythm.</span>
                </>
              )}
            </h1>
            <p className="max-w-xl text-lg md:text-xl opacity-70 leading-relaxed font-light mb-10">
              {mode === 'day'
                ? "A curated workspace carved from Jerusalem stone. Designed for deep work, minimalist aesthetics, and the creators of tomorrow."
                : "When the sun sets, the screens turn off. Experience high-fidelity audio, curated cuisine, and a community rooted in tradition."}
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Button variant="primary">
                {mode === 'day' ? 'View Day Passes' : 'Upcoming Events'}
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Play size={14} className="fill-current" />
                {mode === 'day' ? 'Listen: Focus Mix' : 'Listen: Live Set'}
              </Button>
            </div>
          </div>

        </div>
      </main>

      {/* Philosophy Section */}
      <section className={`py-24 border-t ${theme.border} relative z-10 backdrop-blur-sm`}>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6">The Japanese Garden Theory</h2>
            <p className="opacity-70 leading-relaxed mb-6">
              We reject excess. True luxury is defined by what is removed, not what is added.
              Legani merges the warmth of authentic Jerusalem architecture with a raw,
              minimalist design philosophy.
            </p>
            <p className="opacity-70 leading-relaxed">
              It is a space that breathes. Whether you are coding the next breakthrough or
              listening to a Kumzitz band, the environment adapts to elevate the experience.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className={`aspect-square rounded-2xl ${mode === 'day' ? 'bg-stone-200' : 'bg-white/10'} flex items-center justify-center`}>
              <div className="w-16 h-16 border border-current opacity-20 rotate-45"></div>
            </div>
            <div className={`aspect-square rounded-2xl ${mode === 'day' ? 'bg-stone-300' : 'bg-white/5'} translate-y-8 flex items-center justify-center`}>
              <div className="w-16 h-16 rounded-full border border-current opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Offerings Grid */}
      <section id="space" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="text-4xl md:text-5xl font-serif">
              One Space. <br /> Two Rhythms.
            </h2>
            <div className="flex gap-4">
              <span className={`px-4 py-1 rounded-full text-xs uppercase tracking-widest border ${mode === 'day' ? 'bg-black text-white border-black' : 'border-white/20'}`}>09:00 - 18:00</span>
              <span className={`px-4 py-1 rounded-full text-xs uppercase tracking-widest border ${mode === 'night' ? 'bg-white text-black border-white' : 'border-stone-300'}`}>19:00 - 23:00</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mode === 'day' ? (
              <>
                <FeatureCard
                  mode={mode}
                  icon={Wifi}
                  title="Tech-Enabled Focus"
                  desc="Enterprise-grade connectivity and app-based access in a distraction-free environment."
                />
                <FeatureCard
                  mode={mode}
                  icon={Coffee}
                  title="Global Tea Bar"
                  desc="A curated library of loose-leaf teas sourced globally, complimentary for members."
                />
                <FeatureCard
                  mode={mode}
                  icon={Music}
                  title="Acoustic Landscape"
                  desc="Atmospheric soundscapes designed for flow state. Piano and harp, never intrusive."
                />
              </>
            ) : (
              <>
                <FeatureCard
                  mode={mode}
                  icon={Star}
                  title="The Leil Shishi"
                  desc="Thursday nights redefined. Live acoustic sets, premium culinary experiences, elevated vibes."
                />
                <FeatureCard
                  mode={mode}
                  icon={Calendar}
                  title="Shabbat Flagship"
                  desc="Full waiter service, upscale traditional meals, and a hostess-managed atmosphere."
                />
                <FeatureCard
                  mode={mode}
                  icon={Music}
                  title="Culture & Art"
                  desc="From 'The Runway' modest fashion shows to religious rap battles and art auctions."
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* Tea Menu Section - NEW */}
      <TeaMenu mode={mode} theme={theme} />

      {/* Events / Membership CTA */}
      <section id="membership" className={`py-32 relative z-10 ${mode === 'day' ? 'bg-stone-100' : 'bg-[#111]'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-8">
              {mode === 'day' ? "Your Desk Awaits." : "Secure Your Seat."}
            </h2>
            <p className="text-lg opacity-70 mb-12 max-w-xl">
              {mode === 'day'
                ? "Join a community of software engineers, creatives, and founders. Monthly subscriptions include 24/7 access (excluding event hours)."
                : "Tickets are all-inclusive. Entry, food, drink, and entertainment. No friction, just experience."}
            </p>

            <div className="flex flex-col md:flex-row gap-6">
              <div className={`flex-1 p-8 border ${theme.border} rounded-xl flex flex-col justify-between group hover:border-current transition-colors cursor-pointer`}>
                <div>
                  <span className="text-xs uppercase tracking-widest opacity-50 block mb-2">
                    {mode === 'day' ? 'Subscription' : 'Thursdays'}
                  </span>
                  <h3 className="text-2xl font-serif mb-2">
                    {mode === 'day' ? 'Monthly Member' : 'Leil Shishi'}
                  </h3>
                  <p className="opacity-60 text-sm">
                    {mode === 'day' ? 'Full access Sun-Thu. Printing, Tea Bar, Community.' : 'Live Music + Premium Chulent Bar.'}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xl font-light">
                    {mode === 'day' ? '₪1,200/mo' : '₪120'}
                  </span>
                  <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>

              <div className={`flex-1 p-8 border ${theme.border} rounded-xl flex flex-col justify-between group hover:border-current transition-colors cursor-pointer`}>
                <div>
                  <span className="text-xs uppercase tracking-widest opacity-50 block mb-2">
                    {mode === 'day' ? 'Drop-In' : 'Shabbat'}
                  </span>
                  <h3 className="text-2xl font-serif mb-2">
                    {mode === 'day' ? 'Day Pass' : 'The Flagship'}
                  </h3>
                  <p className="opacity-60 text-sm">
                    {mode === 'day' ? 'One day access to open desk and amenities.' : 'Friday Night + Day Meal. Full Service.'}
                  </p>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-xl font-light">
                    {mode === 'day' ? '₪80/day' : '₪300'}
                  </span>
                  <ArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${theme.border} relative z-10 text-sm opacity-60`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <LogoMark className="w-6 h-6" />
          <div className="flex gap-8">
            <a href="#" className="hover:opacity-100">Instagram</a>
            <a href="#" className="hover:opacity-100">WhatsApp</a>
            <a href="#" className="hover:opacity-100">Contact</a>
          </div>
          <p>© 2025 LEGANI Jerusalem. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}





