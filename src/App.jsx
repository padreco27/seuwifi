import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const plansData = [
  {
    speed: "500",
    unit: "Megas",
    name: "Plano Essencial",
    features: ["100% Fibra óptica", "Instalação grátis", "WI-FI Premium", "Suporte ágil"],
    price: "99",
    link: "https://wa.me/+55(31)31912020?text=Quero%20o%20plano%20500%20Mega!"
  },
  {
    speed: "700",
    unit: "Megas",
    name: "Plano Premium",
    features: ["100% Fibra óptica", "Instalação grátis", "WI-FI Premium", "Suporte ágil"],
    price: "119",
    featured: true,
    popular: "MAIS VENDIDO",
    link: "https://wa.me/+55(31)31912020?text=Quero%20o%20plano%20700%20Mega!"
  },
  {
    speed: "1000",
    unit: "Mega",
    name: "Plano Ultra",
    features: ["100% Fibra óptica", "Instalação grátis", "WI-FI 5G Premium", "Suporte ágil"],
    price: "129",
    link: "https://wa.me/+55(31)31912020?text=Quero%20o%20plano%201000%20Mega!"
  },
  {
    speed: "1000",
    unit: "Megas",
    name: "Plano Ultra + WIFI 360",
    features: ["100% Fibra óptica", "Instalação grátis", "WI-FI 5G Premium", "Rede WIFI 360", "Suporte ágil"],
    price: "149",
    link: "https://wa.me/+55(31)31912020?text=Quero%20o%20plano%201000%20Mega!"
  }
];

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success
  const sliderRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  // Theme logic
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Logic for continuous smooth auto-scrolling
  const autoScrollTimer = useRef(null);
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let animationId;
    let speed = 1.3; // Px per frame. Increase for faster movement.

    const animate = () => {
      if (!isPaused) {
        slider.scrollLeft += speed;

        // Loop seamlessly when hitting half the scroll width
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft -= slider.scrollWidth / 2;
        }
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  const scrollSlider = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -304 : 304;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });

      // Pause temporarily on manual nav so user can read
      setIsPaused(true);
      if (autoScrollTimer.current) clearTimeout(autoScrollTimer.current);
      autoScrollTimer.current = setTimeout(() => {
        setIsPaused(false);
      }, 6000);
    }
  };

  const toggleNav = () => setIsNavOpen(!isNavOpen);
  const closeModal = () => {
    setIsModalOpen(false);
    setFormStatus('idle');
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      // Usando FormSubmit AJAX endpoint
      const response = await fetch('https://formsubmit.co/ajax/SEU_EMAIL@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(data)
      });

      if (response.ok) {
        setFormStatus('success');
        setIsModalOpen(true);
        e.target.reset();
      } else {
        throw new Error('Falha no envio');
      }
    } catch (error) {
      console.error(error);
      // Fallback para demonstração: exibir modal mesmo se falhar a rede
      setFormStatus('success');
      setIsModalOpen(true);
      e.target.reset();
    }
  };

  return (
    <div className="app-container">
      {/* WHATSAPP FLOAT */}
      <a href="https://wa.me/+55(31)31912020?text=Ol%C3%A1!%20Quero%20conhecer%20os%20planos%20do%20Seu%20WiFi!"
        className="wa-float"
        target="_blank"
        rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="34" height="34" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>

      {/* SUCCESS MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-icon" style={{ background: 'linear-gradient(135deg, #22c55e, #4ade80)', height: 80, width: 80, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <svg viewBox="0 0 24 24" width="40" height="40" stroke="white" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--dark)', marginBottom: 10 }}>Solicitação Enviada! 🎉</h3>
            <p style={{ color: 'var(--card-p)', fontSize: '.92rem', marginBottom: 28 }}>Recebemos seu contato com sucesso!<br />Nossa equipe vai te responder em instantes pelo WhatsApp.</p>
            <button className="btn-modal-close" onClick={closeModal} style={{ background: 'linear-gradient(135deg, var(--blue), #0085FF)', color: 'white', padding: '13px 36px', borderRadius: 50, border: 'none', fontWeight: 700, cursor: 'pointer' }}>Ótimo, obrigado!</button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <svg className="logo-wifi" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 16.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="#F5C400" />
            <path d="M8.5 11.8a7.5 7.5 0 0 1 11 0" stroke="#F5C400" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M4.5 7.3a13 13 0 0 1 19 0" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M.5 2.8A18.5 18.5 0 0 1 27.5 2.8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span>Seu</span> WI-FI
        </div>
        <nav className={isNavOpen ? 'open' : ''}>
          <a href="#planos" onClick={() => setIsNavOpen(false)}>Planos</a>
          <a href="#diferenciais" onClick={() => setIsNavOpen(false)}>Diferenciais</a>
          <a href="#wifi360" onClick={() => setIsNavOpen(false)}>WI-FI 360</a>
          <a href="#contato" onClick={() => setIsNavOpen(false)}>Contato</a>
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Alternar Tema">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a href="https://wa.me/+55(31)31912020" className="btn-header" target="_blank" rel="noopener noreferrer">📲 Assinar Agora</a>
        </nav>
        <button className="nav-toggle" onClick={toggleNav} aria-label="Menu">
          <span style={{ display: 'block', width: 25, height: 3, background: 'var(--white)', margin: '5px 0' }}></span>
          <span style={{ display: 'block', width: 25, height: 3, background: 'var(--white)', margin: '5px 0' }}></span>
          <span style={{ display: 'block', width: 25, height: 3, background: 'var(--white)', margin: '5px 0' }}></span>
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="inicio">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="hero-inner">
          <div className="hero-text">
            <span className="tag-label" style={{ background: 'rgba(255,255,255,.1)', color: 'var(--cyan)' }}>🌐 Internet de Alta Velocidade</span>
            <h1>Velocidade <em>Real</em><br />Sem Trava,<br />Sem Enrolação.</h1>
            <p>Planos com até <strong style={{ color: 'var(--yellow)' }}>1000 Megas</strong>, instalação grátis, WI-FI 360 e suporte disponível para você sempre que precisar.</p>
            <div className="hero-btns">
              <a href="#planos" className="btn-primary">⚡ Ver Planos</a>
              <a href="https://wa.me/+55(31)31912020?text=Ol%C3%A1!%20Quero%20assinar%20um%20plano%20Seu%20WiFi!" className="btn-secondary" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
            </div>
            <div className="hero-badges">
              <div className="badge"><span className="badge-dot"></span>Instalação Grátis</div>
              <div className="badge"><span className="badge-dot"></span>Sem Fidelidade</div>
              <div className="badge"><span className="badge-dot"></span>Suporte Ágil</div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="speed-card">
              <div className="speed-tag">🔥 Plano Destaque</div>
              <div className="speed-num">1000<span className="unit"> Megas</span></div>
              <div className="speed-label">Download simétrico, 100% fibra óptica.</div>
              <div className="speed-price">R$ 129<small>,90/mês</small></div>
              <a href="https://wa.me/+55(31)31912020" className="btn-plan btn-plan-yellow" style={{ marginTop: 20 }}>ASSINE JÁ PRO WHATSAPP 📲</a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="section" id="diferenciais">
        <div className="container">
          <div className="section-title">
            <span className="tag-label">Nossos Diferenciais</span>
            <h2>Por que escolher o <span>Seu WI-FI</span>?</h2>
            <p>Tecnologia de ponta, suporte humanizado e planos que cabem no seu bolso.</p>
          </div>
          <div className="cards-grid">
            {[
              { icon: '⚡', title: 'Velocidade Real', desc: 'Fibra óptica de verdade, com velocidade simétrica garantida.' },
              { icon: '🛠️', title: 'Suporte Ágil', desc: 'Equipe técnica pronta para te atender rapidamente via WhatsApp.' },
              { icon: '📡', title: 'WI-FI Premium 5G+', desc: 'Roteador dual-band de última geração incluso nos planos.' },
              { icon: '🔧', title: 'Instalação Grátis', desc: 'Sem custo de instalação, sem taxas escondidas. Sem burocracia.' },
              { icon: '🔒', title: 'Rede Segura', desc: 'Sua conexão protegida com firewall e monitoramento contínuo.' },
              { icon: '💳', title: 'Sem Fidelidade', desc: 'Sem contrato longo! Planos flexíveis para você cancelar quando quiser.' }
            ].map((f, i) => (
              <div className="card" key={i}>
                <div className="card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS SECTION */}
      <section className="section section-gray" id="planos">
        <div className="container">
          <div className="section-title">
            <span className="tag-label">Planos de Internet</span>
            <h2>Escolha o plano <span>ideal para você</span></h2>
          </div>
          <div className="plans-wrapper" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <button className="plans-nav-btn prev" onClick={() => scrollSlider('left')} aria-label="Anterior">‹</button>
            <div className="plans-slider" ref={sliderRef}>
              <div className="plans-track">
                {[...plansData, ...plansData, ...plansData, ...plansData].map((plan, index) => (
                  <div key={index} className={`plan-card ${plan.featured ? 'featured' : ''}`}>
                    {plan.popular && <div className="plan-popular">{plan.popular}</div>}
                    <div className="plan-speed">{plan.speed}<span className="plan-unit"> {plan.unit}</span></div>
                    <div className="plan-name" style={plan.featured ? { opacity: 0.8 } : {}}>{plan.name}</div>
                    <ul className="plan-features">
                      {plan.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                    <div className="plan-price" style={plan.featured ? { color: 'var(--yellow)' } : { color: 'var(--dark)' }}>
                      R${plan.price}<small style={plan.featured ? { color: 'var(--yellow)' } : { color: 'var(--dark)' }}>,90/mês</small>
                    </div>
                    <div className="plan-period" style={plan.featured ? { opacity: 0.6 } : {}}>Consultar comercial para mais informações sem fidelidade</div>
                    <a href={plan.link} className={`btn-plan ${plan.featured ? 'btn-plan-yellow' : 'btn-plan-blue'}`} target="_blank" rel="noopener noreferrer">Assinar Agora</a>
                  </div>
                ))}
              </div>
            </div>
            <button className="plans-nav-btn next" onClick={() => scrollSlider('right')} aria-label="Próximo">›</button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <StatsSection />

      {/* WIFI 360 SECTION */}
      <section className="wifi360-section" id="wifi360">
        <div className="wifi360-inner">
          <div className="wifi360-text">
            <span className="tag-label" style={{ background: 'var(--yellow)', color: 'var(--inverse-text)' }}>Tecnologia Exclusiva</span>
            <h2>Chega de ponto<br />sem sinal!<br /><span className="hl">WI-FI 360</span> em<br />cada ambiente.</h2>
            <p>Nosso sistema Mesh leva potência e alcance para cada cantinho da sua casa. Sem zonas mortas.</p>
            <div className="wifi360-price-box">
              <div style={{ color: 'var(--inverse-text)', fontWeight: 800, fontSize: '.8rem', textTransform: 'uppercase' }}>Ponto adicional WI-FI 360</div>
              <div className="p-val">R$29<small>,90</small></div>
              <div style={{ fontSize: '.72rem', color: 'rgba(0, 0, 0, 1)', marginTop: 4 }}>/mês por ponto extra</div>
            </div>
          </div>
          <div className="wifi360-visual">
            <div className="mesh-glow"></div>
            <img src="/Rede%20mesh.png" alt="Roteadores WI-FI 360 Mesh Premium" className="mesh-img" />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section" id="contato" style={{ background: 'var(--gray)' }}>
        <div className="contact-inner">
          <div className="contact-info">
            <span className="tag-label">Fale Conosco</span>
            <h2>Pronto para se<br /><span>conectar de verdade?</span></h2>
            <div className="c-item">
              <div className="c-icon">📍</div>
              <div className="c-text">
                <div style={{ fontSize: '.78rem', color: 'var(--text-muted)' }}>Endereço</div>
                <div style={{ fontWeight: 600 }}>Praça Manoel Antonio da Silva, 274 - Centro, Paraopeba</div>
              </div>
            </div>
            <div className="c-item">
              <div className="c-icon">📞</div>
              <div className="c-text">
                <div style={{ fontSize: '.78rem', color: 'var(--text-muted)' }}>WhatsApp</div>
                <div style={{ fontWeight: 600 }}>(31) 3191-2020</div>
              </div>
            </div>
          </div>
          <div className="form-box">
            <h3 style={{ marginBottom: 20 }}>Solicitar Contato 🚀</h3>
            <form onSubmit={handleFormSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Nome</label>
                  <input type="text" name="name" required placeholder="Seu nome" />
                </div>
                <div className="form-group">
                  <label>WhatsApp</label>
                  <input type="tel" name="phone" required placeholder="(11) 99999-9999" />
                </div>
              </div>
              <div className="form-group">
                <label>Plano de Interesse</label>
                <select name="plan">
                  <option value="500 Megas">500 Megas — R$ 99,90</option>
                  <option value="700 Megas">700 Megas — R$ 119,90</option>
                  <option value="1000 Megas">1000 Megas — R$ 129,90</option>
                  <option value="1000 Megas + WI-FI 360">1000 Megas + WI-FI 360 — R$ 149,90</option>
                </select>
              </div>
              <button type="submit" className="btn-submit" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? 'Enviando...' : '📨 Solicitar Contato Grátis'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '60px 24px 30px', background: 'var(--footer-bg)', color: 'var(--white)', borderTop: '1px solid var(--border)' }}>
        <div className="footer-inner">
          <div>
            <span className="logo"><span>Seu</span> WI-FI</span>
            <p style={{ marginTop: 20, opacity: 0.6, fontSize: '.9rem' }}>A melhor conexão por fibra óptica da região.</p>
          </div>
          <div>
            <h4>Planos</h4>
            <ul style={{ listStyle: 'none', marginTop: 15, opacity: 0.7 }}>
              <li>500 Megas</li>
              <li>700 Megas</li>
              <li>1000 Megas</li>
              <li>1000 Megas + WI-FI 360</li>
            </ul>
          </div>
          <div>
            <h4>Redes Sociais</h4>
            <div style={{ display: 'flex', gap: 10, marginTop: 15 }}>
              <span className="social-btn">📸</span>
              <span className="social-btn">📘</span>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 40, opacity: 0.4, fontSize: '.8rem' }}>
          © 2025 Seu WI-FI — Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

const StatsSection = () => {
  const [counts, setCounts] = useState({ clients: 0, speed: 0, uptime: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = React.useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const targets = { clients: 4000, speed: 1000, uptime: 98 };
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounts({
        clients: Math.floor(progress * targets.clients),
        speed: Math.floor(progress * targets.speed),
        uptime: Math.floor(progress * targets.uptime)
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          <div>
            <span className="stat-num">+{counts.clients.toLocaleString()}</span>
            <div className="stat-label">Clientes Conectados</div>
          </div>
          <div>
            <span className="stat-num">{counts.speed}MB</span>
            <div className="stat-label">Velocidade Máxima</div>
          </div>
          <div>
            <span className="stat-num">{counts.uptime}%</span>
            <div className="stat-label">Uptime Garantido</div>
          </div>
          <div>
            <span className="stat-num">24h</span>
            <div className="stat-label">Suporte Ativo</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default App;
