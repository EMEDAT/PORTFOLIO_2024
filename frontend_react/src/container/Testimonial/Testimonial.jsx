import React, { useState, useEffect } from 'react';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { motion } from 'framer-motion';

import { AppWrap, MotionWrap } from '../../wrapper';
import { urlFor, client } from '../../client';
import clientWork from '../../constants/clientWork';
import logoTone from '../../constants/logoTones';
import './Testimonial.scss'

const Testimonial = () => {
  const [brands, setBrands] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const brandsQuery = '*[_type == "brands"] | order(lower(name) asc)';

    client.fetch(brandsQuery).then((data) => {
      setBrands(data);
    });
  }, []);

  const current = clientWork[currentIndex];
  const currentBrand = brands.find((brand) => brand.name?.toLowerCase() === current.brand.toLowerCase());
  const move = (step) => setCurrentIndex((currentIndex + step + clientWork.length) % clientWork.length);

  return (
    <>
      <h2 className="newHead head-text">Who I've <span>worked with</span></h2>

      <div className="app__testimonial-item app__flex">
        {currentBrand && <img src={urlFor(currentBrand.imgUrl).width(240).url()} alt={current.brand} className={logoTone(current.brand)} />}
        <div className="app__testimonial-content">
          <p className="p-text">{current.summary}</p>
          <div>
            <h4 className="bold-text">{current.brand}</h4>
            <h5 className="p-text">{[current.role, current.dates].filter(Boolean).join(' · ')}</h5>
          </div>
        </div>
      </div>

      <div className="app__testimonial-btns app__flex">
        <button type="button" className="app__flex" aria-label="Previous client" onClick={() => move(-1)}>
          <HiChevronLeft />
        </button>

        <button type="button" className="app__flex" aria-label="Next client" onClick={() => move(1)}>
          <HiChevronRight />
        </button>
      </div>

      <div className="app__testimonial-brands app__flex">
        {brands.map((brand) => (
          <motion.div
            whileInView={{ opacity: [0, 1] }}
            transition={{ duration: 0.5, type: 'tween' }}
            key={brand._id}
          >
            <a href={brand.link || undefined} target="_blank" rel="noopener noreferrer">
              <img src={urlFor(brand.imgUrl)} alt="" className={logoTone(brand.name)} />
              <span className="app__testimonial-brand-name">{brand.name}</span>
            </a>
          </motion.div>
        ))}
      </div>
    </>
  );
}

export default AppWrap(
  MotionWrap(Testimonial, 'app__testimonial'),
  'clients',
  'app__primarybg',
);
