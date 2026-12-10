# KineFlow — Arquitectura (FASE 1)

## Visión
Plataforma SaaS para gestión de consultas de kinesiología. Monorepo Next.js (App Router) con separación por dominios y base preparada para escalar a backend modular + PostgreSQL.

## Stack
- Frontend: Next.js 14 (App Router), React, TypeScript
- Estilos: Tailwind CSS + tokens de marca en `src/app/globals.css`
- Iconos: Lucide React
- Gráficos: Recharts
- Base de datos (objetivo): PostgreSQL + Prisma (`prisma/schema.prisma`)
- Auth (objetivo): sesiones seguras (Auth.js/NextAuth o custom) con RBAC en servidor

## Estructura
- `src/app` — rutas (público y panel)
  - `/` landing pública
  - `/reservar` flujo de reservas (5 pasos)
  - `/login` acceso
  - `/panel/*` módulos internos
- `src/components/public` — navbar/footer público
- `src/components/admin` ? shell del panel
- `src/components/ui` ? primitivos
- `src/data` ? datos demo (reemplazar por servicios/DB)
- `src/types` ? tipos de dominio
- `src/lib` ? utilidades (formato CLP, fechas, cn)

## Módulos (panel)
Dashboard, Calendario, Pacientes, Fichas clínicas, Pagos y boletas, Inventario, Profesionales, Servicios, Reportes, Usuarios y permisos, Configuración.

## Seguridad y privacidad (diseño)
- RBAC por rol: Paciente, Kinesiólogo, Recepción, Administrador.
- Permisos validados en backend (middleware/API), nunca solo en UI.
- Fichas clínicas: acceso solo Kinesiólogo/Admin; Recepción sin acceso.
- Auditoría de accesos a datos clínicos (`AuditLog`).
- Consentimientos informados versionados.
- Datos sensibles: cifrado en tránsito (TLS), secretos en env, mínimo privilegio.
- Zona horaria: America/Santiago.

## Reservas (reglas clave)
- Disponibilidad calculada por profesional + recurso + duración de servicio.
- Sin sobrecupos: restricción única por recurso/profesional/horario (DB).
- Retención temporal de cupo durante pago (TTL/lock).
- Estados cita: reservada, confirmada, asistió, no_asistió, cancelada, reagendada.

## Pagos / tributario (Chile)
- Comprobantes internos vs. boleta electrónica SII: separados.
- Integración futura con pasarela (Webpay/MercadoPago) y proveedor tributario autorizado.
- No se emiten documentos tributarios reales en demo.

## Roadmap por fases
- Fase 1: identidad, landing, navegación, dashboard, auth base, esquema DB. (esta entrega)
- Fase 2: calendario real, reservas persistentes, pacientes/fichas CRUD.
- Fase 3: pagos, boletas, inventario con movimientos, notificaciones, reportes.
- Fase 4: pasarela pago, WhatsApp/correo, proveedor tributario, integraciones.

## Notas
- Datos actuales: `src/data/mock.ts` (DEMO). Reemplazar por capa de servicios.
- `npm run dev` para desarrollo, `npm run build` para validar.
