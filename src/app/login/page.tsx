"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Activity, Eye, EyeOff, Lock, Mail } from "lucide-react";

const demoUsers: Record<string,{pass:string; role:string; name:string}> = {
  "admin@kineflow.cl": {pass:"demo1234", role:"Administrador", name:"Administración KineFlow"},
  "camila@kineflow.cl": {pass:"demo1234", role:"Kinesiólogo", name:"Dra. Camila Rojas"},
  "recepcion@kineflow.cl": {pass:"demo1234", role:"Recepción", name:"Recepción"},
};

export default function LoginPage(){
  const router = useRouter();
  const [email,setEmail]=useState("admin@kineflow.cl");
  const [pass,setPass]=useState("demo1234");
  const [show,setShow]=useState(false);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  function submit(e:React.FormEvent){
    e.preventDefault(); setError(""); setLoading(true);
    setTimeout(()=>{
      const u = demoUsers[email.toLowerCase().trim()];
      if(u && u.pass===pass){
        localStorage.setItem("kf_user", JSON.stringify({email, name:u.name, role:u.role}));
        localStorage.setItem("kf_last_login", new Date().toISOString());
        router.push("/panel");
      } else { setError("Credenciales inválidas. Usa una cuenta demo o verifica tus datos."); setLoading(false); }
    }, 500);
  }

  return (
    <div className="min-h-screen bg-bg grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-petroleo p-10 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"radial-gradient(circle at 20% 20%, #35B6AC 0, transparent 35%), radial-gradient(circle at 80% 70%, #167D9A 0, transparent 35%)"}} />
        <Link href="/" className="relative flex items-center gap-2.5 text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15"><Activity size={22} /></span>
          <span className="text-2xl font-extrabold tracking-tight">KineFlow</span>
        </Link>
        <div className="relative max-w-md">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-turquesa">Plataforma clínica</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight">Toda la gestión de tu consulta, en un solo lugar.</h1>
          <p className="mt-4 text-white/75 leading-7">Agenda, pacientes, fichas clínicas, pagos e inventario. diseñado para equipos de kinesiología que valoran el orden y la buena atención.</p>
          <div className="mt-10 space-y-3 text-sm text-white/85">
            {["Acceso seguro por rol","Datos clínicos protegidos","Agenda en tiempo real"].map(t=>(<div key={t} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-turquesa"/>{t}</div>))}
          </div>
        </div>
        <p className="relative text-xs text-white/50">? {new Date().getFullYear()} KineFlow. Datos de demostración.</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden inline-flex items-center gap-2.5 text-petroleo mb-10">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-azul text-white"><Activity size={20} /></span>
            <span className="text-xl font-extrabold">KineFlow</span>
          </Link>
          <div className="card p-8">
            <h2 className="text-2xl font-bold text-petroleo">Iniciar sesión</h2>
            <p className="mt-1 text-sm text-muted">Accede al panel de administración y profesionales.</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="label" htmlFor="email">Correo electrónico</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input id="email" type="email" className="input pl-9" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tu@correo.cl" required />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="pass">Contraseña</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input id="pass" type={show?"text":"password"} className="input pl-9 pr-10" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" required />
                  <button type="button" onClick={()=>setShow(v=>!v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-petroleo" aria-label="Mostrar contraseña">
                    {show?<EyeOff size={16}/>:<Eye size={16}/>}
                  </button>
                </div>
              </div>
              {error && <div className="rounded-xl bg-rose-50 border border-rose-100 px-3 py-2.5 text-sm text-rose-700">{error}</div>}
              <button type="submit" disabled={loading} className="btn-primary w-full">{loading?"Ingresando...":"Ingresar al panel"}</button>
            </form>

            <div className="mt-6 rounded-xl bg-bg border border-border p-4">
              <p className="text-xs font-semibold text-petroleo mb-2">Cuentas demo (contraseña: demo1234)</p>
              <div className="space-y-1.5 text-xs text-muted">
                <button type="button" onClick={()=>{setEmail("admin@kineflow.cl");setPass("demo1234");}} className="block w-full text-left hover:text-azul"><span className="font-medium text-text">Administrador:</span> admin@kineflow.cl</button>
                <button type="button" onClick={()=>{setEmail("camila@kineflow.cl");setPass("demo1234");}} className="block w-full text-left hover:text-azul"><span className="font-medium text-text">Kinesiólogo:</span> camila@kineflow.cl</button>
                <button type="button" onClick={()=>{setEmail("recepcion@kineflow.cl");setPass("demo1234");}} className="block w-full text-left hover:text-azul"><span className="font-medium text-text">Recepción:</span> recepcion@kineflow.cl</button>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-muted">Acceso protegido. Si olvidaste tu contraseña, contacta al administrador.</p>
            <p className="mt-2 text-center text-[11px] text-muted/80">Demo local: la sesión se guarda en este navegador (localStorage) para simular acceso. En producción se usará autenticación segura en servidor.</p>
          </div>
          <p className="mt-6 text-center"><Link href="/" className="text-sm text-muted hover:text-azul">← Volver al sitio público</Link></p>
        </div>
      </div>
    </div>
  );
}
