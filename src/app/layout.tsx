import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Outbound Lead Qualification with Telentir',
  description: 'A local-only reference workflow for preparing outbound lead qualification with Telentir voice agents.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
