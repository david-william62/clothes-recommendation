"use client";

import { useState, useEffect } from "react";
import { Search, Users, Mail, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";

interface UserPreference {
  gender: string;
  size: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  preference: UserPreference | null;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async (page = 1, searchQuery = "") => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      params.set("page", page.toString());
      if (searchQuery) params.set("search", searchQuery);
      const res = await fetch(`/api/users?${params.toString()}`);
      const data = await res.json();
      if (data.users) {
        setUsers(data.users);
        setPagination(data.pagination);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchUsers(1, search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-bold">Users</h1>
        <p className="text-muted-foreground mt-1">View registered users</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-10" />
      </div>

      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Email</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Preferences</th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3"><div className="h-4 w-32 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-40 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-16 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-24 skeleton" /></td>
                    <td className="px-4 py-3"><div className="h-4 w-24 skeleton" /></td>
                  </tr>
                ))
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">No users found.</td></tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 flex items-center gap-2 text-muted-foreground"><Mail className="h-4 w-4" />{user.email}</td>
                    <td className="px-4 py-3"><span className={`badge ${user.role === "admin" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>{user.role}</span></td>
                    <td className="px-4 py-3">{user.preference ? <span className="capitalize">{user.preference.gender} • {user.preference.size}</span> : <span className="text-muted-foreground">Not set</span>}</td>
                    <td className="px-4 py-3 flex items-center gap-2 text-muted-foreground"><Calendar className="h-4 w-4" />{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {[...Array(pagination.totalPages)].map((_, i) => (
            <button key={i} onClick={() => fetchUsers(i + 1, search)} className={`w-10 h-10 rounded-lg font-medium ${pagination.page === i + 1 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>{i + 1}</button>
          ))}
        </div>
      )}

      {pagination && <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground"><Users className="h-4 w-4" />Showing {users.length} of {pagination.total} users</div>}
    </div>
  );
}
