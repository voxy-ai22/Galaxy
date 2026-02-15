
export enum Role {
  OWNER = 'Owner',
  ADMIN_1 = 'Admin 1',
  ADMIN_2 = 'Admin 2'
}

export interface Member {
  id: string;
  name: string;
  role: Role;
  avatar: string;
  description: string;
}
