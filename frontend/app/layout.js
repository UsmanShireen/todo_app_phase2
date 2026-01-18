import './globals.css';
import ClientProviders from '@/components/providers/client-providers';

export const metadata = {
  title: 'Todo App',
  description: 'A full-stack todo application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
