import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RoterizAI Afiliados',
  description: 'Vitrine oficial de grupos de afiliados com geracao de materiais por IA.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
