import '../styles/globals.css';
import { ThemeProvider } from '../context/ThemeContext';
import { AdminProvider } from '../context/AdminContext';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <AdminProvider>
        <Component {...pageProps} />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: '12px',
              fontFamily: 'Lato, sans-serif',
            },
            success: { style: { background: '#f2f7f2', color: '#1e471d' } },
            error: { style: { background: '#fdf6f0', color: '#7d3312' } },
          }}
        />
      </AdminProvider>
    </ThemeProvider>
  );
}
