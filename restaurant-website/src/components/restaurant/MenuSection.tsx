'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Plus, Minus, X, Check } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  dietaryTags: string;
  imageUrl: string | null;
  featured: boolean;
}

interface Category {
  id: string;
  name: string;
  description: string | null;
  items: MenuItem[];
}

interface CartItem extends MenuItem {
  quantity: number;
}

const dietaryOptions = ['all', 'vegan', 'vegetarian', 'gluten-free', 'spicy', 'nut-free'];

const dietaryColors: Record<string, string> = {
  vegan: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  vegetarian: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400',
  'gluten-free': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  spicy: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  'nut-free': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
};

export default function MenuSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeDietary, setActiveDietary] = useState('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/menu')
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredCategories = categories
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        if (activeDietary !== 'all') {
          return item.dietaryTags.includes(activeDietary);
        }
        return true;
      }),
    }))
    .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
    .filter((cat) => cat.items.length > 0);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.id === id ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section id="menu" className="py-24 sm:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Our Menu
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Culinary <span className="text-gold">Masterpieces</span>
          </h2>
          <div className="elegant-divider max-w-md mx-auto mb-6">
            <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each dish is a celebration of flavor, crafted with the finest seasonal ingredients
            and presented with artistic precision.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
        >
          <Badge
            variant={activeCategory === 'all' ? 'default' : 'outline'}
            className={`cursor-pointer px-4 py-2 text-sm transition-all ${
              activeCategory === 'all'
                ? 'bg-gold text-charcoal hover:bg-gold-light'
                : 'hover:border-gold hover:text-gold'
            }`}
            onClick={() => setActiveCategory('all')}
          >
            All
          </Badge>
          {categories.map((cat) => (
            <Badge
              key={cat.id}
              variant={activeCategory === cat.id ? 'default' : 'outline'}
              className={`cursor-pointer px-4 py-2 text-sm transition-all ${
                activeCategory === cat.id
                  ? 'bg-gold text-charcoal hover:bg-gold-light'
                  : 'hover:border-gold hover:text-gold'
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.name}
            </Badge>
          ))}
        </motion.div>

        {/* Dietary Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {dietaryOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setActiveDietary(opt)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider rounded-full border transition-all ${
                activeDietary === opt
                  ? 'bg-charcoal text-gold-light border-gold'
                  : 'border-border text-muted-foreground hover:border-gold/50 hover:text-gold'
              }`}
            >
              {opt}
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-card rounded-lg p-6 animate-pulse">
                <div className="h-40 bg-muted rounded mb-4" />
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-full mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">
            No items found for the selected filters.
          </p>
        ) : (
          <div className="space-y-16">
            {filteredCategories.map((cat, catIdx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              >
                {activeCategory === 'all' && (
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-2xl font-bold">{cat.name}</h3>
                    {cat.description && (
                      <p className="text-muted-foreground text-sm mt-1">{cat.description}</p>
                    )}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cat.items.map((item, i) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: catIdx * 0.1 + i * 0.05 }}
                      className="group bg-card rounded-lg overflow-hidden border border-border/50 hover:border-gold/30 transition-all duration-300 hover:shadow-lg hover:shadow-gold/5"
                    >
                      {item.imageUrl && (
                        <div className="relative aspect-[4/3] overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          {item.featured && (
                            <div className="absolute top-3 left-3">
                              <Badge className="bg-gold text-charcoal text-[10px] uppercase tracking-wider">
                                Featured
                              </Badge>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-serif text-lg font-semibold group-hover:text-gold transition-colors">
                            {item.name}
                          </h4>
                          <span className="font-serif text-lg text-gold font-bold ml-2 shrink-0">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {item.description}
                        </p>
                        {item.dietaryTags && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {item.dietaryTags.split(',').map((tag) => (
                              <span
                                key={tag.trim()}
                                className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                  dietaryColors[tag.trim()] || 'bg-muted text-muted-foreground'
                                }`}
                              >
                                {tag.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                        <Button
                          onClick={() => addToCart(item)}
                          size="sm"
                          className="w-full bg-charcoal hover:bg-charcoal/80 text-cream group-hover:bg-gold group-hover:text-charcoal transition-all"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add to Order
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 z-40"
        >
          <Button
            onClick={() => setShowCart(true)}
            className="bg-gold hover:bg-gold-light text-charcoal rounded-full w-14 h-14 p-0 shadow-lg shadow-gold/30"
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </Button>
        </motion.div>
      )}

      {/* Cart Dialog */}
      <Dialog open={showCart} onOpenChange={setShowCart}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Your Order</DialogTitle>
          </DialogHeader>
          {cart.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">Your cart is empty</p>
          ) : (
            <>
              <div className="space-y-4 max-h-80 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    {item.imageUrl && (
                      <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded object-cover" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-gold text-sm font-semibold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="w-7 h-7"
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="w-7 h-7"
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="w-7 h-7 text-red-500 hover:text-red-600"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total</span>
                  <span className="font-serif text-2xl text-gold font-bold">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>
                <Button className="w-full bg-gold hover:bg-gold-light text-charcoal font-semibold py-5">
                  <Check className="w-4 h-4 mr-2" />
                  Place Order
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
