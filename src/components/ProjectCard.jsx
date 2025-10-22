const ProjectCard = ({ title, description, code, tags }) => (
  <div className="bg-gray-100 p-4 rounded shadow mb-4">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="mb-2">{description}</p>
    {code && (
      <pre className="bg-gray-800 text-green-300 p-2 rounded font-mono text-sm mb-2">
        {code}
      </pre>
    )}
    <div className="flex gap-2 flex-wrap">
      {tags.split(',').map((tag, i) => (
        <span key={i} className="bg-blue-200 text-blue-800 px-2 py-1 rounded text-sm">
          {tag.trim()}
        </span>
      ))}
    </div>
  </div>
);

export default ProjectCard;
