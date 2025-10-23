import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef, useEffect } from 'react';
import { products } from '../../data/products';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ShoppingCart, Star, Flame } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';

export const FeaturedProducts = () => {
  const { addItem } = useCartStore();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  // Handle mouse wheel for horizontal scrolling
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleWheel = (e: WheelEvent) => {
      // Only prevent if we're actually scrolling horizontally
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
      const isAtStart = scrollLeft === 0;
      const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 1;

      // Prevent page scroll only when we can scroll in the container
      if ((e.deltaY > 0 && !isAtEnd) || (e.deltaY < 0 && !isAtStart)) {
        e.preventDefault();
        e.stopPropagation();
        scrollContainer.scrollLeft += e.deltaY;
      }
    };

    scrollContainer.addEventListener('wheel', handleWheel, { passive: false });
    return () => scrollContainer.removeEventListener('wheel', handleWheel);
  }, []);

  // Handle mouse drag scrolling
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeft.current = scrollContainerRef.current.scrollLeft;
    scrollContainerRef.current.style.cursor = 'grabbing';
    scrollContainerRef.current.style.userSelect = 'none';
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 2; // Multiply by 2 for faster scrolling
    scrollContainerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    if (!scrollContainerRef.current) return;
    isDragging.current = false;
    scrollContainerRef.current.style.cursor = 'grab';
    scrollContainerRef.current.style.userSelect = 'auto';
  };

  const handleMouseLeave = () => {
    if (!scrollContainerRef.current) return;
    isDragging.current = false;
    scrollContainerRef.current.style.cursor = 'grab';
    scrollContainerRef.current.style.userSelect = 'auto';
  };

  return (
    <section className="py-20 bg-light">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
            Plantas Destacadas
          </h2>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            Nuestras especies más populares y fascinantes, perfectas para comenzar tu colección
          </p>
        </motion.div>

        <div
          ref={scrollContainerRef}
          className="relative overflow-x-auto pb-6 -mx-4 px-4 scroll-smooth cursor-grab select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex gap-6 min-w-max pb-2">
            {products.map((product) => (
            <Card key={product.id} hover className="group w-[280px] flex-shrink-0">
              <Link to={`/producto/${product.id}`}>
                <div className="relative overflow-hidden aspect-square w-[280px]">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.new && (
                      <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                        <Flame className="w-3 h-3" /> NUEVO
                      </span>
                    )}
                    {product.onSale && (
                      <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                        OFERTA
                      </span>
                    )}
                  </div>

                  {/* Quick Add Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ scale: 1.05 }}
                    onClick={(e) => {
                      e.preventDefault();
                      addItem(product);
                    }}
                    className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ShoppingCart className="w-5 h-5 text-primary" />
                  </motion.button>
                </div>
              </Link>

              <div className="p-5">
                <Link to={`/producto/${product.id}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-accent bg-accent/10 px-2 py-1 rounded">
                      {product.difficulty}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{product.rating}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg text-dark mb-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-dark/60 italic mb-3">{product.scientificName}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      {product.onSale && product.salePrice ? (
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-primary">
                            ${product.salePrice}
                          </span>
                          <span className="text-sm text-dark/40 line-through">
                            ${product.price}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xl font-bold text-primary">
                          ${product.price}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-dark/50">
                      Stock: {product.stock}
                    </span>
                  </div>
                </Link>
              </div>
            </Card>
          ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link to="/catalogo">
            <Button size="lg" variant="outline">
              Ver Catálogo Completo
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
