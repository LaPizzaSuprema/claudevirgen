import { motion } from 'framer-motion';
import { Shield, Truck, Headphones, Leaf } from 'lucide-react';

export const WhySection = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Plantas Saludables',
      description: 'Todas nuestras plantas son cultivadas con cuidado experto y llegan en perfecto estado de salud.'
    },
    {
      icon: Shield,
      title: 'Garantía de Calidad',
      description: 'Garantizamos la calidad de cada planta. Si no estás satisfecho, te devolvemos tu dinero.'
    },
    {
      icon: Truck,
      title: 'Envío Seguro CDMX',
      description: 'Empaque especializado y entrega rápida en toda la Ciudad de México en 24-48 horas.'
    },
    {
      icon: Headphones,
      title: 'Asesoría Experta',
      description: 'Soporte continuo para el cuidado de tus plantas. Nuestros expertos siempre están disponibles.'
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
            ¿Por Qué Carnívora CDMX?
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            Más que una tienda, somos tu aliado en el fascinante mundo de las plantas carnívoras
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="group"
            >
              <div className="relative">
                {/* Icon Container */}
                <div className="mb-6 relative">
                  <div className="w-24 h-24 mx-auto bg-primary rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300 border-4 border-primary-light">
                    <feature.icon className="w-12 h-12 text-white stroke-[2.5]" />
                  </div>
                  {/* Decorative Circle */}
                  <div className="absolute inset-0 mx-auto w-24 h-24 bg-primary/20 rounded-2xl blur-2xl group-hover:bg-primary/30 transition-all -z-10" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-display font-bold text-dark mb-3 text-center">
                  {feature.title}
                </h3>
                <p className="text-dark/70 text-center leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-xl transition-all duration-300 -z-10" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
