import { Activity, HeartPulse, Stethoscope, Dumbbell, Wind, Home } from "lucide-react";
import type { Service, Professional, Patient, Appointment, Payment, InventoryItem } from "@/types";

export const services: Service[] = [
  { id: "s1", slug: "traumatologica", name: "Kinesiología traumatológica", description: "Evaluación y tratamiento de lesiones musculoesqueléticas, fracturas y esguinces para recuperar movilidad y función.", durationMin: 45, price: 28000, category: "Presencial" },
  { id: "s2", slug: "deportiva", name: "Rehabilitación deportiva", description: "Retorno seguro al deporte con planes personalizados de fuerza, control motor y prevención de recaídas.", durationMin: 60, price: 32000, category: "Presencial" },
  { id: "s3", slug: "musculoesqueletica", name: "Kinesiología musculoesquelética", description: "Abordaje integral de dolor de espalda, cuello y articulaciones con terapia manual y ejercicio terapéutico.", durationMin: 45, price: 28000, category: "Presencial" },
  { id: "s4", slug: "postoperatoria", name: "Rehabilitación postoperatoria", description: "Acompañamiento cercano después de una cirugía para recuperar rango de movimiento, fuerza y confianza.", durationMin: 50, price: 30000, category: "Presencial" },
  { id: "s5", slug: "respiratoria", name: "Kinesiología respiratoria", description: "Técnicas para mejorar la función pulmonar, manejo de secreciones y capacidad respiratoria.", durationMin: 45, price: 30000, category: "Presencial / Domicilio" },
  { id: "s6", slug: "domicilio", name: "Atención domiciliaria", description: "Sesiones profesionales en tu hogar para pacientes con movilidad reducida o postoperatorios.", durationMin: 60, price: 38000, category: "Domicilio" },
];

export const serviceIcons = {
  traumatologica: Activity,
  deportiva: Dumbbell,
  musculoesqueletica: Stethoscope,
  postoperatoria: HeartPulse,
  respiratoria: Wind,
  domicilio: Home,
} as const;

export const professionals: Professional[] = [
  { id: "p1", name: "Dra. Camila Rojas", specialty: "Kinesiología traumatológica y deportiva", bio: "Más de 8 años de experiencia en rehabilitación de lesiones deportivas y retorno al rendimiento.", availability: "Lun, Mié, Vie · 09:00 - 18:00", initials: "CR", color: "#167D9A" },
  { id: "p2", name: "Klgo. Matías Fuentes", specialty: "Rehabilitación musculoesquelética", bio: "Especialista en dolor crónico y terapia manual. Enfoque educativo y centrado en el paciente.", availability: "Mar, Jue · 10:00 - 19:00", initials: "MF", color: "#35B6AC" },
  { id: "p3", name: "Dra. Valentina Ortiz", specialty: "Kinesiología respiratoria y postoperatoria", bio: "Experiencia en UCi y rehabilitación postquirúrgica. Atención adulta y pediátrica a domicilio.", availability: "Lun a Vie · 08:30 - 15:30", initials: "VO", color: "#123B50" },
];

export const patients: Patient[] = [
  { id: "pa1", name: "María José Contreras", rut: "16.482.913-5", phone: "+56 9 7123 4567", email: "mjcontreras@gmail.com", prevision: "Fonasa B", lastVisit: "2026-12-08", nextVisit: "2026-12-10", status: "en_tratamiento" },
  { id: "pa2", name: "Andrés Valdés", rut: "15.903.221-K", phone: "+56 9 8234 5678", email: "andres.valdes@gmail.com", prevision: "Isapre Colmena", lastVisit: "2026-12-05", nextVisit: "2026-12-09", status: "en_tratamiento" },
  { id: "pa3", name: "Carolina Muñoz", rut: "18.220.114-2", phone: "+56 9 9345 6789", email: "caro.munoz@gmail.com", prevision: "Fonasa D", lastVisit: "2026-12-01", nextVisit: "2026-12-12", status: "activo" },
  { id: "pa4", name: "Jorge Herrera", rut: "12.884.550-9", phone: "+56 9 6456 7890", email: "jorge.herrera@gmail.com", prevision: "Isapre Cruz Blanca", lastVisit: "2026-11-28", status: "alta" },
  { id: "pa5", name: "Fernanda Lagos", rut: "19.331.008-7", phone: "+56 9 5567 8901", email: "fer.lagos@gmail.com", prevision: "Particular", lastVisit: "2026-12-08", nextVisit: "2026-12-11", status: "en_tratamiento" },
  { id: "pa6", name: "Tomás Riquelme", rut: "17.552.889-1", phone: "+56 9 4678 9012", email: "tomas.riquelme@gmail.com", prevision: "Fonasa C", lastVisit: "2026-12-07", nextVisit: "2026-12-09", status: "activo" },
];

