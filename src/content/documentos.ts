type DocumentEntry = { title: string; href?: `/${string}` | `https://${string}` };
type DocumentGroup = { title: string; entries: readonly DocumentEntry[] };

export const documentos: readonly DocumentGroup[] = [
  {
    title: "Normas y políticas",
    entries: [
      { title: "Reglamento interno" },
      { title: "Código de convivencia" },
      { title: "Política de tratamiento de datos personales" },
      { title: "Términos y condiciones" },
      { title: "Autorización de uso de imagen" },
    ],
  },
  {
    title: "Certificados y documentos",
    entries: [
      { title: "Reconocimiento deportivo (si aplica)" },
      { title: "Certificado de existencia y representación legal (si aplica)" },
      { title: "Certificados y acreditaciones del club" },
    ],
  },
];
