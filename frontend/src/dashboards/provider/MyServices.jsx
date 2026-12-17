import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  BriefcaseBusiness,
  Loader2,
  Save,
  X,
  CheckCircle,
  Wrench,
} from "lucide-react";

import { supabase } from "../../services/supabase";

const DEFAULT_SERVICES = [
  "Electrician",
  "Plumber",
  "Home Cleaning",
  "AC Repair",
  "Carpenter",
  "Painter",
  "Appliance Repair",
  "Pest Control",
  "Vehicle Repair",
  "Transport",
  "Other",
];

const INITIAL_FORM = {
  service_name: "",
  price: "",
  price_type: "Starting at",
  description: "",
};

function MyServices() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [providerId, setProviderId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(INITIAL_FORM);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    loadServices();
  }, []);

  // Show message
  const showNotification = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Load provider and services
  const loadServices = async () => {
    try {
      setLoading(true);
      setMessage("");

      // Get logged-in user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error("Please log in to manage your services.");
      }

      // providers.id references auth.users.id
      const { data: provider, error: providerError } = await supabase
        .from("providers")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();

      if (providerError) throw providerError;

      if (!provider) {
        throw new Error(
          "Your provider profile was not found. Please complete your provider registration."
        );
      }

      setProviderId(provider.id);

      // Load categories
      const { data: categoryData, error: categoryError } = await supabase
        .from("categories")
        .select("id, name")
        .order("name");

      if (categoryError) throw categoryError;

      setCategories(categoryData || []);

      // Load services from provider_services
      const { data: serviceData, error: serviceError } = await supabase
        .from("provider_services")
        .select("*")
        .eq("provider_id", provider.id)
        .order("created_at", { ascending: false });

      if (serviceError) throw serviceError;

      setServices(serviceData || []);
    } catch (error) {
      console.error("Load services error:", error);
      showNotification(
        error.message || "Unable to load services.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setForm(INITIAL_FORM);
    setEditingId(null);
    setShowForm(false);
  };

  // Open add form
  const openAddForm = () => {
    setMessage("");
    setForm(INITIAL_FORM);
    setEditingId(null);
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = (service) => {
    setMessage("");

    setForm({
      service_name: service.service_name || "",
      price: service.price?.toString() || "",
      price_type: service.price_type || "Starting at",
      description: service.description || "",
    });

    setEditingId(service.id);
    setShowForm(true);
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save service
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!providerId) {
      showNotification("Provider profile not found.", "error");
      return;
    }

    if (!form.service_name.trim()) {
      showNotification("Please select a service.", "error");
      return;
    }

    const price = Number(form.price);

    if (!form.price || !Number.isFinite(price) || price <= 0) {
      showNotification("Please enter a valid price.", "error");
      return;
    }

    try {
      setSaving(true);
      setMessage("");

      const servicePayload = {
        provider_id: providerId,
        service_name: form.service_name.trim(),
        price,
        price_type: form.price_type,
        description: form.description.trim(),
        is_active: true,
      };

      if (editingId) {
        // Update existing service
        const { data, error } = await supabase
          .from("provider_services")
          .update({
            service_name: servicePayload.service_name,
            price: servicePayload.price,
            price_type: servicePayload.price_type,
            description: servicePayload.description,
          })
          .eq("id", editingId)
          .eq("provider_id", providerId)
          .select()
          .single();

        if (error) throw error;

        setServices((previous) =>
          previous.map((service) =>
            service.id === editingId ? data : service
          )
        );

        showNotification("Service updated successfully.");
      } else {
        // Add new service
        const { data, error } = await supabase
          .from("provider_services")
          .insert(servicePayload)
          .select()
          .single();

        if (error) throw error;

        setServices((previous) => [data, ...previous]);

        showNotification("Service added successfully.");
      }

      resetForm();
    } catch (error) {
      console.error("Save service error:", error);

      showNotification(
        error.message || "Unable to save service.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete service
  const handleDelete = async (serviceId) => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this service?"
    );

    if (!confirmed) return;

    try {
      setSaving(true);
      setMessage("");

      const { error } = await supabase
        .from("provider_services")
        .delete()
        .eq("id", serviceId)
        .eq("provider_id", providerId);

      if (error) throw error;

      setServices((previous) =>
        previous.filter((service) => service.id !== serviceId)
      );

      showNotification("Service removed successfully.");
    } catch (error) {
      console.error("Delete service error:", error);

      showNotification(
        error.message || "Unable to remove service.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-[300px] flex items-center justify-center">
        <Loader2
          className="animate-spin text-[#641E32]"
          size={32}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#292329]">
            My Services
          </h1>

          <p className="text-gray-500 mt-1">
            Manage the services you provide to customers.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 px-5 py-3 bg-[#641E32] text-white rounded-xl hover:bg-[#4E1727] transition"
        >
          <Plus size={18} />
          Add Service
        </button>
      </div>

      {/* Notification */}
      {message && (
        <div
          className={`rounded-xl p-4 flex items-center gap-2 border ${
            messageType === "error"
              ? "bg-red-50 border-red-200 text-red-700"
              : "bg-green-50 border-green-200 text-green-700"
          }`}
        >
          {messageType === "error" ? (
            <X size={18} />
          ) : (
            <CheckCircle size={18} />
          )}

          {message}
        </div>
      )}

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-white border rounded-2xl p-5 sm:p-7 shadow-sm">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              {editingId ? "Edit Service" : "Add New Service"}
            </h2>

            <button
              onClick={resetForm}
              className="p-2 rounded-lg hover:bg-gray-100"
              type="button"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Service Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Category
              </label>

              <select
                name="service_name"
                value={form.service_name}
                onChange={handleChange}
                required
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#641E32]/10 focus:border-[#641E32]"
              >
                <option value="">Select a service</option>

                {categories.length > 0
                  ? categories.map((category) => (
                      <option
                        key={category.id}
                        value={category.name}
                      >
                        {category.name}
                      </option>
                    ))
                  : DEFAULT_SERVICES.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
              </select>
            </div>

            {/* Price and Price Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  placeholder="Enter price"
                  required
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#641E32]"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price Type
                </label>

                <select
                  name="price_type"
                  value={form.price_type}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#641E32]"
                >
                  <option value="Starting at">Starting at</option>
                  <option value="Fixed">Fixed Price</option>
                  <option value="Hourly">Per Hour</option>
                </select>
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Service Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows="4"
                placeholder="Describe the service you provide..."
                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#641E32] resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#641E32] text-white rounded-xl hover:bg-[#4E1727] disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Save size={18} />
                )}

                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Service"
                  : "Save Service"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 border rounded-xl text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

            </div>
          </form>
        </div>
      )}

      {/* Services List */}
      {services.length === 0 ? (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-12 text-center">

          <div className="w-16 h-16 bg-[#641E32]/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Wrench size={30} className="text-[#641E32]" />
          </div>

          <h3 className="text-lg font-semibold text-gray-800">
            No services added yet
          </h3>

          <p className="text-gray-500 mt-2">
            Add your services so customers can discover what you offer.
          </p>

          <button
            onClick={openAddForm}
            className="mt-5 px-5 py-3 bg-[#641E32] text-white rounded-xl hover:bg-[#4E1727]"
          >
            Add Your First Service
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition"
            >

              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#641E32]/5 flex items-center justify-center">
                  <BriefcaseBusiness
                    size={22}
                    className="text-[#641E32]"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => openEditForm(service)}
                    disabled={saving}
                    className="p-2 text-gray-500 hover:text-[#641E32] hover:bg-[#641E32]/5 rounded-lg"
                    title="Edit Service"
                  >
                    <Edit size={17} />
                  </button>

                  <button
                    onClick={() => handleDelete(service.id)}
                    disabled={saving}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete Service"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>

              {/* Service Name */}
              <h3 className="text-lg font-bold text-gray-800 mt-4">
                {service.service_name}
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-1 mt-3">
                <span className="text-2xl font-bold text-[#641E32]">
                  ₹{Number(service.price).toLocaleString("en-IN")}
                </span>

                <span className="text-sm text-gray-500">
                  {service.price_type === "Hourly"
                    ? "/hour"
                    : service.price_type === "Fixed"
                    ? "/fixed"
                    : ""}
                </span>
              </div>

              {/* Price Type */}
              <span className="inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-[#D4A373]/15 text-[#8B623D]">
                {service.price_type || "Starting at"}
              </span>

              {/* Description */}
              {service.description && (
                <p className="text-sm text-gray-500 mt-4 leading-relaxed">
                  {service.description}
                </p>
              )}

            </div>
          ))}

        </div>
      )}

      {/* Footer Info */}
      <div className="bg-[#D4A373]/10 border border-[#D4A373]/20 rounded-xl p-4">
        <p className="text-sm text-gray-600">
          <strong className="text-[#641E32]">Tip:</strong>{" "}
          Keep your service prices and descriptions updated.
          Clear information helps customers understand your services.
        </p>
      </div>

    </div>
  );
}

export default MyServices;