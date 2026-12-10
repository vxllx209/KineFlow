"use client";
import { PanelShell } from "@/components/admin/PanelShell";
import { Building2, Clock, Bell, Shield, Palette, Database } from "lucide-react";

export default function ConfiguracionPage(){
  return (
    <PanelShell title="Configuración" subtitle="Ajustes generales de la consulta y la plataforma.">
      <div className="grid gap-6 lg:grid-cols-2">
        <Section icon={Building2} title="Datos de la consulta">
          <Field label="Nombre" defaultValue="KineFlow Centro de Kinesiología" />
          <Field label="RUT / Razón social" defaultValue="76.123.456-7 (demo)" />
          <Field label="Dirección" defaultValue="Av. Nueva Providencia 2214, Of. 704, Providencia" />
          <Field label="Teléfono" defaultValue="+56 9 8765 4321" />
          <Field label="Correo" defaultValue="contacto@kineflow.cl" />
        </Section>
        <Section icon={Clock} title="Horarios y agenda">
          <Field label="Zona horaria" defaultValue="America/Santiago" />
          <Field label="Horario atención" defaultValue="Lunes a viernes 08:00 - 20:00" />
          <Field label="Duración por defecto" defaultValue="45 minutos" />
          <Field label="Retención de cupo (reserva)" defaultValue="10 minutos" />
          <Field label="Anticipación mínima para reservar" defaultValue="2 horas" />
        </Section>
        <Section icon={Bell} title="Notificaciones">
          <Toggle label="Recordatorio de cita por correo" on />
          <Toggle label="Recordatorio por WhatsApp" note="Requiere integración (fase 4)" />
          <Toggle label="Confirmación automática de reserva" on />
          <Toggle label="Alerta de stock bajo" on />
        </Section>
        <Section icon={Shield} title="Seguridad y privacidad">
          <Toggle label="Autenticación segura (sesiones)" on />
          <Toggle label="Registro de auditoría" on note="Log de accesos a fichas clínicas" />
          <Toggle label="Bloqueo por intentos fallidos" note="Configurable en backend" />
          <Field label="Tiempo de expiración de sesión" defaultValue="60 minutos" />
        </Section>
        <Section icon={Palette} title="Identidad visual">
          <Field label="Nombre de la plataforma" defaultValue="KineFlow" />
          <Field label="Eslogan" defaultValue="Una sola plataforma. Toda la gestión de tu consulta." />
          <div className="flex items-center gap-3">
            {["#123B50","#167D9A","#35B6AC","#25A879","#E9A23B","#DC6262"].map(c=>(
              <div key={c} className="text-center"><div className="h-9 w-9 rounded-xl border border-border" style={{backgroundColor:c}}/><span className="mt-1 block text-[10px] text-muted">{c}</span></div>
            ))}
          </div>
        </Section>
        <Section icon={Database} title="Integraciones (roadmap)">
          <Toggle label="Pasarela de pagos en línea" note="Webpay / MercadoPago (fase 4)" />
          <Toggle label="Boleta electrónica SII" note="Proveedor tributario autorizado (fase 3/4)" />
          <Toggle label="WhatsApp / Email transaccional" note="Fase 4" />
          <Toggle label="Base de datos PostgreSQL + Prisma" note="Esquema preparado en /prisma (fase 1)" />
        </Section>
      </div>
      <div className="mt-6 flex justify-end"><button className="btn-primary">Guardar configuración (demo)</button></div>
    </PanelShell>
  );
}

function Section({icon:Icon,title,children}:{icon:React.ElementType;title:string;children:React.ReactNode}){
  return <div className="card p-6"><div className="flex items-center gap-2 mb-5"><div className="h-9 w-9 rounded-xl bg-azul/10 text-azul flex items-center justify-center"><Icon size={18}/></div><h2 className="text-base font-bold text-petroleo">{title}</h2></div><div className="space-y-4">{children}</div></div>;
}
function Field({label,defaultValue}:{label:string;defaultValue:string}){
  return <div><label className="label">{label}</label><input className="input" defaultValue={defaultValue} /></div>;
}
function Toggle({label,on,note}:{label:string;on?:boolean;note?:string}){
  const enabled=!!on;
  return <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-medium text-petroleo">{label}</p>{note&&<p className="text-xs text-muted mt-0.5">{note}</p>}</div><span className={`mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full px-0.5 ${enabled?"bg-azul justify-end":"bg-slate-200 justify-start"}`}><span className="h-5 w-5 rounded-full bg-white shadow-sm"/></span></div>;
}
