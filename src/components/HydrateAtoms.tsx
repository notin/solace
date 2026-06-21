"use client";

import { useHydrateAtoms } from "jotai/utils";
import { advocatesAtom, Advocate } from "../store/atoms";
import { ReactNode } from "react";

export function HydrateAtoms({ initialAdvocates, children }: { initialAdvocates: Advocate[], children: ReactNode }) {
  useHydrateAtoms([[advocatesAtom, initialAdvocates]]);
  
  return <>{children}</>;
}
