"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  getContent,
  updateContent,
  getLeads,
  uploadImage,
  logoutAdmin,
} from "@/lib/api";
import { SiteContent, MenuItem, MenuCategory, SubmitStatus } from "@/app/types/site";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Lead {
  _id: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}

type TabName = "content" | "menu" | "gallery" | "leads";

const CATEGORIES: MenuCategory[] = ["Starters", "Mains", "Desserts"];

// ─── Empty Menu Item ──────────────────────────────────────────────────────────

const EMPTY_MENU_ITEM: Omit<MenuItem, "_id"> = {
  name: "",
  description: "",
  price: 0,
  category: "Starters",
  image: "",
  isVeg: true,
};

// ─── Content Tab ─────────────────────────────────────────────────────────────

interface ContentTabProps {
  content: SiteContent;
}

function ContentTab({ content }: ContentTabProps) {
  const [form, setForm] = useState<Partial<SiteContent>>(content);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    try {
      await updateContent(form);
      setStatus("success");
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to update content");
      }
      setStatus("error");
    }
  }

  const isLoading: boolean = status === "loading";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-2xl">

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">
          Restaurant name
        </label>
        <input
          type="text"
          name="name"
          value={form.name ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">
          Hero headline
        </label>
        <input
          type="text"
          name="heroHeadline"
          value={form.heroHeadline ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">
          Hero subtext
        </label>
        <textarea
          name="heroSubtext"
          rows={3}
          value={form.heroSubtext ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="border border-stone-200 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:border-orange-400 disabled:opacity-50"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">
          About text
        </label>
        <textarea
          name="aboutText"
          rows={4}
          value={form.aboutText ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="border border-stone-200 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:border-orange-400 disabled:opacity-50"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Years open
          </label>
          <input
            type="text"
            name="statYears"
            value={form.statYears ?? ""}
            onChange={handleChange}
            disabled={isLoading}
            className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Dishes
          </label>
          <input
            type="text"
            name="statDishes"
            value={form.statDishes ?? ""}
            onChange={handleChange}
            disabled={isLoading}
            className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Rating
          </label>
          <input
            type="text"
            name="statRating"
            value={form.statRating ?? ""}
            onChange={handleChange}
            disabled={isLoading}
            className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-stone-700">
          Address
        </label>
        <input
          type="text"
          name="address"
          value={form.address ?? ""}
          onChange={handleChange}
          disabled={isLoading}
          className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Phone
          </label>
          <input
            type="text"
            name="phone"
            value={form.phone ?? ""}
            onChange={handleChange}
            disabled={isLoading}
            className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-stone-700">
            Hours
          </label>
          <input
            type="text"
            name="hours"
            value={form.hours ?? ""}
            onChange={handleChange}
            disabled={isLoading}
            className="border border-stone-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {status === "success" && (
        <p className="text-sm text-green-600">Content updated successfully</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-fit bg-orange-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Saving..." : "Save changes"}
      </button>

    </form>
  );
}

// ─── Menu Tab ─────────────────────────────────────────────────────────────────

interface MenuTabProps {
  menuItems: MenuItem[];
  onMenuUpdate: (updated: MenuItem[]) => void;
}

interface MenuItemFormState {
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
  isVeg: boolean;
}

function MenuTab({ menuItems, onMenuUpdate }: MenuTabProps) {
  const [items, setItems] = useState<MenuItem[]>(menuItems);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const [form, setForm] = useState<MenuItemFormState>({
    name: "",
    description: "",
    price: "",
    category: "Starters",
    image: "",
    isVeg: true,
  });

  function openAddForm(): void {
    setEditingId(null);
    setForm({
      name: "",
      description: "",
      price: "",
      category: "Starters",
      image: "",
      isVeg: true,
    });
    setShowForm(true);
    setErrorMessage("");
    setStatus("idle");
  }

  function openEditForm(item: MenuItem): void {
    setEditingId(item._id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
      isVeg: item.isVeg,
    });
    setShowForm(true);
    setErrorMessage("");
    setStatus("idle");
  }

  function closeForm(): void {
    setShowForm(false);
    setEditingId(null);
    setErrorMessage("");
    setStatus("idle");
  }

  function handleFormChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ): void {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleIsVegChange(e: ChangeEvent<HTMLSelectElement>): void {
    setForm((prev) => ({ ...prev, isVeg: e.target.value === "true" }));
  }

  async function handleImageUpload(
    e: ChangeEvent<HTMLInputElement>
  ): Promise<void> {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingId("form");
    setErrorMessage("");
    try {
      const url = await uploadImage(file);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to upload image");
      }
    } finally {
      setUploadingId(null);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const parsedPrice = parseFloat(form.price);

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage("Price must be a valid positive number");
      setStatus("error");
      return;
    }

    if (!form.image) {
      setErrorMessage("Please upload an image for this menu item");
      setStatus("error");
      return;
    }

    try {
      let updatedItems: MenuItem[];

      if (editingId) {
        updatedItems = items.map((item) =>
          item._id === editingId
            ? {
                ...item,
                name: form.name,
                description: form.description,
                price: parsedPrice,
                category: form.category,
                image: form.image,
                isVeg: form.isVeg,
              }
            : item
        );
      } else {
        const newItem: MenuItem = {
          _id: Date.now().toString(),
          name: form.name,
          description: form.description,
          price: parsedPrice,
          category: form.category,
          image: form.image,
          isVeg: form.isVeg,
        };
        updatedItems = [...items, newItem];
      }

      await updateContent({ menuItems: updatedItems });
      setItems(updatedItems);
      onMenuUpdate(updatedItems);
      setStatus("success");
      closeForm();
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to save menu item");
      }
      setStatus("error");
    }
  }

  async function handleDelete(id: string): Promise<void> {
    const updatedItems = items.filter((item) => item._id !== id);
    try {
      await updateContent({ menuItems: updatedItems });
      setItems(updatedItems);
      onMenuUpdate(updatedItems);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to delete menu item");
      }
    }
  }

  const isLoading: boolean = status === "loading";

  return (
    <div className="flex flex-col gap-6 max-w-3xl">

      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-500">
          {items.length} item{items.length !== 1 ? "s" : ""} on the menu
        </p>
        {!showForm && (
          <button
            onClick={openAddForm}
            className="bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors"
          >
            Add item
          </button>
        )}
      </div>

      {errorMessage && !showForm && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {/* Add / Edit form */}
      {showForm && (
        <div className="border border-stone-200 rounded-xl p-6 flex flex-col gap-4 bg-white">

          <h3 className="text-sm font-medium text-stone-900">
            {editingId ? "Edit menu item" : "Add new menu item"}
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-stone-600">
                  Item name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleFormChange}
                  disabled={isLoading}
                  placeholder="e.g. Paneer Tikka"
                  className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-stone-600">
                  Price (₹)
                </label>
                <input
                  type="number"
                  name="price"
                  required
                  min="1"
                  value={form.price}
                  onChange={handleFormChange}
                  disabled={isLoading}
                  placeholder="e.g. 220"
                  className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-stone-600">
                Description
              </label>
              <textarea
                name="description"
                required
                rows={2}
                value={form.description}
                onChange={handleFormChange}
                disabled={isLoading}
                placeholder="Short description of the dish"
                className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm resize-none focus:outline-none focus:border-orange-400 disabled:opacity-50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-stone-600">
                  Category
                </label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleFormChange}
                  disabled={isLoading}
                  className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50 bg-white"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-stone-600">
                  Type
                </label>
                <select
                  name="isVeg"
                  value={form.isVeg.toString()}
                  onChange={handleIsVegChange}
                  disabled={isLoading}
                  className="border border-stone-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 disabled:opacity-50 bg-white"
                >
                  <option value="true">Vegetarian</option>
                  <option value="false">Non vegetarian</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-stone-600">
                Item image
              </label>
              <div className="flex items-center gap-4">
                {form.image && (
                  <img
                    src={form.image}
                    alt="Menu item preview"
                    className="w-16 h-16 object-cover rounded-lg border border-stone-200"
                  />
                )}
                <label
                  className={`cursor-pointer border border-stone-200 text-stone-600 px-4 py-2 rounded-lg text-sm hover:border-stone-400 transition-colors ${
                    uploadingId === "form" || isLoading
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {uploadingId === "form"
                    ? "Uploading..."
                    : form.image
                    ? "Change image"
                    : "Upload image"}
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageUpload}
                    disabled={uploadingId === "form" || isLoading}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {errorMessage && (
              <p className="text-sm text-red-500">{errorMessage}</p>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={isLoading || uploadingId === "form"}
                className="bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? "Saving..." : editingId ? "Save changes" : "Add item"}
              </button>
              <button
                type="button"
                onClick={closeForm}
                disabled={isLoading}
                className="border border-stone-200 text-stone-600 px-5 py-2.5 rounded-lg text-sm hover:border-stone-400 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Menu items list */}
      {items.length === 0 ? (
        <p className="text-stone-400 text-sm">
          No menu items yet. Click Add item to get started.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex items-center gap-4 border border-stone-100 rounded-xl p-4 bg-white hover:border-stone-200 transition-colors"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-medium text-stone-900">
                    {item.name}
                  </p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded ${
                      item.isVeg
                        ? "bg-green-50 text-green-800"
                        : "bg-red-50 text-red-800"
                    }`}
                  >
                    {item.isVeg ? "veg" : "non-veg"}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5 truncate">
                  {item.description}
                </p>
                <p className="text-sm font-medium text-orange-600 mt-1">
                  ₹{item.price}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => openEditForm(item)}
                  className="text-xs border border-stone-200 text-stone-600 px-3 py-1.5 rounded-lg hover:border-stone-400 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="text-xs border border-red-200 text-red-500 px-3 py-1.5 rounded-lg hover:border-red-400 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

// ─── Gallery Tab ──────────────────────────────────────────────────────────────

interface GalleryTabProps {
  gallery: string[];
  onGalleryUpdate: (updated: string[]) => void;
}

function GalleryTab({ gallery, onGalleryUpdate }: GalleryTabProps) {
  const [uploading, setUploading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleUpload(e: ChangeEvent<HTMLInputElement>): Promise<void> {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMessage("");
    try {
      const url = await uploadImage(file);
      const updated = [...gallery, url];
      await updateContent({ gallery: updated });
      onGalleryUpdate(updated);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to upload image");
      }
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleDelete(urlToDelete: string): Promise<void> {
    const updated = gallery.filter((url) => url !== urlToDelete);
    try {
      await updateContent({ gallery: updated });
      onGalleryUpdate(updated);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Failed to delete image");
      }
    }
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">

      <div className="flex items-center gap-4">
        <label
          className={`cursor-pointer bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors ${
            uploading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {uploading ? "Uploading..." : "Upload image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
        <p className="text-stone-400 text-xs">
          Accepted formats: jpeg, png, webp. Max size: 5mb
        </p>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-500">{errorMessage}</p>
      )}

      {gallery.length === 0 ? (
        <p className="text-stone-400 text-sm">
          No images uploaded yet.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {gallery.map((url, index) => (
            <div key={index} className="relative group">
              <img
                src={url}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-40 object-cover rounded-xl"
              />
              <button
                onClick={() => handleDelete(url)}
                className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

// ─── Leads Tab ────────────────────────────────────────────────────────────────

interface LeadsTabProps {
  leads: Lead[];
}

function LeadsTab({ leads }: LeadsTabProps) {
  if (leads.length === 0) {
    return (
      <p className="text-stone-400 text-sm">No leads received yet.</p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-stone-100">
            <th className="pb-3 font-medium text-stone-700 pr-6">Name</th>
            <th className="pb-3 font-medium text-stone-700 pr-6">Phone</th>
            <th className="pb-3 font-medium text-stone-700 pr-6">Message</th>
            <th className="pb-3 font-medium text-stone-700">Received</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              key={lead._id}
              className="border-b border-stone-50 hover:bg-stone-50 transition-colors"
            >
              <td className="py-3 pr-6 text-stone-900">{lead.name}</td>
              <td className="py-3 pr-6 text-stone-600">{lead.phone}</td>
              <td className="py-3 pr-6 text-stone-600 max-w-xs truncate">
                {lead.message}
              </td>
              <td className="py-3 text-stone-400 whitespace-nowrap">
                {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabName>("content");
  const [content, setContent] = useState<SiteContent | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    async function fetchData(): Promise<void> {
      try {
        const [contentData, leadsData] = await Promise.all([
          getContent(),
          getLeads(),
        ]);
        setContent(contentData as unknown as SiteContent);
        setLeads(leadsData as unknown as Lead[]);
      } catch (error) {
        if (error instanceof Error) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage("Failed to load dashboard data");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  function handleLogout(): void {
    logoutAdmin();
    router.replace("/admin/login");
  }

  function handleGalleryUpdate(updated: string[]): void {
    if (!content) return;
    setContent({ ...content, gallery: updated });
  }

  function handleMenuUpdate(updated: MenuItem[]): void {
    if (!content) return;
    setContent({ ...content, menuItems: updated });
  }

  const TABS: { name: TabName; label: string }[] = [
    { name: "content", label: "Edit content" },
    { name: "menu", label: "Menu" },
    { name: "gallery", label: "Gallery" },
    { name: "leads", label: "Leads" },
  ];

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-stone-400 text-sm">Loading dashboard...</p>
      </main>
    );
  }

  if (errorMessage) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-sm">{errorMessage}</p>
      </main>
    );
  }

  if (!content) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-stone-400 text-sm">No content found.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-stone-50">

      <div className="bg-white border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-lg font-bold text-stone-900">
            RestroBase Admin
          </h1>
          <button
            onClick={handleLogout}
            className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        <div className="flex gap-1 mb-8 border-b border-stone-100">
          {TABS.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                activeTab === tab.name
                  ? "border-orange-600 text-orange-600"
                  : "border-transparent text-stone-500 hover:text-stone-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "content" && (
          <ContentTab content={content} />
        )}
        {activeTab === "menu" && (
          <MenuTab
            menuItems={content.menuItems}
            onMenuUpdate={handleMenuUpdate}
          />
        )}
        {activeTab === "gallery" && (
          <GalleryTab
            gallery={content.gallery}
            onGalleryUpdate={handleGalleryUpdate}
          />
        )}
        {activeTab === "leads" && (
          <LeadsTab leads={leads} />
        )}

      </div>
    </main>
  );
}