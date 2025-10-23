import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { FilterOptions } from '../../types';
import { useState } from 'react';

interface FiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export const Filters = ({ filters, onFilterChange }: FiltersProps) => {
  const [showFilters, setShowFilters] = useState(false);

  const categories = ['Todos', 'Dionaea', 'Drosera', 'Nepenthes', 'Sarracenia', 'Pinguicula', 'Utricularia', 'Cephalotus', 'Heliamphora'];
  const difficulties = ['Todos', 'Principiante', 'Intermedio', 'Avanzado'];
  const sortOptions = [
    { value: 'name', label: 'Nombre' },
    { value: 'price-asc', label: 'Precio: Menor a Mayor' },
    { value: 'price-desc', label: 'Precio: Mayor a Menor' },
    { value: 'popular', label: 'Más Popular' }
  ];

  const handleCategoryChange = (category: string) => {
    onFilterChange({
      ...filters,
      category: category === 'Todos' ? undefined : category
    });
  };

  const handleDifficultyChange = (difficulty: string) => {
    onFilterChange({
      ...filters,
      difficulty: difficulty === 'Todos' ? undefined : difficulty
    });
  };

  const handleSearchChange = (search: string) => {
    onFilterChange({
      ...filters,
      search: search || undefined
    });
  };

  const handleSortChange = (sortBy: string) => {
    onFilterChange({
      ...filters,
      sortBy: sortBy as FilterOptions['sortBy']
    });
  };

  const clearFilters = () => {
    onFilterChange({});
    setShowFilters(false);
  };

  return (
    <div className="mb-8">
      {/* Search Bar */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark/40" />
          <input
            type="text"
            placeholder="Buscar plantas carnívoras..."
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-dark/10 rounded-xl focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowFilters(!showFilters)}
          className={`px-6 py-3 rounded-xl font-semibold transition-colors flex items-center gap-2 ${
            showFilters
              ? 'bg-primary text-white'
              : 'bg-white border-2 border-dark/10 text-dark hover:border-primary'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          Filtros
        </motion.button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 border-2 border-dark/10"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block font-semibold text-dark mb-3">
                Categoría
              </label>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      (category === 'Todos' && !filters.category) ||
                      filters.category === category
                        ? 'bg-primary text-white'
                        : 'bg-dark/5 hover:bg-dark/10'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block font-semibold text-dark mb-3">
                Dificultad
              </label>
              <div className="space-y-2">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    onClick={() => handleDifficultyChange(difficulty)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      (difficulty === 'Todos' && !filters.difficulty) ||
                      filters.difficulty === difficulty
                        ? 'bg-primary text-white'
                        : 'bg-dark/5 hover:bg-dark/10'
                    }`}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div>
              <label className="block font-semibold text-dark mb-3">
                Ordenar por
              </label>
              <div className="space-y-2">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      filters.sortBy === option.value
                        ? 'bg-primary text-white'
                        : 'bg-dark/5 hover:bg-dark/10'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="mt-6 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearFilters}
              className="px-6 py-2 bg-secondary text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-secondary-dark transition-colors"
            >
              <X className="w-4 h-4" />
              Limpiar Filtros
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
