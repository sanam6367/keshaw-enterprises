'use client';

import { Toaster } from 'sonner';
import { useTheme } from '../context/ThemeContext';

export default function AppToaster() {
  const { isDark } = useTheme();

  return (
    <Toaster
      position="top-right"
      expand
      richColors
      closeButton
      theme={isDark ? 'dark' : 'light'}
      toastOptions={{
        classNames: {
          toast: 'sonner-toast',
          title: 'sonner-title',
          description: 'sonner-description',
          actionButton: 'sonner-action',
          cancelButton: 'sonner-cancel',
        },
      }}
    />
  );
}
