import { TinaMarkdown } from "tinacms/dist/rich-text";
import { tinaField, useTina } from "tinacms/dist/react";
import { Paintstroke } from "../../svg/paintstroke";
import type { ProjectBlocksProjectHeroBlock } from "../../../tina/__generated__/types";


export function PortfolioHeroBlock (props: ProjectBlocksProjectHeroBlock){
        let title = props.title;
        let description = props.description;
        let deliverables = props.deliverables;
        let client = props.client;
        let timeframe = props.timeframe;
        let categories = props.categories;
        let clientURL = props.clientURL;
        let imgsrc = props.imgsrc;
        let imgalt = props.imgalt;

    return (

<section className="hero-section">
<Paintstroke/>
  <div transition:animate="slide" className="site-wrapper">
      
      <div className="project-header">
      <div className="hero-image" data-tina-field={tinaField(imgsrc)}>
                    <div className="card">
                    <figure>
                    <img src ={imgsrc} alt={imgalt} loading="lazy" decoding="async"/>
                    </figure>	
                    </div>
                    </div>
                    <div className="project-details">
                    <div className="client" data-tina-field={tinaField(client)}>
                    <p>{client}</p>
                    </div>

                    <div className="project-title" data-tina-field={tinaField(props, "title")} >   
                    <h2>{title}</h2>
                    </div>

                    <div className="project-description" data-tina-field={tinaField(props, "description")}>
                    <p>{description}</p>
                    </div>
      </div>
      </div>              

        <div className="project-meta">

                    <div className="meta-col project-contributions">
                    <h3>My contributions</h3>
                    <ul data-tina-field={tinaField(props, "categories")} className="tag-block">
                        {categories?.map((category, c) =>
                        {
                        return (
                            <li key={c}>
                                {category}
                            </li>
                        )
                    })}
                    </ul>    
                    </div>
                    
                   {timeframe && (
        <div className="meta-col project-timescale">
            <h3>Duration</h3>
            <p className="project-timeframe" data-tina-field={tinaField(props, "timeframe")}>{timeframe}</p>
        </div>    
    )}
                      
                    <div className="meta-col project-deliverables">
                     <h3>Deliverables</h3>
                    <div className="project-deliverables-content" data-tina-field={tinaField(props, "deliverables")}><p>{deliverables}</p></div>
                    </div>

                    
         </div>
        </div>
    </section>	
    )
}

export default PortfolioHeroBlock;

