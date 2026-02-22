"use client";

import { useState, useEffect } from "react";
import { Plus, LayoutGrid, X, Sparkles, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/Button";
import { GiftCard } from "@/components/GiftCard";
import { Input } from "@/components/Input";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { WishlistItem } from "@/lib/types";
import { toast } from "sonner";

export default function Admin() {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<WishlistItem | null>(null);
  const [filterOwner, setFilterOwner] = useState<string>("all");
  
  // Состояние формы
  const [form, setForm] = useState<Partial<WishlistItem>>({ title: "", price: 0, links: [], image: "", description: "", owner: "vadim" });

  // Состояние для загрузки изображений
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const refresh = () => {
    fetch("/api/gifts", { cache: "no-store" })
      .then(r => r.json())
      .then(data => {
        // Миграция данных на лету
        const mapped = data.map((item: any) => ({
            ...item,
            links: item.links || (item.link ? [{ title: "Купить", url: item.link }] : [])
        }));
        setItems(mapped);
      })
      .catch(err => {
        console.error("Ошибка загрузки:", err);
        toast.error("Ошибка загрузки данных");
      });
  };

  useEffect(() => { refresh(); }, []);

  const handleEdit = (item: WishlistItem) => {
    setEditingItem(item);
    setForm({
        ...item,
        links: item.links || [],
        owner: item.owner || "vadim"
    });

    if (item.image && item.image.startsWith('/uploads/')) {
        setImageMode('upload');
        setPreviewUrl(item.image);
        setSelectedFile(null);
    } else {
        setImageMode('url');
        setPreviewUrl(null);
        setSelectedFile(null);
    }

    setIsModalOpen(true);
  };

  const resetForm = () => {
    setForm({ title: "", price: 0, links: [], image: "", description: "", owner: "vadim" });
    setEditingItem(null);
    setIsModalOpen(false);
    setSelectedFile(null);
    setPreviewUrl(null);
    setImageMode('url');
  }

  const handleAddLink = () => {
    setForm({
        ...form,
        links: [...(form.links || []), { title: "", url: "" }]
    });
  };

  const handleLinkChange = (index: number, field: "title" | "url", value: string) => {
    const newLinks = [...(form.links || [])];
    newLinks[index] = { ...newLinks[index], [field]: value };
    setForm({ ...form, links: newLinks });
  };

  const handleRemoveLink = (index: number) => {
    const newLinks = [...(form.links || [])];
    newLinks.splice(index, 1);
    setForm({ ...form, links: newLinks });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const clearFile = () => {
      setSelectedFile(null);
      setPreviewUrl(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валидация
    if (!form.title) {
        toast.error("Название обязательно");
        return;
    }
    if (form.price === undefined || isNaN(Number(form.price))) {
        toast.error("Цена должна быть числом");
        return;
    }

    if (imageMode === 'url' && form.image) {
        try {
            new URL(form.image);
        } catch (_) {
            toast.error("Введите корректный URL картинки");
            return;
        }
    }

    if (form.links) {
        for (const link of form.links) {
            if (!link.title || !link.url) {
                toast.error("Заполните название и URL для всех ссылок");
                return;
            }
            try {
                new URL(link.url);
            } catch (_) {
                toast.error(`Некорректный URL: ${link.url}`);
                return;
            }
        }
    }


    try {
      const method = editingItem ? "PATCH" : "POST";

      const formData = new FormData();
      if (editingItem) {
          formData.append('id', String(editingItem.id));
      }
      formData.append('title', form.title || "");
      formData.append('price', String(form.price));
      formData.append('description', form.description || "");
      formData.append('owner', form.owner || "vadim");
      formData.append('links', JSON.stringify(form.links || []));

      if (imageMode === 'upload') {
          if (selectedFile) {
              formData.append('file', selectedFile);
          } else if (!previewUrl) {
              // User cleared the image in upload mode
              formData.append('image', "");
          }
          // If selectedFile is null but previewUrl exists, we are keeping the old image.
          // We don't append 'image' or 'file', so backend preserves it.
      } else {
          // URL mode
          formData.append('image', form.image || "");
      }

      const loadingToast = toast.loading("Сохранение...");

      const res = await fetch("/api/gifts", {
        method,
        body: formData,
      });

      toast.dismiss(loadingToast);

      if (res.ok) {
        toast.success(editingItem ? "Желание обновлено" : "Желание добавлено");
        resetForm();
        refresh();
      } else {
        toast.error("Ошибка при сохранении");
      }
    } catch (error) {
      console.error("Ошибка при сохранении:", error);
      toast.error("Ошибка сети");
    }
  };

  const handleDelete = async (id: number) => {
    // Используем нативный confirm, так как Sonner - это тосты, а не модалки подтверждения.
    // Можно заменить на кастомный UI, но пока оставим confirm для скорости.
    if (confirm("Удалить это желание?")) {
      const loadingToast = toast.loading("Удаление...");
      try {
        await fetch(`/api/gifts?id=${id}`, { method: "DELETE" });
        toast.dismiss(loadingToast);
        toast.success("Желание удалено");
        refresh();
      } catch (e) {
        toast.dismiss(loadingToast);
        toast.error("Ошибка удаления");
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] p-6 md:p-10 text-white font-sans">
      <div className="max-w-6xl mx-auto">
        <nav className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-6 border-b border-white/5">
          <div className="flex w-full md:w-auto items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-bold tracking-tighter">Admin Panel</h2>
            <Link href="/" className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 text-sm bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
              <LayoutGrid size={16} /> <span className="hidden sm:inline">На сайт</span>
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
             <div className="flex bg-white/5 rounded-lg p-1 border border-white/5 w-full sm:w-auto justify-center">
                {["all", "vadim", "margarita"].map((o) => (
                    <button
                      key={o}
                      onClick={() => setFilterOwner(o)}
                      className={`flex-1 sm:flex-none px-3 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${filterOwner === o ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
                    >
                      {o}
                    </button>
                ))}
             </div>

             <Button
                onClick={() => {
                  resetForm();
                  setIsModalOpen(true);
                }}
                className="w-full sm:w-auto"
             >
                <Plus size={18} /> Добавить желание
             </Button>
           </div>
        </nav>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items
            .filter(i => filterOwner === 'all' || (i.owner || 'vadim') === filterOwner)
            .map((item) => (
            <GiftCard 
              key={item.id} 
              item={item} 
              onDelete={handleDelete} 
              onEdit={handleEdit}
              showActions={true} 
            />
          ))}
        </div>
      </div>
      
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetForm}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#0c0c0e] border border-white/10 rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8 sticky top-0 bg-[#0c0c0e] pb-4 z-10 border-b border-white/5">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Sparkles className="text-violet-500" />
                  {editingItem ? "Редактировать желание" : "Новое желание"}
                </h2>
                <button onClick={resetForm} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Владелец и Статус</label>
                   <div className="flex flex-wrap gap-4 p-2 bg-zinc-900/50 rounded-xl border border-white/5 items-center justify-between">
                      <div className="flex gap-4">
                          {["vadim", "margarita"].map((o) => (
                            <label key={o} className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors text-zinc-400">
                              <input
                                  type="radio"
                                  name="owner"
                                  value={o}
                                  checked={(form.owner || "vadim") === o}
                                  onChange={(e) => setForm({...form, owner: e.target.value})}
                                  className="accent-violet-500 w-4 h-4"
                              />
                              <span className="capitalize text-sm font-medium">{o}</span>
                            </label>
                          ))}
                      </div>

                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Название</label>
                  <Input 
                    required
                    value={form.title}
                    onChange={(e) => setForm({...form, title: e.target.value})}
                    placeholder="Например: Игровая консоль"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Цена</label>
                    <Input 
                      value={form.price || ""}
                      type="number"
                      onChange={(e) => setForm({...form, price: Number(e.target.value)})}
                      placeholder="50000"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Фото</label>
                    <div className="flex bg-zinc-900/50 rounded-lg p-1 border border-white/5 mb-2 w-full">
                        <button
                            type="button"
                            onClick={() => setImageMode('url')}
                            className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${imageMode === 'url' ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
                        >
                            URL
                        </button>
                        <button
                            type="button"
                            onClick={() => setImageMode('upload')}
                            className={`flex-1 py-1.5 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${imageMode === 'upload' ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-zinc-300"}`}
                        >
                            Файл
                        </button>
                    </div>

                    {imageMode === 'url' ? (
                        <Input
                            value={form.image}
                            onChange={(e) => setForm({...form, image: e.target.value})}
                            placeholder="https://..."
                        />
                    ) : (
                        <div className="relative">
                            {!previewUrl ? (
                                 <label className="flex flex-col items-center justify-center w-full h-[42px] border border-white/10 rounded-xl cursor-pointer hover:border-violet-500 hover:bg-zinc-900/50 transition-colors bg-zinc-900/30">
                                    <div className="flex items-center gap-2">
                                        <Upload className="w-4 h-4 text-zinc-500" />
                                        <span className="text-sm text-zinc-500 font-medium">Загрузить фото</span>
                                    </div>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                </label>
                            ) : (
                                <div className="relative w-full h-32 bg-zinc-900 rounded-xl overflow-hidden border border-white/10 group">
                                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={clearFile}
                                        className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors backdrop-blur-sm"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                   <div className="flex items-center justify-between">
                     <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Ссылки на магазины</label>
                     <button type="button" onClick={handleAddLink} className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
                        <Plus size={12} /> Добавить ссылку
                     </button>
                   </div>

                   <div className="space-y-3">
                      {form.links && form.links.map((link, index) => (
                          <div key={index} className="flex gap-2 items-center">
                              <Input
                                  placeholder="Название (напр. Яндекс)"
                                  value={link.title}
                                  onChange={(e) => handleLinkChange(index, "title", e.target.value)}
                                  className="w-1/3 text-sm py-2"
                              />
                              <Input
                                  placeholder="URL (https://...)"
                                  value={link.url}
                                  onChange={(e) => handleLinkChange(index, "url", e.target.value)}
                                  className="flex-1 text-sm py-2"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveLink(index)}
                                className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                              >
                                  <Trash2 size={16} />
                              </button>
                          </div>
                      ))}
                      {(!form.links || form.links.length === 0) && (
                          <div className="text-sm text-zinc-600 italic px-2">Нет ссылок</div>
                      )}
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Описание</label>
                  <textarea
                    value={form.description || ""}
                    onChange={(e) => setForm({...form, description: e.target.value})}
                    placeholder="Подробное описание..."
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all min-h-[100px] resize-y"
                  />
                </div>

                <Button type="submit" className="w-full h-14 text-lg mt-4">
                  {editingItem ? "Сохранить изменения" : "Сохранить в список"}
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
