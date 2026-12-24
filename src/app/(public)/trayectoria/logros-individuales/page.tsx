import type { Metadata } from "next";
import { LogrosPage } from "@/features/logros/LogrosPage";

export const metadata: Metadata = {
  title: "Logros individuales",
};

export default function LogrosIndividualesRoutePage() {
  return <LogrosPage tipo="individuales" />;
}
