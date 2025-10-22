function App() {
  return (
    <div style={{
      margin: 0,
      fontFamily: "'Segoe UI', sans-serif",
      background: 'linear-gradient(to bottom, #0f2027, #203a43, #2c5364)',
      color: '#fff',
      paddingBottom: '2rem'
    }}>
      <header style={{ textAlign: 'center', padding: '3rem 1rem 1rem' }}>
        <img src="/gbit-logo.png" alt="Gbit Framework Logo" style={{ width: 192, height: 192 }} />
        <h1 style={{ fontSize: '2.5rem', marginTop: '1rem' }}>🚀 Gbit Framework</h1>
        <p style={{ fontSize: '1.2rem', maxWidth: 700, margin: '1rem auto' }}>
          Crie aplicações completas — Backend, Frontend e Smart Contracts — com apenas um comando.
        </p>
        <a href="https://github.com/Gislaine-programadora/flamework-gbit"
           style={buttonStyle}>
          🔗 Repositório Oficial
        </a>
      </header>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '2rem auto' }}>
        <img
          src="https://copilot.microsoft.com/th/id/BCO.ffb573bf-1723-48ba-b20d-f16c1acfc020.png"
          alt="Imagem Hero Gbit Framework"
          style={{
            maxWidth: '90%',
            borderRadius: '12px',
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)'
          }}
        />
      </div>

      <section style={sectionStyle}>
        <h2>🧰 Recursos Inclusos</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thtd}>Módulo</th>
              <th style={thtd}>Tecnologias Disponíveis</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={thtd}>Backend</td><td style={thtd}>Node.js, Express, WebSockets, SQLite, PostgreSQL</td></tr>
            <tr><td style={thtd}>Frontend</td><td style={thtd}>Vite, React, Next.js, TypeScript</td></tr>
            <tr><td style={thtd}>Smart Contracts</td><td style={thtd}>Solidity, Hardhat, scripts de deploy e ABI</td></tr>
            <tr><td style={thtd}>DevOps</td><td style={thtd}>Docker, Docker Compose, Git, Vercel</td></tr>
            <tr><td style={thtd}>Extras</td><td style={thtd}>README automático, tema escuro, CLI interativo</td></tr>
          </tbody>
        </table>
      </section>

      <section style={sectionStyle}>
        <h2>🎯 Como funciona?</h2>
        <pre style={preStyle}>npx create-gbit-app nome-do-projeto</pre>
        <p>Você será guiado por um CLI interativo com opções personalizadas.</p>
      </section>

      <section style={sectionStyle}>
        <h2>📦 Estrutura Gerada</h2>
        <pre style={preStyle}>
{`
📁 nome-do-projeto/
├── backend/
├── frontend/
├── contracts/
├── docker/
└── README.md
`}
        </pre>
      </section>

      <section style={sectionStyle}>
        <h2>📢 Publicar Projeto</h2>
        <form style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          <input type="text" placeholder="Título do projeto" style={inputStyle} />
          <textarea placeholder="Descrição do projeto" rows="3" style={inputStyle} />
          <textarea placeholder="Código (opcional)" rows="6" style={{ ...inputStyle, fontFamily: 'monospace' }} />
          <input type="text" placeholder="Tags (ex: React, Solidity)" style={inputStyle} />
          <button type="submit" style={buttonStyle}>🚀 Publicar</button>
        </form>
      </section>

      <section style={sectionStyle}>
        <h2>💬 Gbit Hub — Chat com Copilot</h2>
        <div style={{ background: '#1c1c1c', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
          <div style={{ color: '#00ffcc', marginBottom: '0.5rem' }}><strong>Copilot:</strong> Oi, dev! Em que posso te ajudar?</div>
          <div style={{ color: '#facc15' }}><strong>Você:</strong> Como publico meu projeto?</div>
        </div>
        <input type="text" placeholder="Digite sua dúvida..." style={inputStyle} />
        <button style={buttonStyle}>Enviar</button>
      </section>

      <section style={sectionStyle}>
        <h2>📣 Contribua ou divulgue</h2>
        <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
          <li>⭐ Dê uma estrela no GitHub</li>
          <li>⭐ Contribua com novos templates</li>
          <li>⭐ Compartilhe com a comunidade Web3</li>
        </ul>
      </section>

      <footer style={{ textAlign: 'center', padding: '2rem', fontSize: '0.9rem', color: '#ccc' }}>
        Feito com 💙 por Gislaine — Gbit Framework © 2025
      </footer>
    </div>
  );
}

const sectionStyle = {
  padding: '2rem 1rem',
  maxWidth: 900,
  margin: 'auto'
};

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginTop: '1rem'
};

const thtd = {
  border: '1px solid #00bcd4',
  padding: '0.8rem',
  textAlign: 'left'
};

const preStyle = {
  background: '#1c1c1c',
  padding: '1rem',
  borderRadius: '8px',
  overflowX: 'auto',
  color: '#00ffcc'
};

const inputStyle = {
  padding: '0.8rem',
  borderRadius: '8px',
  border: 'none',
  fontSize: '1rem',
  background: '#f8fafc',
  color: '#0f172a'
};

const buttonStyle = {
  background: '#00bcd4',
  color: '#fff',
  padding: '0.8rem 1.5rem',
  borderRadius: '8px',
  fontWeight: 'bold',
  border: 'none',
  cursor: 'pointer'
};

export default App;
