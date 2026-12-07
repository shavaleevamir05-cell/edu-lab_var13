import React from 'react';

const Hero = ({ title, description, onButtonClick }) => {
  return (
    <section className="hero">
      <div className="hero-text">
        <span className="subtitle">ПРОСТРАНСТВО ДЛЯ НОВОГО</span>
        <h1 className="title">{title}</h1>
        <p className="description">{description}</p>
        <button className="btn-secondary" onClick={onButtonClick}>
          Изучить
        </button>
      </div>

      {/* Блок с графикой */}
      <div className="hero-image-wrapper">
        <div className="hero-graphic">
          <div className="circle-large"></div>
          <div className="circle-small"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;