export interface User {
  id: number;
  username: string;
  email: string;
  isAdmin: boolean;
  phone?: string;
  preferences?: {
    smoking?: boolean;
    highFloor?: boolean;
    newsletter?: boolean;
  };
}
