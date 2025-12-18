
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Droplet, Star, Flame, Wind } from 'lucide-react';

// Premium Product Data
const products = [
  { 
    id: 1, 
    name: 'Pepsi', 
    tag: 'Original', 
    img: 'https://i.postimg.cc/Df4c9Zhx/quality-restoration-20251214100352278.png', 
    color: '#005AA7', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #004280 0%, #001a33 100%)',
    icon: Sparkles,
  },
  { 
    id: 2, 
    name: '7UP', 
    tag: 'Crisp', 
    img: 'https://i.postimg.cc/T2crMWSJ/quality-restoration-20251214100429866.png', 
    color: '#009B47', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #006633 0%, #003319 100%)',
    icon: Droplet,
  },
  { 
    id: 3, 
    name: 'Mirinda', 
    tag: 'Zesty', 
    img: 'https://i.postimg.cc/kMxdn7Ft/quality-restoration-20251214100508627.png', 
    color: '#F58220', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #cc6600 0%, #3d1e00 100%)',
    icon: Wind,
  },
  { 
    id: 4, 
    name: 'Mountain Dew', 
    tag: 'Extreme', 
    img: 'https://i.postimg.cc/MZr1p86G/quality-restoration-20251214100618555.png', 
    color: '#66CC00', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #4d9900 0%, #1a3300 100%)',
    icon: Zap,
  },
  { 
    id: 5, 
    name: 'Sting', 
    tag: 'Energy', 
    img: 'https://i.postimg.cc/m2Bh4X9q/quality-restoration-20251214100638360.png', 
    color: '#E61D2B', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #99000a 0%, #330005 100%)',
    icon: Flame,
  },
  { 
    id: 6, 
    name: '7UP Strawberry', 
    tag: 'Exotic', 
    img: 'https://i.postimg.cc/Z0t8Yr84/quality-restoration-20251214100702597.png', 
    color: '#FF404C', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #990014 0%, #33000d 100%)',
    icon: Droplet,
  },
  { 
    id: 7, 
    name: '7UP Free', 
    tag: 'Zero', 
    img: 'https://i.postimg.cc/ZK5B3sRS/unnamed-(4)-(1)-(1).png', 
    color: '#8CB811', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #5c7a0b 0%, #1a2200 100%)',
    icon: Sparkles,
  },
  { 
    id: 8, 
    name: 'Aquafina', 
    tag: 'Pure', 
    img: 'https://i.postimg.cc/RZXztGNp/unnamed-(5)-(1).png', 
    color: '#00A9E0', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #005c7a 0%, #001f2e 100%)',
    icon: Droplet,
  },
  { 
    id: 9, 
    name: 'Sting Blue', 
    tag: 'Charged', 
    img: 'https://i.postimg.cc/KY2gKG3m/unnamed-(6)-(1).png', 
    color: '#00509d', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #003366 0%, #000f1f 100%)',
    icon: Zap,
  },
  { 
    id: 10, 
    name: 'Slice', 
    tag: 'Mango', 
    img: 'https://i.postimg.cc/xCrYj8Xg/unnamed-(7)-(1).png', 
    color: '#FFC20E', 
    bgGradient: 'radial-gradient(circle at 50% 0%, #997300 0%, #2e2200 100%)',
    icon: Droplet,
  }
];

