"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Users, Shirt, FolderOpen, TrendingUp, Plus, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface Stats {
  totalUsers: number;
  totalClothes: number;
  totalCategories: number;
  featuredCount: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalClothes: 0,
    totalCategories: 0,
    featuredCount: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch users count
        const usersRes = await fetch("/api/users?limit=1");
        const usersData = await usersRes.json();

        // Fetch clothes count
        const clothesRes = await fetch("/api/clothes?limit=1");
        const clothesData = await clothesRes.json();

        // Fetch featured count
        const featuredRes = await fetch("/api/clothes?featured=true&limit=1");
        const featuredData = await featuredRes.json();

        // Fetch categories count
        const categoriesRes = await fetch("/api/categories");
        const categoriesData = await categoriesRes.json();

        setStats({
          totalUsers: usersData.pagination?.total || 0,
          totalClothes: clothesData.pagination?.total || 0,
          totalCategories: categoriesData.categories?.length || 0,
          featuredCount: featuredData.pagination?.total || 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
      href: "/admin/users",
    },
    {
      title: "Total Clothes",
      value: stats.totalClothes,
      icon: Shirt,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      href: "/admin/clothes",
    },
    {
      title: "Categories",
      value: stats.totalCategories,
      icon: FolderOpen,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
      href: "/admin/categories",
    },
    {
      title: "Featured Items",
      value: stats.featuredCount,
      icon: TrendingUp,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
      href: "/admin/featured",
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Overview of your clothing store
          </p>
        </div>
        <Link href="/admin/clothes/new">
          <Button>
            <Plus className="h-4 w-4" />
            Add New Clothes
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card hover className="h-full">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="mt-4">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  {isLoading ? (
                    <div className="h-8 w-16 skeleton mt-1" />
                  ) : (
                    <p className="text-3xl font-bold">{stat.value}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/clothes/new" className="block">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Plus className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Add New Clothes</p>
                  <p className="text-sm text-muted-foreground">Create a new clothing item</p>
                </div>
              </div>
            </Link>
            <Link href="/admin/categories" className="block">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <FolderOpen className="h-5 w-5 text-purple-500" />
                </div>
                <div>
                  <p className="font-medium">Manage Categories</p>
                  <p className="text-sm text-muted-foreground">Add or edit categories</p>
                </div>
              </div>
            </Link>
            <Link href="/admin/featured" className="block">
              <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary transition-colors">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <p className="font-medium">Featured Items</p>
                  <p className="text-sm text-muted-foreground">Manage featured clothes</p>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  1
                </div>
                <div>
                  <p className="font-medium">Create Categories</p>
                  <p className="text-sm text-muted-foreground">
                    Start by adding categories like T-Shirts, Jeans, Dresses, etc.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  2
                </div>
                <div>
                  <p className="font-medium">Add Clothing Items</p>
                  <p className="text-sm text-muted-foreground">
                    Add clothes with details like name, price, sizes, and images.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  3
                </div>
                <div>
                  <p className="font-medium">Feature Best Items</p>
                  <p className="text-sm text-muted-foreground">
                    Mark your best items as featured to highlight them.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
