interface PortfolioCardProps {
  imgsrc: string;
  imgalt: string;
  title: string;
  client: string;
  categories?: string[];
  description: string;
  link: string;
  [key: string]: any; // Handles any additional spread props
}

export default function PortfolioCard({
  imgsrc,
  imgalt,
  title,
  client,
  categories,
  description,
  link,
  ...props
}: PortfolioCardProps) {

// 🛡️ Normalize categories safely so it handles strings, arrays, or objects
  const normalizedCategories = Array.isArray(categories) 
    ? categories.map(cat => typeof cat === 'object' && cat !== null ? (cat.title || cat.name || cat.label || '') : cat)
    : typeof categories === 'string' 
      ? categories.split(',').map(c => c.trim()) 
      : [];

  return (
    <article className="card" {...props}>
        <figure role="img">
          <img src={imgsrc} alt={imgalt} loading="lazy" decoding="async" />
        </figure>
        <div className="content">
          <div className="expanding-content">
        <div className="project-client-name overline-text">
          <p>{client}</p>
        </div>
        <div className="project-title">
            <h3>{title}</h3>
        </div>
        <div className="project-description">
            <p>{description}</p>
        </div>
          {normalizedCategories && normalizedCategories.length > 0 && (
            <ul className="project-contributions tag-block">
              {normalizedCategories?.map((category, c) => (
                            <li key={c}>{category}</li>
              ))}
            </ul>
          )}
          </div>
         
        <div className="link-row">
          <a href={link}>
            Read case study
            <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </article>
  );
}