import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  Users,
  Search,
  RefreshCw,
  User,
  Mail,
  Phone,
  Shield,
  Briefcase,
  UserCheck,
  X,
} from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [error, setError] = useState("");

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
      console.error("Error fetching users:", err);
      setError(err.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Statistics
  const totalUsers = users.length;
  const customers = users.filter((u) => u.role === "customer").length;
  const providers = users.filter((u) => u.role === "provider").length;
  const admins = users.filter((u) => u.role === "admin").length;

  // Search + filter
  const filteredUsers = users.filter((user) => {
    const query = search.toLowerCase();

    const matchesSearch =
      !query ||
      user.full_name?.toLowerCase().includes(query) ||
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.phone?.toLowerCase().includes(query);

    const matchesRole =
      roleFilter === "all" || user.role === roleFilter;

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
        return "bg-gray-100 text-gray-700";
    }
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return <Shield size={14} />;
      case "provider":
        return <Briefcase size={14} />;
      default:
        return <User size={14} />;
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#4E1727]">
            User Management
          </h1>
          <p className="text-gray-500 mt-1">
            Manage customers, service providers, and administrators.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={totalUsers}
          icon={<Users size={20} />}
          color="bg-[#641E32]"
        />

        <StatCard
          title="Customers"
          value={customers}
          icon={<User size={20} />}
          color="bg-green-600"
        />

        <StatCard
          title="Providers"
          value={providers}
          icon={<Briefcase size={20} />}
          color="bg-blue-600"
        />

        <StatCard
          title="Administrators"
          value={admins}
          icon={<Shield size={20} />}
          color="bg-purple-600"
        />
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, or phone..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-[#641E32]/20 focus:border-[#641E32]"
            />
          </div>

          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#641E32] bg-white"
          >
            <option value="all">All Roles</option>
            <option value="customer">Customers</option>
            <option value="provider">Providers</option>
            <option value="admin">Administrators</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-800">Registered Users</h2>

          <span className="text-sm text-gray-500">
            {filteredUsers.length} users found
          </span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-gray-500">
            <RefreshCw className="animate-spin mx-auto mb-3" size={24} />
            Loading users...
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-red-600 mb-3">{error}</p>

            <button
              onClick={fetchUsers}
              className="px-4 py-2 rounded-lg bg-[#641E32] text-white hover:bg-[#4E1727]"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-16 text-center">
            <Users size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No users found</p>
            <p className="text-sm text-gray-400 mt-1">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="px-5 py-4 font-medium">User</th>
                  <th className="px-5 py-4 font-medium">Phone</th>
                  <th className="px-5 py-4 font-medium">Role</th>
                  <th className="px-5 py-4 font-medium">Joined</th>
                  <th className="px-5 py-4 font-medium">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map((user) => {
                  const displayName =
                    user.full_name || user.name || "Unnamed User";

                  return (
                    <tr key={user.id} className="hover:bg-gray-50 transition">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-[#641E32]/10 text-[#641E32] flex items-center justify-center font-semibold">
                            {displayName.charAt(0).toUpperCase()}
                          </div>

                          <div>
                            <p className="font-medium text-gray-800">
                              {displayName}
                            </p>
                            <p className="text-sm text-gray-500">
                              {user.email || "No email"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {user.phone || "—"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleStyle(
                            user.role
                          )}`}
                        >
                          {getRoleIcon(user.role)}
                          {user.role || "Unknown"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-500">
                        {formatDate(user.created_at)}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="px-3 py-2 rounded-lg text-sm font-medium text-[#641E32] bg-[#641E32]/5 hover:bg-[#641E32]/10 transition"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b">
              <h3 className="text-lg font-semibold text-[#4E1727]">
                User Details
              </h3>

              <button
                onClick={() => setSelectedUser(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#641E32]/10 text-[#641E32] flex items-center justify-center text-xl font-bold">
                  {(selectedUser.full_name ||
                    selectedUser.name ||
                    "U")[0].toUpperCase()}
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">
                    {selectedUser.full_name ||
                      selectedUser.name ||
                      "Unnamed User"}
                  </h4>

                  <span
                    className={`inline-flex items-center gap-1 mt-1 px-3 py-1 rounded-full text-xs font-medium capitalize ${getRoleStyle(
                      selectedUser.role
                    )}`}
                  >
                    {getRoleIcon(selectedUser.role)}
                    {selectedUser.role}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <DetailRow
                  icon={<Mail size={17} />}
                  label="Email"
                  value={selectedUser.email || "Not provided"}
                />

                <DetailRow
                  icon={<Phone size={17} />}
                  label="Phone"
                  value={selectedUser.phone || "Not provided"}
                />

                <DetailRow
                  icon={<User size={17} />}
                  label="User ID"
                  value={selectedUser.id}
                />

                <DetailRow
                  icon={<UserCheck size={17} />}
                  label="Registered On"
                  value={formatDate(selectedUser.created_at)}
                />
              </div>
            </div>

            <div className="p-5 border-t bg-gray-50 flex justify-end">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 rounded-lg bg-[#641E32] text-white hover:bg-[#4E1727]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Statistics Card
function StatCard({ title, value, icon, color }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold text-gray-800 mt-1">{value}</h3>
        </div>

        <div className={`${color} text-white p-3 rounded-xl`}>{icon}</div>
      </div>
    </div>
  );
}

// Detail Row
function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
      <div className="text-[#641E32] mt-0.5">{icon}</div>

      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm text-gray-800 break-all mt-0.5">{value}</p>
      </div>
    </div>
  );
}