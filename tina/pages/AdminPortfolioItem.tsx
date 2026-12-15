import React from 'react';
import { tinaField, useTina } from "tinacms/dist/react";
import type { ProjectQuery, ProjectQueryVariables } from '../__generated__/types';
import { TinaMarkdown } from 'tinacms/dist/rich-text';
import ProjectHeroBlock from "../../src/components/partials/Blocks/ProjectHeroBlock";


type Props = {
	variables: ProjectQueryVariables;
	data: ProjectQuery;
	query: string;
}

export default function AdminPortfolioItem(props: Props) {

	const { data } = useTina({
		query: props.query,
		variables: props.variables,
		data: props.data,
	})

	const project = data.project;
	const title = project.title;
	const description = project.description;
	const deliverables = project.deliverables;
	const client = project.client;
	const timeframe = project.timeframe;
	const categories = project.categories;
	const clientURL = project.clienturl;
	const liveURL = project.liveurl;
	const imgsrc = project.thumbImgSrc;
	const imgalt = project.thumbImgAlt;
	const challenge = project.challenge;
	const solution = project.solution;
	const closing = project.closing;

	return (
		<article>
			<div>
					{props.data.project.blocks?.map((block, i, project) =>{
										switch(block?.__typename){
											case "ProjectBlocksProjectHeroBlock": {
												return <ProjectHeroBlock 
												title={title} 
												description={description}
												deliverables={deliverables}	
												client={client} 
												timeframe={timeframe} 
												categories={categories}
												clientURL={clientURL} 
												liveURL={liveURL} 
												imgsrc={imgsrc}
												imgalt={imgalt}
												key={i} 
												client:only {...block} />
											}
										}
									})}
				
			</div> 
			<section className='case-study'>
				<div className="site-wrapper">
				<div className="project-summary card">
					<div className="content">
						<div className="row">
							
							<div className="col" data-tina-field={tinaField(challenge)}>
							<h3>The challenge</h3>
							<TinaMarkdown content={challenge} />
							</div>

							<div className="col" data-tina-field={tinaField(solution)}>
							<h3>The solution</h3>
							<TinaMarkdown content={solution} />
							</div>
						</div>
				</div>	
				</div>					

			<div className="prose">
				<div data-tina-field={tinaField(project, "body")}>
					<TinaMarkdown content={project.body} components={{
					caseStudyImage: (props) => {
						return (
							<>
							<figure className="card project-image">
							<img src={props.imgSrc} alt={props.imgAlt} loading="lazy"/>
							<div className="content">		
							<figcaption>{props.imgCaption}</figcaption>
							</div>
							</figure>
							</>
						)
					}
					}} />
				</div>
			</div>

			<div className="project-closing card">
				<div className="content">
				<h3>How can I help?</h3>
				<div className="closing" data-tina-field={tinaField(closing)}>
				<TinaMarkdown content={closing} />
				</div>	
				</div>
			</div>			


			</div>
			</section>
		</article>
	);
}