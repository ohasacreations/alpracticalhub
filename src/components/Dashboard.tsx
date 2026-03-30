import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Database, FileCode2, Terminal, Cpu, Paintbrush, Server, Search, Zap, BookOpen, Code2, Users, Trophy, Star } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

const ICONS: Record<string, React.ElementType> = {
  sql: Database,
  html: FileCode2,
  python: Terminal,
  arduino: Cpu,
  css: Paintbrush,
  php: Server
};

const LANGUAGES = [
  { id: 'sql', name: 'SQL', desc: 'Database querying and management', color: 'text-blue-400', bg: 'bg-blue-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(96,165,250,0.2)] group-hover:border-blue-400/50 focus-visible:shadow-[0_0_20px_rgba(96,165,250,0.2)] focus-visible:border-blue-400/50' },
  { id: 'html', name: 'HTML', desc: 'Web page structure and content', color: 'text-orange-400', bg: 'bg-orange-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(251,146,60,0.2)] group-hover:border-orange-400/50 focus-visible:shadow-[0_0_20px_rgba(251,146,60,0.2)] focus-visible:border-orange-400/50' },
  { id: 'python', name: 'Python', desc: 'Programming and logic', color: 'text-yellow-400', bg: 'bg-yellow-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(250,204,21,0.2)] group-hover:border-yellow-400/50 focus-visible:shadow-[0_0_20px_rgba(250,204,21,0.2)] focus-visible:border-yellow-400/50' },
  { id: 'arduino', name: 'Arduino', desc: 'Hardware programming and circuits', color: 'text-teal-400', bg: 'bg-teal-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(45,212,191,0.2)] group-hover:border-teal-400/50 focus-visible:shadow-[0_0_20px_rgba(45,212,191,0.2)] focus-visible:border-teal-400/50' },
  { id: 'css', name: 'CSS', desc: 'Styling and layout', color: 'text-pink-400', bg: 'bg-pink-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(244,114,182,0.2)] group-hover:border-pink-400/50 focus-visible:shadow-[0_0_20px_rgba(244,114,182,0.2)] focus-visible:border-pink-400/50' },
  { id: 'php', name: 'PHP', desc: 'Server-side scripting', color: 'text-purple-400', bg: 'bg-purple-400/10', glow: 'group-hover:shadow-[0_0_20px_rgba(192,132,252,0.2)] group-hover:border-purple-400/50 focus-visible:shadow-[0_0_20px_rgba(192,132,252,0.2)] focus-visible:border-purple-400/50' }
];

const FEATURES = [
  { icon: Zap, title: 'Live Execution', desc: 'Run SQL, Python, and HTML directly in your browser without any setup.' },
  { icon: BookOpen, title: 'Real Past Papers', desc: 'Practice with authentic A/L ICT practical questions from previous years.' },
  { icon: Code2, title: 'Interactive Learning', desc: 'View diagrams, algorithms, and code side-by-side for better understanding.' }
];

const STATS = [
  { icon: Users, value: '10k+', label: 'Active Students' },
  { icon: Trophy, value: '50+', label: 'Past Papers' },
  { icon: Star, value: '6', label: 'Core Languages' }
];

const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
      }
      
      update(mouseX: number, mouseY: number) {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;

        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 150;
        
        if (distance < maxDist) {
          const force = (maxDist - distance) / maxDist;
          this.x -= (dx / distance) * force * 2;
          this.y -= (dy / distance) * force * 2;
        }
      }
      
      draw() {
        if (!ctx) return;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((canvas.width * canvas.height) / 12000);
      for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
      }
    };

    let currentMouseX = -1000;
    let currentMouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      currentMouseX = e.clientX;
      currentMouseY = e.clientY;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', resize);
    
    resize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        particles[i].update(currentMouseX, currentMouseY);
        particles[i].draw();
        
        for (let j = i; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.15 - dist/666})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

