import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import GbitBuildSection from './components/GbitBuildSection';
import PublishForm from './components/PublishForm';
import ProjectCard from './components/ProjectCard';
import ChatHub from './components/ChatHub';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans bg-gray-50">
      <Navbar />
      <HeroSection />
      <GbitBuildSection />
      <PublishForm />
      <ProjectCard
        title="Carteira Cripto"
        description="Projeto com React, Solidity e Express usando Gbit Framework."
        code={`pragma solidity ^0.8.0;
contract CryptoWallet {
  address public owner;
  uint256 public balance;

  constructor() {
    owner = msg.sender;
    balance = 0;
  }
}`}
        tags="React, Solidity, Blockchain"
      />
      <ChatHub />
      <Footer />
    </div>
  );
}

export default App;
