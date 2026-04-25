import AddProjectForm from './AddProjectForm';
import { renameProject, deleteProject } from '../actions/projects';

interface Project {
  id: string;
  name: string;
  color: string;
}

export default async function DashboardPage() {
  const res = await fetch('http://localhost:3000/api/projects', {
    cache: 'no-store'
  });
  const projects: Project[] = await res.json();

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Dashboard</h1>
      <AddProjectForm />
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {projects.map((p) => (
          <li key={p.id} style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            marginBottom: 8,
            flexWrap: 'wrap'
          }}>
            <span style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: p.color,
              display: 'inline-block'
            }} />
            <a href={`/projects/${p.id}`}>{p.name}</a>
            
            {/* Formulaire Renommer */}
            <form action={renameProject} style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
              <input type="hidden" name="id" value={p.id} />
              <input
                type="text"
                name="newName"
                placeholder="Nouveau nom"
                size={15}
                style={{ padding: 4, borderRadius: 4, border: '1px solid #ccc' }}
              />
              <button type="submit" style={{
                background: '#3498db',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: 4
              }}>
                Renommer
              </button>
            </form>
            
            {/* Formulaire Supprimer */}
            <form action={deleteProject} style={{ display: 'inline' }}>
              <input type="hidden" name="id" value={p.id} />
              <button type="submit" style={{
                background: '#e74c3c',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                padding: '4px 8px',
                borderRadius: 4
              }}>
                Supprimer
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}