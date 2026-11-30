export default function ProjectTags({ tags }: { tags: string[] }) {
  return <ul className="project-tags" role="list" aria-label="Technologies">
    {tags.map(tag => <li key={tag}>{tag}</li>)}
  </ul>;
}
