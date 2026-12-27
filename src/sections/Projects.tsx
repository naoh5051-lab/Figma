import { Reveal } from "../components/reveal";
import { SignalImage } from "../components/signal";
import { Button, CaseLink, Line, Section, SectionTitle } from "../components/ui";
import { projects, type Project } from "../content";

export function Projects() {
  return (
    <Section id="projects" label={projects.label}>
      <div className="flex flex-wrap items-start justify-between gap-6 px-[27px] pt-[55px] pb-9">
        <div className="pt-1">
          <SectionTitle>{projects.title}</SectionTitle>
        </div>
        <Button href={projects.more.href} width={213}>
          {projects.more.label}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        {projects.items.map((project, i) => (
          <ProjectCard key={project.title} project={project} right={i % 2 === 1} />
        ))}
      </div>
    </Section>
  );
}

/** right: thẻ ở cột phải, có thêm đường chia bên trái. */
function ProjectCard({ project, right }: { project: Project; right: boolean }) {
  return (
    <article className="relative flex flex-col border-t border-transparent px-[27px] transition-colors duration-200 hover:bg-card-hover py-10 lg:py-12 lg:odd:pr-7 lg:even:border-l lg:nth-last-[-n+2]:pb-[47px]">
      <Line dir="x" className={`-top-px right-0 left-0 bg-line-strong ${right ? "lg:-left-px" : ""}`} />
      {right && <Line dir="y" className="inset-y-0 -left-px bg-line-strong max-lg:hidden" />}
      <SignalImage
        data-appear="rise"
        src={project.image}
        width={472}
        height={232}
        alt=""
        className="mx-auto h-auto w-full max-w-[432px]"
      />
      <h3 className="mt-8 flex min-h-[60px] flex-1 items-end font-display lg:mt-10 text-[28px]/[30px] font-semibold tracking-[-.02em]">
        <Reveal>{project.title}</Reveal>
      </h3>
      <div className="mt-5 flex min-h-[49px] items-start justify-between gap-x-6 gap-y-5 max-sm:flex-wrap">
        {project.metrics.length > 0 && (
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse gap-1">
                <dt className="pl-px font-mono text-[11px]/[15px] tracking-[.04em] text-muted">
                  <Reveal>{metric.label}</Reveal>
                </dt>
                <dd
                  className="font-display text-[28px]/[30px] font-semibold tracking-[-.02em] whitespace-nowrap"
                  style={{ color: project.color }}
                >
                  {/* Mũi tên trong "trước → sau" dùng màu xám để hai con số nổi hơn */}
                  <Reveal mark="font-semibold text-muted">{metric.value.replace("→", "**→**")}</Reveal>
                </dd>
              </div>
            ))}
          </dl>
        )}
        <div className="ml-auto pt-3 max-sm:w-full max-sm:pt-0">
          <CaseLink href={project.href}>{projects.caseLabel}</CaseLink>
        </div>
      </div>
    </article>
  );
}
