import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { 
  Cloud, 
  Zap, 
  MessageSquare, 
  Database, 
  Server, 
  ShieldCheck, 
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Terminal,
  ShieldAlert,
  BarChart3,
  Globe,
  Layers,
  Cpu
} from 'lucide-react';

// --- Componente de Fondo 3D con Three.js ---
const CloudBackground = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    let width = mountRef.current.clientWidth;
    let height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // Partículas (Nodos de la red)
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20;
      colors[i] = Math.random();
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Nodos Neón (Servicios Core)
    const nodes = [];
    const nodeColors = [0x00ffff, 0xbd00ff, 0x00ff9d];
    
    for (let i = 0; i < 8; i++) {
      const geometry = new THREE.TorusGeometry(0.15, 0.05, 16, 100);
      const material = new THREE.MeshPhongMaterial({
        color: nodeColors[i % 3],
        emissive: nodeColors[i % 3],
        emissiveIntensity: 2,
        wireframe: true
      });
      const node = new THREE.Mesh(geometry, material);
      node.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      );
      scene.add(node);
      nodes.push(node);
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00ffff, 2, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 8;

    const animate = () => {
      requestAnimationFrame(animate);
      particlesMesh.rotation.y += 0.0008;
      particlesMesh.rotation.z += 0.0003;
      
      nodes.forEach((node, i) => {
        node.rotation.y += 0.02;
        node.rotation.x += 0.01;
        node.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
      });

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      if (!mountRef.current) return;
      width = mountRef.current.clientWidth;
      height = mountRef.current.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none opacity-50" />;
};

// --- Componentes de UI ---

