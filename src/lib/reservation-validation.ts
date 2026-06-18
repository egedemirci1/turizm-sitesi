export const RESERVATION_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 120 },
  phone: { min: 10, max: 13 },
  notes: { max: 500 },
  maxNights: 30,
} as const;

export type ReservationFormData = {
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

export type ReservationField = keyof ReservationFormData;
export type ReservationFieldErrors = Partial<Record<ReservationField, string>>;

function startOfToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function validateReservation(
  form: ReservationFormData,
  validRoomSlugs: string[]
): ReservationFieldErrors {
  const errors: ReservationFieldErrors = {};
  const today = startOfToday();

  if (!form.checkIn) {
    errors.checkIn = "Giriş tarihi seçiniz.";
  } else {
    const checkIn = new Date(form.checkIn);
    if (Number.isNaN(checkIn.getTime())) {
      errors.checkIn = "Geçerli bir giriş tarihi seçiniz.";
    } else if (checkIn < today) {
      errors.checkIn = "Giriş tarihi bugünden önce olamaz.";
    }
  }

  if (!form.checkOut) {
    errors.checkOut = "Çıkış tarihi seçiniz.";
  } else {
    const checkOut = new Date(form.checkOut);
    if (Number.isNaN(checkOut.getTime())) {
      errors.checkOut = "Geçerli bir çıkış tarihi seçiniz.";
    } else if (form.checkIn && !errors.checkIn) {
      const checkIn = new Date(form.checkIn);
      if (checkOut <= checkIn) {
        errors.checkOut = "Çıkış tarihi giriş tarihinden sonra olmalıdır.";
      } else {
        const nights =
          (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24);
        if (nights > RESERVATION_LIMITS.maxNights) {
          errors.checkOut = `Tek seferde en fazla ${RESERVATION_LIMITS.maxNights} gece rezervasyon yapılabilir.`;
        }
      }
    }
  }

  const guests = Number(form.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 6) {
    errors.guests = "Misafir sayısı 1 ile 6 arasında olmalıdır.";
  }

  if (!validRoomSlugs.includes(form.roomType)) {
    errors.roomType = "Geçerli bir oda tercihi seçiniz.";
  }

  const name = form.name.trim();
  if (!name) {
    errors.name = "Ad soyad giriniz.";
  } else if (name.length < RESERVATION_LIMITS.name.min) {
    errors.name = `Ad soyad en az ${RESERVATION_LIMITS.name.min} karakter olmalıdır.`;
  } else if (name.length > RESERVATION_LIMITS.name.max) {
    errors.name = `Ad soyad en fazla ${RESERVATION_LIMITS.name.max} karakter olabilir.`;
  } else if (!/^[\p{L}\s'.-]+$/u.test(name)) {
    errors.name = "Ad soyad yalnızca harf ve geçerli karakterler içerebilir.";
  }

  const email = form.email.trim();
  if (!email) {
    errors.email = "E-posta adresi giriniz.";
  } else if (email.length > RESERVATION_LIMITS.email.max) {
    errors.email = `E-posta en fazla ${RESERVATION_LIMITS.email.max} karakter olabilir.`;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
    errors.email = "Geçerli bir e-posta adresi giriniz.";
  }

  const phoneDigits = form.phone.replace(/\D/g, "");
  if (!phoneDigits) {
    errors.phone = "Telefon numarası giriniz.";
  } else if (
    phoneDigits.length < RESERVATION_LIMITS.phone.min ||
    phoneDigits.length > RESERVATION_LIMITS.phone.max
  ) {
    errors.phone = "Geçerli bir telefon numarası giriniz (ör. 05XX XXX XX XX).";
  } else {
    let normalized = phoneDigits;
    if (normalized.startsWith("90")) normalized = normalized.slice(2);
    if (normalized.startsWith("0")) normalized = normalized.slice(1);
    if (!/^5\d{9}$/.test(normalized)) {
      errors.phone = "Cep telefonu numarası 05 ile başlamalıdır.";
    }
  }

  if (form.notes.length > RESERVATION_LIMITS.notes.max) {
    errors.notes = `Özel istekler en fazla ${RESERVATION_LIMITS.notes.max} karakter olabilir.`;
  }

  return errors;
}

export function hasReservationErrors(errors: ReservationFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatPhoneDisplay(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 9)} ${digits.slice(9)}`;
}

export function createReferenceCode(): string {
  const part = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `LUM-${part.slice(-4)}${rand}`;
}
