"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";

type FormState = {
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const initial: FormState = {
  checkIn: "",
  checkOut: "",
  guests: "2",
  roomType: "deluxe-french-garden",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

export function ReservationForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.checkIn || !form.checkOut || !form.name || !form.email || !form.phone) {
      setError("Lütfen zorunlu alanları doldurun.");
      return;
    }
    if (new Date(form.checkOut) <= new Date(form.checkIn)) {
      setError("Çıkış tarihi giriş tarihinden sonra olmalıdır.");
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-sm bg-teal/5 p-10 text-center">
        <CheckCircle className="mx-auto text-gold" size={48} />
        <h3 className="mt-4 font-serif text-2xl text-teal">Talebiniz Alındı</h3>
        <p className="mt-2 text-muted">
          Sayın {form.name}, rezervasyon talebiniz kaydedildi. En kısa sürede{" "}
          <strong>{form.email}</strong> adresine dönüş yapacağız.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm(initial);
          }}
          className="mt-6 text-sm text-gold underline hover:text-gold-dark"
        >
          Yeni rezervasyon
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <p className="rounded-sm bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-teal">Giriş Tarihi *</span>
          <input
            type="date"
            name="checkIn"
            required
            value={form.checkIn}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-teal">Çıkış Tarihi *</span>
          <input
            type="date"
            name="checkOut"
            required
            value={form.checkOut}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-teal">Misafir Sayısı</span>
          <select
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={String(n)}>
                {n} Kişi
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-teal">Oda Tercihi</span>
          <select
            name="roomType"
            value={form.roomType}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none"
          >
            <option value="deluxe-twin-garden">Deluxe Twin Garden</option>
            <option value="deluxe-french-garden">Deluxe French Garden</option>
            <option value="deluxe-french-city">Deluxe French City</option>
            <option value="executive-suite">Executive Suite</option>
            <option value="corner-suite">Corner Suite</option>
          </select>
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium text-teal">Ad Soyad *</span>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-teal">E-posta *</span>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-teal">Telefon *</span>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </label>
        <label className="block md:col-span-2">
          <span className="text-sm font-medium text-teal">Özel İstekler</span>
          <textarea
            name="notes"
            rows={4}
            value={form.notes}
            onChange={handleChange}
            className="mt-1 w-full rounded-sm border border-gray-200 px-4 py-3 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            placeholder="Erken giriş, yüksek kat tercihi vb."
          />
        </label>
      </div>

      <button
        type="submit"
        className="w-full rounded-sm bg-gold py-4 font-medium text-white transition hover:bg-gold-dark md:w-auto md:px-12"
      >
        Rezervasyon Talebi Gönder
      </button>
    </form>
  );
}
