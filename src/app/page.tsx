'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Star, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

const featuredProducts = [
  {
    id: '1',
    name: 'Premium Watch',
    description: 'Elegant timepiece with precision engineering',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&bg=white',
    category: 'Accessories',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Designer Sunglasses',
    description: 'UV protection meets modern style',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop&bg=white',
    category: 'Accessories',
    rating: 4.9,
  },
  {
    id: '3',
    name: 'Leather Bag',
    description: 'Handcrafted luxury for everyday use',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop&bg=white',
    category: 'Bags',
    rating: 4.7,
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="container">
          <div className="flex flex-col items-center text-center space-y-6">
            <Badge className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              New Collection 2025
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Discover Premium
              <span className="block text-secondary">Quality Products</span>
            </h1>
            <p className="max-w-[700px] text-lg md:text-xl text-muted-foreground">
              Explore our carefully curated collection of premium products designed for those who appreciate excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                <Link href="/products">
                  <ShoppingBag className="h-5 w-5" />
                  Shop Now
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container">
          <div className="flex flex-col items-center text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Products</h2>
            <p className="text-muted-foreground max-w-[600px]">
              Handpicked selection of our most popular items
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden group hover:border-secondary/50 transition-all duration-300">
                <CardHeader className="p-0">
                  <div className="aspect-square bg-white overflow-hidden relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                      {product.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-3">
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <CardDescription>{product.description}</CardDescription>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? 'fill-secondary text-secondary'
                            : 'text-muted-foreground'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">
                      {product.rating}
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex items-center justify-between w-full">
                    <div className="text-2xl font-bold text-secondary">
                      ${product.price.toFixed(2)}
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link href="/products">View Details</Link>
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
          
          <div className="flex justify-center mt-12">
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link href="/products">
                View All Products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-muted bg-muted/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <ShoppingBag className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Premium Quality</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Every product is carefully selected and inspected for the highest quality standards.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="border-muted bg-muted/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <Star className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Excellent Service</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Our dedicated team is always ready to assist you with any questions or concerns.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="border-muted bg-muted/30">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center mb-4">
                  <ArrowRight className="h-6 w-6 text-secondary" />
                </div>
                <CardTitle>Fast Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Quick and reliable shipping to ensure your products arrive on time.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
