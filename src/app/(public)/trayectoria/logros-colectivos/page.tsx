import type { Metadata } from "next";
import { LogrosPage } from "@/features/logros/LogrosPage";

export const metadata: Metadata = {
  title: "Logros colectivos",
};

export default function LogrosColectivosRoutePage() {
  return <LogrosPage tipo="colectivos" />;
}
