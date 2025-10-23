import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Droplet, Sun, Thermometer, Wind, Bug, AlertCircle } from 'lucide-react';

export const CareGuide = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const guides = [
    {
      icon: Sun,
      title: 'Iluminación',
      content: `La mayoría de las plantas carnívoras necesitan mucha luz para prosperar. En general, requieren entre 6-8 horas de luz solar directa al día. Si las cultivas en interior, colócalas cerca de una ventana orientada al sur o utiliza luces de cultivo LED.

Las señales de falta de luz incluyen hojas alargadas, pérdida de coloración roja, y trampas que no se desarrollan completamente. Si notas estos síntomas, aumenta gradualmente la exposición a la luz.`
    },
    {
      icon: Droplet,
      title: 'Riego y Agua',
      content: `El agua es crucial para las plantas carnívoras. Usa SIEMPRE agua destilada, de lluvia, o de ósmosis inversa. El agua de grifo contiene minerales que pueden acumularse y dañar las raíces.

Mantén el sustrato constantemente húmedo pero no encharcado. Muchas especies (como Sarracenias) prosperan con el método de "bandeja": coloca la maceta en un plato con 2-5 cm de agua.

Venus atrapamoscas y Droseras también se benefician de este método, especialmente en verano. En invierno, reduce el riego pero nunca dejes que el sustrato se seque completamente.`
    },
    {
      icon: Thermometer,
      title: 'Temperatura',
      content: `La mayoría de las plantas carnívoras toleran un rango amplio de temperaturas:

• Especies templadas (Venus, Sarracenia): 20-30°C en verano, pueden tolerar hasta -5°C en invierno con dormancia.
• Especies tropicales (Nepenthes): 18-30°C todo el año, evitar temperaturas bajo 15°C.
• Especies mexicanas (Pinguicula): 15-30°C, muy adaptables.

En CDMX, la mayoría de especies prosperan bien en exterior durante primavera-verano. En invierno, protege las tropicales de las heladas.`
    },
    {
      icon: Wind,
      title: 'Humedad',
      content: `La humedad relativa ideal varía según la especie:

• Nepenthes y Heliamphora: 60-90% (requieren terrarios o invernaderos)
• Venus, Drosera, Sarracenia: 40-70% (prosperan al aire libre en CDMX)
• Pinguicula: 40-60% (muy tolerantes)

Para aumentar humedad: agrupa plantas juntas, usa bandejas con agua y piedras, o instala un humidificador. Las Nepenthes especialmente agradecen nebulizaciones diarias.`
    },
    {
      icon: Bug,
      title: 'Alimentación',
      content: `¡Las plantas carnívoras NO necesitan que las alimentes! Si están en exterior, capturarán sus propios insectos. En interior, pueden sobrevivir sin cazar, obteniendo nutrientes del sustrato y el aire.

Si decides alimentarlas:
• Solo insectos pequeños vivos o recién muertos
• Máximo 1-2 trampas por mes
• NUNCA uses carne, comida humana, o fertilizantes convencionales
• No alimentes plantas enfermas o recién trasplantadas

Las plantas obtienen nitrógeno de los insectos, pero la fotosíntesis es su fuente principal de energía. La captura de presas es un complemento, no una necesidad.`
    },
    {
      icon: AlertCircle,
      title: 'Errores Comunes',
      content: `Evita estos errores frecuentes:

1. **Usar agua de grifo**: Es la causa #1 de muerte. Solo agua destilada o de lluvia.

2. **Tocar las trampas**: Cerrar trampas gasta mucha energía. Las Venus pueden cerrar cada trampa 3-5 veces antes de que muera.

3. **Fertilizar**: Las carnívoras evolucionaron en suelos pobres. Los fertilizantes las queman.

4. **Sustrato incorrecto**: Usa mezclas de turba (sin fertilizantes) y perlita o arena de cuarzo. Nunca tierra de jardín.

5. **Falta de dormancia**: Especies templadas como Venus NECESITAN un período de reposo frío (3-4 meses) para sobrevivir largo plazo.

6. **Macetas inapropiadas**: Usa macetas plásticas o vidriad as. Evita terracota sin vidriar (absorbe sales).`
    }
  ];

  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
            Guía de Cuidados
          </h1>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            Todo lo que necesitas saber para mantener tus plantas carnívoras saludables y prósperas
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-4">
          {guides.map((guide, index) => {
            const isOpen = openIndex === index;
            const Icon = guide.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg shadow-md border-2 border-primary">
                      <Icon className="w-7 h-7 text-primary stroke-[2.5]" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-dark">
                      {guide.title}
                    </h3>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-primary" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 text-dark/80 leading-relaxed whitespace-pre-line">
                        {guide.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 bg-gradient-primary text-white rounded-2xl p-8 text-center"
        >
          <h2 className="text-2xl font-display font-bold mb-3">
            ¿Necesitas Más Ayuda?
          </h2>
          <p className="mb-6 text-white/90">
            Nuestros expertos están disponibles para resolver todas tus dudas
          </p>
          <a
            href="/contacto"
            className="inline-block bg-white text-primary font-semibold px-8 py-3 rounded-lg hover:bg-light transition-colors"
          >
            Contactar Soporte
          </a>
        </motion.div>
      </div>
    </div>
  );
};
