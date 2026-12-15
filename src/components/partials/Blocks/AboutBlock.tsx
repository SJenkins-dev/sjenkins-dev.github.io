import { TinaMarkdown } from "tinacms/dist/rich-text";
import { tinaField, useTina } from "tinacms/dist/react";
import type { PageBlocksAboutBlock } from "../../../tina/__generated__/types";
import React from "react";

export function AboutBlock (props: PageBlocksAboutBlock){
    
    const {intro_block, skills_block} = props;

    return (
<section className="about-section">
    <div className="site-wrapper">

    {intro_block && (
        <div className="row about-row"> 
        <div className="intro-column">
        <div className="overline-text" data-tina-field={tinaField(intro_block.intro_heading)}>
        <h2>{intro_block.intro_heading}</h2>
        </div> 
        <div className="intro-copy" data-tina-field={tinaField(intro_block.intro_copy)}>
        <TinaMarkdown content={intro_block.intro_copy} components= {{
         h3: props => <h3 className="hero-title" {...props} />,
    }}
    />
        </div>
         <div className="cta-row">
            {intro_block.links?.map((link) => {
            switch (link?.style) {
              case "primary": {
                return (
                  <a role="button" className="btn btn-arrow primary filled" data-tina-field={tinaField(link, "label")} key={"a"} href={link.link || ""} >
                    {link.label}
                   <i className="fa-solid fa-arrow-right"></i>
                    </a>
                )
              }
              case "secondary": {
                return (
                  <a role="button" className="btn btn-arrow secondary filled" data-tina-field={tinaField(link, "label")} key={"b"} href={link?.link || ""} >
                    {link.label}
                    <i className="fa-solid fa-arrow-right"></i>
                  </a>
                )
              }
            }
          })}
    
        </div>
        </div>
        <div className="how-i-work">
        <div className="workflow-heading overline-text" data-tina-field={tinaField(intro_block.workflow_heading)}>
        <h2>{intro_block.workflow_heading}</h2>
        </div> 
        <ul className="workflow-steps">
            {intro_block?.workflow_steps?.map((step, s) => {
            const iconref = step.icon;
                // 1. Changed to backticks so ${iconref} evaluates properly
            const iconClass = iconref ? `fa-${iconref}` : 'fa-circle';
    
    return (
        <li key={s}>
            <div className="bullet">
                <span className="fa-li">
                    {/* 2. Changed to backticks so ${iconClass} evaluates properly */}
                    <i className={`fa-solid fa-lg ${iconClass}`}></i>
                </span>
            </div>
            <h4 className="step-heading" data-tina-field={tinaField(step, "heading")}>{step.heading}</h4>
            <p className="step-description" data-tina-field={tinaField(step, "description")}> {step.description}</p>
        </li>
    );
})}
        </ul> 
        </div>
    </div>
    )}    

 {skills_block && (
    <div className="skills_row">
        <div className="row">
        <div className="skillset-heading overline-text" data-tina-field={tinaField(skills_block, "skillset_heading")}>
        <h3>{skills_block.skillset_heading}</h3>
        </div>
        </div>
  
            <div className="skills-list">
            {skills_block.skillcards?.map((skill, i)=>{
            
            return (
                <article className="card" key={i}>
                    <div className="content">
                        <div className="overline-text card-heading" data-tina-field={tinaField(skill, "heading")}>
                        <h4>{skill.heading}</h4>    
                        </div>
                        <div className="skill-name" data-tina-field={tinaField(skill, "skill_name")}>
                        <h5>{skill.skill_name}</h5>
                        </div>
                        <div className="skill-description" data-tina-field={tinaField(skill, "description")}>
                        <p> {skill.description}</p>
                        </div>
                         <ul data-tina-field={tinaField(skill, "tags")} className="tag-block">
                        {skill.tags?.map((tag, t) =>
                    {
                        return (
                            <li key={t}>
                                {tag}
                            </li>
                        )
                    })}
                    </ul>
                    </div>
                </article> 
            )
            })}

    </div>
    </div>
    )}
    </div>
    </section>	
    )
};

export default AboutBlock;
