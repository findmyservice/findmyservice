import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
import {
  Users,
  Search,
  RefreshCw,
  ShieldCheck,
  User,
  Wrench,
  Calendar,
  Mail,
  Phone,
  Filter,
  AlertCircle,
} from "lucide-react";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setUsers(data || []);
    } catch (err) {
      console.error("Users fetch error:", err);
      setError(err.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      (user.full_name || "").toLowerCase().includes(searchText) ||
      (user.email || "").toLowerCase().includes(searchText) ||
      (user.phone || "").toLowerCase().includes(searchText);

    const matchesRole =
      roleFilter === "All" || user.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const getRoleStyle = (role) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-700";
      case "provider":
        return "bg-blue-100 text-blue-700";
      case "customer":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return ShieldCheck;
      case "provider":
        return Wrench;
      default:
        return User;
    }
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const roleCounts = {
    all: users.length,
    customer: users.filter((u) => u.role === "customer").length,
    provider: users.filter((u) => u.role === "provider").length,
    admin: users.filter((u) => u.role === "admin").length,
  };

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#292329]">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            User Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View and manage registered Find My Service accounts.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4E1727] disabled:opacity-60"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Users
        </button>
      </div>

      {/* Role Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Users",
            value: roleCounts.all,
            icon: Users,
            color: "#641E32",
          },
          {
            label: "Customers",
            value: roleCounts.customer,
            icon: User,
            color: "#16A34A",
          },
          {
            label: "Providers",
            value: roleCounts.provider,
            icon: Wrench,
            color: "#3B82F6",
          },
          {
            label: "Admins",
            value: roleCounts.admin,
            icon: ShieldCheck,
            color: "#9333EA",
          },
        ].map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{card.label}</p>
                  <h2 className="mt-2 text-3xl font-bold">
                    {loading ? "..." : card.value}
                  </h2>
                </div>

                <div
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: `${card.color}15`,
                    color: card.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email or phone..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#641E32] focus:ring-2 focus:ring-[#641E32]/10"
            />
          </div>

          {/* Role Filter */}
          <div className="relative lg:w-56">
            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#641E32]"
            >
              <option value="All">All Roles</option>
              <option value="customer">Customers</option>
              <option value="provider">Providers</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["All", "customer", "provider", "admin"].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                roleFilter === role
                  ? "bg-[#641E32] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {role === "All"
                ? `All Users (${roleCounts.all})`
                : `${role.charAt(0).toUpperCase() + role.slice(1)}s (${
                    roleCounts[role]
                  })`}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />

          <div>
            <p className="font-semibold">Unable to load users</p>
            <p className="mt-1 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="font-bold">Registered Users</h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredUsers.length} user(s) found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-500">
            Loading users...
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center">
            <Users size={40} className="mx-auto text-gray-300" />

            <p className="mt-3 font-medium text-gray-600">
              No users found
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px]">
              <thead className="bg-gray-50 text-left text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">User</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4">Joined</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => {
                  const RoleIcon = getRoleIcon(user.role);

                  return (
                    <tr
                      key={user.id}
                      className="transition hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#641E32]/10 font-bold text-[#641E32]">
                            {(user.full_name || "U")
                              .charAt(0)
                              .toUpperCase()}
                          </div>

                          <div>
                            <p className="font-semibold">
                              {user.full_name || "Unnamed User"}
                            </p>

                            <p className="text-xs text-gray-400">
                              ID: {user.id?.slice(0, 8)}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail size={14} className="text-gray-400" />
                            <span>{user.email || "No email"}</span>
                          </div>

                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Phone size={14} />
                            <span>{user.phone || "No phone"}</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getRoleStyle(
                            user.role
                          )}`}
                        >
                          <RoleIcon size={14} />
                          {user.role || "Unknown"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Calendar size={15} />
                          {formatDate(user.created_at)}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-[#D4A373]/30 bg-[#D4A373]/10 p-4">
        <p className="text-sm text-[#641E32]">
          <strong>Admin Note:</strong> This page currently provides user
          visibility and filtering. Account suspension, role changes, and
          deletion will be implemented separately with appropriate security
          controls.
        </p>
      </div>
    </div>
  );
}