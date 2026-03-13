export type ScheduleItem = {
  id: number;
  day: 'ПН' | 'ВТ' | 'СР' | 'ЧТ' | 'ПТ' | 'СБ' | 'ВС';
  time: string;
  title: string;
  type: 'Индивидуальное' | 'Групповое' | 'Открытое';
  seats: string;
  teacher: string;
  date: string;
};

export const scheduleItems: ScheduleItem[] = [
  {
    id: 1,
    day: 'ПН',
    time: '12:00',
    title: 'Щенки',
    type: 'Групповое',
    seats: '2/5',
    teacher: 'Елена',
    date: '2026-03-06',
  },
  {
    id: 2,
    day: 'СР',
    time: '15:00',
    title: 'Воспитание',
    type: 'Индивидуальное',
    seats: '1/3',
    teacher: 'Анастасия',
    date: '2026-03-08',
  },
  {
    id: 3,
    day: 'ПТ',
    time: '17:00',
    title: 'Щенки',
    type: 'Открытое',
    seats: '4/8',
    teacher: 'Ирина',
    date: '2026-03-10',
  },
  {
    id: 4,
    day: 'ВС',
    time: '12:00',
    title: 'Воспитание',
    type: 'Групповое',
    seats: '3/6',
    teacher: 'Елена',
    date: '2026-03-12',
  },
];
