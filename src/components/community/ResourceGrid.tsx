import { ResourceCard } from "./ResourceCard"
import { resources } from "./data"

export function ResourceGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {resources.map((resource) => (
        <ResourceCard
          key={resource.title}
          title={resource.title}
          description={resource.description}
          url={resource.url}
          badge={resource.badge}
        />
      ))}
    </div>
  )
}
