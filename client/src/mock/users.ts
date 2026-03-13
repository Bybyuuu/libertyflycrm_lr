export type User = {
  id: number;
  fullName: string;
  login: string;
  phone: string;
  role: 'Менеджер' | 'Преподаватель' | 'Пользователь';
};

export const users: User[] = [
  { id: 1, fullName: 'Достоевский Илья', login: 'DostoS', phone: '+89488272819', role: 'Преподаватель' },
  { id: 2, fullName: 'Иванова Инна', login: 'janiver', phone: '+89433113938', role: 'Менеджер' },
  { id: 3, fullName: 'Смирнова Лада', login: 'lada', phone: '+89451551515', role: 'Пользователь' },
];
