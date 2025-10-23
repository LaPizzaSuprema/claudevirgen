import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { ProductCard } from '../components/catalog/ProductCard';
import { Filters } from '../components/catalog/Filters';
import type { FilterOptions } from '../types';

export const Catalog = () => {
  const [filters, setFilters] = useState<FilterOptions>({});

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Apply category filter
    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }

    // Apply difficulty filter
    if (filters.difficulty) {
      result = result.filter((p) => p.difficulty === filters.difficulty);
    }

    // Apply search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.scientificName.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'price-asc':
        result.sort((a, b) => {
          const priceA = a.onSale && a.salePrice ? a.salePrice : a.price;
          const priceB = b.onSale && b.salePrice ? b.salePrice : b.price;
          return priceA - priceB;
        });
        break;
      case 'price-desc':
        result.sort((a, b) => {
          const priceA = a.onSale && a.salePrice ? a.salePrice : a.price;
          const priceB = b.onSale && b.salePrice ? b.salePrice : b.price;
          return priceB - priceA;
        });
        break;
      case 'popular':
        result.sort((a, b) => b.rating * b.reviews - a.rating * a.reviews);
        break;
    }

    return result;
  }, [filters]);

  return (
    <div className="min-h-screen bg-light pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold text-dark mb-4">
            Catálogo de Plantas Carnívoras
          </h1>
          <p className="text-lg text-dark/70 max-w-2xl mx-auto">
            Explora nuestra colección completa de plantas carnívoras. Desde especies para principiantes hasta rarezas para coleccionistas.
          </p>
        </motion.div>

        {/* Filters */}
        <Filters filters={filters} onFilterChange={setFilters} />

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-dark/60">
            Mostrando <span className="font-semibold text-primary">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'planta' : 'plantas'}
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-2xl text-dark/40 mb-4">
              No se encontraron plantas con estos filtros
            </p>
            <button
              onClick={() => setFilters({})}
              className="text-primary font-semibold hover:underline"
            >
              Limpiar filtros
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
