export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
};

export const PRODUCTS: readonly Product[] = [
  {
    id: "book-clean-code",
    name: "Чистый код",
    category: "Книги",
    price: 1450,
    description: "Практическое руководство по написанию читаемого кода.",
  },
  {
    id: "book-pragmatic",
    name: "Программист-прагматик",
    category: "Книги",
    price: 1600,
    description: "Советы по архитектуре и ежедневному ремеслу разработчика.",
  },
  {
    id: "book-refactoring",
    name: "Рефакторинг",
    category: "Книги",
    price: 1890,
    description: "Улучшение проекта существующего кода без смены поведения.",
  },
  {
    id: "book-js-patterns",
    name: "Паттерны проектирования",
    category: "Книги",
    price: 1320,
    description: "Классические решения типовых задач объектного дизайна.",
  },
  {
    id: "book-algorithms",
    name: "Грокаем алгоритмы",
    category: "Книги",
    price: 1150,
    description: "Иллюстрированное пособие по базовым алгоритмам и структурам.",
  },
  {
    id: "stat-notebook-a5",
    name: "Блокнот в точку A5",
    category: "Канцелярия",
    price: 420,
    description: "Плотная кремовая бумага 100 г/м², 160 страниц.",
  },
  {
    id: "stat-gel-pen-set",
    name: "Набор гелевых ручек",
    category: "Канцелярия",
    price: 310,
    description: "Четыре чёрные ручки с тонким стержнем 0.5 мм.",
  },
  {
    id: "stat-planner",
    name: "Недатированный планер",
    category: "Канцелярия",
    price: 680,
    description: "Разворот на неделю и трекер задач на полгода.",
  },
  {
    id: "stat-stickers",
    name: "Закладки-стикеры",
    category: "Канцелярия",
    price: 190,
    description: "Полупрозрачные клейкие полоски пяти спокойных цветов.",
  },
  {
    id: "stat-pencil-case",
    name: "Пенал тканевый",
    category: "Канцелярия",
    price: 540,
    description: "Минималистичный пенал на молнии для ручек и маркеров.",
  },
];
