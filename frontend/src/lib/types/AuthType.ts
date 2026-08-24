import z from "zod";

export const LoginDTO = z.object({
  username: z.string().nonempty("Username is required"),
  password: z.string().nonempty("Password is required"),
});

export type CredentialType = z.infer<typeof LoginDTO>;

export interface IUserDetail {
  // id: number;   // dummyjson
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  image: {
    url: string;
  };
  address?: {
    address?: string;
    city?: string;
    state?: string;
    country?: string;
  };
  birthDate?: Date;
  gender?: string;
  status?: string;
  phone?: string;
}

export interface IAuthContext {
  loggedInUser: undefined | IUserDetail;
  isAvailable: boolean | undefined;
  login(credential: CredentialType): Promise<void | IUserDetail>;
  getLoggedInUser(): Promise<void | IUserDetail>;
  updateAvailability(next: boolean): void;
}
