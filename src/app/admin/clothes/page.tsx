"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";

interface Category {
  id: string;
  name: string;
}

interface ClothesSize {
  id: string;
  size: string;
  stock: number;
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
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function AdminClothesPage() {
  const [clothes, setClothes] = useState<Clothes[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteModal, setDeleteModal] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchClothes = async (page = 1) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/clothes?page=${page}&limit=10`);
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

  useEffect(() => {
    fetchClothes();
  }, []);

  const handleDelete = async (id: string) => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/clothes/${id}`, { method: "DELETE" });
      if (res.ok) {
        setClothes((prev) => prev.filter((item) => item.id !== id));
        setDeleteModal(null);
      }
    } catch (error) {
      console.error("Error deleting clothes:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredClothes = clothes.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Clothes</h1>
          <p className="text-muted-foreground mt-1">
            Manage your clothing inventory
          </p>
        </div>
        <Link href="/admin/clothes/new">
          <Button>
            <Plus className="h-4 w-4" />
            Add Clothes
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search clothes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-10"
        />
      </div>

      {/* Table */}
      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Product
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Category
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Price
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Gender
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Sizes
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-sm font-medium text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 skeleton rounded-lg" />
                        <div className="h-4 w-32 skeleton" />
                      </div>
                    </td>
                    <td className="px-4 py-3"><div className="h-4 w-20 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-16 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-16 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-24 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-16 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-20 skeleton ml-auto" /></td>
                  </tr>
                ))
              ) : filteredClothes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    No clothes found. Add your first item!
                  </td>
                </tr>
              ) : (
                filteredClothes.map((item) => (
                  <tr key={item.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg bg-muted relative overflow-hidden">
                          {item.imageUrl ? (
                            <Image
                              src={item.imageUrl}
                              alt={item.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl">
                              👕
                            </div>
                          )}
                        </div>
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {item.category.name}
                    </td>
                    <td className="px-4 py-3 font-medium">
                      ${item.price.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {item.gender}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 flex-wrap">
                        {item.sizes.map((s) => (
                          <span key={s.id} className="text-xs px-1.5 py-0.5 bg-muted rounded">
                            {s.size}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {item.isFeatured ? (
                        <span className="badge badge-primary">Featured</span>
                      ) : (
                        <span className="badge bg-muted text-muted-foreground">Regular</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/admin/clothes/${item.id}`}>
                          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                            <Eye className="h-4 w-4" />
                          </button>
                        </Link>
                        <Link href={`/admin/clothes/${item.id}/edit`}>
                          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
                            <Edit className="h-4 w-4" />
                          </button>
                        </Link>
                        <button
                          className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-destructive"
                          onClick={() => setDeleteModal(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(pagination.totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => fetchClothes(i + 1)}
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

      {/* Delete Modal */}
      <Modal
        isOpen={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Delete Clothes"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setDeleteModal(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="flex-1"
              isLoading={isDeleting}
              onClick={() => deleteModal && handleDelete(deleteModal)}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
