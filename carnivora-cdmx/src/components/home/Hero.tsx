import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = () => {
  // Global wind state - changes direction periodically
  const [windOffset, setWindOffset] = useState(0);

  // Change wind direction every 12-18 seconds (more realistic)
  useEffect(() => {
    const changeWind = () => {
      // Random wind push between -600 and 600 pixels (much longer distance)
      const newOffset = (Math.random() - 0.5) * 1200;
      setWindOffset(newOffset);

      // Random interval between 12-18 seconds
      const nextInterval = Math.random() * 6000 + 12000; // 12000-18000ms
      setTimeout(changeWind, nextInterval);
    };

    // Start the first wind change
    const firstInterval = Math.random() * 6000 + 12000;
    const timeout = setTimeout(changeWind, firstInterval);

    return () => clearTimeout(timeout);
  }, []);

  // Generate random positions for falling particles (autumn leaves effect)
  const particles = [...Array(150)].map((_, i) => ({
    id: i,
    left: Math.random() * 110 - 5, // -5 to 105% to cover edges
    size: Math.random() * 12 + 5, // 5-17px - varied sizes
    duration: Math.random() * 10 + 8, // 8-18s fall duration
    delay: Math.random() * 15, // Stagger starts
    rotations: Math.random() * 3 + 2, // 2-5 full rotations
  }));

  // Generate morphing shapes
  const shapes = [...Array(8)].map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 350 + 200, // 200-550px
    duration: Math.random() * 20 + 15, // 15-35s
    delay: Math.random() * 4,
  }));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-light to-accent/10 pt-20">
      {/* Morphing Shape Overlays */}
      <div className="absolute inset-0 overflow-hidden">
        {shapes.map((shape) => (
          <motion.div
            key={`shape-${shape.id}`}
            className="absolute rounded-full blur-3xl opacity-20"
            style={{
              left: `${shape.left}%`,
              top: `${shape.top}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              background: shape.id % 3 === 0
                ? 'radial-gradient(circle, #2D5016, transparent)'
                : shape.id % 3 === 1
                ? 'radial-gradient(circle, #8B4513, transparent)'
                : 'radial-gradient(circle, #C19A6B, transparent)',
            }}
            animate={{
              scale: [1, 1.5, 1],
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: shape.duration,
              repeat: Infinity,
              delay: shape.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Falling Leaves - Autumn Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={`particle-${particle.id}`}
            className="absolute"
            style={{
              left: `${particle.left}%`,
            }}
            animate={{
              top: ['0%', '110%'],
              x: windOffset, // All leaves move together with wind
            }}
            transition={{
              top: {
                duration: particle.duration,
                repeat: Infinity,
                delay: particle.delay,
                ease: "linear",
              },
              x: {
                duration: 8, // Much longer drag effect - 8 seconds to reach full wind offset
                ease: "easeOut", // Accelerates at the start like real wind
              },
            }}
          >
            <motion.div
              animate={{
                rotate: 360 * particle.rotations,
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <svg
                width={particle.size}
                height={particle.size}
                viewBox="0 0 30 30"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {particle.id % 3 === 0 ? (
                  <>
                    <path
                      d="M15 3C15 3 8 6 6 12C4 18 7 24 15 27C23 24 26 18 24 12C22 6 15 3 15 3Z"
                      fill={particle.id % 4 === 0 ? '#2D5016' : particle.id % 4 === 1 ? '#3D6B20' : particle.id % 4 === 2 ? '#8B4513' : '#A0522D'}
                      opacity="0.7"
                    />
                    <path
                      d="M15 3L15 27"
                      stroke="#1A2F0C"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  </>
                ) : particle.id % 3 === 1 ? (
                  <>
                    <ellipse
                      cx="15"
                      cy="15"
                      rx="7"
                      ry="11"
                      fill={particle.id % 4 === 0 ? '#3D6B20' : particle.id % 4 === 1 ? '#2D5016' : particle.id % 4 === 2 ? '#8B4513' : '#C19A6B'}
                      opacity="0.7"
                    />
                    <line
                      x1="15"
                      y1="4"
                      x2="15"
                      y2="26"
                      stroke="#1A2F0C"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  </>
                ) : (
                  <>
                    <path
                      d="M15 2C15 2 9 8 8 15C7 22 12 28 15 28C18 28 23 22 22 15C21 8 15 2 15 2Z"
                      fill={particle.id % 4 === 0 ? '#2D5016' : particle.id % 4 === 1 ? '#3D6B20' : particle.id % 4 === 2 ? '#8B4513' : '#A0522D'}
                      opacity="0.7"
                    />
                    <path
                      d="M15 2L15 28M15 10C15 10 18 12 19 15M15 20C15 20 12 18 11 15"
                      stroke="#1A2F0C"
                      strokeWidth="0.5"
                      opacity="0.3"
                    />
                  </>
                )}
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-primary px-4 py-2 rounded-full mb-6 shadow-md"
            >
              <Sparkles className="w-5 h-5 text-white fill-white" />
              <span className="text-sm font-semibold text-white">
                Envíos a toda la CDMX
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-dark mb-6 leading-tight">
              Plantas{' '}
              <span className="text-primary relative">
                Carnívoras
                <motion.span
                  className="absolute bottom-2 left-0 w-full h-3 bg-accent/30 -z-10"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                />
              </span>
              <br />
              Extraordinarias
            </h1>

            <p className="text-lg md:text-xl text-dark/70 mb-8 max-w-xl">
              Descubre el fascinante mundo de las plantas carnívoras.
              Especies únicas, cuidado experto y entrega garantizada en la Ciudad de México.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/catalogo">
                <Button size="lg" className="w-full sm:w-auto group">
                  Explorar Catálogo
                  <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/cuidados">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Guía de Cuidados
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              {[
                { value: '50+', label: 'Especies' },
                { value: '1000+', label: 'Clientes Felices' },
                { value: '5★', label: 'Calificación' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary font-display">
                    {stat.value}
                  </div>
                  <div className="text-sm text-dark/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800"
                alt="Planta Carnívora"
                className="rounded-3xl shadow-2xl w-full"
              />
            </motion.div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-7 h-11 border-[3px] border-dark rounded-full flex justify-center shadow-lg bg-white">
          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-dark rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};
