const StructureSection = () => (
  <section className="py-12 px-6 max-w-4xl mx-auto">
    <h2 className="text-3xl font-bold mb-6">📦 Estrutura Gerada</h2>
    <pre className="bg-gray-900 text-green-300 p-4 rounded font-mono text-sm">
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
);

export default StructureSection;
