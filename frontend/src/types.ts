export type User = {
  username: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};

export type Metric = {
  id: string;
  title: string;
  value: string;
  note: string;
};
