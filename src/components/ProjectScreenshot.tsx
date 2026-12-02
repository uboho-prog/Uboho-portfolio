import type { Project } from '../data/projects'
import ProjectVisual from './ProjectVisual'

interface ProjectScreenshotProps {
  project: Project
  className?: string
}

const FALLBACK_RATIO = 16 / 10
const MIN_RATIO = 1.4
const MAX_RATIO = 2.4

/**
 * Frame ratio taken from the screenshot's own intrinsic size so the image
 * fills the frame edge to edge. Clamped so unusual images never create
 * extreme frames.
 */
function frameRatio(project: Project) {
  if (!project.imageWidth || !project.imageHeight) return FALLBACK_RATIO

  const natural = project.imageWidth / project.imageHeight
  return Math.min(Math.max(natural, MIN_RATIO), MAX_RATIO)
}

function ProjectScreenshot({ project, className = '' }: ProjectScreenshotProps) {
  const ratio = frameRatio(project)

  if (!project.image) {
    return (
      <div
        style={{ aspectRatio: ratio }}
        className={`relative flex w-full items-center justify-center overflow-hidden bg-midnight ${className}`}
      >
        <ProjectVisual type={project.visual} />
      </div>
    )
  }

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={`relative w-full overflow-hidden bg-midnight ${className}`}
    >
      <img
        src={project.image}
        alt={project.imageAlt ?? `${project.title} interface preview`}
        width={project.imageWidth}
        height={project.imageHeight}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-contain object-top brightness-100 transition-[filter] duration-500 ease-out-expo group-hover:brightness-105"
      />
    </div>
  )
}

export default ProjectScreenshot
