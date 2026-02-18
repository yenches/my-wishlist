"use client";

import { useState, useEffect } from "react";
import { Plus, LayoutGrid, X, Sparkles } from "lucide-react";
import { Button, GiftCard, Input } from "@/components/ui";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export default function Admin() {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Состояние формы
  const [form, setForm] = useState({ title: "", price: "", link: "", image: "", description: "" });

  const refresh = () => {
    fetch("/api/gifts", { cache: "no-store" })
      .then(r => r.json())
      .then(setItems)
      .catch(err => console.error("Ошибка загрузки:", err));
  };

  useEffect(() => { refresh(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Отправка формы...", form);

    try {
      const res = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setForm({ title: "", price: "", link: "", image: "", description: "" });
        setIsModalOpen(false);
        refresh(); // Обновляем список
      }
    } catch (error) {
      console.error("Ошибка при сохранении:", error);
    }
  };

  const handleDelete = async (id: any) => {
    if (confirm("Удалить это желание?")) {
      await fetch(`/api/gifts?id=${id}`, { method: "DELETE" });
      refresh();
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] p-6 md:p-10 text-white">
      <div className="max-w-6xl mx-auto">
        <nav className="flex items-center justify-between mb-12 pb-6 border-b border-white/5">
          <div className="flex items-center gap-6">
            <h2 className="text-2xl font-bold tracking-tighter">Admin Panel</h2>
            <Link href="/" className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <LayoutGrid size={16} /> На сайт
            </Link>
          </div>
          {/* Эта кнопка открывает модалку */}
          <Button onClick={() => {
            console.log("Кнопка нажата");
            setIsModalOpen(true);
          }}>
            <Plus size={18} /> Добавить желание
          </Button>
        </nav>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item: any) => (
            <GiftCard 
              key={item.id} 
              item={item} 
              onDelete={handleDelete} 
              showActions={true} 
            />
          ))}
        </div>
      </div>
      
      {/* МОДАЛЬНОЕ ОКНО */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Затемнение фона */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            {/* Контент окна */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[#0c0c0e] border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold flex items-center gap-3">
                  <Sparkles className="text-violet-500" />
                  Новое желание
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Название</label>
                  <Input 
                    required
                    value={form.title}
                    onChange={(e: any) => setForm({...form, title: e.target.value})}
                    placeholder="Например: Игровая консоль"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Цена</label>
                    <Input 
                      value={form.price}
                      onChange={(e: any) => setForm({...form, price: e.target.value})}
                      placeholder="50 000 ₽"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Фото (URL)</label>
                    <Input 
                      value={form.image}
                      onChange={(e: any) => setForm({...form, image: e.target.value})}
                      placeholder="https://..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500 ml-1">Ссылка на товар</label>
                  <Input 
                    value={form.link}
                    onChange={(e: any) => setForm({...form, link: e.target.value})}
                    placeholder="https://market.yandex.ru/..."
                  />
                </div>

                <Button type="submit" className="w-full h-14 text-lg mt-4">
                  Сохранить в список
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}