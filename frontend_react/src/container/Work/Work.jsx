import React, { useState, useEffect, useRef } from 'react';
import { AiFillEye, AiFillGithub } from 'react-icons/ai';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { urlFor, client } from '../../client';
import './Work.scss';

const EXPERIMENT_TAGS = ['UI/UX', 'Mini/Side Projects'];

// Turns [label](https://...) in a description into a clickable link.
const renderDescription = (text = '') => (text || '').split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g).map((part, index) => {
  const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);

  return match ? (
    <a key={index} href={match[2]} target="_blank" rel="noreferrer" className="app__work-link">{match[1]}</a>
  ) : part;
});

const WorkCard = ({ work }) => (
  <div className="app__work-item app__flex">
    <div className="app__work-img app__flex">
      <img src={urlFor(work.imgUrl)} alt={work.name} />
      <motion.div
        whileHover={{ opacity: [0, 1] }}
        transition={{ duration: 0.25, ease: 'easeInOut', staggerChildren: 0.5 }}
        className="app__work-hover app__flex"
      >
        {work.projectLink && (
          <a href={work.projectLink} target="_blank" rel="noreferrer">
            <motion.div
              whileInView={{ scale: [0, 1] }}
              whileHover={{ scale: [1, 0.90] }}
              transition={{ duration: 0.25 }}
              className="app__flex"
            >
              <AiFillEye />
            </motion.div>
          </a>
        )}
        {work.codeLink && (
          <a href={work.codeLink} target="_blank" rel="noreferrer">
            <motion.div
              whileInView={{ scale: [0, 1] }}
              whileHover={{ scale: [1, 0.90] }}
              transition={{ duration: 0.25 }}
              className="app__flex"
            >
              <AiFillGithub />
            </motion.div>
          </a>
        )}
      </motion.div>
    </div>
    <div className="app__work-content app__flex">
      <h4 className="bold-text">{work.title}</h4>
      <p className="p-text" style={{ marginTop: 10 }}>{renderDescription(work.description)}</p>
      <div className="app__work-tag app__flex">
        <p className="p-text">{work.tags?.[0]}</p>
      </div>
    </div>
  </div>
);

const Work = () => {
  const [works, setWorks] = useState([]);
  const [filterWork, setFilterWork] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [animateCard, setAnimateCard] = useState({ y: 0, opacity: 1 });
  const [showExperiments, setShowExperiments] = useState(false);
  const experimentsBarRef = useRef(null);

  useEffect(() => {
    const query = '*[_type == "works"] | order(lower(title) asc)';

    client.fetch(query).then((data) => {
      setWorks(data);
      setFilterWork(data.filter((work) => !work.tags?.some((tag) => EXPERIMENT_TAGS.includes(tag))));
    });
  }, []);

  const handleWorkFilter = (item) => {
    setActiveFilter(item);
    setAnimateCard([{ y: 100, opacity: 0 }]);

    setTimeout(() => {
      setAnimateCard([{ y: 0, opacity: 1 }]);

      if (item === 'All') {
        setFilterWork(works.filter((work) => !work.tags?.some((tag) => EXPERIMENT_TAGS.includes(tag))));
      } else {
        setFilterWork(works.filter((work) => work.tags?.includes(item)));
      }
    }, 500);
  };

  const experiments = works.filter((work) => work.tags?.some((tag) => EXPERIMENT_TAGS.includes(tag)));

  return (
    <>
      <h2 className="head-text">My Creative <span>Portfolio</span> Section</h2>

      <div className="app__work-filter">
        {['Web App', 'Mobile App', 'AI-integrated', 'Unreleased Mobile App', 'All'].map((item, index) => (
          <div
            key={index}
            onClick={() => handleWorkFilter(item)}
            className={`app__work-filter-item app__flex p-text ${activeFilter === item ? 'item-active' : ''}`}
          >
            {item}
          </div>
        ))}
      </div>

      <motion.div
        animate={animateCard}
        transition={{ duration: 0.5, delayChildren: 0.5 }}
        className="app__work-portfolio"
      >
        {filterWork.map((work, index) => (
          <WorkCard key={index} work={work} />
        ))}
      </motion.div>

      <div
        ref={experimentsBarRef}
        className={`app__work-experiments-bar app__flex ${showExperiments ? 'item-active' : ''}`}
        onClick={() => {
          const opening = !showExperiments;
          setShowExperiments(opening);
          if (opening) {
            setTimeout(() => {
              experimentsBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 50);
          }
        }}
      >
        <span>UI/UX & Side Projects</span>
        {showExperiments ? <HiChevronUp /> : <HiChevronDown />}
      </div>

      <AnimatePresence>
        {showExperiments && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="app__work-portfolio app__work-experiments"
          >
            {experiments.map((work, index) => (
              <WorkCard key={index} work={work} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {(activeFilter === 'Mobile App' || activeFilter === 'All') && (
        <p className='notice'></p>
      )}
    </>
  );
};

export default AppWrap(
  MotionWrap(Work, 'app__works'),
  'work',
  'app__primarybg',
);
