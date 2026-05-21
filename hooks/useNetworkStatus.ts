import { useEffect, useState } from 'react';
import { networkService } from '@/services/api';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(networkService.isOnline);

  useEffect(() => {
    return networkService.subscribe(setIsOnline);
  }, []);

  const checkConnectivity = () => networkService.checkConnectivity();

  return { isOnline, checkConnectivity };
}
