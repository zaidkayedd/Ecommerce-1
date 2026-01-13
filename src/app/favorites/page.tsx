'use client';

import { useEffect, useState } from 'react';
import Link from "next/link";
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAuthStore } from '@/store/auth';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string | null;
  image: string | null;
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Watch',
    description: 'Elegant timepiece with precision engineering',
    price: 299.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&bg=white',
  },
  {
    id: '3',
    name: 'Leather Bag',
    description: 'Handcrafted luxury for everyday use',
    price: 349.99,
    category: 'Bags',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&bg=white',
  },
];

export default function FavoritesPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [favorites, setFavorites] = useState<Product[]>(mockProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    
    // In a real app, fetch favorites from API
    setLoading(false);
  }, [isAuthenticated, router]);

  if (loading) {
    return (
      <div className="container py-12 flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <p className="text-muted-foreground">Loading favorites...</p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="flex flex-col gap-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Heart className="h-8 w-8 text-secondary" />
            My Favorites
          </h1>
          <p className="text-muted-foreground text-lg">
            Your saved products for later
          </p>
        </div>

        {/* Favorites Grid */}
        {favorites.length === 0 ? (
          <Card className="border-muted bg-muted/30">
            <CardContent className="py-16">
              <div className="flex flex-col items-center gap-6 text-center">
                <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Heart className="h-10 w-10 text-secondary" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">No favorites yet</h3>
                  <p className="text-muted-foreground max-w-md">
                    Start exploring our products and add your favorites to save them for later.
                  </p>
                </div>
                <Button asChild className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  <Link href="/products">
                    <ShoppingBag className="h-4 w-4" />
                    Browse Products
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <Card key={product.id} className="overflow-hidden group hover:border-secondary/50 transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-square bg-white overflow-hidden relative">
                    <img
                      src={product.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&bg=white'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.category && (
                      <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                        {product.category}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{product.description}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center justify-between w-full">
                    <div className="text-2xl font-bold text-secondary">
                      ${product.price.toFixed(2)}
                    </div>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => {
                        setFavorites(favorites.filter(f => f.id !== product.id));
                      }}
                    >
                      <Heart className="h-4 w-4 fill-current text-secondary" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
