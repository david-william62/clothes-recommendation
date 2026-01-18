"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, StarOff } from "lucide-react";
import { Card } from "@/components/ui/card";

interface Clothes {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  isFeatured: boolean;
  category: { name: string };
}

export default function AdminFeaturedPage() {
  const [clothes, setClothes] = useState<Clothes[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchClothes = async () => {
      try {
        const res = await fetch("/api/clothes?limit=50");
        const data = await res.json();
        if (data.clothes) setClothes(data.clothes);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchClothes();
  }, []);

  const toggleFeatured = async (id: string, isFeatured: boolean) => {
    try {
      const item = clothes.find((c) => c.id === id);
      if (!item) return;
      
      await fetch(`/api/clothes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: item.name,
          price: item.price,
          gender: "unisex",
          categoryId: "temp",
          isFeatured: !isFeatured,
          sizes: [{ size: "M", stock: 10 }],
        }),
      });
      
      setClothes((prev) =>
        prev.map((c) => (c.id === id ? { ...c, isFeatured: !isFeatured } : c))
      );
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const featured = clothes.filter((c) => c.isFeatured);
  const regular = clothes.filter((c) => !c.isFeatured);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-bold">Featured Items</h1>
        <p className="text-muted-foreground mt-1">Manage which items appear as featured</p>
      </div>

      {/* Featured Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
          Featured ({featured.length})
        </h2>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <Card key={i} padding="sm"><div className="aspect-square skeleton" /></Card>
            ))}
          </div>
        ) : featured.length === 0 ? (
          <Card className="text-center py-8 text-muted-foreground">
            No featured items. Click the star on items below to feature them.
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((item) => (
              <Card key={item.id} padding="none" className="overflow-hidden group" hover>
                <div className="relative aspect-square bg-muted">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-3xl">👕</div>
                  )}
                  <button
                    onClick={() => toggleFeatured(item.id, item.isFeatured)}
                    className="absolute top-2 right-2 p-2 bg-yellow-500 text-white rounded-full"
                  >
                    <Star className="h-4 w-4 fill-white" />
                  </button>
                </div>
                <div className="p-3">
                  <p className="font-medium text-sm truncate">{item.name}</p>
                  <p className="text-primary font-bold">${item.price.toFixed(2)}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* All Items */}
      <div>
        <h2 className="text-xl font-semibold mb-4">All Items ({regular.length})</h2>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <Card key={i} padding="sm"><div className="aspect-square skeleton" /></Card>
            ))}
          </div>
        ) : regular.length === 0 ? (
          <Card className="text-center py-8 text-muted-foreground">All items are featured.</Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {regular.map((item) => (
              <Card key={item.id} padding="none" className="overflow-hidden group" hover>
                <div className="relative aspect-square bg-muted">
                  {item.imageUrl ? (
                    <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl">👕</div>
                  )}
                  <button
                    onClick={() => toggleFeatured(item.id, item.isFeatured)}
                    className="absolute top-2 right-2 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <StarOff className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-2">
                  <p className="text-sm truncate">{item.name}</p>
                  <p className="text-primary text-sm font-bold">${item.price.toFixed(2)}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
