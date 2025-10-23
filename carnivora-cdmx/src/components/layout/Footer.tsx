import { Link } from 'react-router-dom';
import { Leaf, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' }
  ];

  return (
    <footer className="bg-dark text-light">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-primary p-2 rounded-full">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-display font-bold">
                Carnívora<span className="text-accent">CDMX</span>
              </span>
            </div>
            <p className="text-light/70 text-sm">
              Tu tienda especializada en plantas carnívoras en la Ciudad de México. Calidad, asesoría y pasión por lo extraordinario.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-light/70 hover:text-accent transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/catalogo" className="text-light/70 hover:text-accent transition-colors">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link to="/cuidados" className="text-light/70 hover:text-accent transition-colors">
                  Guía de Cuidados
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-light/70 hover:text-accent transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-light/70 text-sm">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>Av. Insurgentes Sur 1234, Col. Del Valle, CDMX</span>
              </li>
              <li className="flex items-center space-x-2 text-light/70 text-sm">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+52 55 1234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-light/70 text-sm">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>hola@carnivoracdmx.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-light/70 text-sm mb-4">
              Recibe ofertas exclusivas y consejos de cuidado
            </p>
            <div className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Tu email"
                className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button className="bg-gradient-primary text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                Suscribirse
              </button>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/10 rounded-full hover:bg-accent/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>

            {/* Copyright */}
            <p className="text-light/50 text-sm">
              © {currentYear} Carnívora CDMX. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
