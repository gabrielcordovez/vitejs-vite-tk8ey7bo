import React, { useState } from 'react';

// --- ICONOS INTEGRADOS (No requiere instalación externa) ---
const IconBase = ({ children, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    {children}
  </svg>
);

const BookOpen = (props) => <IconBase {...props}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></IconBase>;
const Users = (props) => <IconBase {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></IconBase>;
const Target = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></IconBase>;
const Zap = (props) => <IconBase {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></IconBase>;
const MessageSquare = (props) => <IconBase {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></IconBase>;
const Menu = (props) => <IconBase {...props}><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></IconBase>;
const X = (props) => <IconBase {...props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></IconBase>;
const ChevronRight = (props) => <IconBase {...props}><polyline points="9 18 15 12 9 6"/></IconBase>;
const Shield = (props) => <IconBase {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></IconBase>;
const Layout = (props) => <IconBase {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></IconBase>;
const ExternalLink = (props) => <IconBase {...props}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></IconBase>;
const Clock = (props) => <IconBase {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></IconBase>;
const FileText = (props) => <IconBase {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></IconBase>;
const CheckCircle = (props) => <IconBase {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></IconBase>;
const AlertTriangle = (props) => <IconBase {...props}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></IconBase>;
const Briefcase = (props) => <IconBase {...props}><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></IconBase>;
const LinkIcon = (props) => <IconBase {...props}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></IconBase>;
const BarChart2 = (props) => <IconBase {...props}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></IconBase>;

// --- DATA: FRAMEWORK CERRO ---
const CERRO_FRAMEWORK = [
  { letter: "C", title: "Crecimiento", desc: "Nuevas oportunidades y Upsells." },
  { letter: "E", title: "Estrategia", desc: "Direccionamiento estratégico claro." },
  { letter: "R", title: "Relacionamiento", desc: "Confianza basada en transparencia." },
  { letter: "R", title: "Resultados", desc: "Impacto de negocio medible." },
  { letter: "O", title: "Operaciones", desc: "Excelencia operacional (Disciplina)." }
];

// --- DATA: REGLAS GENERALES ---
const GENERAL_RULES = [
  {
    category: "Puntualidad y Reuniones",
    icon: <Clock className="w-6 h-6" />,
    items: [
      { title: "Inicio y Fin Exacto", desc: "Respetamos el tiempo ajeno. >5 min de retraso requiere justificación." },
      { title: "Un Único Owner", desc: "Cada reunión tiene un dueño que define objetivos, agenda y envía el resumen (Next Steps) en <48h." },
      { title: "No Phubbing", desc: "100% presentes. Cero celulares o emails durante la reunión. Si no es relevante para ti, no asistas." }
    ]
  },
  {
    category: "Organización (ClickUp)",
    icon: <FileText className="w-6 h-6" />,
    items: [
      { title: "ClickUp es la Verdad", desc: "Toda tarea, fecha y responsable debe estar en ClickUp. Sin ticket no hay trabajo." },
      { 
        title: "Guía Oficial del COO", 
        desc: "Consulta los lineamientos de uso y migración aquí.",
        link: "https://gemini.google.com/share/ac7f7bd34ed4?hl=es_419"
      },
      { title: "Orden de Compra", desc: "Para facturación, asegurar OC los primeros 5 días del mes (si aplica)." }
    ]
  },
  {
    category: "Comunicación",
    icon: <MessageSquare className="w-6 h-6" />,
    items: [
      { title: "SLA de Respuesta", desc: "Alta: 1h | Media: 4h | Baja: Mismo día. Nunca dejar en visto." },
      { title: "Cámaras Encendidas", desc: "No negociable en calls con clientes y altamente recomendado internamente." },
      { title: "Validación Interna", desc: "NUNCA preguntar dudas internas frente al cliente. Todo se alinea antes." }
    ]
  }
];

// --- DATA: PLAYBOOKS POR ROL ---

const CS_PLAYBOOK = [
  {
    id: 1,
    phase: "Ritmo de Reuniones",
    desc: "Cadencia Operativa",
    content: [
      "Weekly Cliente: Revisión de resultados y estatus. Acta obligatoria.",
      "Weekly Interno: Alineación con equipo de Delivery (sin cliente).",
      "Informe Mensual: Primeros 5 días del mes. Presentación de resultados vs metas.",
      "QBR: Trimestral. Estrategia macro y visión de negocio (Asiste KAM)."
    ]
  },
  {
    id: 2,
    phase: "Ejecución & Calidad",
    desc: "Delivery",
    content: [
      "Validación: Todo entregable pasa por QA interno antes de llegar al cliente.",
      "Tickets Claros: Prioridad, Descripción, Fecha, Responsable.",
      "Escalación: Si hay bloqueo, levantar la mano inmediatamente, no esperar al deadline."
    ]
  },
  {
    id: 3,
    phase: "Gestión de Solicitudes",
    desc: "Control del alcance",
    content: [
      "Evaluación: No decir 'SÍ' inmediato. Analizar impacto en recursos/tiempo.",
      "Priorización: Alta (Impacta KPI), Media (Importante), Baja (Postergable).",
      "Fuera de Alcance: Levantar a KAM. Generar Change Request si aplica."
    ]
  }
];

const KAM_PLAYBOOK = [
  {
    id: 1,
    phase: "Estrategia de Cuenta",
    desc: "Growth & Vision",
    content: [
      "Plan Anual: Metas de crecimiento, ROI proyectado y mapa de riesgos.",
      "Estrategia Anual: Entender expectativas -> Estado actual -> Tendencias mercado -> Propuesta.",
      "Upselling: Identificar oportunidades proactivamente basándose en data."
    ]
  },
  {
    id: 2,
    phase: "Relacionamiento",
    desc: "High Touch",
    content: [
      "QBRs: Liderar la sesión estratégica trimestral.",
      "Evaluación (NPS): Trimestral (Ene, Abr, Jul, Oct). Escuchar dolores y ganancias.",
      "Crisis: Liderar la comunicación en momentos difíciles (ver sección Crisis)."
    ]
  },
  {
    id: 3,
    phase: "Defensa del Cliente",
    desc: "Retención",
    content: [
      "Alerta Temprana: Detectar silencio del cliente, cambios de liderazgo o quejas recurrentes.",
      "Plan de Retención: Si hay riesgo de salida, activar protocolo en <24h.",
      "Cartera: Validar estado de facturación y apoyar en gestión si hay mora."
    ]
  }
];

// --- DATA: NUEVOS RECURSOS ---

const KPI_LIBRARY = [
  { area: "Transversales", metrics: ["Ventas", "Leads", "Sesiones", "Tasa de Conversión", "Tareas Cerradas"] },
  { area: "SEO", metrics: ["Posición Media", "Sesiones Orgánicas", "Tasa de Conversión"] },
  { area: "Media (Pauta)", metrics: ["CPC (Costo por Click)", "CPA (Costo por Adquisición)", "ROAS", "Sesiones"] },
  { area: "Email / Automation", metrics: ["Open Rate", "CTR (Click Through Rate)", "Crecimiento Base de Datos"] },
  { area: "UX / Web", metrics: ["Tasa de Rebote", "Duración Sesión", "Velocidad de Carga"] }
];

const CRISIS_MANUAL = [
  {
    title: "Cliente no percibe valor (Ruido/Quejas)",
    action: "KickOff 2.0",
    steps: [
      "Re-presentar al equipo (fotos, roles, responsabilidades).",
      "Explicar nuevamente el WOW (Way of Working) de Evoluciones.",
      "Presentar Matriz de Riesgos y plan de mitigación."
    ]
  },
  {
    title: "Cliente dice 'No hay resultados'",
    action: "Evidencia basada en Datos",
    steps: [
      "Auditoría inmediata de Analytics y Ventas.",
      "Revisión de históricos (comparativo año anterior o periodo anterior).",
      "Sesión de transparencia con cliente: Mostrar data cruda y definir siguientes pasos."
    ]
  },
  {
    title: "Intención de Salida (Churn Risk)",
    action: "Protocolo de Emergencia",
    steps: [
      "Llamada inmediata del KAM (entender el motivo real).",
      "Reunión interna de emergencia (<24h) con Directores.",
      "Presentar Plan de Retención/Mejora en máximo 3-5 días hábiles.",
      "Seguimiento intensivo semanal al plan de mejora."
    ]
  }
];

// --- COMPONENTS ---

const FrameworkBadge = ({ item }) => (
  <div className="flex flex-col items-center p-4 bg-gray-900 border border-gray-800 rounded-xl hover:bg-gray-800 transition-all text-center group">
    <div className="w-12 h-12 rounded-full bg-gray-950 border-2 border-emerald-500 flex items-center justify-center text-xl font-bold text-white mb-3 shadow-lg shadow-emerald-500/20 transform group-hover:scale-110 transition-transform">
      {item.letter}
    </div>
    <h4 className="font-bold text-white mb-1">{item.title}</h4>
    <p className="text-xs text-gray-400">{item.desc}</p>
  </div>
);

const GeneralRuleCard = ({ rule }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-emerald-500 transition-all duration-300 h-full">
    <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center gap-3">
      <div className="text-emerald-500">{rule.icon}</div>
      <h3 className="font-bold text-white text-lg">{rule.category}</h3>
    </div>
    <div className="p-5 space-y-4">
      {rule.items.map((item, idx) => (
        <div key={idx} className="hover:bg-gray-800/50 p-2 rounded transition-colors">
          <h4 className="text-emerald-400 font-medium text-sm mb-1 flex items-center gap-2">
            {item.title}
          </h4>
          <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
          {item.link && (
            <a 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500 hover:text-emerald-400 hover:underline transition-colors"
            >
              <LinkIcon className="w-3 h-3" />
              Ver documento
            </a>
          )}
        </div>
      ))}
    </div>
  </div>
);

const PlaybookStep = ({ step, isLast, role }) => {
  const isCS = role === 'CS';
  const dotColor = isCS ? 'text-emerald-500' : 'text-purple-500';
  const dotBorder = isCS ? 'border-emerald-500' : 'border-purple-500';
  const iconColor = isCS ? 'text-emerald-500' : 'text-purple-500';
  
  // Tailwind classes completas para evitar errores de compilación JIT
  const badgeClasses = isCS 
    ? 'bg-gray-950 border-gray-800 text-emerald-500' 
    : 'bg-gray-950 border-gray-800 text-purple-500';
    
  const cardClasses = isCS 
    ? 'bg-gray-900/50 p-6 rounded-xl border border-gray-800 transition-all hover:border-emerald-500' 
    : 'bg-gray-900/50 p-6 rounded-xl border border-gray-800 transition-all hover:border-purple-500';

  return (
    <div className="relative pl-8 md:pl-12 py-6 group">
      {!isLast && (
        <div className="absolute left-[11px] md:left-[15px] top-6 bottom-0 w-0.5 bg-gray-800 group-hover:bg-gray-700 transition-colors"></div>
      )}
      <div className={`absolute left-0 top-6 w-6 h-6 md:w-8 md:h-8 rounded-full bg-gray-900 border-2 ${dotBorder} flex items-center justify-center text-xs font-bold ${dotColor} z-10 shadow-lg shadow-black`}>
        {step.id}
      </div>
      <div className={cardClasses}>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
          <h3 className="text-xl md:text-2xl font-bold text-white">{step.phase}</h3>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${badgeClasses} uppercase tracking-wider`}>
            {step.desc}
          </span>
        </div>
        <ul className="space-y-3">
          {step.content.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-gray-300 text-sm md:text-base">
              <ChevronRight className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5 opacity-70`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activePlaybookRole, setActivePlaybookRole] = useState('CS'); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-16 animate-fadeIn pb-12">
            <div className="text-center py-16 px-4 relative">
              <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
                Team <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">Playbook</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Excelencia Operacional y Resultados de Negocio.
              </p>
              
              <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto">
                {CERRO_FRAMEWORK.map((item, idx) => (
                  <FrameworkBadge key={idx} item={item} />
                ))}
              </div>

              <div className="mt-12 flex flex-wrap justify-center gap-4">
                <button onClick={() => setActiveTab('rules')} className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-all shadow-lg shadow-emerald-900/20">
                  Reglas Generales
                </button>
                <button onClick={() => setActiveTab('playbook')} className="px-8 py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-lg transition-all border border-gray-700">
                  Ver Playbooks
                </button>
              </div>
            </div>
          </div>
        );
      
      case 'rules':
        return (
          <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn pb-20">
            <div className="mb-10 border-b border-gray-800 pb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Reglas del Juego</h2>
              <p className="text-gray-400">Principios innegociables para mantener la excelencia operacional.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GENERAL_RULES.map((rule, idx) => (
                <GeneralRuleCard key={idx} rule={rule} />
              ))}
            </div>
          </div>
        );

      case 'playbook':
        const currentSteps = activePlaybookRole === 'CS' ? CS_PLAYBOOK : KAM_PLAYBOOK;
        const isCS = activePlaybookRole === 'CS';
        const roleColor = isCS ? 'text-emerald-500' : 'text-purple-500';
        
        return (
          <div className="max-w-4xl mx-auto px-4 py-8 animate-fadeIn pb-20">
            <div className="mb-8 border-b border-gray-800 pb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Playbooks Operativos</h2>
              <div className="flex flex-col sm:flex-row bg-gray-900 p-1.5 rounded-lg border border-gray-800 inline-flex w-full sm:w-auto">
                <button onClick={() => setActivePlaybookRole('CS')} className={`flex-1 sm:flex-none px-6 py-2.5 rounded-md text-sm font-bold transition-all ${isCS ? 'bg-gray-800 text-white ring-1 ring-gray-700' : 'text-gray-400 hover:text-white'}`}>
                  Customer Success
                </button>
                <button onClick={() => setActivePlaybookRole('KAM')} className={`flex-1 sm:flex-none px-6 py-2.5 rounded-md text-sm font-bold transition-all ${!isCS ? 'bg-gray-800 text-white ring-1 ring-gray-700' : 'text-gray-400 hover:text-white'}`}>
                  Key Account Manager
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <div className={`mb-6 bg-gray-900/30 p-4 rounded-lg border border-l-4 text-gray-300 text-sm flex gap-3 items-start ${isCS ? 'border-gray-800 border-l-emerald-500' : 'border-gray-800 border-l-purple-500'}`}>
                <Briefcase className={`w-5 h-5 flex-shrink-0 ${roleColor}`} />
                {isCS 
                  ? "Enfocados en la ejecución impecable, gestión de expectativas y cumplimiento de promesas."
                  : "Enfocados en la relación estratégica, crecimiento de la cuenta (Upsell) y visión a largo plazo."
                }
              </div>

              {currentSteps.map((step, idx) => (
                <PlaybookStep 
                  key={step.id} 
                  step={step} 
                  isLast={idx === currentSteps.length - 1} 
                  role={activePlaybookRole} 
                />
              ))}
            </div>
          </div>
        );

      case 'toolkit':
        return (
          <div className="max-w-6xl mx-auto px-4 py-8 animate-fadeIn pb-20">
            <div className="mb-10 border-b border-gray-800 pb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Toolkit & Recursos</h2>
              <p className="text-gray-400">Herramientas para situaciones específicas y medición de resultados.</p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Crisis Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="text-red-500 w-6 h-6" />
                  <h3 className="text-2xl font-bold text-white">Protocolos de Crisis</h3>
                </div>
                {CRISIS_MANUAL.map((crisis, idx) => (
                  <div key={idx} className="bg-gray-900/50 border border-red-900/30 p-6 rounded-xl hover:border-red-500/50 transition-colors">
                    <h4 className="text-white font-bold text-lg mb-2">{crisis.title}</h4>
                    <span className="inline-block px-3 py-1 bg-red-900/20 text-red-400 text-xs font-bold rounded-full mb-4 border border-red-900/50">
                      ACCIÓN: {crisis.action}
                    </span>
                    <ul className="space-y-2">
                      {crisis.steps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2 text-gray-400 text-sm">
                          <span className="text-red-500 mt-1">•</span> {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* KPIs Section */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <BarChart2 className="text-cyan-500 w-6 h-6" />
                  <h3 className="text-2xl font-bold text-white">Biblioteca de KPIs</h3>
                </div>
                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  {KPI_LIBRARY.map((item, idx) => (
                    <div key={idx} className="p-4 border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <h4 className="font-bold text-white w-1/3">{item.area}</h4>
                        <div className="flex flex-wrap gap-2 flex-1">
                          {item.metrics.map((metric, mIdx) => (
                            <span key={mIdx} className="text-xs bg-gray-950 text-cyan-400 border border-gray-800 px-2 py-1 rounded">
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  const NavItem = ({ id, label, icon: Icon }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-6 py-4 transition-all duration-200 border-l-4 ${
        activeTab === id 
          ? 'bg-gray-900 border-emerald-500 text-white' 
          : 'border-transparent text-gray-400 hover:text-white hover:bg-gray-900/50'
      }`}
    >
      <Icon className={`w-5 h-5 ${activeTab === id ? 'text-emerald-500' : ''}`} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-800 bg-black sticky top-0 z-50">
        <div className="font-bold text-xl tracking-tighter">BLACK<span className="text-emerald-500">SIP</span> HUB</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 h-screen w-64 bg-black border-r border-gray-900 z-40 transform transition-transform duration-300 flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-8 hidden md:block">
          <h1 className="font-bold text-2xl tracking-tighter">BLACK<span className="text-emerald-500">SIP</span></h1>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-widest font-semibold">Internal Team Hub</p>
        </div>

        <nav className="mt-8 md:mt-4 flex flex-col gap-2 flex-1">
          <NavItem id="home" label="Inicio & C.E.R.R.O" icon={Layout} />
          <NavItem id="rules" label="Reglas Generales" icon={Shield} />
          <NavItem id="playbook" label="Playbooks Operativos" icon={BookOpen} />
          <NavItem id="toolkit" label="Toolkit & Crisis" icon={Briefcase} />
        </nav>

        <div className="p-6 border-t border-gray-900 bg-gray-950">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <CheckCircle className="w-3 h-3 text-emerald-500" />
            <span>Sistema Operativo v2.1</span>
          </div>
          <a href="https://blacksip.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
            <ExternalLink className="w-4 h-4" />
            Ir a blacksip.com
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-h-screen relative">
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
           <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-3xl"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 p-4 md:p-8">
          {renderContent()}
        </div>
      </main>

    </div>
  );
};

export default App;