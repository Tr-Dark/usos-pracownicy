// src/mockData.ts

export const mockUser = {
  id: "u1",
  name: "Anna Kowalska",
  email: "anna@firma.pl",
  role: "Kierownik",
  team: "Marketing",
  avatar: "https://i.pravatar.cc/150?img=5",
};

export const mockTasks = [
  { id: "t1", title: "Przygotować ofertę", due: "Dziś 16:00", status: "w toku", assignee: "Anna" },
  { id: "t2", title: "Brief do kampanii", due: "Jutro 10:00", status: "nowe", assignee: "Ola" },
  { id: "t3", title: "Zamówienie materiałów", due: "Pt 12:00", status: "zrobione", assignee: "Bartek" },
];

export const mockSchedule = [
  { id: "s1", day: "Pon", start: "09:00", end: "17:00", note: "Biuro" },
  { id: "s2", day: "Wt", start: "10:00", end: "18:00", note: "Zdalnie" },
  { id: "s3", day: "Śr", start: "09:00", end: "17:00", note: "Biuro" },
];

export const mockGroups = [
  {
    id: "g1",
    name: "Marketing",
    members: [
      { id: "m1", name: "Anna", role: "Kierownik", avatar: "https://i.pravatar.cc/150?img=5" },
      { id: "m2", name: "Ola", role: "Specjalista", avatar: "https://i.pravatar.cc/150?img=47" },
      { id: "m3", name: "Bartek", role: "Junior", avatar: "https://i.pravatar.cc/150?img=13" },
    ],
  },
  {
    id: "g2",
    name: "Sprzedaż",
    members: [
      { id: "m4", name: "Michał", role: "Planista", avatar: "https://i.pravatar.cc/150?img=58" },
      { id: "m5", name: "Kasia", role: "Handlowiec", avatar: "https://i.pravatar.cc/150?img=21" },
    ],
  },
];

export const mockMessages = [
  { id: "m1", from: "Ola", text: "Masz chwilę na call?", time: "09:42" },
  { id: "m2", from: "Bartek", text: "Zaktualizowałem brief ⭐", time: "10:15" },
  { id: "m3", from: "Ola", text: "Wrzuciłam plik na drive", time: "10:20" },
];
