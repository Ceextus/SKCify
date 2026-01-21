"use client";

import React, { useState, useEffect } from "react";
import { useSiteConfig } from "@/src/context/SiteConfigContext";
import { CldUploadWidget } from "next-cloudinary";
import { uploadPreset } from "@/src/lib/cloudinary";
import {
  Save,
  RefreshCw,
  ChevronDown,
  ChevronRight,
  Edit3,
  Home,
  Settings,
  Palette,
  Image,
  Type,
  Mail,
  MapPin,
  Menu,
  Plus,
  Trash2,
  X,
  ShoppingBag,
  Check,
  AlertCircle,
  QrCode,
  Download,
  LogOut,
  Upload,
} from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import { useRouter } from "next/navigation";
import Link from "next/link";

// Custom modal/toast - flowbite-react exports may not work correctly with current version

// Settings sections configuration
const settingsSections = [
  { id: "branding", title: "Branding", icon: Settings },
  { id: "hero", title: "Home Hero", icon: Image },
  { id: "menuHero", title: "Menu Hero", icon: Type },
  { id: "contact", title: "Contact Info", icon: Mail },
  { id: "location", title: "Location", icon: MapPin },
  { id: "theme", title: "Theme", icon: Palette },
  { id: "menuManagement", title: "Menu Items", icon: ShoppingBag },
  { id: "announcement", title: "Announcement", icon: AlertCircle },
  { id: "qrCode", title: "QR Menu", icon: QrCode },
];

const fieldConfigs = {
  branding: [
    { key: "brand.name", label: "Site Name", type: "text" },
    { key: "brand.logo", label: "Logo", type: "image" },
  ],
  hero: [
    { key: "hero.title", label: "Headline", type: "text" },
    { key: "hero.subtitle", label: "Subtitle", type: "textarea" },
    { key: "hero.buttonText", label: "Button Text", type: "text" },
    {
      key: "hero.backgroundImage",
      label: "Background Image",
      type: "image",
    },
  ],
  menuHero: [
    { key: "menuHero.title", label: "Menu Page Title", type: "text" },
    { key: "menuHero.subtitle", label: "Menu Page Subtitle", type: "text" },
  ],
  contact: [
    { key: "contact.email", label: "Email", type: "text" },
    { key: "contact.phone", label: "Phone", type: "text" },
    { key: "contact.address", label: "Address", type: "text" },
  ],
  location: [
    { key: "location.title", label: "Section Title", type: "text" },
    { key: "location.subtitle", label: "Description", type: "textarea" },
    { key: "location.mapUrl", label: "Google Maps Embed URL", type: "text" },
    { key: "location.buttonText", label: "Button Text", type: "text" },
  ],
  announcement: [
    { key: "announcement.isActive", label: "Enable Announcement", type: "toggle" },
    { key: "announcement.title", label: "Title", type: "text" },
    { key: "announcement.description", label: "Description", type: "textarea" },
    { key: "announcement.image", label: "Image (Optional)", type: "image" },
    { key: "announcement.buttonText", label: "Button Text", type: "text" },
    { key: "announcement.buttonLink", label: "Button Link", type: "text" },
  ],
  theme: [
    { key: "theme.primaryColor", label: "Primary Color", type: "color" },
    { key: "theme.secondaryColor", label: "Secondary Color", type: "color" },
    { key: "theme.backgroundColor", label: "Background Color", type: "color" },
    { key: "theme.textColor", label: "Text Color", type: "color" },
    { key: "adminPassword", label: "Admin Password", type: "text" },
  ],
};

const getNestedValue = (obj, path) => {
  if (!obj || !path) return "";
  return path.split(".").reduce((acc, part) => acc && acc[part], obj) || "";
};

const setNestedValue = (obj, path, value) => {
  const keys = path.split(".");
  const newObj = JSON.parse(JSON.stringify(obj));
  let current = newObj;
  for (let i = 0; i < keys.length - 1; i++) {
    if (!current[keys[i]]) current[keys[i]] = {};
    current = current[keys[i]];
  }
  current[keys[keys.length - 1]] = value;
  return newObj;
};

