import { useState, useEffect } from 'react';
import { useReveal } from '../../hooks/useReveal';
import alephLogoGif from '../../assets/Gif-Aleph-una-vez.gif';
import ModulosPopup from './ModulosPopup';
import { modulesData } from './data/modulesData';

const MOD_TABS = [
  { key: 'Auditoría',                                                              title: 'Auditoría',            desc: 'Catálogos, evaluaciones y planes de acción con trazabilidad completa.',             size: 'big',    tone: '',         icon: 'clipboard' },
  { key: 'GRC (Gobierno, Riesgo y Cumplimiento)',                                  title: 'GRC',                  desc: 'Gobierno, riesgo y cumplimiento en un único marco integrado.',                     size: 'tall',   tone: 'featured', icon: 'shield'    },
  { key: 'Continuidad de Negocio',                                                 title: 'Continuidad de Negocio', desc: 'BIA, RIA, escenarios, planes de continuidad y DRP integrados.',                 size: 's-tall', tone: '',         icon: 'refresh'   },
  { key: 'PLAFT (Prevención de Lavado de Activos y Financiamiento del Terrorismo)', title: 'PLAFT',                desc: 'Monitoreo transaccional, listas y matriz de riesgo.',                              size: 'wide',   tone: '',         icon: 'eye'       },
  { key: 'Net Discovery',                                                           title: 'Net Discovery',        desc: 'Descubrimiento automatizado de activos, endpoints y equipos de red.',              size: 's',      tone: '',         icon: 'network'   },
  { key: 'Pérdida Crediticia Esperada',                                             title: 'Pérdida Crediticia',   desc: 'Cálculo NIIF 9 con PD, LGD y clasificación por stages.',                          size: 's',      tone: '',         icon: 'chart'     },
  { key: 'Legajo Clientes',                                                         title: 'Legajo Clientes',      desc: 'Plantillas, validación documental, cumplimiento y alertas.',                       size: 's',      tone: '',         icon: 'folder'    },
];

const TIcon = ({ name }) => {
  const c = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'clipboard': return <svg {...c}><rect x="6" y="3" width="12" height="18" rx="2" /><path d="M9 3v2h6V3M9 11h6M9 15h4" /></svg>;
    case 'network':   return <svg {...c}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M6 8v2a2 2 0 002 2h8a2 2 0 002-2V8M12 12v3" /></svg>;
    case 'shield':    return <svg {...c}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" /><path d="M9 12l2 2 4-4" /></svg>;
    case 'refresh':   return <svg {...c}><path d="M3 12a9 9 0 0115-6.7L21 8M21 3v5h-5M21 12a9 9 0 01-15 6.7L3 16M3 21v-5h5" /></svg>;
    case 'chart':     return <svg {...c}><path d="M3 21V8M9 21V12M15 21V4M21 21V14" /></svg>;
    case 'eye':       return <svg {...c}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg>;
    case 'folder':    return <svg {...c}><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7Z" /></svg>;
    default:          return null;
  }
};

export default function Solutions() {
  const ref = useReveal();
  const [showPopup,       setShowPopup]       = useState(false);
  const [currentPopupTab, setCurrentPopupTab] = useState(null);

  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: MOD_TABS.map((m, i) => ({
        '@type': 'SoftwareApplication',
        position: i + 1,
        name: m.key,
        description: m.desc,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web-based',
        offers: { '@type': 'Offer', category: 'SoftwareAsAService' },
      })),
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
    return () => { document.head.removeChild(script); };
  }, []);

  useEffect(() => {
    document.body.style.overflow    = showPopup ? 'hidden' : '';
    document.body.style.touchAction = showPopup ? 'none'   : '';
    return () => {
      document.body.style.overflow    = '';
      document.body.style.touchAction = '';
    };
  }, [showPopup]);

  const handleTabClick = (key) => {
    setCurrentPopupTab(key);
    setShowPopup(true);
  };

  return (
    <section id="soluciones" className="band band-deep" ref={ref}>
      <div className="wrap wrap-wide" style={{ position: 'relative', zIndex: 2 }}>

        <div className="aleph-head">
          <div>
            <span className="eyebrow reveal">
              <span className="num">04</span> · Nuestra plataforma
            </span>
            <h2 className="display display-lg bold reveal-mask" style={{ marginTop: 24 }}>
              <span>Soluciones <span className="accent-text">de software</span><br />modulares.</span>
            </h2>
            <p className="lead reveal" style={{ marginTop: 24 }}>
              Solución SaaS modular para la gestión integrada de GRC, PLAFT, continuidad
              de negocio y compliance regulatorio.
            </p>
          </div>
          <div className="aleph-logo-block reveal">
            <img src={alephLogoGif} alt="Aleph Manager — Plataforma GRC integral" loading="lazy" decoding="async" />
            <div className="meta">
              Plataforma<br />
              <strong>Aleph Manager</strong><br />
              GRC integral
            </div>
          </div>
        </div>

        <p className="modules-hint">// Hacé clic en cualquier módulo para ver todas sus funcionalidades</p>
        <br></br>
        <div className="bento">
          {MOD_TABS.map((m, i) => (
            <button
              key={m.key}
              className={`bento-card reveal ${m.size}${m.tone ? ' ' + m.tone : ''}`}
              onClick={() => handleTabClick(m.key)}
              aria-label={`Explorar módulo ${m.title}`}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="icon"><TIcon name={m.icon} /></span>
                <span className="ix">{String(i + 1).padStart(2, '0')} / 07</span>
              </div>
              <div>
                <h4>{m.title}</h4>
                <p>{m.desc}</p>
                <span className="more">
                  Ver módulos
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path d="M2 7h10m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {showPopup && currentPopupTab && (
        <ModulosPopup
          tabLabel={currentPopupTab}
          categoryKey={currentPopupTab}
          modulesData={modulesData}
          lang="es"
          onClose={() => { setShowPopup(false); setCurrentPopupTab(null); }}
        />
      )}
    </section>
  );
}
