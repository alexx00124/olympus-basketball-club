import type { Metadata } from "next";
import { EquipoPage } from "@/features/equipo/EquipoPage";

export const metadata: Metadata = {
  title: "Equipo",
};

export default function EquipoRoutePage() {
  return <EquipoPage />;
}
