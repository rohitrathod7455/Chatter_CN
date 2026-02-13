export type User = {
  id: string;
  username: string;
};

export type Message = {
  id: string;
  text: string;
  user: User;
  timestamp: number;
  type?: 'message';
} | {
  id: string;
  type: 'notification';
  text: string;
  timestamp: number;
};
