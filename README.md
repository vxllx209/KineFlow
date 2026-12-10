# KineFlow
Plataforma integral de gestión para consultas de kinesiología.

> Una sola plataforma. Toda la gestión de tu consulta.

## Qué incluye (Fase 1 - base funcional visual)
- **Landing pública**: hero, servicios, profesionales, nosotros, contacto, footer.
- **Reservas en línea**: flujo de 5 pasos (servicio → profesional/modalidad → fecha/hora → datos → confirmación/pago) con validaciones y resumen.
- **Panel privado**: dashboard con KPIs/gráficos, calendario (día/semana/mes), pacientes, fichas clínicas (acceso restringido), pagos/comprobantes internos, inventario, profesionales, servicios, reportes, usuarios/permisos y configuración.
- **Arquitectura preparada**: tipos de dominio, datos demo separados, esquema Prisma (PostgreSQL) y documento de arquitectura.

## Stack
- Next.js 14 (App Router) + React + TypeScript
- Tailwind CSS
- Lucide React (iconos) + Recharts (gráficos)

## Desarrollo
`ash
npm install
npm run dev
`
Abrir http://localhost:3000

## Acceso demo (panel)
- Admin: dmin@kineflow.cl / demo1234
- Kinesiólogo: camila@kineflow.cl / demo1234
- Recepción: ecepcion@kineflow.cl / demo1234

## Estructura
- src/app — rutas públicas y /panel/*
- src/components — UI, layout público y shell admin
- src/data/mock.ts — datos de demostración (reemplazar por DB)
- src/types — modelos de dominio
- prisma/schema.prisma — esquema relacional objetivo
- docs/ARCHITECTURE.md — decisiones y roadmap

## Notas
- Los pagos muestran **comprobantes internos** (no boletas SII reales). Integración tributaria/pasarela en fases 3-4.
- Datos demo; persistencia real se conecta con PostgreSQL + Prisma.
