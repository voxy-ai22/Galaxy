
import { Member, Role } from './types';

export const MEMBERS: Member[] = [
  {
    id: '1',
    name: 'Fadz',
    role: Role.OWNER,
    avatar: 'https://i.ibb.co.com/QFvwtdWN/1c3e8391d516e18e3deba532367af5e1.jpg',
    description: 'Anomali 1'
  },
  {
    id: '2',
    name: 'Velix',
    role: Role.ADMIN_1,
    avatar: 'https://i.ibb.co.com/nM2r3Fxc/IMG-20260215-WA0140.jpg',
    description: 'Anomali 2'
  },
  {
    id: '3',
    name: 'Guest',
    role: Role.ADMIN_2,
    avatar: 'https://i.ibb.co.com/QFkgVH7y/IMG-20260215-WA0141.jpg',
    description: 'Anomali 3'
  }
];

export const MOTIVATIONS = [
  'const motivation = "Jangan takut gagal, takutlah tidak mencoba";',
  'const galaxy = "Teruslah berkreasi hingga bintang-bintang bangga";',
  'const code = "Error adalah teman, bukan lawan untuk menyerah";',
  'const vision = "Masa depan adalah milik mereka yang berani bermimpi";',
  'const growth = "Setiap langkah kecil membawamu ke puncak galaksi";'
];
