import { useState } from 'react';

const PublishForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [code, setCode] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ title, description, code, tags });
    alert('Projeto publicado com sucesso!');
  };

  return (
    <div className="bg-white text-gray-800 py-10 px-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📢 Publicar projeto com Gbit</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Título do projeto"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Descrição do projeto"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded h-24"
        />
        <textarea
          placeholder="Código (opcional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full p-2 border rounded font-mono h-32"
        />
        <input
          type="text"
          placeholder="Tags (ex: React, Solidity)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="bg-blue-900 text-white px-4 py-2 rounded hover:bg-blue-700">
          Publicar projeto
        </button>
      </form>
    </div>
  );
};

export default PublishForm;
