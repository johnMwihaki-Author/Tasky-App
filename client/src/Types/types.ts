export interface Task {
  _id: string;
  title: string;
  description: string;
  isDeleted: boolean;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFormData {
  title: string;
  description: string;
}

export interface TaskCardProps{

  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  isDeleted: boolean;
  showRestore?: boolean;
  showMarkComplete?: boolean;
};


export type ProfileValues = {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
};