const SettingsPage = () => {
  const {
    siteConfig,
    updateConfig,
    isLoaded,
    isSaving,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem,
    addCategory,
    deleteCategory,
    isAuthenticated,
    logout,
    resetConfig,
  } = useSiteConfig();

  const router = useRouter();
  const [formData, setFormData] = useState(null);
  const [activeSection, setActiveSection] = useState("branding");
  const [editingField, setEditingField] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [showAddItem, setShowAddItem] = useState(false);
  const [newItem, setNewItem] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "",
  });
  const [editingItemId, setEditingItemId] = useState(null);
  const [qrUrl, setQrUrl] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setQrUrl(`${window.location.origin}/menu`);
    }
  }, []);

  // Toast state
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // Modal state
  const [modal, setModal] = useState({ show: false, type: "", data: null });

  useEffect(() => {
    if (isLoaded && siteConfig && !formData) {
      setFormData(JSON.parse(JSON.stringify(siteConfig)));
    }
  }, [isLoaded, siteConfig, formData]);

  // Protect route
  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      router.push("/login");
    }
  }, [isLoaded, isAuthenticated, router]);

  // Auto-hide toast
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
  };

  const handleChange = (path, value) => {
    let processedValue = value;

    // Auto-extract src from iframe tag for mapUrl
    if (path === "location.mapUrl" && value.includes("<iframe")) {
      const srcMatch = value.match(/src="([^"]+)"/);
      if (srcMatch && srcMatch[1]) {
        processedValue = srcMatch[1];
        showToast("Extracted map URL from iframe code!", "success");
      }
    }

    setFormData((prev) => setNestedValue(prev, path, processedValue));
  };

  const handleSave = () => {
    if (formData) {
      updateConfig(formData);
      showToast("Settings saved successfully!", "success");
    }
  };

  const handleReset = () => {
    setModal({ show: true, type: "reset", data: null });
  };

  const confirmReset = async () => {
    await resetConfig();
    setModal({ show: false, type: "", data: null });
    showToast("Settings reset to defaults!", "success");
    setTimeout(() => window.location.reload(), 1000);
  };

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      addCategory(newCategory.trim());
      setNewCategory("");
      showToast(`Category "${newCategory}" added!`, "success");
    }
  };

  const handleDeleteCategory = (category) => {
    setModal({ show: true, type: "deleteCategory", data: category });
  };

  const confirmDeleteCategory = () => {
    deleteCategory(modal.data);
    showToast(`Category "${modal.data}" deleted!`, "success");
    setModal({ show: false, type: "", data: null });
  };

  const handleAddItem = () => {
    if (newItem.title && newItem.price && newItem.category) {
      if (editingItemId) {
        updateMenuItem(editingItemId, newItem);
        showToast(`Item "${newItem.title}" updated!`, "success");
      } else {
        addMenuItem(newItem);
        showToast(`Item "${newItem.title}" added!`, "success");
      }
      setNewItem({
        title: "",
        description: "",
        price: "",
        image: "",
        category: "",
      });
      setEditingItemId(null);
      setShowAddItem(false);
    } else {
      showToast("Please fill in required fields", "error");
    }
  };

  const handleEditItem = (item) => {
    setNewItem({
      title: item.title,
      description: item.description,
      price: item.price,
      image: item.image,
      category: item.category,
    });
    setEditingItemId(item.id);
    setShowAddItem(true);
  };

  const handleDeleteItem = (item) => {
    setModal({ show: true, type: "deleteItem", data: item });
  };

  const confirmDeleteItem = () => {
    deleteMenuItem(modal.data.id);
    showToast(`Item "${modal.data.title}" deleted!`, "success");
    setModal({ show: false, type: "", data: null });
  };

  const downloadQRCode = () => {
    const canvas = document.getElementById("qr-menu-canvas");
    if (canvas) {
      const pngUrl = canvas.toDataURL("image/png");
      let downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "menu-qr-code.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      showToast("QR Code downloaded!", "success");
    }
  };

  if (!isLoaded || !formData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center">
        <div className="animate-pulse text-xl">Loading Settings...</div>
      </div>
    );
  }

  const currentFields = fieldConfigs[activeSection] || [];

  return (
    <div className="min-h-screen bg-base text-base flex font-poppins selection:bg-primary/30 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-4 right-4 z-[60]">
          <div className="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-lg p-4 shadow-lg">
            <div
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                toast.type === "success"
                  ? "bg-green-800 text-green-200"
                  : "bg-red-800 text-red-200"
              }`}
            >
              {toast.type === "success" ? (
                <Check className="h-5 w-5" />
              ) : (
                <AlertCircle className="h-5 w-5" />
              )}
            </div>
            <div className="text-sm font-normal text-white">
              {toast.message}
            </div>
            <button
              onClick={() => setToast({ ...toast, show: false })}
              className="ml-2 rounded-lg p-1.5 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {modal.show && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setModal({ show: false, type: "", data: null })}
          />
          <div className="relative bg-slate-800 rounded-xl border border-slate-700 p-6 max-w-md mx-4 shadow-xl">
            <button
              onClick={() => setModal({ show: false, type: "", data: null })}
              className="absolute top-3 right-3 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="text-center pt-2">
              <AlertCircle className="mx-auto mb-4 h-14 w-14 text-primary" />
              <h3 className="mb-5 text-lg font-normal text-slate-300">
                {modal.type === "reset" &&
                  "Are you sure you want to reset all settings?"}
                {modal.type === "deleteCategory" &&
                  `Delete category "${modal.data}"? This will also delete all items in this category.`}
                {modal.type === "deleteItem" &&
                  `Delete item "${modal.data?.title}"?`}
              </h3>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => {
                    if (modal.type === "reset") confirmReset();
                    if (modal.type === "deleteCategory")
                      confirmDeleteCategory();
                    if (modal.type === "deleteItem") confirmDeleteItem();
                  }}
                  className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors font-medium"
                >
                  Yes, I&apos;m sure
                </button>
                <button
                  onClick={() =>
                    setModal({ show: false, type: "", data: null })
                  }
                  className="px-5 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors font-medium"
                >
                  No, cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 md:bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col
        transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="p-8 border-b border-white/5 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Settings size={22} />
              </div>
              <h1 className="text-xl font-bold tracking-tight">Admin</h1>
            </div>
            <Link
              href="/"
              className="group flex items-center gap-2 text-sm text-white/50 hover:text-primary transition-all duration-300"
            >
              <Home
                size={14}
                className="group-hover:-translate-x-0.5 transition-transform"
              />
              <span>View Website</span>
            </Link>
          </div>
          {/* Close button for mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-white/50 hover:text-white absolute top-6 right-6"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setIsSidebarOpen(false); // Close sidebar on selection on mobile
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-white shadow-lg shadow-primary/20 scale-[1.02]"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-semibold">{section.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5 space-y-3">
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 text-white/40 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 text-sm font-medium"
          >
            <LogOut size={14} /> Logout
          </button>
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 text-white/20 rounded-xl hover:bg-red-500/5 hover:text-red-300/40 transition-all duration-300 text-[10px] uppercase tracking-widest font-bold"
          >
            <RefreshCw size={10} /> Factory Reset
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full min-w-0">
        {/* Top Bar */}
        <div className="h-20 bg-black/20 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 md:px-10 gap-4">
          <div className="flex items-center gap-4 overflow-hidden">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors flex-shrink-0"
            >
              <Menu size={24} />
            </button>
            <div className="min-w-0">
              <h2 className="text-lg md:text-2xl font-bold truncate">
                {settingsSections.find((s) => s.id === activeSection)?.title}
              </h2>
              <p className="hidden md:block text-sm text-white/40 mt-1">
                Configure your website appearance and content
              </p>
            </div>
          </div>
          <div className="flex gap-4 flex-shrink-0">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 md:px-8 py-2.5 bg-primary text-white font-bold rounded-xl hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl shadow-primary/20 text-sm md:text-base"
            >
              <Save size={18} />{" "}
              <span className="hidden sm:inline">Save Changes</span>
              <span className="sm:hidden">Save</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="max-w-4xl mx-auto">
            {activeSection === "qrCode" ? (
              <div className="max-w-2xl mx-auto py-4 md:py-10">
                <div className="group bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 p-6 md:p-12 text-center shadow-2xl relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center text-primary mx-auto mb-8 shadow-inner">
                      <QrCode size={40} />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      Generate Menu QR
                    </h3>
                    <p className="text-white/50 mb-10 max-w-sm mx-auto text-sm md:text-base">
                      Generate a high-quality QR code for your menu that
                      customers can scan to order.
                    </p>

                    <div className="mb-10 p-6 md:p-8 bg-white rounded-3xl inline-block shadow-2xl transform transition-transform duration-500 hover:scale-105">
                      <QRCodeCanvas
                        id="qr-menu-canvas"
                        value={qrUrl}
                        size={220}
                        level={"H"}
                        includeMargin={false}
                        imageSettings={{
                          src: siteConfig.brand.logo,
                          x: undefined,
                          y: undefined,
                          height: 40,
                          width: 40,
                          excavate: true,
                        }}
                      />
                    </div>

                    <div className="space-y-6 max-w-md mx-auto">
                      <div className="text-left">
                        <label className="text-sm font-bold text-white/40 mb-2 block uppercase tracking-widest px-2">
                          Menu URL
                        </label>
                        <input
                          type="text"
                          value={qrUrl}
                          onChange={(e) => setQrUrl(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm text-white/80"
                          placeholder="https://yourdomain.com/menu"
                        />
                      </div>

                      <button
                        onClick={downloadQRCode}
                        className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-primary text-white font-bold rounded-2xl hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-2xl shadow-primary/30 text-sm md:text-base"
                      >
                        <Download size={20} /> Download QR Code (PNG)
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-4 p-6 bg-white/5 rounded-3xl border border-white/5">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white/60 flex-shrink-0">
                    <AlertCircle size={24} />
                  </div>
                  <p className="text-sm text-white/40">
                    Scan the QR code after downloading to ensure it leads to
                    your latest live menu URL.
                  </p>
                </div>
              </div>
            ) : activeSection === "menuManagement" ? (
              <div className="space-y-6">
                {/* Categories */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-4 md:p-5">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Categories
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {siteConfig.menuCategories.map((cat) => (
                      <div
                        key={cat}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm ${cat === "All" ? "bg-primary/20 text-primary" : "bg-slate-700/50 text-slate-300"}`}
                      >
                        {cat}
                        {cat !== "All" && (
                          <button
                            onClick={() => handleDeleteCategory(cat)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <X size={12} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      placeholder="New category name..."
                      className="flex-1 bg-slate-900/50 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary min-w-0"
                    />
                    <button
                      onClick={handleAddCategory}
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-colors text-sm font-medium flex-shrink-0"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-4 md:p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Menu Items
                    </h3>
                    <button
                      onClick={() => {
                        setEditingItemId(null);
                        setNewItem({
                          title: "",
                          description: "",
                          price: "",
                          image: "",
                          category: "",
                        });
                        setShowAddItem(true);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-colors text-sm font-medium"
                    >
                      <Plus size={14} />{" "}
                      <span className="hidden sm:inline">Add Item</span>
                    </button>
                  </div>

                  {showAddItem && (
                    <div className="bg-slate-900/50 rounded-lg p-4 mb-4 border border-slate-600">
                      <h4 className="text-sm font-medium text-primary mb-3">
                        {editingItemId ? "Edit Item" : "Add New Item"}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        <input
                          type="text"
                          placeholder="Item name*"
                          value={newItem.title}
                          onChange={(e) =>
                            setNewItem({ ...newItem, title: e.target.value })
                          }
                          className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        />
                        <input
                          type="text"
                          placeholder="Price*"
                          value={newItem.price}
                          onChange={(e) =>
                            setNewItem({ ...newItem, price: e.target.value })
                          }
                          className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        />
                        <div className="flex items-center gap-2">
                          {newItem.image && (
                            <div className="w-10 h-10 rounded-lg overflow-hidden border border-slate-600 flex-shrink-0">
                              <img
                                src={newItem.image}
                                alt="Preview"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <CldUploadWidget
                            uploadPreset={uploadPreset}
                            onSuccess={(result) => {
                              setNewItem({ ...newItem, image: result.info.secure_url });
                              showToast("Image uploaded!", "success");
                            }}
                            onError={(error) => {
                              console.error("Upload error:", error);
                              showToast("Failed to upload image. Check console for details.", "error");
                            }}
                          >
                            {({ open }) => (
                              <button
                                type="button"
                                onClick={() => open()}
                                className="flex-1 flex items-center justify-center gap-2 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm text-slate-400 hover:border-primary hover:text-primary transition-colors"
                              >
                                <Upload size={14} />
                                {newItem.image ? "Change Image" : "Upload Image"}
                              </button>
                            )}
                          </CldUploadWidget>
                        </div>
                        <select
                          value={newItem.category}
                          onChange={(e) =>
                            setNewItem({ ...newItem, category: e.target.value })
                          }
                          className="bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary"
                        >
                          <option value="">Select category*</option>
                          {siteConfig.menuCategories
                            .filter((c) => c !== "All")
                            .map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                        </select>
                      </div>
                      <textarea
                        placeholder="Description"
                        value={newItem.description}
                        onChange={(e) =>
                          setNewItem({
                            ...newItem,
                            description: e.target.value,
                          })
                        }
                        className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary h-16 mb-3"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={handleAddItem}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500 transition-colors text-sm font-medium"
                        >
                          {editingItemId ? "Update Item" : "Add Item"}
                        </button>
                        <button
                          onClick={() => {
                            setShowAddItem(false);
                            setEditingItemId(null);
                            setNewItem({
                              title: "",
                              description: "",
                              price: "",
                              image: "",
                              category: "",
                            });
                          }}
                          className="px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 transition-colors text-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    {siteConfig.menuItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-slate-700 rounded-lg overflow-hidden flex-shrink-0">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-white text-sm truncate">
                              {item.title}
                            </span>
                            <span className="text-xs px-2 py-0.5 bg-slate-700 rounded text-slate-400 flex-shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-slate-500 text-xs truncate">
                            {item.description}
                          </p>
                        </div>
                        <span className="text-primary font-bold text-sm">
                          ${item.price}
                        </span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditItem(item)}
                            className="text-primary hover:opacity-80 p-1"
                          >
                            <Edit3 size={14} />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {currentFields.map((field) => {
                  const value = getNestedValue(formData, field.key);
                  return (
                    <div
                      key={field.key}
                      className="group bg-white/5 backdrop-blur-sm rounded-3xl border border-white/5 p-6 md:p-8 transition-all duration-300 hover:bg-white/[0.08] hover:border-white/10"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                        <div className="max-w-md">
                          <label className="text-lg font-bold text-white mb-2 block">
                            {field.label}
                          </label>
                          <p className="text-sm text-white/50 mb-4 md:mb-0">
                            Update the {field.label.toLowerCase()} of your
                            website
                          </p>
                        </div>

                        <div className="flex-1 max-w-lg w-full">
                          {field.type === "textarea" ? (
                            <textarea
                              value={value}
                              onChange={(e) =>
                                handleChange(field.key, e.target.value)
                              }
                              className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none h-32 text-sm text-white/80"
                              placeholder={`Enter ${field.label.toLowerCase()}...`}
                            />
                          ) : field.type === "toggle" ? (
                            <button
                              type="button"
                              onClick={() => handleChange(field.key, !value)}
                              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                                value ? "bg-primary" : "bg-slate-600"
                              }`}
                            >
                              <span
                                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                                  value ? "translate-x-7" : "translate-x-1"
                                }`}
                              />
                            </button>
                          ) : field.type === "image" ? (
                            <div className="space-y-3">
                              {value && (
                                <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-white/10">
                                  <img
                                    src={value}
                                    alt={field.label}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              )}
                              <CldUploadWidget
                                uploadPreset={uploadPreset}
                                onSuccess={(result) => {
                                  handleChange(field.key, result.info.secure_url);
                                  showToast("Image uploaded successfully!", "success");
                                }}
                                onError={(error) => {
                                  console.error("Upload error:", error);
                                  showToast("Failed to upload image", "error");
                                }}
                              >
                                {({ open }) => (
                                  <button
                                    type="button"
                                    onClick={() => open()}
                                    className="flex items-center gap-2 px-4 py-3 bg-primary/20 text-primary border border-primary/30 rounded-xl hover:bg-primary/30 transition-all text-sm font-medium"
                                  >
                                    <Upload size={16} />
                                    {value ? "Change Image" : "Upload Image"}
                                  </button>
                                )}
                              </CldUploadWidget>
                            </div>
                          ) : field.type === "color" ? (
                            <div className="flex items-center gap-6">
                              <div className="relative group/color">
                                <div
                                  className="w-20 h-20 rounded-2xl border-4 border-white/10 shadow-2xl transition-transform duration-300 group-hover/color:scale-110"
                                  style={{
                                    backgroundColor: value || "#000000",
                                  }}
                                />
                                <input
                                  type="color"
                                  value={value || "#000000"}
                                  onChange={(e) =>
                                    handleChange(field.key, e.target.value)
                                  }
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                              </div>
                              <div className="flex-1">
                                <input
                                  type="text"
                                  value={value || ""}
                                  onChange={(e) =>
                                    handleChange(field.key, e.target.value)
                                  }
                                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all text-sm font-mono uppercase text-white/80"
                                  placeholder="#000000"
                                />
                                <p className="text-white/30 text-xs mt-2">
                                  Pick a color or enter hex code
                                </p>
                              </div>
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={value}
                              onChange={(e) =>
                                handleChange(field.key, e.target.value)
                              }
                              className="w-full bg-black/40 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm text-white/80"
                              placeholder={`Enter ${field.label.toLowerCase()}...`}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
