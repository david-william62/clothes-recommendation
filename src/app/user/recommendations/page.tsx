"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { Filter, Search, SlidersHorizontal, Heart, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";

interface ClothesSize {
  id: string;
  size: string;
  stock: number;
}

interface Category {
  id: string;
  name: string;
}

interface Clothes {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  gender: string;
  isFeatured: boolean;
  category: Category;
  sizes: ClothesSize[];
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function RecommendationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [clothes, setClothes] = useState<Clothes[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedClothes, setSelectedClothes] = useState<Clothes | null>(null);
  const [filters, setFilters] = useState({
    categoryId: "",
    search: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [userPreferences, setUserPreferences] = useState<{ gender: string; size: string } | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // Fetch user preferences
  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const res = await fetch("/api/preferences");
        const data = await res.json();
        if (data.preference) {
          setUserPreferences(data.preference);
        } else {
          router.push("/user/preferences");
        }
      } catch (error) {
        console.error("Error fetching preferences:", error);
      }
    };

    if (session) {
      fetchPreferences();
    }
  }, [session, router]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories");
        const data = await res.json();
        if (data.categories) {
          setCategories(data.categories);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch clothes based on preferences
  useEffect(() => {
    const fetchClothes = async () => {
      if (!userPreferences) return;

      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        params.set("gender", userPreferences.gender);
        params.set("size", userPreferences.size);
        if (filters.categoryId) params.set("categoryId", filters.categoryId);

        const res = await fetch(`/api/clothes?${params.toString()}`);
        const data = await res.json();
        if (data.clothes) {
          setClothes(data.clothes);
          setPagination(data.pagination);
        }
      } catch (error) {
        console.error("Error fetching clothes:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchClothes();
  }, [userPreferences, filters.categoryId]);

  if (status === "loading" || !userPreferences) {
    return (
      <div className="min-h-[calc(100vh-12rem)] flex items-center justify-center">
        <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const filteredClothes = clothes.filter((item) =>
    item.name.toLowerCase().includes(filters.search.toLowerCase())
  );

  return (
    <div className="min-h-[calc(100vh-12rem)] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Recommended For You</h1>
          <p className="text-muted-foreground mt-2">
            Based on your preferences: {userPreferences.gender === "all" ? "All styles" : userPreferences.gender === "male" ? "Men's" : "Women's"} • Size {userPreferences.size}
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search clothes..."
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
              className="input pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="sm:w-auto"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {filters.categoryId && (
              <span className="ml-2 bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded-full">
                1
              </span>
            )}
          </Button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mb-6 p-4 bg-muted/30 rounded-xl animate-slideUp">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filter by Category
              </h3>
              {filters.categoryId && (
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, categoryId: "" }))}
                  className="text-sm text-primary hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilters((prev) => ({ ...prev, categoryId: "" }))}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !filters.categoryId
                    ? "bg-primary text-primary-foreground"
                    : "bg-background border border-border hover:bg-secondary"
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setFilters((prev) => ({ ...prev, categoryId: category.id }))}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filters.categoryId === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-background border border-border hover:bg-secondary"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Clothes Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="card p-4">
                <div className="aspect-square skeleton mb-4" />
                <div className="h-5 skeleton mb-2 w-3/4" />
                <div className="h-4 skeleton w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredClothes.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">👔</div>
            <h3 className="text-xl font-semibold mb-2">No clothes found</h3>
            <p className="text-muted-foreground mb-6">
              Try adjusting your filters or check back later for new arrivals.
            </p>
            <Link href="/user/preferences">
              <Button variant="outline">Update Preferences</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredClothes.map((item) => (
              <Card
                key={item.id}
                hover
                padding="none"
                className="overflow-hidden cursor-pointer group"
                onClick={() => setSelectedClothes(item)}
              >
                <div className="relative aspect-square bg-muted">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      👕
                    </div>
                  )}
                  {item.isFeatured && (
                    <div className="absolute top-2 left-2 badge badge-primary">
                      Featured
                    </div>
                  )}
                  <button
                    className="absolute top-2 right-2 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Wishlist functionality
                    }}
                  >
                    <Heart className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">{item.category.name}</p>
                  <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-lg font-bold text-primary">${item.price.toFixed(2)}</p>
                    <div className="flex gap-1">
                      {item.sizes.slice(0, 3).map((s) => (
                        <span key={s.id} className="text-xs px-1.5 py-0.5 bg-muted rounded">
                          {s.size}
                        </span>
                      ))}
                      {item.sizes.length > 3 && (
                        <span className="text-xs px-1.5 py-0.5 bg-muted rounded">
                          +{item.sizes.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-8">
            {[...Array(pagination.totalPages)].map((_, i) => (
              <button
                key={i}
                className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                  pagination.page === i + 1
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* Quick View Modal */}
        <Modal
          isOpen={!!selectedClothes}
          onClose={() => setSelectedClothes(null)}
          title={selectedClothes?.name}
          size="lg"
        >
          {selectedClothes && (
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 aspect-square bg-muted rounded-lg relative">
                {selectedClothes.imageUrl ? (
                  <Image
                    src={selectedClothes.imageUrl}
                    alt={selectedClothes.name}
                    fill
                    className="object-cover rounded-lg"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl">
                    👕
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-2">{selectedClothes.category.name}</p>
                <p className="text-2xl font-bold text-primary mb-4">
                  ${selectedClothes.price.toFixed(2)}
                </p>
                {selectedClothes.description && (
                  <p className="text-muted-foreground mb-4">{selectedClothes.description}</p>
                )}
                <div className="mb-4">
                  <p className="text-sm font-medium mb-2">Available Sizes:</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedClothes.sizes.map((s) => (
                      <span
                        key={s.id}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                          s.size === userPreferences.size
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary"
                        }`}
                      >
                        {s.size} {s.stock <= 5 && s.stock > 0 && `(${s.stock} left)`}
                      </span>
                    ))}
                  </div>
                </div>
                <Button className="w-full" size="lg">
                  <ExternalLink className="h-4 w-4" />
                  View Details
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
