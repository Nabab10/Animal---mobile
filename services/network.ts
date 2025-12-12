import { NetworkStatus } from '@/types';
import NetInfo from '@react-native-community/netinfo';

class NetworkService {
  private listeners: Set<(status: NetworkStatus) => void> = new Set();

  async getStatus(): Promise<NetworkStatus> {
    const state = await NetInfo.fetch();
    return state.isConnected ? 'online' : 'offline';
  }

  subscribe(callback: (status: NetworkStatus) => void): () => void {
    this.listeners.add(callback);

    const unsubscribe = NetInfo.addEventListener((state) => {
      const status: NetworkStatus = state.isConnected ? 'online' : 'offline';
      this.listeners.forEach((listener) => listener(status));
    });

    return () => {
      this.listeners.delete(callback);
      unsubscribe();
    };
  }
}

export const networkService = new NetworkService();

