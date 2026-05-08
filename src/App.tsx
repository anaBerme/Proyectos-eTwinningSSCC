/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Cpu, Award, CheckCircle, Fingerprint, ShieldCheck, Users, Bot, Code, BookText, 
  BarChart2, LayoutDashboard, Brain, BookOpen, Gamepad2, Video, FileText, School
} from 'lucide-react';

const AdFSection = ({ title, description, tools, colorClass, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 adf-card shadow-sm hover:translate-y-[-5px] transition-all">
    <span className={`zone-badge ${colorClass} text-[0.7rem] font-extrabold px-3 py-1 rounded-md uppercase mb-3 inline-block`}>{title}</span>
    <h4 className="font-bold mb-3 text-slate-800">{title}</h4>
    <p className="text-xs text-slate-600 mb-4">{description}</p>
    <div className="flex flex-wrap gap-2 mt-auto">
      {tools.map((tool: string) => (
        <span key={tool} className="tool-tag text-[0.65rem] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-600 font-semibold">{tool}</span>
      ))}
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10 border-8 border-indigo-600 font-sans text-slate-900">
      <header className="flex flex-col md:flex-row justify-between items-start mb-8 pb-8 border-b-2 border-slate-200 gap-4">
        <div className="flex items-center gap-4">
          <img src="/src/assets/logosscc.png" alt="Logo Sagrados Corazones" className="w-16 h-16 object-contain hidden md:block" />
          <div className="max-w-2xl">
            <p className="text-indigo-600 font-black text-xs tracking-widest uppercase mb-1">Modelo Aula del Futuro Cantabria</p>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tighter text-slate-900">Memoria Proyectos eTwinning</h1>
            <p className="text-slate-500 font-medium italic mt-1">Estrategia de Transformación Digital y Competencia STEAM (2024-2026)</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-white border-2 border-indigo-600 rounded-2xl shadow-sm">
            <span className="text-3xl md:text-4xl font-black text-indigo-700">3º</span>
            <span className="text-[9px] md:text-[10px] font-bold uppercase text-slate-400">ESO</span>
          </div>
          <div className="flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-indigo-600 text-white rounded-2xl shadow-lg">
            <span className="text-3xl md:text-4xl font-black">A+</span>
            <span className="text-[9px] md:text-[10px] font-bold uppercase opacity-80">Comp. Digital</span>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto space-y-10">
        <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Cpu className="w-24 h-24 md:w-32 md:h-32 text-indigo-600" />
          </div>
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center">
            <Award className="text-indigo-600 mr-3" /> Justificación de la Competencia Digital (CD)
          </h3>
          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            <p className="text-slate-600 leading-relaxed text-sm">
              Nuestra participación en los proyectos <strong>"Digital Citizenship"</strong> (24-25) y <strong>"Nature and Culture Ecology"</strong> (25-26) constituye el núcleo de la Competencia Digital en Secundaria. No se trata solo de comunicación internacional, sino del dominio del <strong>proceso tecnológico</strong> y la <strong>ética en la red</strong>. El alumnado actúa como prosumidor, utilizando herramientas de autor para generar impacto social y sostenibilidad.
            </p>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <CheckCircle className="text-emerald-500 mr-3 w-5 h-5" />
                <span className="text-[11px] md:text-xs font-bold text-slate-700 uppercase">Integración Curricular: Tecnología e Inglés</span>
              </div>
              <div className="flex items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                <CheckCircle className="text-emerald-500 mr-3 w-5 h-5" />
                <span className="text-[11px] md:text-xs font-bold text-slate-700 uppercase">Foco STEAM: IA, Programación y Diseño</span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-indigo-50 border border-indigo-100 p-6 md:p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-200 rounded-full opacity-20"></div>
          <div className="flex flex-col md:flex-row justify-between mb-6 relative z-10">
            <div>
              <span className="bg-indigo-600 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">2024-2025</span>
              <h4 className="text-2xl md:text-3xl font-black text-slate-900 mt-2 italic uppercase">"Digital Citizenship"</h4>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="bg-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-sm border border-indigo-200 uppercase tracking-widest">Seguridad • Ética • Alfabetización</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">Este proyecto transformó al alumno en un ciudadano consciente, capaz de proteger su privacidad y combatir el ciberbullying. Se integró en el Aula del Futuro mediante el uso de <strong>Chromebooks</strong> para la producción bilingüe (B1 EOI).</p>
              <div className="bg-white p-5 rounded-2xl border border-indigo-100">
                <h6 className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Hitos del Proyecto:</h6>
                <ul className="text-xs space-y-3 text-slate-700 font-medium">
                  <li className="flex items-center"><Fingerprint className="mr-2 text-indigo-500 w-4 h-4" /> Gestión de la Identidad Digital y Huella Digital.</li>
                  <li className="flex items-center"><ShieldCheck className="mr-2 text-indigo-500 w-4 h-4" /> Decálogos de Seguridad mediante <strong>Paneles Digitales</strong>.</li>
                  <li className="flex items-center"><Users className="mr-2 text-indigo-500 w-4 h-4" /> Evaluación entre iguales (P2P) con rúbricas digitales.</li>
                </ul>
              </div>
            </div>
            <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-xl">
              <h5 className="font-black text-xs mb-4 uppercase tracking-widest border-b border-indigo-700 pb-2">Evidencias de Evaluación</h5>
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-bold"><span>Uso crítico de información</span><span className="text-indigo-300">EXCELENTE</span></div>
                <div className="flex justify-between text-xs font-bold border-b border-indigo-800 pb-2"><span>Producción contenidos (E-books)</span><span className="text-indigo-300">SOBRESALIENTE</span></div>
                <div className="flex justify-between text-xs font-bold pt-2"><span>Colaboración TwinSpace</span><span className="text-indigo-300">ACTIVA</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-emerald-50 p-6 md:p-8 rounded-3xl border border-emerald-100 relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-emerald-200 rounded-full opacity-20"></div>
          <div className="flex flex-col md:flex-row justify-between mb-8 relative z-10">
            <div>
              <span className="bg-emerald-600 text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">2025-2026</span>
              <h4 className="text-2xl md:text-3xl font-black text-slate-900 mt-2 italic uppercase">"Nature and Culture Ecology"</h4>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="bg-white px-4 py-2 rounded-xl text-[10px] font-bold shadow-sm border border-emerald-100 uppercase tracking-widest">STEAM • IA • Sostenibilidad</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
              <Bot className="text-emerald-500 mb-3 w-8 h-8" />
              <h5 className="font-black text-sm mb-2 uppercase tracking-tight">Diseño con IA</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed italic">Creación de posters sobre reciclaje usando generadores de imagen por IA y <strong>Canva</strong>, analizando el impacto ético de la tecnología.</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
              <Code className="text-emerald-500 mb-3 w-8 h-8" />
              <h5 className="font-black text-sm mb-2 uppercase tracking-tight">Scratch Game</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed italic">Gamificación STEAM: Programación de un videojuego educativo sobre biodiversidad y ahorro energético.</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
              <BookText className="text-emerald-500 mb-3 w-8 h-8" />
              <h5 className="font-black text-sm mb-2 uppercase tracking-tight">Blog Colaborativo</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed italic">Gestión de contenidos bilingües y participación en Webinars europeos para la transferencia de conocimiento.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-2xl">
          <h3 className="text-xl md:text-2xl font-bold mb-8 text-center text-indigo-400">Toolkit de Competencia Digital & Herramientas AdF</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              { icon: BarChart2, label: 'Encuestas', tools: 'Kahoot, Quizizz, Riddle' },
              { icon: LayoutDashboard, label: 'Paneles', tools: 'Padlet, Lino.it, Dotstorming' },
              { icon: Brain, label: 'Análisis', tools: 'Mentimeter, Diigo, Slido' },
              { icon: BookOpen, label: 'E-Books', tools: 'Book Creator, Issuu, Flipsnack' },
              { icon: Gamepad2, label: 'Gamificación', tools: 'Wordwall, Educaplay, Scratch' },
              { icon: Video, label: 'Audiovisual', tools: 'Animaker, Voki, Powtoon' },
            ].map(({ icon: Icon, label, tools }) => (
              <div key={label} className="bg-slate-800 p-4 rounded-2xl">
                <Icon className="w-8 h-8 mx-auto mb-2 text-indigo-400" />
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300">{label}</p>
                <p className="text-[9px] text-slate-500 mt-1">{tools}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer className="mt-10 pt-8 border-t-2 border-slate-200 flex justify-between items-center opacity-70">
        <div className="flex items-center space-x-3">
          <School className="text-slate-400 w-8 h-8" />
          <div className="text-left text-[10px] text-slate-600 font-bold uppercase tracking-widest">
            <p>Colegio Sagrados Corazones (SSCC)</p>
            <p>Centro AdF Cantabria • eTwinning School</p>
          </div>
        </div>
        <div className="flex space-x-4 text-[9px] font-black uppercase tracking-widest text-slate-500">
          <span>#micoleSSCC</span>
          <span>#eTwinningCantabria</span>
          <span>#TransformaciónDigital</span>
        </div>
      </footer>
    </div>
  );
}
