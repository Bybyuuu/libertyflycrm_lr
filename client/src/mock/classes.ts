export type ClassItem = {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  seats: string;
  teacher: string;
  open: boolean;
  format: string;
  audience: string;
  plan: string[];
};

export const classes: ClassItem[] = [
  {
    id: 1,
    title: 'Трюки',
    description: 'Открытое занятие',
    date: '26.01.2026',
    time: '14:00',
    seats: 'Записано: 4',
    teacher: 'Елена',
    open: true,
    format: 'Групповое занятие',
    audience: 'Подходит для собак от 6 месяцев, базовый уровень.',
    plan: ['Разминка и контакт', 'Отработка трюков', 'Социализация и игра'],
  },
  {
    id: 2,
    title: 'Открытое занятие',
    description: 'Групповая тренировка',
    date: '03.02.2026',
    time: '16:00',
    seats: 'Записано: 5',
    teacher: 'Анастасия',
    open: true,
    format: 'Открытое занятие',
    audience: 'Подходит для новичков и владельцев, которые хотят познакомиться с программой.',
    plan: ['Знакомство с тренером', 'Базовые команды', 'Советы по домашним занятиям'],
  },
  {
    id: 3,
    title: 'Воспитание',
    description: 'Индивидуальная работа',
    date: '08.02.2026',
    time: '12:00',
    seats: 'Записано: 2',
    teacher: 'Ирина',
    open: false,
    format: 'Индивидуальное занятие',
    audience: 'Для корректировки поведения и углублённой работы 1-на-1.',
    plan: ['Разбор запроса', 'Индивидуальные упражнения', 'План домашних тренировок'],
  },
];
