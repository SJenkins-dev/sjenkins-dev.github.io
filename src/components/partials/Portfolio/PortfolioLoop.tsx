import PortfolioCard from "./PortfolioCard";

interface PortfolioLoopProps {
  projects: any[];
}

export default function PortfolioLoop({ projects }: PortfolioLoopProps) {


  return (
    <section className="portfolio">
      <div className="site-wrapper">
        <div className="portfolio-list">
          {projects?.map((project, p) => {
           

            const rawProject = project?.node || project;
            if (!rawProject) return null;

            // Supports both Astro content collections (project.data) 
            // and direct property objects seamlessly:
            const data = rawProject.data || rawProject;
            const id = project.id || rawProject.id || p;

            return (
              <PortfolioCard
                key={id}
                imgsrc={data.thumbImgSrc}
                imgalt={data.thumbImgAlt || ""}
                title={data.title}
                client={data.client}
                categories={data.categories || []}
                description={data.description}
                link={`/portfolio/${data._sys.filename}/`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}