const ProductCard: React.FC<{ product: typeof products[0]; index: number }> = ({ product, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(y, [0, 1], [20, -20]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-20, 20]), { stiffness: 150, damping: 20 });
  const bottleX = useSpring(useTransform(x, [0, 1], [-15, 15]), { stiffness: 150, damping: 20 });
  const bottleY = useSpring(useTransform(y, [0, 1], [-15, 15]), { stiffness: 150, damping: 20 });
  const bottleRotateX = useSpring(useTransform(y, [0, 1], [10, -10]), { stiffness: 200, damping: 10 });
  const bottleRotateY = useSpring(useTransform(x, [0, 1], [-10, 10]), { stiffness: 200, damping: 10 });
  const glareX = useTransform(x, [0, 1], [0, 100]);
  const glareY = useTransform(y, [0, 1], [0, 100]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.4) 0%, transparent 80%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = (e.clientX - rect.left) / width;
    const mouseY = (e.clientY - rect.top) / height;
    x.set(mouseX);
    y.set(mouseY);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  const fgTextShadow = `2px 2px 0px rgba(0,0,0,0.2), 4px 4px 10px rgba(0,0,0,0.3)`;
  const firstName = product.name.split(' ')[0];
  const nameLength = firstName.length;
  let fontSizeClass = "text-[2.8rem] md:text-[5rem] lg:text-[6rem]"; 
  if (nameLength > 6) {
      fontSizeClass = "text-[2rem] md:text-[3.5rem] lg:text-[4.5rem]";
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "50px" }}
      transition={{ delay: 0, duration: 0.4 }}
      style={{ perspective: 1200, zIndex: 100 - index }} 
      className="relative w-full h-[260px] md:h-[360px] group flex items-center justify-center p-2 md:p-4"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full h-full rounded-[20px] md:rounded-[30px] shadow-[0_15px_30px_rgba(0,0,0,0.2)] md:shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out"
      >
        <div 
          className="absolute inset-0 rounded-[20px] md:rounded-[30px] overflow-hidden border border-white/20 z-0"
          style={{ transform: "translateZ(0px)", backgroundColor: product.color }}
        >
             <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ background: product.bgGradient }} />
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
             <motion.div className="absolute inset-0 mix-blend-overlay opacity-40 pointer-events-none" style={{ background: glareBackground }} />
        </div>

        <div className="absolute top-4 md:top-6 left-0 right-0 flex justify-center pointer-events-none px-1 overflow-visible z-10" style={{ transform: "translateZ(30px)" }}>
             <span className={`${fontSizeClass} leading-none font-serif font-black italic text-white text-center tracking-tighter opacity-90`} style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.2))" }}>
                {firstName}
             </span>
        </div>

        <div className="absolute -top-[100px] md:-top-[180px] left-0 right-0 flex justify-center pointer-events-none z-50" style={{ transform: "translateZ(120px)" }}>
             <motion.div style={{ x: bottleX, y: bottleY, rotateX: bottleRotateX, rotateY: bottleRotateY }} className="relative h-[400px] md:h-[700px] w-auto">
                 <img src={product.img} alt={product.name} className="h-full w-auto object-contain will-change-transform block" style={{ filter: "drop-shadow(0px 10px 20px rgba(0,0,0,0.5))" }} loading="eager" />
             </motion.div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 md:bottom-6 md:left-6 md:right-6 z-40 flex items-end justify-between" style={{ transform: "translateZ(50px)" }}>
            <div className="flex flex-col items-start max-w-[75%]">
                <div className="flex items-center gap-2 mb-1 md:mb-2">
                    <span className="px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-white/20 backdrop-blur-md text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-white border border-white/30 shadow-sm truncate">
                        {product.tag}
                    </span>
                </div>
                <h3 className="text-lg md:text-2xl font-serif font-black text-white leading-none truncate w-full" style={{ textShadow: fgTextShadow }}>
                    {product.name}
                </h3>
            </div>
            
            <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors shadow-lg"
            >
                <ArrowUpRight size={14} className="md:w-[18px] md:h-[18px]" strokeWidth={2} />
            </motion.button>
        </div>

      </motion.div>
    </motion.div>
  );
};

export const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-[#DAE3F0] dark:bg-[#000B19] relative overflow-hidden transition-colors duration-500">
      
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-multiply dark:mix-blend-overlay" />
      
      <div className="container mx-auto px-4 md:px-12 lg:px-16 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full border border-[#E61D2B]/30 bg-[#E61D2B]/5 backdrop-blur-sm"
            >
                <Star size={10} className="text-[#E61D2B] fill-[#E61D2B]" />
                <span className="text-[#E61D2B] font-sans font-bold uppercase tracking-[0.2em] text-[10px]">
                  Quality in Every Bottle
                </span>
            </motion.div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-serif font-black text-slate-900 dark:text-white tracking-tight"
            >
              Manufactured with <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#005AA7] to-[#E61D2B] italic">Perfection</span>
            </motion.h2>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-3 md:gap-y-20 md:gap-x-8">
            {products.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
            ))}
        </div>

      </div>
    </section>
  );
};
