import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, ShieldCheck, Star, CheckCircle2, MapPin, Phone, Mail, Clock3, Send, ChevronRight, Sparkles, Users, Activity } from "lucide-react";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { services, professionals, serviceIcons } from "@/data/mock";
import { brand, formatCLP } from "@/lib/utils";

export default function HomePage() {
  return (
    <div id="inicio" className="min-h-screen bg-bg">
      <Navbar />
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-turquesa/10 blur-3xl" />
          <div className="absolute top-40 -left-16 h-72 w-72 rounded-full bg-azul/10 blur-3xl" />
        </div>
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-azul/15 bg-azul/5 px-3 py-1.5 text-xs font-semibold text-azul">
              <Sparkles size={14} /> Plataforma integral para kinesiología
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-petroleo sm:text-5xl lg:text-6xl">
              Recupera tu movimiento. <span className="text-azul">Nosotros te acompañamos.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              En KineFlow unimos experiencia clínica y tecnología para que tu recuperación sea clara, cercana y efectiva. Agenda tu hora en minutos y enfócate en lo importante: sentirte bien.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/reservar" className="btn-primary px-6 py-3 text-base">Reservar una sesión <ArrowRight size={18} /></Link>
              <a href="#servicios" className="btn-secondary px-6 py-3 text-base">Conocer nuestros servicios</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted">
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-turquesa" />Profesionales certificados</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-turquesa" />Agenda en línea 24/7</div>
              <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-turquesa" />Atención personalizada</div>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border shadow-card">
              <Image src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1200&auto=format&fit=crop" alt="Kinesióloga guiando ejercicio de rehabilitación a paciente" fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-petroleo/30 via-transparent to-transparent" />
            </div>
            <div className="absolute -left-4 bottom-10 hidden rounded-2xl border border-border bg-white/95 p-4 shadow-card backdrop-blur sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-turquesa/15 text-turquesa"><CalendarCheck size={22} /></div>
                <div><p className="text-sm font-semibold text-petroleo">Próxima hora disponible</p><p className="text-xs text-muted">Hoy, 16:00 hrs ? Presencial</p></div>
              </div>
            </div>
            <div className="absolute -right-2 top-8 hidden rounded-2xl border border-border bg-white/95 p-4 shadow-card backdrop-blur sm:block">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#167D9A","#35B6AC","#123B50"].map((c,i)=>(<span key={i} className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white" style={{backgroundColor:c}}>{["CR","MF","VO"][i]}</span>))}
                </div>
                <div><p className="text-sm font-semibold text-petroleo">+500 pacientes</p><div className="flex items-center gap-1 text-xs text-muted"><Star size={12} className="fill-amber-400 text-amber-400" />4.9 valoración promedio</div></div>
              </div>
            </div>
          </div>
        </div>
        <div className="border-y border-border bg-bg/60">
          <div className="container-page grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {[
              { icon: Users, k: "+500", v: "Pacientes atendidos" },
              { icon: CalendarCheck, k: "24/7", v: "Agenda en línea" },
              { icon: ShieldCheck, k: "100%", v: "Datos protegidos" },
              { icon: Clock, k: "< 2 min", v: "Para reservar tu hora" },
            ].map((s) => (
              <div key={s.v} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-azul/10 text-azul"><s.icon size={20} /></div>
                <div><p className="text-lg font-bold text-petroleo leading-tight">{s.k}</p><p className="text-xs text-muted">{s.v}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="scroll-mt-20 py-20 lg:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="section-kicker">Servicios</p>
            <h2 className="section-title">Tratamientos pensados para tu recuperación</h2>
            <p className="section-desc">Atención basada en evidencia, con planes personalizados y seguimiento cercano en cada etapa de tu proceso.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((s) => {
              const Icon = serviceIcons[s.slug as keyof typeof serviceIcons] || Activity;
              return (
                <div key={s.id} className="card group flex h-full flex-col p-6 transition duration-200 hover:-translate-y-1 hover:shadow-card">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-azul/10 text-azul transition group-hover:bg-azul group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="rounded-full bg-bg px-2.5 py-1 text-xs font-medium text-muted">{s.category}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-petroleo">{s.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted flex-1">{s.description}</p>
                  <div className="mt-5 flex items-center gap-4 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5"><Clock size={15} className="text-azul" />{s.durationMin} min</span>
                    <span className="font-semibold text-petroleo">{formatCLP(s.price)}</span>
                  </div>
                  <div className="mt-5 pt-5">
                    <Link href={`/reservar?servicio=${s.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-azul hover:text-petroleo">
                      Reservar este servicio <ChevronRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-muted">* Los servicios, valores y duraciones son configurables desde el panel administrativo.</p>
        </div>
      </section>

      <section id="profesionales" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="section-kicker">Profesionales</p>
            <h2 className="section-title">Un equipo comprometido con tu bienestar</h2>
            <p className="section-desc">Kinesiólogos certificados con experiencia clínica y un enfoque humano en cada atención.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {professionals.map((p) => (
              <div key={p.id} className="card overflow-hidden">
                <div className="h-2" style={{ backgroundColor: p.color }} />
                <div className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl text-lg font-bold text-white" style={{ backgroundColor: p.color }}>{p.initials}</div>
                    <div>
                      <h3 className="text-base font-bold text-petroleo">{p.name}</h3>
                      <p className="text-sm text-azul">{p.specialty}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-muted">{p.bio}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted">
                    <Clock3 size={15} className="text-turquesa" />
                    <span>{p.availability}</span>
                  </div>
                  <div className="mt-6">
                    <Link href={`/reservar?profesional=${p.id}`} className="btn-secondary w-full">Reservar con {p.name.split(" ")[1]}</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="nosotros" className="scroll-mt-20 py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-soft">
              <Image src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop" alt="Equipo clínico en consulta de kinesiología" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-border bg-white p-5 shadow-card sm:block">
              <p className="text-3xl font-extrabold text-azul">8+</p>
              <p className="text-sm text-muted">años acompañando pacientes</p>
            </div>
          </div>
          <div>
            <p className="section-kicker">Sobre nosotros</p>
            <h2 className="section-title">Salud, movimiento y confianza en un solo lugar</h2>
            <p className="mt-5 text-base leading-7 text-muted">KineFlow nació para acercar la kinesiología a las personas con un enfoque humano y basado en evidencia. Creemos que cada recuperación es única, por eso combinamos evaluación clínica rigurosa, ejercicio terapéutico y acompañamiento cercano.</p>
            <p className="mt-4 text-base leading-7 text-muted">Nuestra plataforma centraliza la gestión de la consulta para que el equipo clínico dedique más tiempo a lo que importa: tus pacientes y su bienestar.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Atención centrada en la persona", desc: "Escuchamos, evaluamos y construimos un plan realista para ti." },
                { title: "Basados en evidencia", desc: "Protocolos actualizados y decisiones clínicas fundamentadas." },
                { title: "Seguimiento continuo", desc: "Acompañamos tu progreso sesión a sesión con objetivos claros." },
                { title: "Gestión moderna", desc: "Agenda, fichas y pagos integrados para una experiencia sin fricciones." },
              ].map((v) => (
                <div key={v.title} className="flex gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-turquesa/15 text-turquesa"><CheckCircle2 size={14} /></div>
                  <div>
                    <p className="text-sm font-semibold text-petroleo">{v.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-petroleo py-16">
        <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">?¿Listo para comenzar tu recuperación?</h2>
            <p className="mt-2 text-white/75">Agenda tu evaluación inicial y da el primer paso hoy.</p>
          </div>
          <Link href="/reservar" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-petroleo hover:bg-bg transition">Reservar hora <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section id="contacto" className="scroll-mt-20 bg-white py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-kicker">Contacto</p>
            <h2 className="section-title">Estamos aquí para ayudarte</h2>
            <p className="section-desc">Escríbenos o visítanos. Responderemos a la brevedad para orientarte.</p>
            <div className="mt-8 space-y-5">
              <div className="flex gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azul/10 text-azul"><MapPin size={20} /></div><div><p className="text-sm font-semibold text-petroleo">Dirección</p><p className="text-sm text-muted">{brand.address}</p></div></div>
              <div className="flex gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azul/10 text-azul"><Phone size={20} /></div><div><p className="text-sm font-semibold text-petroleo">Teléfono</p><p className="text-sm text-muted">{brand.phone}</p></div></div>
              <div className="flex gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azul/10 text-azul"><Mail size={20} /></div><div><p className="text-sm font-semibold text-petroleo">Correo</p><p className="text-sm text-muted">{brand.email}</p></div></div>
              <div className="flex gap-4"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-azul/10 text-azul"><Clock3 size={20} /></div><div><p className="text-sm font-semibold text-petroleo">Horarios de atención</p><p className="text-sm text-muted">{brand.hours}</p></div></div>
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-bg">
              <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-azul/5 to-turquesa/10 text-muted">
                <div className="text-center p-6">
                  <MapPin size={28} className="mx-auto text-azul mb-2" />
                  <p className="text-sm font-medium text-petroleo">Providencia, Santiago</p>
                  <p className="text-xs text-muted mt-1">Mapa referencial · integración con Google Maps en fase de integración</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="text-lg font-bold text-petroleo">Envíanos un mensaje</h3>
            <p className="mt-1 text-sm text-muted">Te responderemos dentro de las próximas 24 horas hábiles.</p>
            <form className="mt-6 space-y-4" action="#">
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label" htmlFor="c-name">Nombre completo</label><input id="c-name" className="input" placeholder="Tu nombre" /></div>
                <div><label className="label" htmlFor="c-phone">Teléfono</label><input id="c-phone" className="input" placeholder="+56 9 ..." /></div>
              </div>
              <div><label className="label" htmlFor="c-email">Correo electrónico</label><input id="c-email" type="email" className="input" placeholder="tu@correo.cl" /></div>
              <div><label className="label" htmlFor="c-subject">Motivo</label>
                <select id="c-subject" className="input">
                  <option>Consulta general</option><option>Agendar una evaluación</option><option>Rehabilitación postoperatoria</option><option>Atención domiciliaria</option><option>Convenios / empresas</option>
                </select>
              </div>
              <div><label className="label" htmlFor="c-msg">Mensaje</label><textarea id="c-msg" className="input min-h-[120px]" placeholder="Cuéntanos cómo podemos ayudarte" /></div>
              <button type="button" className="btn-primary w-full"><Send size={16} />Enviar mensaje</button>
              <p className="text-xs text-muted">Al enviar aceptas nuestra política de privacidad. Tus datos se usan solo para responder tu consulta.</p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
