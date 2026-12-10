export type Role = "paciente" | "kinesiologo" | "recepcion" | "admin";
export type Modality = "Presencial" | "Domicilio" | "Online";
export type AppointmentStatus = "reservada" | "confirmada" | "asistio" | "no_asistio" | "cancelada" | "reagendada";
export type PaymentStatus = "pendiente" | "abonado" | "pagado" | "reembolsado";

export interface Service {
  id: string;
  slug: string;
  name: string;
  description: string;
  durationMin: number;
  price: number;
  category: string;
}

export interface Professional {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  availability: string;
  initials: string;
  color: string;
}

export interface Patient {
  id: string;
  name: string;
  rut: string;
  phone: string;
  email: string;
  prevision: string;
  lastVisit: string;
  nextVisit?: string;
  status: "activo" | "en_tratamiento" | "alta";
}

export interface Appointment {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  durationMin: number;
  patientId: string;
  patientName: string;
  professionalId: string;
  serviceId: string;
  serviceName: string;
  modality: Modality;
  status: AppointmentStatus;
  resource: string;
}

export interface Payment {
  id: string;
  date: string;
  patientName: string;
  serviceName: string;
  method: "Tarjeta" | "Transferencia" | "Efectivo" | "En línea";
  type: "abono" | "total" | "reembolso";
  amount: number;
  status: PaymentStatus;
  appointmentId?: string;
  document: "comprobante_interno" | "boleta_pendiente";
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
  expires?: string;
  location: string;
}