export const appointments: Appointment[] = [
  { id: "a1", date: "2026-12-09", time: "08:30", durationMin: 45, patientId: "pa2", patientName: "Andrés Valdés", professionalId: "p1", serviceId: "s2", serviceName: "Rehabilitación deportiva", modality: "Presencial", status: "confirmada", resource: "Box 1" },
  { id: "a2", date: "2026-12-09", time: "09:30", durationMin: 45, patientId: "pa6", patientName: "Tomás Riquelme", professionalId: "p1", serviceId: "s1", serviceName: "Kinesiología traumatológica", modality: "Presencial", status: "reservada", resource: "Box 1" },
  { id: "a3", date: "2026-12-09", time: "10:30", durationMin: 60, patientId: "pa1", patientName: "María José Contreras", professionalId: "p2", serviceId: "s3", serviceName: "Kinesiología musculoesquelética", modality: "Presencial", status: "confirmada", resource: "Box 2" },
  { id: "a4", date: "2026-12-09", time: "12:00", durationMin: 45, patientId: "pa5", patientName: "Fernanda Lagos", professionalId: "p3", serviceId: "s4", serviceName: "Rehabilitación postoperatoria", modality: "Presencial", status: "reservada", resource: "Box 3" },
  { id: "a5", date: "2026-12-09", time: "16:00", durationMin: 60, patientId: "pa3", patientName: "Carolina Muñoz", professionalId: "p1", serviceId: "s6", serviceName: "Atención domiciliaria", modality: "Domicilio", status: "confirmada", resource: "Domicilio" },
  { id: "a6", date: "2026-12-10", time: "09:00", durationMin: 45, patientId: "pa1", patientName: "María José Contreras", professionalId: "p1", serviceId: "s1", serviceName: "Kinesiología traumatológica", modality: "Presencial", status: "reservada", resource: "Box 1" },
  { id: "a7", date: "2026-12-10", time: "11:00", durationMin: 45, patientId: "pa5", patientName: "Fernanda Lagos", professionalId: "p3", serviceId: "s5", serviceName: "Kinesiología respiratoria", modality: "Presencial", status: "reservada", resource: "Box 3" },
  { id: "a8", date: "2026-12-08", time: "10:00", durationMin: 45, patientId: "pa2", patientName: "Andrés Valdés", professionalId: "p1", serviceId: "s2", serviceName: "Rehabilitación deportiva", modality: "Presencial", status: "asistio", resource: "Box 1" },
  { id: "a9", date: "2026-12-08", time: "15:00", durationMin: 45, patientId: "pa4", patientName: "Jorge Herrera", professionalId: "p2", serviceId: "s3", serviceName: "Kinesiología musculoesquelética", modality: "Presencial", status: "no_asistio", resource: "Box 2" },
  { id: "a10", date: "2026-12-11", time: "09:30", durationMin: 50, patientId: "pa5", patientName: "Fernanda Lagos", professionalId: "p3", serviceId: "s4", serviceName: "Rehabilitación postoperatoria", modality: "Presencial", status: "reservada", resource: "Box 3" },
  { id: "a11", date: "2026-12-12", time: "12:00", durationMin: 45, patientId: "pa3", patientName: "Carolina Muñoz", professionalId: "p2", serviceId: "s3", serviceName: "Kinesiología musculoesquelética", modality: "Online", status: "reservada", resource: "Online" },
  { id: "a12", date: "2026-12-07", time: "11:00", durationMin: 45, patientId: "pa6", patientName: "Tomás Riquelme", professionalId: "p1", serviceId: "s1", serviceName: "Kinesiología traumatológica", modality: "Presencial", status: "cancelada", resource: "Box 1" },
];

