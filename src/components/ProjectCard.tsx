import type { CollectionEntry } from 'astro:content';
import ProjectTags from './ProjectTags';

export default function ProjectCard({ project, index }: { project: CollectionEntry<'projects'>; index: number }) {
  const { title, category, tags, what, whyShort, risk, cover } = project.data;
  return <article className="project"><header className="card-heading"><p className="label">{String(index).padStart(2, '0')} / {category}</p><h3><a href={`/projects/${project.id}/`}>{title}</a></h3></header>
    {cover && <img className="card-art" src={cover.src} alt={cover.alt} width="360" height="128" />}
    <div className="card-body">
    <dl>{[['What', what], ['Why', whyShort], ['Risk', risk]].map(([label, text]) => text && <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    <a className="more" href={`/projects/${project.id}/`}>View project timeline <span aria-hidden="true">&rarr;</span></a></div>
    <ProjectTags tags={tags}/>
  </article>;
}
