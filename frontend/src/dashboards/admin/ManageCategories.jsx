import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Briefcase,
  Wrench,
  Zap,
  Droplets,
  Truck,
  Sparkles,
  Loader2,
  RefreshCw,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const serviceIcons = {
  Briefcase,
  Wrench,
  Zap,
  Droplets,
  Truck,
  Sparkles,
};

const iconOptions = [
  { name: "Briefcase", icon: Briefcase },
  { name: "Wrench", icon: Wrench },
  { name: "Zap", icon: Zap },
  { name: "Droplets", icon: Droplets },
  { name: "Truck", icon: Truck },
  { name: "Sparkles", icon: Sparkles },
];

export default function ManageCategories() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const [message, setMessage] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    icon: "Briefcase",
  });

  // Fetch categories
  const fetchServices = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching categories:", error);
      setMessage({
        type: "error",
        text: "Failed to load categories: " + error.message,
      });
    } else {
      setServices(data || []);
    }

    setLoading(false);
    setRefreshing(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      icon: "Briefcase",
    });

    setEditingService(null);
  };

  // Open Add Modal
  const openAddModal = () => {
    resetForm();
    setMessage(null);
    setModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (service) => {
    setEditingService(service);

    setFormData({
      name: service.name || "",
      description: service.description || "",
      icon: service.icon || "Briefcase",
    });

    setMessage(null);
    setModalOpen(true);
  };

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Save category
  const handleSubmit = async (e) => {
    e.preventDefault();

    const categoryName = formData.name.trim();

    if (!categoryName) {
      setMessage({
        type: "error",
        text: "Please enter a category name.",
      });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      // Check for duplicate category names
      const { data: existingCategories, error: checkError } =
        await supabase
          .from("categories")
          .select("id, name")
          .ilike("name", categoryName);

      if (checkError) {
        throw checkError;
      }

      const duplicate = (existingCategories || []).find(
        (category) => category.id !== editingService?.id
      );

      if (duplicate) {
        setMessage({
          type: "error",
          text: "A category with this name already exists.",
        });
        setSaving(false);
        return;
      }

      const categoryData = {
        name: categoryName,
        description: formData.description.trim(),
        icon: formData.icon,
      };

      let result;

      if (editingService) {
        result = await supabase
          .from("categories")
          .update(categoryData)
          .eq("id", editingService.id);
      } else {
        result = await supabase
          .from("categories")
          .insert([categoryData]);
      }

      if (result.error) {
        throw result.error;
      }

      setModalOpen(false);
      resetForm();

      setMessage({
        type: "success",
        text: editingService
          ? "Category updated successfully."
          : "Category created successfully.",
      });

      await fetchServices(true);
    } catch (error) {
      console.error("Category save error:", error);

      setMessage({
        type: "error",
        text: error.message || "Something went wrong while saving.",
      });
    }

    setSaving(false);
  };

  // Delete category
  const handleDelete = async (service) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${service.name}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(service.id);
    setMessage(null);

    try {
      const { error } = await supabase
        .from("categories")
        .delete()
        .eq("id", service.id);

      if (error) {
        throw error;
      }

      setMessage({
        type: "success",
        text: `"${service.name}" deleted successfully.`,
      });

      await fetchServices(true);
    } catch (error) {
      console.error("Category deletion error:", error);

      setMessage({
        type: "error",
        text:
          error.message ||
          "Unable to delete this category. It may be linked to other records.",
      });
    }

    setDeletingId(null);
  };

  // Search
  const filteredServices = services.filter((service) =>
    (service.name || "")
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  const describedServices = services.filter(
    (service) => service.description?.trim()
  ).length;

  const undescribedServices = services.length - describedServices;

  // Statistic card
  const StatCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl border border-[#E9D8CC] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold text-[#641E32]">
            {value}
          </h2>
        </div>

        <div className="rounded-xl bg-[#F8EDE5] p-3 text-[#641E32]">
          <Icon size={24} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF9F4] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold tracking-wider text-[#D4A373]">
            SERVICE MANAGEMENT
          </p>

          <h1 className="text-3xl font-bold text-[#641E32]">
            Manage Categories
          </h1>

          <p className="mt-2 text-gray-500">
            Manage the service categories available on your platform.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#641E32] px-5 py-3 font-semibold text-white transition hover:bg-[#4E1727]"
        >
          <Plus size={20} />
          Add Category
        </button>
      </div>

      {/* Message */}
      {message && !modalOpen && (
        <div
          className={`mb-6 flex items-start gap-3 rounded-xl border p-4 ${
            message.type === "success"
              ? "border-green-200 bg-green-50 text-green-700"
              : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {message.type === "success" ? (
            <CheckCircle size={20} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
          )}

          <p className="text-sm font-medium">{message.text}</p>

          <button
            onClick={() => setMessage(null)}
            className="ml-auto"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Categories"
          value={services.length}
          icon={Briefcase}
        />

        <StatCard
          title="With Description"
          value={describedServices}
          icon={CheckCircle}
        />

        <StatCard
          title="Without Description"
          value={undescribedServices}
          icon={AlertCircle}
        />

        <StatCard
          title="Search Results"
          value={filteredServices.length}
          icon={Search}
        />
      </div>

      {/* Search and Refresh */}
      <div className="mb-6 rounded-2xl border border-[#E9D8CC] bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />

            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-12 pr-4 outline-none transition focus:border-[#641E32]"
            />
          </div>

          <button
            onClick={() => fetchServices(true)}
            disabled={refreshing}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
          >
            <RefreshCw
              size={18}
              className={refreshing ? "animate-spin" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {/* Categories */}
      {loading ? (
        <div className="flex min-h-[250px] items-center justify-center">
          <Loader2 className="animate-spin text-[#641E32]" size={35} />
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="rounded-2xl border border-[#E9D8CC] bg-white py-16 text-center">
          <Briefcase className="mx-auto mb-4 text-gray-300" size={45} />

          <h3 className="text-xl font-semibold text-gray-700">
            {search ? "No matching categories" : "No categories yet"}
          </h3>

          <p className="mt-2 text-gray-500">
            {search
              ? "Try searching with another category name."
              : "Start by adding your first service category."}
          </p>

          {!search && (
            <button
              onClick={openAddModal}
              className="mt-5 rounded-xl bg-[#641E32] px-5 py-3 font-semibold text-white hover:bg-[#4E1727]"
            >
              + Add Your First Category
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredServices.map((service) => {
            const Icon = serviceIcons[service.icon] || Briefcase;

            return (
              <div
                key={service.id}
                className="group rounded-2xl border border-[#E9D8CC] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="rounded-2xl bg-[#F8EDE5] p-4 text-[#641E32]">
                    <Icon size={28} />
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(service)}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-blue-50 hover:text-blue-600"
                      title="Edit Category"
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(service)}
                      disabled={deletingId === service.id}
                      className="rounded-lg p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      title="Delete Category"
                    >
                      {deletingId === service.id ? (
                        <Loader2 size={18} className="animate-spin" />
                      ) : (
                        <Trash2 size={18} />
                      )}
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-[#641E32]">
                  {service.name}
                </h3>

                <p className="mt-2 min-h-[48px] text-sm leading-6 text-gray-500">
                  {service.description || "No description added yet."}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                    <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    Available
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between bg-[#641E32] px-6 py-5 text-white">
              <div>
                <h2 className="text-xl font-bold">
                  {editingService ? "Edit Category" : "Add New Category"}
                </h2>

                <p className="mt-1 text-sm text-white/70">
                  {editingService
                    ? "Update category information"
                    : "Create a new service category"}
                </p>
              </div>

              <button
                onClick={() => {
                  if (!saving) {
                    setModalOpen(false);
                    resetForm();
                  }
                }}
                disabled={saving}
                className="rounded-lg p-2 transition hover:bg-white/10 disabled:opacity-50"
              >
                <X size={22} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {message && modalOpen && (
                <div
                  className={`rounded-xl p-3 text-sm ${
                    message.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {message.text}
                </div>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Category Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Example: Electrician"
                  required
                  maxLength={60}
                  disabled={saving}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#641E32] disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe this service..."
                  rows={3}
                  maxLength={300}
                  disabled={saving}
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#641E32] disabled:bg-gray-50"
                />
              </div>

              {/* Icon Selection */}
              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Select Icon
                </label>

                <div className="grid grid-cols-3 gap-3">
                  {iconOptions.map(({ name, icon: Icon }) => (
                    <button
                      type="button"
                      key={name}
                      disabled={saving}
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          icon: name,
                        }))
                      }
                      className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                        formData.icon === name
                          ? "border-[#641E32] bg-[#F8EDE5] text-[#641E32]"
                          : "border-gray-200 text-gray-500 hover:bg-gray-50"
                      } disabled:opacity-50`}
                    >
                      <Icon size={24} />
                      <span className="text-xs">{name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    setModalOpen(false);
                    resetForm();
                  }}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#641E32] px-4 py-3 font-semibold text-white transition hover:bg-[#4E1727] disabled:opacity-60"
                >
                  {saving && <Loader2 size={18} className="animate-spin" />}

                  {saving
                    ? "Saving..."
                    : editingService
                    ? "Update Category"
                    : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}