export const payments: Payment[] = [
  { id: "pay1", date: "2026-12-09", patientName: "Andrés Valdés", serviceName: "Rehabilitación deportiva", method: "Transferencia", type: "total", amount: 32000, status: "pagado", appointmentId: "a1", document: "comprobante_interno" },
  { id: "pay2", date: "2026-12-09", patientName: "María José Contreras", serviceName: "Kinesiología musculoesquelética", method: "Tarjeta", type: "abono", amount: 10000, status: "abonado", appointmentId: "a3", document: "comprobante_interno" },
  { id: "pay3", date: "2026-12-08", patientName: "Fernanda Lagos", serviceName: "Rehabilitación postoperatoria", method: "Efectivo", type: "total", amount: 30000, status: "pagado", document: "comprobante_interno" },
  { id: "pay4", date: "2026-12-08", patientName: "Jorge Herrera", serviceName: "Kinesiología musculoesquelética", method: "En línea", type: "total", amount: 28000, status: "pendiente", document: "boleta_pendiente" },
  { id: "pay5", date: "2026-12-07", patientName: "Tomás Riquelme", serviceName: "Kinesiología traumatológica", method: "Tarjeta", type: "abono", amount: 14000, status: "abonado", document: "comprobante_interno" },
  { id: "pay6", date: "2026-12-05", patientName: "Carolina Muñoz", serviceName: "Atención domiciliaria", method: "Transferencia", type: "total", amount: 38000, status: "pagado", document: "comprobante_interno" },
];

export const inventory: InventoryItem[] = [
  { id: "i1", name: "Vendas elásticas 10cm", category: "Insumos clínicos", stock: 24, minStock: 10, unit: "unidades", location: "Bodega A" },
  { id: "i2", name: "Gel conductor ultrasonido", category: "Insumos clínicos", stock: 3, minStock: 5, unit: "frasco 500ml", location: "Box 1", expires: "2027-03-01" },
  { id: "i3", name: "Electrodos TENS", category: "Electroterapia", stock: 40, minStock: 20, unit: "pares", location: "Bodega A" },
  { id: "i4", name: "Alcohol gel", category: "Higiene", stock: 2, minStock: 4, unit: "bidón 1L", location: "Recepción", expires: "2027-01-15" },
  { id: "i5", name: "Banda elástica resistencia media", category: "Rehabilitación", stock: 12, minStock: 6, unit: "unidades", location: "Gimnasio" },
  { id: "i6", name: "Toallas desechables", category: "Higiene", stock: 18, minStock: 15, unit: "paquetes", location: "Bodega B" },
];

export const revenueByMonth = [
  { month: "Jul", ingresos: 1850000, citas: 62 },
  { month: "Ago", ingresos: 2100000, citas: 74 },
  { month: "Sep", ingresos: 1980000, citas: 68 },
  { month: "Oct", ingresos: 2450000, citas: 86 },
  { month: "Nov", ingresos: 2720000, citas: 94 },
  { month: "Dic", ingresos: 2310000, citas: 81 },
];

export const recentActivity = [
  { id: "ra1", text: "Reserva confirmada: Andrés Valdés · 09:30", time: "Hace 10 min", tone: "success" as const },
  { id: "ra2", text: "Pago registrado: $32.000 (transferencia)", time: "Hace 25 min", tone: "success" as const },
  { id: "ra3", text: "Stock bajo: Gel conductor ultrasonido", time: "Hace 1 h", tone: "warning" as const },
  { id: "ra4", text: "Nueva ficha clínica creada: Fernanda Lagos", time: "Ayer", tone: "info" as const },
];
