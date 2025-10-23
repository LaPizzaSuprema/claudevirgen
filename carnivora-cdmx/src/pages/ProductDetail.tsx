import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Minus, Plus, ArrowLeft, Heart, Droplet, Sun, Thermometer, Wind } from 'lucide-react';
import { products } from '../data/products';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/catalog/ProductCard';
import { useCartStore } from '../store/cartStore';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-dark mb-4">Producto no encontrado</h2>
          <Link to="/catalogo">
            <Button>Volver al Catálogo</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, quantity);
  };

  const price = product.onSale && product.salePrice ? product.salePrice : product.price;

  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/catalogo">
          <motion.button
            whileHover={{ x: -5 }}
            className="flex items-center gap-2 text-primary font-semibold mb-8 hover:underline"
          >
            <ArrowLeft className="w-5 h-5" />
            Volver al Catálogo
          </motion.button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-4 rounded-2xl overflow-hidden shadow-xl aspect-square"
            >
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-xl overflow-hidden aspect-square border-4 transition-all ${
                    selectedImage === index
                      ? 'border-primary shadow-lg'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Badges */}
            <div className="flex gap-2 mb-4">
              {product.new && (
                <span className="bg-accent text-white text-sm font-bold px-4 py-1 rounded-full">
                  NUEVO
                </span>
              )}
              {product.onSale && (
                <span className="bg-secondary text-white text-sm font-bold px-4 py-1 rounded-full">
                  OFERTA
                </span>
              )}
              <span className="bg-primary/10 text-primary text-sm font-bold px-4 py-1 rounded-full">
                {product.difficulty}
              </span>
            </div>

            <h1 className="text-4xl font-display font-bold text-dark mb-2">
              {product.name}
            </h1>
            <p className="text-xl text-dark/60 italic mb-4">{product.scientificName}</p>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-dark/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-dark/60">
                {product.rating} ({product.reviews} reseñas)
              </span>
            </div>

            {/* Price */}
            <div className="mb-6">
              {product.onSale && product.salePrice ? (
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-primary">
                    ${product.salePrice}
                  </span>
                  <span className="text-2xl text-dark/40 line-through">
                    ${product.price}
                  </span>
                  <span className="bg-secondary text-white text-sm font-bold px-3 py-1 rounded-full">
                    -{Math.round(((product.price - product.salePrice) / product.price) * 100)}%
                  </span>
                </div>
              ) : (
                <span className="text-4xl font-bold text-primary">${product.price}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-lg text-dark/80 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="font-semibold text-dark">Cantidad:</span>
              <div className="flex items-center gap-3 bg-white rounded-lg px-4 py-2 shadow-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-1 hover:bg-primary/10 rounded transition-colors"
                >
                  <Minus className="w-5 h-5 text-primary" />
                </button>
                <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-1 hover:bg-primary/10 rounded transition-colors"
                >
                  <Plus className="w-5 h-5 text-primary" />
                </button>
              </div>
              <span className="text-sm text-dark/60">
                {product.stock} disponibles
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <Button
                size="lg"
                onClick={handleAddToCart}
                className="flex-1"
                disabled={product.stock === 0}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Agregar al Carrito - ${price * quantity}
              </Button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
              >
                <Heart className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Care Info */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-display font-bold text-xl text-dark mb-4">
                Cuidados Necesarios
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sun className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Luz</p>
                    <p className="text-sm text-dark/60">{product.care.light}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Droplet className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Riego</p>
                    <p className="text-sm text-dark/60">{product.care.water}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Thermometer className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Temperatura</p>
                    <p className="text-sm text-dark/60">{product.care.temperature}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Wind className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark">Humedad</p>
                    <p className="text-sm text-dark/60">{product.care.humidity}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-display font-bold text-dark mb-8">
              Productos Relacionados
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