export default function Dashboard() {
  const [search, setSearch] = useState('');
  const [counts, setCounts] = useState<Record<string, number>>({});
  
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 200, mass: 0.5 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 200, mass: 0.5 });
  
  const glowX = useTransform(smoothX, x => x - 400);
  const glowY = useTransform(smoothY, y => y - 400);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const fetchCounts = async () => {
      const newCounts: Record<string, number> = {};
      for (const lang of LANGUAGES) {
        try {
          const res = await fetch(`/content/${lang.id}/manifest.json`);
          if (res.ok) {
            const data = await res.json();
            newCounts[lang.id] = data.years?.length || 0;
          }
        } catch (e) {
          console.error(`Failed to fetch manifest for ${lang.id}`);
        }
      }
      setCounts(newCounts);
    };
    fetchCounts();
  }, []);

  const filteredLangs = LANGUAGES.filter(l => 
    l.name.toLowerCase().includes(search.toLowerCase()) || 
    l.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-20 pb-12 overflow-hidden relative">
      <ParticlesBackground />
      
      {/* Interactive Mouse Glow */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/15 via-emerald-500/5 to-transparent rounded-full blur-[120px] z-0 mix-blend-screen"
        style={{
          x: glowX,
          y: glowY,
        }}
      />

      {/* Hero Section with Glowing Blobs */}
      <div className="relative text-center space-y-6 pt-20 pb-12">
        {/* Background Blobs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-full pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500/20 rounded-full mix-blend-screen filter blur-[80px] animate-blob" />
          <div className="absolute top-0 right-10 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000" />
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-4000" />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800 text-sm font-medium text-zinc-300 backdrop-blur-sm relative z-10"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          New: 2025 Past Papers Added
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight relative z-10"
        >
          Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">AL ICT</span> <br className="hidden md:block" />
          Practicals
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 max-w-2xl mx-auto text-lg md:text-xl relative z-10"
        >
          The ultimate interactive platform to practice, execute, and perfect your A/L ICT practical exams. Choose your language and start coding.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative max-w-md mx-auto mt-8 z-10"
        >
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search languages or topics..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-zinc-900/80 backdrop-blur-md border border-zinc-800 rounded-full py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all shadow-xl"
          />
        </motion.div>
      </div>

      {/* Language Cards Grid */}
      <div className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLangs.map((lang, i) => {
            const Icon = ICONS[lang.id] || Database;
            return (
              <motion.div
                key={lang.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link 
                  to={`/${lang.id}`}
                  className={`block p-6 rounded-2xl bg-zinc-900/60 backdrop-blur-sm border border-zinc-800 transition-all duration-300 group hover:-translate-y-1 focus-visible:outline-none focus-visible:-translate-y-1 ${lang.glow}`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-4 rounded-xl ${lang.bg} ${lang.color} group-hover:scale-110 group-focus-visible:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    {counts[lang.id] !== undefined && (
                      <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-zinc-800/80 text-zinc-300 border border-zinc-700/50">
                        {counts[lang.id]} Papers
                      </span>
                    )}
                  </div>
                  <h2 className={`text-2xl font-bold text-zinc-100 mb-2 transition-colors duration-300 group-hover:${lang.color} group-focus-visible:${lang.color}`}>
                    {lang.name}
                  </h2>
                  <p className="text-zinc-400 line-clamp-2 leading-relaxed">
                    {lang.desc}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
        {filteredLangs.length === 0 && (
          <div className="text-center py-12 text-zinc-500">
            No languages found matching "{search}"
          </div>
        )}
      </div>

      {/* Features Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-12 border-t border-zinc-800/50 relative z-10"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-100 mb-4">Why Choose ALPracticalHub?</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">Everything you need to ace your practical exams in one place.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => (
            <div key={i} className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:bg-zinc-900/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-100 mb-2">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Stats Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 p-8 md:p-12 overflow-hidden"
      >
        {/* Subtle background glow for stats */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative z-10">
          {STATS.map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-center mb-4">
                <stat.icon className="w-8 h-8 text-zinc-500" />
              </div>
              <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-400">
                {stat.value}
              </div>
              <div className="text-zinc-400 font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Call to Action */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center py-12 relative z-10"
      >
        <h2 className="text-3xl font-bold text-zinc-100 mb-6">Ready to start practicing?</h2>
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-lg transition-all hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:-translate-y-1"
        >
          Explore Languages
        </button>
      </motion.div>
    </div>
  );
}
