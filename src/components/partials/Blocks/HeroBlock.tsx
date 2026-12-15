import { TinaMarkdown } from "tinacms/dist/rich-text";
import { tinaField, useTina } from "tinacms/dist/react";
import { Paintstroke } from "../../svg/paintstroke";
import type { PageBlocksHeroBlock } from "../../../tina/__generated__/types";


export function HeroBlock (props: PageBlocksHeroBlock){
    return (
<section className="hero-section">
<Paintstroke/>
  <div transition:animate="slide" className="site-wrapper">
    <div className="overline-text" data-tina-field={tinaField(props, "overline")}>
    <p>{props.overline}</p>
    </div>

    <div className="hero-title" data-tina-field={tinaField(props, "heading")}>
     <h2>{props.heading}</h2>
     </div>

      <div className="hero-lede" data-tina-field={tinaField(props, "lede")}>
      <p>{props.lede} </p>
      </div>
    </div>
  </section>	

    )
}
export default HeroBlock;