import React from 'react'
import { ExternalLink, githubUrl, TrendingUp } from 'lucide-react'

function ProjectCard() {
    const {title, description, image, technologies, metrics, demoUrl, github} = project;
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
        <div className="relative h-64 overflow-hidden">
            <img src={image} alt={title} className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-80 group-h" />
            <div className="">
                {demoUrl && (
                    <a 
                        href={demoUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className=''
                        title='View Demo'>
                            <ExternalLink className=''/>
                        </a>
                )}
                {githubUrl && (
                    <a href={githubUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className=''
                    title='View Code'>
                        <Github className=''/>
                    </a>
                )}
            </div>

            <div className="">
                <span className="">
                    {project.category}
                </span>
            </div>
        </div>

        <div className="">
            <div>
                <h3 className="">
                    {title}
                </h3>
                <p className="">
                    {description}
                </p>
            </div>
            <div className="">
                {technologies.map((tech,index) => (
                    <span 
                        key={index}
                        className=''>
                            {tech}
                        </span>
                ))}
            </div>
            {metrics && (
                <div className="">
                    <TrendingUp className=''/>
                    <p className="">{metrics}</p>
                </div>
            )}
        </div>
    </div>
  )
}

export default ProjectCard