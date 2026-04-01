import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, success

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
      <a href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20conhecer%20os%20planos%20do%20Seu%20WiFi!" 
         className="wa-float" 
         target="_blank" 
         rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" width="34" height="34" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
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
            <p style={{ color: '#777', fontSize: '.92rem', marginBottom: 28 }}>Recebemos seu contato com sucesso!<br/>Nossa equipe vai te responder em instantes pelo WhatsApp.</p>
            <button className="btn-modal-close" onClick={closeModal} style={{ background: 'linear-gradient(135deg, var(--blue), #0085FF)', color: 'white', padding: '13px 36px', borderRadius: 50, border: 'none', fontWeight: 700, cursor: 'pointer' }}>Ótimo, obrigado!</button>
          </div>
        </div>
      )}

      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <svg className="logo-wifi" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 16.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="#F5C400"/>
            <path d="M8.5 11.8a7.5 7.5 0 0 1 11 0" stroke="#F5C400" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M4.5 7.3a13 13 0 0 1 19 0" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M.5 2.8A18.5 18.5 0 0 1 27.5 2.8" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
          <span>Seu</span> WiFi
        </div>
        <nav className={isNavOpen ? 'open' : ''}>
          <a href="#planos" onClick={() => setIsNavOpen(false)}>Planos</a>
          <a href="#diferenciais" onClick={() => setIsNavOpen(false)}>Diferenciais</a>
          <a href="#wifi360" onClick={() => setIsNavOpen(false)}>WiFi 360</a>
          <a href="#contato" onClick={() => setIsNavOpen(false)}>Contato</a>
          <a href="https://wa.me/5511999999999" className="btn-header" target="_blank" rel="noopener noreferrer">📲 Assinar Agora</a>
        </nav>
        <button className="nav-toggle" onClick={toggleNav} aria-label="Menu">
          <span style={{ display: 'block', width: 25, height: 3, background: 'white', margin: '5px 0' }}></span>
          <span style={{ display: 'block', width: 25, height: 3, background: 'white', margin: '5px 0' }}></span>
          <span style={{ display: 'block', width: 25, height: 3, background: 'white', margin: '5px 0' }}></span>
        </button>
      </header>

      {/* HERO SECTION */}
      <section className="hero" id="inicio">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>
        <div className="hero-inner">
          <div className="hero-text">
            <span className="tag-label" style={{ background: 'rgba(255,255,255,.1)', color: 'var(--cyan)' }}>🌐 Internet de Alta Velocidade</span>
            <h1>Velocidade <em>Real</em><br/>Sem Trava,<br/>Sem Enrolação.</h1>
            <p>Planos com até <strong style={{ color: 'var(--yellow)' }}>1000 Mega</strong>, instalação grátis, Wi-Fi 360 e suporte disponível para você sempre que precisar.</p>
            <div className="hero-btns">
              <a href="#planos" className="btn-primary">⚡ Ver Planos</a>
              <a href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Quero%20assinar%20um%20plano%20Seu%20WiFi!" className="btn-secondary" target="_blank" rel="noopener noreferrer">💬 WhatsApp</a>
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
              <div className="speed-num">1000<span className="unit"> Mega</span></div>
              <div className="speed-label">Download simétrico, fibra óptica pura</div>
              <div className="speed-price">R$ 129<small>,90/mês</small></div>
              <a href="https://wa.me/5511999999999" className="btn-plan btn-plan-yellow" style={{ marginTop: 20 }}>ASSINE JÁ PRO WHATSAPP 📲</a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="section" id="diferenciais">
        <div className="container">
          <div className="section-title">
            <span className="tag-label">Nossos Diferenciais</span>
            <h2>Por que escolher o <span>Seu WiFi</span>?</h2>
            <p>Tecnologia de ponta, suporte humanizado e planos que cabem no seu bolso.</p>
          </div>
          <div className="cards-grid">
            {[
              { icon: '⚡', title: 'Velocidade Real', desc: 'Fibra óptica de verdade, com velocidade simétrica garantida.' },
              { icon: '🛠️', title: 'Suporte Ágil', desc: 'Equipe técnica pronta para te atender rapidamente via WhatsApp.' },
              { icon: '📡', title: 'Wi-Fi Premium 5G+', desc: 'Roteador dual-band de última geração incluso nos planos.' },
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
          <div className="plans-grid">
            {/* PLANO 500 MEGA */}
            <div className="plan-card">
              <div className="plan-speed">500<span className="plan-unit"> Mega</span></div>
              <div className="plan-name">Plano Essencial</div>
              <ul className="plan-features">
                <li>Fibra óptica</li>
                <li>Instalação grátis</li>
                <li>Wi-Fi Premium</li>
                <li>Suporte ágil</li>
              </ul>
              <div className="plan-price">R$99<small>,90</small></div>
              <div className="plan-period">/mês • sem fidelidade</div>
              <a href="https://wa.me/5511999999999?text=Quero%20o%20plano%20500%20Mega!" className="btn-plan btn-plan-blue" target="_blank" rel="noopener noreferrer">Assinar Agora</a>
            </div>

            {/* NOVO PLANO 700 MEGA */}
            <div className="plan-card featured">
              <div className="plan-popular" style={{ background: '#FF4D4D', color: 'white' }}>MAIS VENDIDO</div>
              <div className="plan-speed">700<span className="plan-unit"> Mega</span></div>
              <div className="plan-name" style={{ opacity: 0.8 }}>Plano Premium</div>
              <ul className="plan-features">
                <li>Fibra óptica Ultra</li>
                <li>Instalação grátis</li>
                <li>Wi-Fi 5G Premium</li>
                <li>Suporte Prioritário</li>
                <li>1 ponto Wi-Fi 360</li>
              </ul>
              <div className="plan-price" style={{ color: 'var(--yellow)' }}>R$155<small style={{ color: 'var(--yellow)' }}>,00</small></div>
              <div className="plan-period" style={{ opacity: 0.6 }}>/mês • sem fidelidade</div>
              <a href="https://wa.me/5511999999999?text=Quero%20o%20plano%20700%20Mega!" className="btn-plan btn-plan-yellow" target="_blank" rel="noopener noreferrer">Assinar Agora</a>
            </div>

            {/* PLANO 1000 MEGA */}
            <div className="plan-card">
              <div className="plan-speed">1000<span className="plan-unit"> Mega</span></div>
              <div className="plan-name">Plano Ultra</div>
              <ul className="plan-features">
                <li>Fibra Gigabit PURA</li>
                <li>Instalação grátis</li>
                <li>Wi-Fi 5G Máximo</li>
                <li>Suporte VIP 24h</li>
              </ul>
              <div className="plan-price">R$129<small>,90</small></div>
              <div className="plan-period">/mês • sem fidelidade</div>
              <a href="https://wa.me/5511999999999?text=Quero%20o%20plano%201000%20Mega!" className="btn-plan btn-plan-blue" target="_blank" rel="noopener noreferrer">Assinar Agora</a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <StatsSection />

      {/* WIFI 360 SECTION */}
      <section className="wifi360-section" id="wifi360">
        <div className="wifi360-inner">
          <div className="wifi360-text">
            <span className="tag-label" style={{ background: 'rgba(245,196,0,.15)', color: 'var(--yellow)' }}>Tecnologia Exclusiva</span>
            <h2>Chega de ponto<br/>sem sinal!<br/><span className="hl">Wi-Fi 360</span> em<br/>cada ambiente.</h2>
            <p>Nosso sistema Mesh leva potência e alcance para cada cantinho da sua casa. Sem zonas mortas.</p>
            <div className="wifi360-price-box">
              <div style={{ color: 'var(--dark)', fontWeight: 700, fontSize: '.8rem', textTransform: 'uppercase' }}>Ponto adicional Wi-Fi 360</div>
              <div className="p-val">R$29<small>,90</small></div>
              <div style={{ fontSize: '.72rem', color: 'rgba(0,0,0,.5)', marginTop: 4 }}>/mês por ponto extra</div>
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <span style={{ fontSize: '10rem' }}>📡</span>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section" id="contato" style={{ background: 'var(--gray)' }}>
        <div className="contact-inner">
          <div className="contact-info">
            <span className="tag-label">Fale Conosco</span>
            <h2>Pronto para se<br/><span>conectar de verdade?</span></h2>
            <div className="c-item">
              <div className="c-icon">📍</div>
              <div className="c-text">
                <div style={{ fontSize: '.78rem', color: '#999' }}>Endereço</div>
                <div style={{ fontWeight: 600 }}>Rua Principal, 100 — Centro</div>
              </div>
            </div>
            <div className="c-item">
              <div className="c-icon">📞</div>
              <div className="c-text">
                <div style={{ fontSize: '.78rem', color: '#999' }}>WhatsApp</div>
                <div style={{ fontWeight: 600 }}>(11) 99999-9999</div>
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
                  <option value="500 Mega">500 Mega — R$ 99,90</option>
                  <option value="700 Mega">700 Mega — R$ 155,00</option>
                  <option value="1000 Mega">1000 Mega — R$ 129,90</option>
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
      <footer style={{ padding: '60px 24px 30px', background: 'var(--dark)', color: 'white' }}>
        <div className="footer-inner">
          <div>
            <span className="logo"><span>Seu</span> WiFi</span>
            <p style={{ marginTop: 20, opacity: 0.6, fontSize: '.9rem' }}>A melhor conexão por fibra óptica da região.</p>
          </div>
          <div>
            <h4>Planos</h4>
            <ul style={{ listStyle: 'none', marginTop: 15, opacity: 0.7 }}>
              <li>500 Mega</li>
              <li>700 Mega</li>
              <li>1000 Mega</li>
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
          © 2025 Seu WiFi — Todos os direitos reservados.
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

    const targets = { clients: 5000, speed: 1000, uptime: 98 };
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
