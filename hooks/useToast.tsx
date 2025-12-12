import Toast from 'react-native-toast-message';

export function useToast() {
  return {
    show: (options: {
      title: string;
      description?: string;
      status?: 'success' | 'error' | 'warning' | 'info';
      placement?: 'top' | 'bottom';
      duration?: number;
    }) => {
      try {
        const type = options.status || 'info';
        
        Toast.show({
          type: type,
          text1: options.title,
          text2: options.description,
          position: options.placement || 'top',
          visibilityTime: options.duration || 4000,
          autoHide: true,
          topOffset: 60,
          bottomOffset: 40,
        });
      } catch (error) {
        console.error('Error showing toast:', error);
        console.log(`[TOAST ERROR] ${options.title}: ${options.description || ''}`);
      }
    },
  };
}


