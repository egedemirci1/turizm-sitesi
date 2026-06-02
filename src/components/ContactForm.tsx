"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-sm bg-teal/5 p-8 text-center">
        <CheckCircle className="mx-auto text-gold" size={40} />
        <p className="mt-3 text-teal">Mesajınız iletildi. Teşekkür ederiz!</p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setForm({ name: "", email: "", subject: "", message: "" });
          }}
          className="mt-4 text-sm text-gold underline"
        >
          Yeni mesaj
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-teal">Ad Soyad</span>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-teal">E-posta</span>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-teal">Konu</span>
        <input
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-teal">Mesaj</span>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
        />
      </label>
      <button
        type="submit"
        className="rounded-sm bg-teal px-8 py-3 text-white transition hover:bg-teal-light"
      >
        Gönder
      </button>
    </form>
  );
}
