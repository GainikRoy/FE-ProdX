import React from 'react';
import SectionWrapper from './SectionWrapper';
import { WORK_CONTENT, WORK_PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import BlurFade from './fx/BlurFade';
import Card from './ui/Card';
import Pill from './ui/Pill';
import './Work.css';

const Work: React.FC = () => {
  return (
    <SectionWrapper id="work" variant="base">
      <div className="work-header">
        <Pill>{WORK_CONTENT.eyebrow}</Pill>
        <h2 className="section-title">{WORK_CONTENT.title}</h2>
        <p className="section-subtitle">{WORK_CONTENT.subtitle}</p>
      </div>

      <div className="work-list">
        {WORK_PROJECTS.map((project, i) => (
          <BlurFade key={project.name} delay={i * 0.1} amount={0.15}>
            <Card className="work-item">
              <div className="work-item-head">
                <div>
                  <h3 className="work-name">{project.name}</h3>
                  <span className="work-sector">{project.sector}</span>
                </div>
                {project.url && (
                  <a className="work-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}>
                    Visit <ArrowUpRight size={16} />
                  </a>
                )}
              </div>

              <p className="work-headline">{project.headline}</p>
              <p className="work-origin">{project.origin}</p>

              <ul className="work-contribution">
                {project.contribution.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>

              <span className="work-status">{project.status}</span>
            </Card>
          </BlurFade>
        ))}
      </div>

      <p className="work-footnote">{WORK_CONTENT.footnote}</p>
    </SectionWrapper>
  );
};

export default Work;
