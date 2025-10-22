const HeroSection = () => (
  <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-20 px-6 text-center shadow-inner">
    <h1 className="text-5xl font-bold mb-6">🔥 Gbit Framework</h1>
    <p className="text-xl mb-4">Crie seu projeto completo com apenas um comando</p>
    <div className="bg-black bg-opacity-30 text-green-300 font-mono p-4 rounded-md inline-block mb-6">
      npx create-gbit-app "my-projeto"<br />
      cd my-projeto<br />
      cd frontend<br />
      npm run dev
    </div>
    <pre className="text-yellow-200 font-mono text-sm mb-6">
{`
 ____   ____    ___   _____ 
/ ___| | __ )  |_ _| |_   _|
| | _  |  _ \\   | |    | |  
| |_| | | |_) |  | |    | |  
\\____| |____/  |___|   |_|  
`}
    </pre>
    <p className="text-lg">🚀 Bem-vindo ao Create Gbit App (Gbit Framework)</p>
    <p className="text-sm mt-2">Crie aplicações completas — Backend, Frontend e Smart Contracts — prontas para produção.</p>
  </section>
);

export default HeroSection;
