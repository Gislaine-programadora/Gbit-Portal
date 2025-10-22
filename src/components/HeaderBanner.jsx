const HeaderBanner = () => (
  <div className="bg-blue-900 text-white py-10 px-6 text-center">
    <h1 className="text-3xl font-bold mb-4">Gbit — Ferramenta para projetos modernos</h1>
    <p className="text-lg mb-2">Crie seu projeto completo com apenas um comando</p>
    <div className="bg-gray-800 text-green-400 font-mono p-4 rounded-md inline-block mb-4">
      npx create-gbit-app "my-projeto"<br />
      cd my-projeto<br />
      cd frontend<br />
      npm run dev
    </div>
    <pre className="text-sm text-yellow-300 font-mono mb-4">
{`
 ____   ____    ___   _____ 
/ ___| | __ )  |_ _| |_   _|
| |  _  |  _ \\   | |    | |  
| |_| | | |_) |  | |    | |  
\\____| |____/  |___|   |_|  
`}
    </pre>
    <p className="text-lg">🚀 Bem-vindo ao Create Gbit App (Gbit Framework)</p>
    <p className="text-sm mt-2">Crie aplicações completas — Backend, Frontend e Smart Contracts — prontas para produção.</p>
  </div>
);

export default HeaderBanner;
