const FeaturesTable = () => (
  <section className="py-12 px-6 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold mb-6">🧰 Recursos Inclusos</h2>
    <table className="w-full border border-gray-300 text-left">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2">Módulo</th>
          <th className="p-2">Tecnologias Disponíveis</th>
        </tr>
      </thead>
      <tbody>
        <tr><td className="p-2">Backend</td><td className="p-2">Node.js, Express, WebSockets, SQLite, PostgreSQL</td></tr>
        <tr><td className="p-2">Frontend</td><td className="p-2">Vite, React, Next.js, TypeScript</td></tr>
        <tr><td className="p-2">Smart Contracts</td><td className="p-2">Solidity, Hardhat, scripts de deploy e ABI</td></tr>
        <tr><td className="p-2">DevOps</td><td className="p-2">Docker, Docker Compose, Git, Vercel</td></tr>
        <tr><td className="p-2">Extras</td><td className="p-2">README automático, tema escuro, CLI interativo</td></tr>
      </tbody>
    </table>
  </section>
);

export default FeaturesTable;
