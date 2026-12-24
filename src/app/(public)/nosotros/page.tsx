import type { Metadata } from "next";
import { NosotrosPage } from "@/features/nosotros/NosotrosPage";

export const metadata: Metadata = {
  title: "Nosotros",
};

export default function NosotrosRoutePage() {
  return <NosotrosPage />;
}
