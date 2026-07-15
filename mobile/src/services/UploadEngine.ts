import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import axios from 'axios';
import { useStore } from '../store';
import { db } from '../db';

export class UploadEngine {
  static async uploadAsset(asset: MediaLibrary.Asset) {
    const { serverAddress } = useStore.getState();
    if (!serverAddress) return false;

    try {
      const assetInfo = await MediaLibrary.getAssetInfoAsync(asset.id);
      if (!assetInfo.localUri) return false;

      const formData = new FormData();
      formData.append('file', {
        uri: assetInfo.localUri,
        name: asset.filename,
        type: asset.mediaType === 'video' ? 'video/mp4' : 'image/jpeg',
      } as any);
      formData.append('created_at', asset.creationTime.toString());

      const response = await axios.post(`${serverAddress}/api/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response.data.status === 'success' || response.data.status === 'duplicate') {
        await db.markAsUploaded(asset.id);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Upload failed:', error);
      await db.incrementRetry(asset.id);
      return false;
    }
  }

  static async syncPending() {
    const pending = await db.getPendingUploads();
    for (const item of pending) {
      const asset = await MediaLibrary.getAssetInfoAsync(item.id);
      if (asset) {
        await this.uploadAsset(asset);
      }
    }
  }
}
