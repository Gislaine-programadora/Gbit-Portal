const Navbar = () => (
  <nav className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-4 flex justify-between items-center shadow-md">
    <h1 className="text-xl font-bold tracking-wide">🔥 Gbit Framework</h1>
    <ul className="flex gap-6 text-sm font-semibold">
      <li><a href="#" className="hover:underline">Home</a></li>
      <li><a href="#" className="hover:underline">Showcase</a></li>
      <li><a href="#" className="hover:underline">Publicar</a></li>
      <li><a href="#" className="hover:underline">Gbit Hub</a></li>
      <li><a href="#" className="hover:underline">Documentação</a></li>
    </ul>
  </nav>
);

export default Navbar;