const TopicCard = ({ title, icon: Icon, description, status, tags, level }) => (
  <div className="relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
    <div className="relative bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:translate-y-[-6px] transition-all duration-300 backdrop-blur-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
          <Icon className="w-6 h-6 text-cyan-400" />
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
            status === 'completed' ? 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10' : 
            status === 'studying' ? 'border-amber-500/50 text-amber-400 bg-amber-500/10' : 
            'border-slate-600 text-slate-500 bg-slate-800/50'
          }`}>
            {status === 'studying' ? 'Estudiando' : status === 'completed' ? 'Dominado' : 'Pendiente'}
          </span>
          <span className="text-[8px] text-slate-500 uppercase tracking-tighter">Level: {level}</span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{title}</h3>
      <p className="text-slate-400 text-sm mb-4 leading-relaxed min-h-[60px]">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[9px] bg-slate-950 text-cyan-300/80 px-2 py-1 rounded-md border border-cyan-900/30">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState('all');

  const studyTopics = [
    {
      id: 1,
      title: "Conceptos de Cloud",
      icon: Cloud,
      description: "Los 6 beneficios de la nube, modelos de servicio (IaaS, PaaS, SaaS) y tipos de despliegue.",
      status: "completed",
      level: "Foundational",
      tags: ["Economics", "Agility", "Deployment"],
      category: "concepts"
    },
    {
      id: 2,
      title: "Seguridad Compartida",
      icon: ShieldAlert,
      description: "Diferencia crítica: Seguridad 'De' la nube vs Seguridad 'En' la nube. AWS vs Cliente.",
      status: "studying",
      level: "Critical",
      tags: ["Security", "Compliance", "IAM"],
      category: "security"
    },
    {
      id: 3,
      title: "Infraestructura Global",
      icon: Globe,
      description: "Regiones, Zonas de Disponibilidad (AZs), Local Zones y Edge Locations de CloudFront.",
      status: "completed",
      level: "Foundational",
      tags: ["Networking", "Global", "Latency"],
      category: "technology"
    },
    {
      id: 4,
      title: "Compute: EC2 & Lambda",
      icon: Cpu,
      description: "Diferencia entre servidores virtuales (EC2) y computación sin servidor (Serverless).",
      status: "studying",
      level: "Core",
      tags: ["Compute", "Scaling", "Cost"],
      category: "technology"
    },
    {
      id: 5,
      title: "Storage & S3",
      icon: Database,
      description: "Almacenamiento de objetos, clases de S3 (Standard, Glacier) y durabilidad de datos.",
      status: "studying",
      level: "Core",
      tags: ["Storage", "S3", "Glacier"],
      category: "technology"
    },
    {
      id: 6,
      title: "Well-Architected Framework",
      icon: Layers,
      description: "Los 6 pilares para construir arquitecturas seguras, eficientes y resilientes en AWS.",
      status: "pending",
      level: "Architecture",
      tags: ["Best Practices", "Design"],
      category: "concepts"
    },
    {
      id: 7,
      title: "Pricing & Support",
      icon: BarChart3,
      description: "Modelos de pago, AWS Budgets, Cost Explorer y los diferentes planes de soporte técnico.",
      status: "pending",
      level: "Business",
      tags: ["Billing", "Management", "Free Tier"],
      category: "billing"
    },
    {
      id: 8,
      title: "VPC & Connectivity",
      icon: MessageSquare,
      description: "Aislamiento lógico, subredes, grupos de seguridad (NACL vs SG) e Internet Gateways.",
      status: "studying",
      level: "Core",
      tags: ["Network", "VPC", "Security"],
      category: "technology"
    }
  ];

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'concepts', label: 'Conceptos' },
    { id: 'security', label: 'Seguridad' },
    { id: 'technology', label: 'Tecnología' },
    { id: 'billing', label: 'Costos' }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      <CloudBackground />
      
      {/* Navegación */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/40">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)]">
              <Cloud className="text-white w-6 h-6" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tighter text-white block leading-none">CLOUD<span className="text-cyan-400">PATH</span></span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em]">Essentials Edition</span>
            </div>
          </div>
          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="hover:text-cyan-400 transition-colors border-b-2 border-transparent hover:border-cyan-400 pb-1">Fundamentos</a>
            <a href="#" className="hover:text-cyan-400 transition-colors border-b-2 border-transparent hover:border-cyan-400 pb-1">Whitepapers</a>
            <a href="#" className="hover:text-cyan-400 transition-colors border-b-2 border-transparent hover:border-cyan-400 pb-1">Laboratorios</a>
          </div>
          <button className="hidden sm:block border border-cyan-500/50 text-cyan-400 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-cyan-500 hover:text-slate-950 transition-all">
            Dashboard
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-300 text-[10px] font-black uppercase tracking-[0.2em] mb-8 animate-pulse">
            <Terminal className="w-4 h-4" />
            <span>AWS Cloud Practitioner Prep</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none">
            Dominando la <br /> 
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-cyan-400 to-purple-500">Arquitectura</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Mi bitácora interactiva de preparación para entrevistas técnicas. Desde los pilares de <span className="text-white font-medium">AWS Cloud Essentials</span> hasta patrones complejos de escalabilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-slate-950 px-10 py-4 rounded-2xl font-black uppercase text-sm hover:scale-105 transition-all shadow-xl shadow-white/10">
              Continuar Ruta
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 border border-slate-700 bg-slate-900/40 backdrop-blur-md px-10 py-4 rounded-2xl font-black uppercase text-sm hover:bg-slate-800 transition-all text-slate-300">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              Ver Glosario
            </button>
          </div>
        </div>
      </header>

      {/* Grid de Contenido */}
      <main className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 bg-slate-900/50 p-6 rounded-3xl border border-slate-800/50 backdrop-blur-md">
          <div className="flex-1">
            <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Esenciales del Cloud</h2>
            <div className="flex items-center gap-2">
              <div className="h-2 w-32 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-cyan-500 w-[45%]"></div>
              </div>
              <span className="text-xs font-bold text-cyan-400">45% COMPLETADO</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${
                  activeTab === cat.id 
                  ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.4)]' 
                  : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {studyTopics
            .filter(t => activeTab === 'all' || t.category === activeTab)
            .map(topic => (
              <TopicCard key={topic.id} {...topic} />
          ))}
        </div>

        {/* Sección de "Quick Stats" */}
        <section className="mt-32 relative group">
           <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-[2.5rem] blur-xl opacity-50"></div>
           <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 p-10 rounded-[2rem] bg-slate-900/60 border border-slate-800/50 backdrop-blur-3xl overflow-hidden">
            {/* Adorno de fondo neón */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] -mr-32 -mt-32"></div>
            
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <CheckCircle2 className="text-cyan-400 w-8 h-8 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              </div>
              <div>
                <div className="text-4xl font-black text-white">03/08</div>
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1">Módulos Core</div>
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <ShieldCheck className="text-purple-400 w-8 h-8 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
              </div>
              <div>
                <div className="text-4xl font-black text-white">Ready</div>
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1">Foundational Exam</div>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Zap className="text-amber-400 w-8 h-8 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
              </div>
              <div>
                <div className="text-4xl font-black text-white">High</div>
                <div className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mt-1">Tech Interview Fit</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-900/50 py-16 px-6 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div>
            <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
              <Cloud className="text-cyan-400 w-5 h-5" />
              <span className="font-black text-lg text-white">CLOUD<span className="text-cyan-400">PATH</span></span>
            </div>
            <p className="text-slate-500 text-xs max-w-sm font-medium">
              Acelerando el camino hacia la arquitectura de nube profesional mediante el estudio activo y la documentación visual.
            </p>
          </div>
          <div className="flex gap-8">
            <a href="#" className="group flex flex-col items-center gap-2">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest group-hover:text-cyan-400 transition-colors">Twitter</span>
              <div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-cyan-400 group-hover:scale-[3] transition-all"></div>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest group-hover:text-purple-400 transition-colors">LinkedIn</span>
              <div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-purple-400 group-hover:scale-[3] transition-all"></div>
            </a>
            <a href="#" className="group flex flex-col items-center gap-2">
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest group-hover:text-white transition-colors">GitHub</span>
              <div className="w-1 h-1 bg-slate-800 rounded-full group-hover:bg-white group-hover:scale-[3] transition-all"></div>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;