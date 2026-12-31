import { useState } from 'react';
import { useSelector } from 'react-redux';
import Link from 'next/link';

import FilterButtons from './FilterButtons';
import { isDarkModeStore } from './Navbar';
import projects from '@/data/projects.json';
import { AwesomeCard } from './AwesomeCard';

const Portfolio = () => {
  const isDarkMode = useSelector(
    (state: isDarkModeStore) => state.isDarkMode.isDarkMode
  );
  const [filter, setFilter] = useState('all');

  const handleFilter = (filterOption: string) => {
    if (filter === filterOption) {
      setFilter('all');
      return;
    }
    switch (filterOption) {
      case 'all':
        setFilter('all');
        break;
      case 'javascript':
        setFilter('javascript');
        break;
      case 'react':
        setFilter('react');
        break;
      case 'vue':
        setFilter('vue');
        break;
      case 'html':
        setFilter('html');
        break;
      default:
        setFilter('all');
    }
  };

  return (
    <div className={'portfolioCardWrapper'}>
      <div className={'filterButtonWrapper'}>
        <FilterButtons
          setFilter={handleFilter}
          isDarkMode={isDarkMode}
        />
      </div>
      {projects
          .filter((project) => filter === 'all' || project.filter === filter)
          .map((project) => {
            const isExternalLink =
              project.href.startsWith('http') ||
              project.href.startsWith('//');

            const cardContent = (
              <AwesomeCard
                hoverImage={require(`../images/projects/hoverImages/${project.hoverImage}`)}
                projectImage={require(`../images/projects/project${project.imageID}${project.imageType}`)}
                projectTitle={project.title}
              />
            );

            return (
              <div key={project.id} className={'projectCardWrapper'}>
                {isExternalLink ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cardContent}
                  </a>
                ) : (
                  <Link href={project.href}>
                    {cardContent}
                  </Link>
                )}
              </div>
            );
          })}
    </div>
  );
};

export default Portfolio;
