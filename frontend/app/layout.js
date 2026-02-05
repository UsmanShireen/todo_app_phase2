import './globals.css';
import ClientProviders from '@/components/providers/client-providers';
import Navbar from '@/components/layout/navbar';

export const metadata = {
  title: 'Todo App',
  description: 'A full-stack todo application',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClientProviders>
          <div className="min-h-screen bg-gray-50">
            <Navbar />
            <main>
              {children}
            </main>
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}
