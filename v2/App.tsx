import { RouterProvider } from 'react-router-dom';
import { router } from './utils/router';
import { useAppStore } from './stores';
import { ThemeProvider } from './components/theme-provider';
import { WalletProvider } from './components/providers/WalletProvider';
import { Toaster } from './components/ui/sonner';
import './styles/globals.css';

function App() {
  const { theme: appTheme } = useAppStore();

  // Convert app theme to shadcn theme format
  const getTheme = () => {
    if (appTheme === 'auto') {
      return 'system';
    }
    return appTheme as 'light' | 'dark';
  };

  return (
    <WalletProvider>
      <ThemeProvider defaultTheme={getTheme()}>
        <RouterProvider router={router} />
        <Toaster position="top-right" />
      </ThemeProvider>
    </WalletProvider>
  );
}

export default App;