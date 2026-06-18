"use client";

import { useId, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  User,
  Users,
} from "lucide-react";
import { rooms, site } from "@/lib/data";
import {
  createReferenceCode,
  formatPhoneDisplay,
  hasReservationErrors,
  RESERVATION_LIMITS,
  validateReservation,
  type ReservationField,
  type ReservationFieldErrors,
  type ReservationFormData,
} from "@/lib/reservation-validation";

const initial: ReservationFormData = {
  checkIn: "",
  checkOut: "",
  guests: "2",
  roomType: "deluxe-french-garden",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

const fieldBase = (hasError: boolean) =>
  [
    "w-full rounded-lg border bg-white px-4 py-3 text-foreground transition",
    "placeholder:text-muted/60",
    "focus:outline-none focus:ring-2 focus:ring-offset-0",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-200"
      : "border-gray-200 focus:border-gold focus:ring-gold/25",
  ].join(" ");

const fieldClass = (hasError: boolean) => `mt-1.5 ${fieldBase(hasError)}`;

const selectClass = (hasError: boolean) =>
  `${fieldBase(hasError)} mt-1.5 appearance-none bg-white pr-12`;

function formatDateLabel(value: string): string {
  if (!value) return "";
  return new Date(`${value}T12:00:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function DateField({
  hasError,
  value,
  onChange,
  onBlur,
  min,
  name,
  id,
  "aria-labelledby": ariaLabelledBy,
}: {
  hasError: boolean;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  min?: string;
  name: string;
  id?: string;
  "aria-labelledby"?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const ringClass = hasError
    ? "focus-within:border-red-400 focus-within:ring-red-200"
    : "focus-within:border-gold focus-within:ring-gold/25";

  function openPicker() {
    const input = inputRef.current;
    if (!input) return;
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
        return;
      } catch {
        // showPicker kullanıcı jesti olmadan çağrıldıysa focus'a düş
      }
    }
    input.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPicker();
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      aria-labelledby={ariaLabelledBy}
      onClick={openPicker}
      onKeyDown={handleKeyDown}
      className={[
        "relative mt-1.5 flex min-h-[50px] w-full cursor-pointer items-center rounded-lg border bg-white px-4 py-3 text-left transition",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0",
        hasError ? "border-red-300" : "border-gray-200",
        ringClass,
      ].join(" ")}
    >
      <span
        className={[
          "flex-1 text-sm",
          value ? "text-foreground" : "text-muted/60",
        ].join(" ")}
      >
        {value ? formatDateLabel(value) : "Tarih seçin"}
      </span>
      <CalendarDays
        size={18}
        strokeWidth={2}
        aria-hidden
        className="shrink-0 text-gold"
      />
      <input
        ref={inputRef}
        id={id}
        type="date"
        name={name}
        value={value}
        min={min}
        onChange={onChange}
        onBlur={onBlur}
        aria-invalid={hasError}
        tabIndex={-1}
        className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
      />
    </div>
  );
}

function SelectField({
  hasError,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { hasError: boolean }) {
  return (
    <div className="relative">
      <select
        {...props}
        aria-invalid={hasError}
        className={selectClass(hasError)}
      >
        {children}
      </select>
      <ChevronDown
        size={18}
        strokeWidth={2}
        aria-hidden
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-sm text-red-600" role="alert">
      {message}
    </p>
  );
}

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-5">
      <legend className="w-full border-b border-cream pb-3">
        <span className="font-serif text-xl text-teal">{title}</span>
        {description && (
          <p className="mt-1 text-sm font-normal text-muted">{description}</p>
        )}
      </legend>
      {children}
    </fieldset>
  );
}

export function ReservationForm() {
  const checkInId = useId();
  const checkOutId = useId();
  const [form, setForm] = useState<ReservationFormData>(initial);
  const [errors, setErrors] = useState<ReservationFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ReservationField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");

  const roomSlugs = useMemo(() => rooms.map((room) => room.slug), []);
  const selectedRoom = rooms.find((room) => room.slug === form.roomType);
  const minCheckOut = form.checkIn || undefined;
  const today = new Date().toISOString().split("T")[0];

  function validateField(name: ReservationField, nextForm: ReservationFormData) {
    const fieldErrors = validateReservation(nextForm, roomSlugs);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    const field = name as ReservationField;
    let nextValue = value;

    if (field === "phone") {
      nextValue = formatPhoneDisplay(value);
    }

    if (field === "name" && value.length > RESERVATION_LIMITS.name.max) return;
    if (field === "email" && value.length > RESERVATION_LIMITS.email.max) return;
    if (field === "notes" && value.length > RESERVATION_LIMITS.notes.max) return;

    const nextForm = { ...form, [field]: nextValue };

    if (
      field === "checkIn" &&
      nextForm.checkOut &&
      nextForm.checkOut <= nextValue
    ) {
      nextForm.checkOut = "";
    }

    setForm(nextForm);

    if (touched[field] || field === "checkIn") {
      validateField(field, nextForm);
      if (field === "checkIn" && touched.checkOut) {
        validateField("checkOut", nextForm);
      }
    }
  }

  function handleBlur(field: ReservationField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, form);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validateReservation(form, roomSlugs);
    setErrors(nextErrors);
    setTouched({
      checkIn: true,
      checkOut: true,
      guests: true,
      roomType: true,
      name: true,
      email: true,
      phone: true,
      notes: true,
    });

    if (hasReservationErrors(nextErrors)) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setReferenceCode(createReferenceCode());
    setSubmitting(false);
    setSubmitted(true);
  }

  function resetForm() {
    setForm(initial);
    setErrors({});
    setTouched({});
    setSubmitted(false);
    setReferenceCode("");
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold/20 bg-gradient-to-b from-cream/80 to-white p-8 text-center md:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal/10">
          <CheckCircle2 className="text-gold" size={36} strokeWidth={1.5} />
        </div>
        <h3 className="mt-6 font-serif text-3xl text-teal">Rezervasyon Talebiniz Alındı</h3>
        <p className="mx-auto mt-3 max-w-md text-muted leading-relaxed">
          Sayın <strong className="text-teal">{form.name.trim()}</strong>, talebiniz başarıyla
          kaydedildi. Rezervasyon ekibimiz en kısa sürede{" "}
          <strong className="text-teal">{form.email.trim()}</strong> adresine dönüş yapacaktır.
        </p>
        <dl className="mx-auto mt-8 max-w-sm rounded-xl bg-white p-5 text-left text-sm shadow-sm ring-1 ring-cream">
          <div className="flex justify-between gap-4 border-b border-cream py-2">
            <dt className="text-muted">Referans No</dt>
            <dd className="font-medium text-teal">{referenceCode}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-cream py-2">
            <dt className="text-muted">Oda</dt>
            <dd className="text-right font-medium text-teal">{selectedRoom?.name}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2">
            <dt className="text-muted">Tarihler</dt>
            <dd className="text-right font-medium text-teal">
              {form.checkIn} → {form.checkOut}
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-xs text-muted">
          Bu form bilgilendirme amaçlıdır; ödeme veya kesin rezervasyon onayı e-posta ile
          iletilecektir.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-8 rounded-lg border border-teal px-6 py-3 text-sm font-medium text-teal transition hover:bg-teal hover:text-white"
        >
          Yeni rezervasyon talebi
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10" noValidate>
      <div className="rounded-xl bg-cream/50 px-5 py-4 text-sm text-muted ring-1 ring-cream">
        <p>
          Rezervasyon talebiniz <strong className="text-teal">{site.fullName}</strong> ekibine
          iletilecektir. Zorunlu alanlar <span className="text-gold">*</span> ile işaretlenmiştir.
        </p>
      </div>

      <FormSection title="Konaklama Bilgileri" description="Tarih ve oda tercihlerinizi belirtin.">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <span
              id={`${checkInId}-label`}
              className="flex items-center gap-2 text-sm font-medium text-teal"
            >
              <CalendarDays size={16} className="text-gold" />
              Giriş Tarihi <span className="text-gold">*</span>
            </span>
            <DateField
              id={checkInId}
              aria-labelledby={`${checkInId}-label`}
              name="checkIn"
              hasError={Boolean(errors.checkIn)}
              value={form.checkIn}
              min={today}
              onChange={handleChange}
              onBlur={() => handleBlur("checkIn")}
            />
            <FieldError message={errors.checkIn} />
          </div>

          <div>
            <span
              id={`${checkOutId}-label`}
              className="flex items-center gap-2 text-sm font-medium text-teal"
            >
              <CalendarDays size={16} className="text-gold" />
              Çıkış Tarihi <span className="text-gold">*</span>
            </span>
            <DateField
              id={checkOutId}
              aria-labelledby={`${checkOutId}-label`}
              name="checkOut"
              hasError={Boolean(errors.checkOut)}
              value={form.checkOut}
              min={minCheckOut || today}
              onChange={handleChange}
              onBlur={() => handleBlur("checkOut")}
            />
            <FieldError message={errors.checkOut} />
          </div>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-teal">
              <Users size={16} className="text-gold" />
              Misafir Sayısı
            </span>
            <SelectField
              name="guests"
              hasError={Boolean(errors.guests)}
              value={form.guests}
              onChange={handleChange}
              onBlur={() => handleBlur("guests")}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={String(n)}>
                  {n} Kişi
                </option>
              ))}
            </SelectField>
            <FieldError message={errors.guests} />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-teal">Oda Tercihi</span>
            <SelectField
              name="roomType"
              hasError={Boolean(errors.roomType)}
              value={form.roomType}
              onChange={handleChange}
              onBlur={() => handleBlur("roomType")}
            >
              {rooms.map((room) => (
                <option key={room.slug} value={room.slug}>
                  {room.name} · {room.size}
                </option>
              ))}
            </SelectField>
            <FieldError message={errors.roomType} />
          </label>
        </div>
      </FormSection>

      <FormSection
        title="İletişim Bilgileri"
        description="Size ulaşabilmemiz için iletişim bilgilerinizi girin."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="flex items-center gap-2 text-sm font-medium text-teal">
              <User size={16} className="text-gold" />
              Ad Soyad <span className="text-gold">*</span>
            </span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              value={form.name}
              maxLength={RESERVATION_LIMITS.name.max}
              onChange={handleChange}
              onBlur={() => handleBlur("name")}
              placeholder="Adınız ve soyadınız"
              aria-invalid={Boolean(errors.name)}
              className={fieldClass(Boolean(errors.name))}
            />
            <div className="mt-1 flex items-center justify-between gap-3">
              <FieldError message={errors.name} />
              <span className="ml-auto shrink-0 text-xs text-muted">
                {form.name.length}/{RESERVATION_LIMITS.name.max}
              </span>
            </div>
          </label>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-teal">
              <Mail size={16} className="text-gold" />
              E-posta <span className="text-gold">*</span>
            </span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              maxLength={RESERVATION_LIMITS.email.max}
              onChange={handleChange}
              onBlur={() => handleBlur("email")}
              placeholder="ornek@email.com"
              aria-invalid={Boolean(errors.email)}
              className={fieldClass(Boolean(errors.email))}
            />
            <FieldError message={errors.email} />
          </label>

          <label className="block">
            <span className="flex items-center gap-2 text-sm font-medium text-teal">
              <Phone size={16} className="text-gold" />
              Telefon <span className="text-gold">*</span>
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="numeric"
              value={form.phone}
              onChange={handleChange}
              onBlur={() => handleBlur("phone")}
              placeholder="05XX XXX XX XX"
              aria-invalid={Boolean(errors.phone)}
              className={fieldClass(Boolean(errors.phone))}
            />
            <FieldError message={errors.phone} />
          </label>

          <label className="block md:col-span-2">
            <span className="flex items-center gap-2 text-sm font-medium text-teal">
              <MessageSquare size={16} className="text-gold" />
              Özel İstekler
            </span>
            <textarea
              name="notes"
              rows={4}
              value={form.notes}
              maxLength={RESERVATION_LIMITS.notes.max}
              onChange={handleChange}
              onBlur={() => handleBlur("notes")}
              placeholder="Erken giriş, yüksek kat tercihi, bebek yatağı vb."
              aria-invalid={Boolean(errors.notes)}
              className={fieldClass(Boolean(errors.notes))}
            />
            <div className="mt-1 flex items-center justify-between gap-3">
              <FieldError message={errors.notes} />
              <span className="ml-auto shrink-0 text-xs text-muted">
                {form.notes.length}/{RESERVATION_LIMITS.notes.max}
              </span>
            </div>
          </label>
        </div>
      </FormSection>

      <div className="flex flex-col gap-4 border-t border-cream pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          Gönder butonuna bastığınızda talebiniz kaydedilir. Kesin onay için ekibimiz sizinle
          iletişime geçecektir.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-8 py-3.5 font-medium text-white shadow-md transition hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Gönderiliyor…
            </>
          ) : (
            "Rezervasyon Talebi Gönder"
          )}
        </button>
      </div>
    </form>
  );
}
