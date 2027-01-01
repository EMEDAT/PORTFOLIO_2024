import React from 'react';

const NavigationDots = ({ active }) => {
    return (
        <div className="app__navigation">
        {['home', 'about', 'work', 'skills', 'clients', 'gallery', 'contact'].map((item, index) => (
          <a
            href={`#${item}`}
            key={item + index}
            className="app__navigation-dot"
            style={active === item ? { backgroundColor: 'var(--accent-color)' } : {}}
            aria-label={item}
          />
        ))}
      </div>
    )
}

export default NavigationDots;