import './globals.css';
import { AuthProvider } from '../context/AuthContext';

export const metadata = {
  title: 'CoreSync AI - Intelligent Employee Performance & Workforce Ecosystem',
  description: 'Enterprise Employee Management, Smart Attendance Planners, KPI Ratings dashboards, Org Hierarchy structures, and incident reporting channels.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🌱</text></svg>" />
      </head>
      <body className="antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
