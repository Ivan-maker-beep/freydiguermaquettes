import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurélien Freydiger — Podologue & pédicure",
  description: "Soins de pédicurie, bilan podologique et accompagnement personnalisé. Prenez rendez-vous avec Aurélien Freydiger.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
