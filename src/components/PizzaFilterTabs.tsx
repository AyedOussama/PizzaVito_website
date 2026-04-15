import { useState } from 'react';

interface Pizza {
  id: number;
  name: string;
  sauce: string;
  ingredients: string;
  prices: { junior: number; senior: number; mega: number };
  isNew: boolean;
  isChefSpecial: boolean;
}

interface Props {
  pizzas: Pizza[];
}

const formatPrice = (price: number) => price.toFixed(2).replace('.', ',') + '€';

const sauceFilters = [
  { key: 'tomate', label: '🍅 Sauce Tomate', count: 0 },
  { key: 'barbecue', label: '🔥 Sauce Barbecue', count: 0 },
  { key: 'creme', label: '🥛 Crème Fraîche', count: 0 },
];

export default function PizzaFilterTabs({ pizzas }: Props) {
  const [activeFilter, setActiveFilter] = useState('tomate');

  const filteredPizzas = pizzas.filter((p) => p.sauce === activeFilter);

  // Count pizzas per sauce
  const counts: Record<string, number> = {};
  pizzas.forEach((p) => {
    counts[p.sauce] = (counts[p.sauce] || 0) + 1;
  });

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {sauceFilters.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key)}
            className={`font-lato font-bold text-sm px-5 py-2.5 rounded-full transition-all duration-200 ${
              activeFilter === key
                ? 'text-white shadow-md'
                : 'bg-surface-card text-charcoal hover:bg-surface-low'
            }`}
            style={
              activeFilter === key
                ? { background: 'linear-gradient(135deg, #C0392B 0%, #9e2016 100%)' }
                : { outline: '1px solid rgba(31, 27, 15, 0.10)', outlineOffset: '-1px' }
            }
            aria-pressed={activeFilter === key}
          >
            {label} ({counts[key] || 0})
          </button>
        ))}
      </div>

      {/* Pizza Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPizzas.map((pizza, index) => (
          <div
            key={pizza.id}
            className="pizza-card-react relative rounded-xl p-6 shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-250"
            style={{
              backgroundColor: '#fffdf7',
              animationDelay: `${index * 50}ms`,
              boxShadow: '0 8px 30px rgba(31, 27, 15, 0.10)',
            }}
          >
            {/* Badges */}
            {pizza.isNew && (
              <span
                className="absolute -top-2 -right-2 z-10 flex items-center justify-center w-12 h-12 rounded-full text-xs font-bold italic shadow-md"
                style={{
                  backgroundColor: '#D4A017',
                  color: '#795900',
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: '0.65rem',
                  transform: 'rotate(-12deg)',
                }}
              >
                ★ NEW
              </span>
            )}
            {pizza.isChefSpecial && !pizza.isNew && (
              <span
                className="absolute -top-2 -right-2 z-10 flex items-center justify-center w-12 h-12 rounded-full text-xs font-bold italic shadow-md"
                style={{
                  backgroundColor: '#D4A017',
                  color: '#795900',
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: '0.65rem',
                  transform: 'rotate(-12deg)',
                }}
              >
                ⭐ Best
              </span>
            )}

            {/* Header Row */}
            <div className="flex items-center gap-3 mb-2">
              <span
                className="flex items-center justify-center w-7 h-7 rounded-full text-white font-bold text-xs shrink-0"
                style={{ backgroundColor: '#C0392B', fontFamily: 'Lato, system-ui, sans-serif' }}
              >
                {pizza.id}
              </span>
              <h3
                className="font-bold"
                style={{
                  fontFamily: '"Playfair Display", Georgia, serif',
                  fontSize: 'var(--text-card-title)',
                  color: '#1A1A1A',
                }}
              >
                {pizza.name}
              </h3>
            </div>

            {/* Ingredients */}
            <p
              className="mt-2 line-clamp-2"
              style={{
                fontFamily: 'Lato, system-ui, sans-serif',
                fontSize: '0.85rem',
                color: '#6B5E4E',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {pizza.ingredients}
            </p>

            {/* Price Row */}
            <div
              className="flex items-center gap-2 mt-4 pt-3 font-bold text-sm"
              style={{
                fontFamily: 'Lato, system-ui, sans-serif',
                fontSize: '0.85rem',
                color: '#795900',
                borderTop: '1px solid rgba(31, 27, 15, 0.08)',
              }}
            >
              <span>J: {formatPrice(pizza.prices.junior)}</span>
              <span style={{ color: 'rgba(107, 94, 78, 0.4)' }}>·</span>
              <span>S: {formatPrice(pizza.prices.senior)}</span>
              <span style={{ color: 'rgba(107, 94, 78, 0.4)' }}>·</span>
              <span>M: {formatPrice(pizza.prices.mega)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredPizzas.length === 0 && (
        <div className="text-center py-12">
          <p
            className="text-lg"
            style={{ fontFamily: 'Lato, system-ui, sans-serif', color: '#6B5E4E' }}
          >
            Aucune pizza trouvée pour ce filtre.
          </p>
        </div>
      )}
    </div>
  );
}
