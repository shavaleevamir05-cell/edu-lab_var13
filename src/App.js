import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import './App.css';

function App() {
  const [content, setContent] = useState({
    title: 'Дизайн, который говорит за себя',
    description: 'Продуманный подход, ясная навигация и решения, которые помогают двигаться вперёд.',
  });

  // Словарь с текстами для каждого пункта меню
  const menuContent = {
    'Главная': {
      title: 'Добро пожаловать в EDU / LAB',
      description: 'Здесь начинается твой путь в дизайн и обучение. Выбери направление и двигайся вперёд.',
    },
    'Курсы': {
      title: 'Наши курсы',
      description: 'Практические программы от экспертов: от основ дизайна до сложных интерфейсов.',
    },
    'Преподаватели': {
      title: 'Команда преподавателей',
      description: 'Опытные практики, которые помогут тебе освоить профессию и найти свой стиль.',
    },
    'Расписание': {
      title: 'Расписание занятий',
      description: 'Удобный график обучения: лекции, практика и консультации в одном месте.',
    },
    'Отзывы': {
      title: 'Отзывы студентов',
      description: 'Узнай, что говорят те, кто уже прошёл обучение и добился результатов.',
    },
    'Запись': {
      title: 'Запись на обучение',
      description: 'Оставь заявку и начни учиться уже в ближайшем потоке.',
    },
    'start': {
      title: 'Начни обучение уже сегодня',
      description: 'Запишись на курс и получи доступ к материалам, преподавателям и расписанию.',
    },
    'explore': {
      title: 'Изучай то, что действительно важно',
      description: 'Мы собрали лучшие практики и подходы, чтобы ты рос быстрее и увереннее.',
    },
  };

  const handleButtonClick = (type) => {
    const newContent = menuContent[type];
    if (newContent) {
      setContent(newContent);
    }
  };

  return (
    <div className="app-container">
      <Header onButtonClick={handleButtonClick} />
      <Hero
        title={content.title}
        description={content.description}
        onButtonClick={() => handleButtonClick('explore')}
      />
      <Features />
      <div className="version-tag">Вариант 13 / 30</div>
    </div>
  );
}

export default App;