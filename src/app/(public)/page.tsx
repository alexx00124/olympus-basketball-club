import type { Metadata } from "next";
import { HomePage } from "@/features/home/HomePage";

export const metadata: Metadata = {
  title: "Inicio",
};

export default function InicioPage() {
  return <HomePage />;
}
