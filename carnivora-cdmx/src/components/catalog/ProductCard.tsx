import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Flame, Heart } from 'lucide-react';
import type { Product } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCartStore();
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-xl shadow-md overflow-hidden hover-lift"
    >
      <Link to={`/producto/${product.id}`}>
        <div className="relative overflow-hidden aspect-square">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />

          {/* Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {product.new && (
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <Flame className="w-3 h-3" /> NUEVO
              </span>
            )}
            {product.onSale && (
              <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                OFERTA
              </span>
            )}
          </div>

          {/* Favorite Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleFavorite}
            className={`absolute top-4 right-4 p-2 rounded-full shadow-lg z-10 transition-colors ${
              isFavorite ? 'bg-secondary' : 'bg-white'
            }`}
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-white text-white' : 'text-dark/60'
              }`}
            />
          </motion.button>

          {/* Action Buttons - Visible on Hover */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="w-full bg-white text-primary font-semibold py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg hover:bg-primary hover:text-white transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              Agregar al Carrito
            </motion.button>
          </motion.div>
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/producto/${product.id}`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
              {product.difficulty}
            </span>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-semibold">{product.rating}</span>
              <span className="text-xs text-dark/40">({product.reviews})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg text-dark mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Scientific Name */}
          <p className="text-sm text-dark/60 italic mb-3 line-clamp-1">
            {product.scientificName}
          </p>

          {/* Description */}
          <p className="text-sm text-dark/70 mb-4 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Footer */}
          <div className="flex items-end justify-between pt-4 border-t border-dark/10">
            <div>
              {product.onSale && product.salePrice ? (
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-primary">
                    ${product.salePrice}
                  </span>
                  <span className="text-sm text-dark/40 line-through">
                    ${product.price}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-primary">
                  ${product.price}
                </span>
              )}
            </div>
            <div className="text-right">
              <span className="text-xs text-dark/50 block">Stock</span>
              <span className={`text-sm font-semibold ${
                product.stock < 5 ? 'text-secondary' : 'text-primary'
              }`}>
                {product.stock} unidades
              </span>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
};
