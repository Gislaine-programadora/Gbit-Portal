const GbitBuildSection = () => (
  <div className="bg-blue-100 text-blue-900 py-10 px-6 text-center">
    <h2 className="text-2xl font-bold mb-4">Gbit Build — Compilação completa do seu projeto</h2>
    <p className="mb-2">Use o comando abaixo para empacotar seu projeto:</p>
    <div className="bg-gray-200 text-blue-800 font-mono p-4 rounded-md inline-block mb-4">
      npx gbit-build
    </div>
    <p className="mb-2">Outros comandos:</p>
    <div className="grid grid-cols-2 gap-2 text-left max-w-md mx-auto mb-4">
      <code>npx gbit-build --only-frontend</code>
      <code>npx gbit-build --skip-docker</code>
      <code>npx gbit-build --verbose</code>
      <code>npx gbit-build --dry-run</code>
    </div>
    <p className="mb-2">Instalação:</p>
    <div className="bg-gray-200 text-blue-800 font-mono p-2 rounded-md inline-block mb-4">
      npm install --save-dev gbit-build
    </div>
    <p className="text-green-600 font-mono">Iniciando build com Gbit Build...</p>
    <p className="text-green-600 font-mono">✅ Projeto empacotado com sucesso!</p>
  </div>
);

export default GbitBuildSection;
