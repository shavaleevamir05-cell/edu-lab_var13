import React from 'react';

const Header = ({ onButtonClick }) => {
  const menuItems = ['Главная', 'Курсы', 'Преподаватели', 'Расписание', 'Отзывы', 'Запись'];

  return (
    <header className="header">
      <div className="logo">EDU / LAB</div>
      <nav className="nav">
        {menuItems.map((item) => (
          <a
            key={item}
            href="#"
            onClick={(e) => {
              e.preventDefault(); // чтобы страница не перезагружалась
              onButtonClick(item);
            }}
          >
            {item}
          </a>
        ))}
      </nav>
      <button className="btn-primary" onClick={() => onButtonClick('start')}>
        Начать
      </button>
    </header>
  );
};

export default Header;