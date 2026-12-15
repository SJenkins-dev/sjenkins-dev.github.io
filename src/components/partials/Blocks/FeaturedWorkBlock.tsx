'use client'
import React, {useEffect, useState} from 'react';
import PortfolioCard from '../Portfolio/PortfolioCard';
import {client} from '../../../../tina/__generated__/client';

// Updated FeaturedWorkBlock.tsx receiving projects as props
export default function FeaturedWorkBlock({ featuredProjects }:{featuredProjects: any[] }) {
    return (
        <section className="featured-work-section">
            <div className="site-wrapper">
                <div className="portfolio-list">
                    {featuredProjects?.map((edge) => {
                        const featuredProject = edge?.node;

                        if (!featuredProject) return null;
                        
   

                        return (
                            <PortfolioCard
                key={featuredProject.id}
                imgsrc={featuredProject.thumbImgSrc}
                imgalt={featuredProject.thumbImgAlt}
                title={featuredProject.title}
                client={featuredProject.client}
                categories={featuredProject.categories}
                description={featuredProject.description}
                link={`/portfolio/${featuredProject._sys.filename}/`}
              />
                        );
                    })}
                </div>
                <div className="more-work"> 
                    <a href="/portfolio" role="button" className="btn filled primary">
                    View more work
                    <i className="fa-solid fa-arrow-right"></i>
                    </a> 
                </div>
            </div>
        </section>
    );
}