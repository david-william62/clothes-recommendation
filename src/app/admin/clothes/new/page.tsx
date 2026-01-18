"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
}

const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];

export default function NewClothesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    gender: "unisex",
    categoryId: "",
    isFeatured: false,
    sizes: [] as { size: string; stock: number }[],
  });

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const addSize = (size: string) => {
    if (!formData.sizes.find((s) => s.size === size)) {
      setFormData((prev) => ({
        ...prev,
        sizes: [...prev.sizes, { size, stock: 10 }],
      }));
    }
  };

  const removeSize = (size: string) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((s) => s.size !== size),
    }));
  };

  const updateSizeStock = (size: string, stock: number) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.map((s) =>
        s.size === size ? { ...s, stock: Math.max(0, stock) } : s
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const res = await fetch("/api/clothes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          const newErrors: Record<string, string> = {};
          data.errors.forEach((err: { path: string[]; message: string }) => {
            newErrors[err.path[0]] = err.message;
          });
          setErrors(newErrors);
        }
        return;
      }

      router.push("/admin/clothes");
    } catch (error) {
      console.error("Error creating clothes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <Link
        href="/admin/clothes"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Clothes
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Add New Clothes</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Classic Cotton T-Shirt"
              />
              <Input
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={handleChange}
                error={errors.price}
                placeholder="29.99"
              />
            </div>

            <div className="space-y-1.5">
              <label className="label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="input resize-none"
                placeholder="A comfortable and stylish cotton t-shirt..."
              />
            </div>

            <Input
              label="Image URL"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              error={errors.imageUrl}
              placeholder="https://example.com/image.jpg"
              hint="Enter a URL to the product image"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Category"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                error={errors.categoryId}
                placeholder="Select a category"
                options={categories.map((c) => ({ value: c.id, label: c.name }))}
              />
              <Select
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                options={[
                  { value: "male", label: "Men's" },
                  { value: "female", label: "Women's" },
                  { value: "unisex", label: "Unisex" },
                ]}
              />
            </div>

            {/* Sizes */}
            <div className="space-y-3">
              <label className="label">Available Sizes</label>
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((size) => {
                  const isSelected = formData.sizes.find((s) => s.size === size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => (isSelected ? removeSize(size) : addSize(size))}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {errors.sizes && (
                <p className="text-xs text-destructive">{errors.sizes}</p>
              )}

              {/* Stock inputs */}
              {formData.sizes.length > 0 && (
                <div className="mt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">Stock per size:</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {formData.sizes.map((s) => (
                      <div key={s.size} className="flex items-center gap-2">
                        <span className="text-sm font-medium w-8">{s.size}</span>
                        <input
                          type="number"
                          min="0"
                          value={s.stock}
                          onChange={(e) =>
                            updateSizeStock(s.size, parseInt(e.target.value) || 0)
                          }
                          className="input w-full"
                        />
                        <button
                          type="button"
                          onClick={() => removeSize(s.size)}
                          className="p-1 text-muted-foreground hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Featured Toggle */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isFeatured"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleChange}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="isFeatured" className="text-sm font-medium">
                Mark as Featured
              </label>
            </div>

            {/* Submit */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => router.push("/admin/clothes")}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" isLoading={isLoading}>
                <Plus className="h-4 w-4" />
                Add Clothes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
