import { GlassCard } from "@/components/ui/GlassCard";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { fadeUp } from "@/lib/motion";
import { studentProjects } from "@/lib/data/projects";

export function StudentProjects() {
  return (
    <section className="bg-surface-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Portfolio"
          title="Student Projects Showcase"
          subtitle="Real projects built by our learners during their programs."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {studentProjects.map((project) => (
            <Reveal key={project.title} variants={fadeUp}>
              <GlassCard className="group flex h-full flex-col gap-4 overflow-hidden p-0">
                <div className="relative aspect-video w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/10" />
                  <div className="absolute left-3 top-3 flex size-9 items-center justify-center rounded-full bg-surface/90 backdrop-blur">
                    <project.icon className="size-4 text-brand-primary" strokeWidth={1.75} />
                  </div>
                </div>
                <div className="flex h-full flex-col gap-4 px-6 pb-6">
                  <div>
                    <Badge>{project.category}</Badge>
                    <h3 className="mt-2 text-lg font-semibold text-foreground">{project.title}</h3>
                    <p className="mt-1 text-sm text-foreground-secondary">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="rounded-full bg-surface-secondary px-2.5 py-1 text-xs text-foreground-secondary">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center gap-2 border-t border-border pt-4">
                    <Avatar initials={project.studentName.split(" ").map((n) => n[0]).join("")} size="sm" />
                    <span className="text-sm text-foreground-secondary">{project.studentName}</span>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
