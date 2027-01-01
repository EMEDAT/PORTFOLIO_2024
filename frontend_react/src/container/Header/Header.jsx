import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { HiArrowRight, HiDownload } from 'react-icons/hi';

import { AppWrap } from '../../wrapper';
import { images } from '../../constants';
import './Header.scss';

const STATS = [
  { value: '7+', label: 'Production apps shipped' },
  { value: '45k+', label: 'Combined users' },
  { value: '10 days', label: 'To build HeightGPT solo, iOS & Android' },
  { value: '#2', label: 'HeightGPT in Health & Fitness, India' },
];

const TOOLS = [
  { name: 'React', icon: images.react },
  { name: 'TypeScript', icon: images.typescript },
  { name: 'Claude', icon: images.claude },
];

const Header = () => (
  <MotionConfig reducedMotion="user">
    <div className="app__header-bubbles" aria-hidden="true">
      {Array.from({ length: 7 }, (_, index) => <span key={index} />)}
    </div>

    <div className="app__header">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="app__header-info"
      >
        <p className="app__header-intro">
          <span className="app__header-wave" aria-hidden="true">👋</span>
          Hi, I'm Emediong Titus
        </p>
        <h1 className="app__header-title">
          Full-stack engineer shipping <span>AI products</span> end to end.
        </h1>
        <p className="app__header-text">
          I thrive on tight deadlines, taking web and mobile apps from first screen to production in 1 to 3 weeks.
        </p>

        <div className="app__header-actions">
          <a href="#work" className="app__header-btn app__header-btn--primary">
            View my work <HiArrowRight aria-hidden="true" />
          </a>
          <a
            href={`${process.env.PUBLIC_URL}/Emediong_Titus_CV.pdf`}
            download
            className="app__header-btn app__header-btn--secondary"
          >
            Download CV <HiDownload aria-hidden="true" />
          </a>
        </div>

        <ul className="app__header-stats">
          {STATS.map((stat) => (
            <li key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        className="app__header-portrait"
      >
        <div className="app__header-disc" />
        <div className="app__header-orbit app__header-orbit--back" />
        <div className="app__header-cutout">
          <img src={images.profile} alt="Emediong Titus" />
        </div>
        <div className="app__header-orbit app__header-orbit--front" />
        {TOOLS.map((tool, index) => (
          <div key={tool.name} className={`app__header-tool app__header-tool--${index + 1}`}>
            <img src={tool.icon} alt={tool.name} title={tool.name} />
          </div>
        ))}
      </motion.div>
    </div>
  </MotionConfig>
);

export default AppWrap(Header, 'home');
