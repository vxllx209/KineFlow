"use client";

export type StoredUser = { email: string; name: string; role: string };
export type StoredBooking = {
  id: string;
  createdAt: string;
  serviceName: string;
  professionalName: string;
  date: string;
  time: string;
  modality: string;
  patientName: string;
  rut: string;
  phone: string;
  email: string;
  prevision: string;
  motivo: string;
  paymentMode: string;
  amount: number;
  status: string;
};

const USER_KEY = "kf_user";
const BOOKINGS_KEY = "kf_bookings";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}

export function getSession(): StoredUser | null {
  if (typeof window === "undefined") return null;
  return safeParse<StoredUser | null>(localStorage.getItem(USER_KEY), null);
}
export function setSession(user: StoredUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
export function clearSession() {
  localStorage.removeItem(USER_KEY);
}
export function getBookings(): StoredBooking[] {
  if (typeof window === "undefined") return [];
  return safeParse<StoredBooking[]>(localStorage.getItem(BOOKINGS_KEY), []);
}
export function saveBooking(booking: StoredBooking) {
  const list = getBookings();
  list.unshift(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
}
export function clearBookings() {
  localStorage.removeItem(BOOKINGS_KEY);
}
