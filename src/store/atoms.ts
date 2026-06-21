import { atom } from "jotai";

export interface Advocate {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
}

export const advocatesAtom = atom<Advocate[]>([]);
export const searchTermAtom = atom("");
