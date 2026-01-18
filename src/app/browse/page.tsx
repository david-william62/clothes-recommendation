"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Search, SlidersHorizontal, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Category {
  id: string;
  name: string;
}

interface Clothes {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  gender: string;
  isFeatured: boolean;
  category: Category;
  sizes: { size: string; stock: number }[];
}

export default function BrowsePage() {
  const [clothes, setClothes] = useState<Clothes[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ search: "", categoryId: "", gender: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [clothesRes, categoriesRes] = await Promise.all([
          fetch("/api/clothes?limit=50"),
          fetch("/api/categories"),
        ]);
        const clothesData = await clothesRes.json();
        const categoriesData = await categoriesRes.json();
        if (clothesData.clothes) setClothes(clothesData.clothes);
        if (categoriesData.categories) setCategories(categoriesData.categories);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredClothes = clothes.filter((item) => {
    if (filters.search && !item.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.categoryId && item.category.id !== filters.categoryId) return false;
    if (filters.gender && item.gender !== filters.gender && item.gender !== "unisex") return false;
    return true;
  });

  return (
    <div className="min-h-[calc(100vh-12rem)] py-8 px-4 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Browse Collection</h1>
          <p className="text-muted-foreground mt-2">Explore our complete clothing collection</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search..." value={filters.search} onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))} className="input pl-10" />
          </div>
          <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </Button>
        </div>

        {showFilters && (
          <div className="mb-6 p-4 bg-muted/30 rounded-xl animate-slideUp space-y-4">
            <div>
              <h3 className="font-medium mb-2 flex items-center gap-2"><Filter className="h-4 w-4" />Category</h3>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setFilters((p) => ({ ...p, categoryId: "" }))} className={`px-3 py-1.5 rounded-lg text-sm ${!filters.categoryId ? "bg-primary text-white" : "bg-secondary"}`}>All</button>
                {categories.map((c) => (
                  <button key={c.id} onClick={() => setFilters((p) => ({ ...p, categoryId: c.id }))} className={`px-3 py-1.5 rounded-lg text-sm ${filters.categoryId === c.id ? "bg-primary text-white" : "bg-secondary"}`}>{c.name}</button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-medium mb-2">Gender</h3>
              <div className="flex flex-wrap gap-2">
                {["", "male", "female"].map((g) => (
                  <button key={g} onClick={() => setFilters((p) => ({ ...p, gender: g }))} className={`px-3 py-1.5 rounded-lg text-sm ${filters.gender === g ? "bg-primary text-white" : "bg-secondary"}`}>{g || "All"}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (<Card key={i} padding="none"><div className="aspect-square skeleton" /><div className="p-4"><div className="h-4 skeleton mb-2 w-3/4" /><div className="h-4 skeleton w-1/2" /></div></Card>))}
          </div>
        ) : filteredClothes.length === 0 ? (
          <div className="text-center py-16"><div className="text-6xl mb-4">👔</div><h3 className="text-xl font-semibold">No items found</h3></div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredClothes.map((item) => (
              <Card key={item.id} hover padding="none" className="overflow-hidden group">
                <div className="relative aspect-square bg-muted">
                  {item.imageUrl ? <Image src={item.imageUrl} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform" /> : <div className="w-full h-full flex items-center justify-center text-4xl">👕</div>}
                  {item.isFeatured && <div className="absolute top-2 left-2 badge badge-primary">Featured</div>}
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">{item.category.name}</p>
                  <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                  <p className="text-lg font-bold text-primary mt-1">${item.price.toFixed(2)}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
