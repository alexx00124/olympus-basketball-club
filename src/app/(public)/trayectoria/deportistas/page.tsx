import type { Metadata } from "next";
import { DeportistasPage } from "@/features/deportistas/DeportistasPage";

export const metadata: Metadata = {
  title: "Deportistas",
};

export default function DeportistasRoutePage() {
  return <DeportistasPage />;
}
