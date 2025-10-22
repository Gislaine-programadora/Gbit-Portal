import { useState } from 'react';

const ChatHub = () => {
  const [messages, setMessages] = useState([
    { sender: 'copilot', text: 'Oi, dev! 👋' },
    { sender: 'copilot', text: 'Em que posso te ajudar?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input }]);
    setInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'copilot', text: 'Legal! Vou te ajudar com isso agora mesmo.' },
      ]);
    }, 1000);
  };

  return (
    <div className="bg-blue-900 text-white py-10 px-6 text-center">
      <h2 className="text-2xl font-bold mb-4">💬 Gbit Hub — Chat com Copilot</h2>
      <div className="bg-gray-800 p-4 rounded-md max-w-xl mx-auto mb-4 text-left">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 ${msg.sender === 'copilot' ? 'text-green-300' : 'text-yellow-300'}`}>
            <strong>{msg.sender === 'copilot' ? 'Copilot:' : 'Você:'}</strong> {msg.text}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-2 max-w-xl mx-auto">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua dúvida..."
          className="w-full p-2 rounded text-black"
        />
        <button onClick={handleSend} className="bg-yellow-400 text-black px-4 py-2 rounded hover:bg-yellow-300">
          Enviar
        </button>
      </div>
    </div>
  );
};

export default ChatHub;
