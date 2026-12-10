import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCLP(value: number) {
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(value);
}

export function formatDateLong(iso: string) {
  return new Intl.DateTimeFormat("es-CL", { dateStyle: "long" }).format(new Date(iso + "T00:00:00"));
}

export function formatDateShort(iso: string) {
  return new Intl.DateTimeFormat("es-CL", { day: "2-digit", month: "short" }).format(new Date(iso + "T00:00:00"));
}

export function todayISO() {
  const d = new Date();
  const tzOffset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
}

export const brand = {
  name: "KineFlow",
  tagline: "Una sola plataforma. Toda la gestión de tu consulta.",
  phone: "+56 9 8765 4321",
  email: "contacto@kineflow.cl",
  address: "Av. Nueva Providencia 2214, Of. 704, Providencia, Santiago",
  hours: "Lunes a viernes 08:00 - 20:00 · Sábado 09:00 - 13:00",
};
