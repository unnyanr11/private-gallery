import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import * as MediaLibrary from 'expo-media-library';
import { FlashList } from '@shopify/flash-list';
import { Link } from 'expo-router';
import { UploadEngine } from '../services/UploadEngine';

export default function GalleryScreen() {
  const [assets, setAssets] = useState<MediaLibrary.Asset[]>([]);
  const [permissionResponse, requestPermission] = MediaLibrary.usePermissions();

  useEffect(() => {
    if (permissionResponse?.status === 'granted') {
      loadAssets();
    } else {
      requestPermission();
    }
  }, [permissionResponse]);

  const loadAssets = async () => {
    const media = await MediaLibrary.getAssetsAsync({
      first: 100,
      sortBy: [MediaLibrary.SortBy.creationTime],
      mediaType: ['photo', 'video']
    });
    setAssets(media.assets);
  };

  const renderItem = ({ item }: { item: MediaLibrary.Asset }) => (
    <Pressable style={styles.imageContainer}>
      <Image source={{ uri: item.uri }} style={styles.image} />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>All Media</Text>
        <Link href="/settings" asChild>
          <Pressable><Text style={styles.settingsLink}>Settings</Text></Pressable>
        </Link>
      </View>
      <FlashList
        data={assets}
        renderItem={renderItem}
        estimatedItemSize={100}
        numColumns={3}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, alignItems: 'center' },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  settingsLink: { color: '#4F8EF7', fontSize: 16 },
  imageContainer: { flex: 1/3, aspectRatio: 1, padding: 1 },
  image: { flex: 1, backgroundColor: '#333' }
});
