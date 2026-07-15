import { create } from 'zustand';
import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

interface SyncState {
  serverAddress: string;
  autoUpload: boolean;
  mobileDataUpload: boolean;
  setServerAddress: (address: string) => void;
  setAutoUpload: (enabled: boolean) => void;
  setMobileDataUpload: (enabled: boolean) => void;
}

export const useStore = create<SyncState>((set) => ({
  serverAddress: storage.getString('serverAddress') || '',
  autoUpload: storage.getBoolean('autoUpload') ?? true,
  mobileDataUpload: storage.getBoolean('mobileDataUpload') ?? false,
  
  setServerAddress: (address) => {
    storage.set('serverAddress', address);
    set({ serverAddress: address });
  },
  setAutoUpload: (enabled) => {
    storage.set('autoUpload', enabled);
    set({ autoUpload: enabled });
  },
  setMobileDataUpload: (enabled) => {
    storage.set('mobileDataUpload', enabled);
    set({ mobileDataUpload: enabled });
  }
}));
