export default function ProjectCard({ title, desc }) {
  return (
    <div className="p-4 shadow-lg rounded bg-white">
      <h2 className="text-xl font-bold">{title}</h2>
      <p>{desc}</p>
    </div>
  );
}