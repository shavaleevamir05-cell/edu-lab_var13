import React from 'react';

const Features = () => {
  const featuresData = [
    { id: '01', title: 'Идея' },
    { id: '02', title: 'Подход' },
    { id: '03', title: 'Результат' },
  ];

  return (
    <section className="features">
      {featuresData.map((item) => (
        <div key={item.id} className="feature-card">
          <span className="feature-number">{item.id}</span>
          <span className="feature-title">{item.title}</span>
        </div>
      ))}
    </section>
  );
};

export default Features;