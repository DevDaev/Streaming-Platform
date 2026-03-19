import React, { useState } from "react";
import { UserInteractionContext } from "./InteractionContext";

export function UserInteractionProvider({ children }) {
  const [interactions, setInteractions] = useState({
    likes: {}, // { "type-id": true/false }
    downloads: {}, // { "type-id": true/false }
    savedForLater: {}, // { "type-id": true/false }
    likedItems: [], // Array of liked items with full data
    downloadedItems: [], // Array of downloaded items with full data
    savedItems: [], // Array of saved items with full data
  });

  const toggleLike = (type, id, itemData = null) => {
    const key = `${type}-${id}`;
    setInteractions((prev) => {
      const isCurrentlyLiked = prev.likes[key];
      const newLikes = { ...prev.likes, [key]: !isCurrentlyLiked };
      const newLikedItems = isCurrentlyLiked
        ? prev.likedItems.filter((item) => item.key !== key)
        : itemData
          ? [...prev.likedItems, { key, type, id, ...itemData }]
          : prev.likedItems;

      return {
        ...prev,
        likes: newLikes,
        likedItems: newLikedItems,
      };
    });
  };

  const toggleDownload = (type, id, itemData = null) => {
    const key = `${type}-${id}`;
    setInteractions((prev) => {
      const isCurrentlyDownloaded = prev.downloads[key];
      const newDownloads = { ...prev.downloads, [key]: !isCurrentlyDownloaded };
      const newDownloadedItems = isCurrentlyDownloaded
        ? prev.downloadedItems.filter((item) => item.key !== key)
        : itemData
          ? [...prev.downloadedItems, { key, type, id, ...itemData }]
          : prev.downloadedItems;

      return {
        ...prev,
        downloads: newDownloads,
        downloadedItems: newDownloadedItems,
      };
    });
  };

  const toggleSavedForLater = (type, id, itemData = null) => {
    const key = `${type}-${id}`;
    setInteractions((prev) => {
      const isCurrentlySaved = prev.savedForLater[key];
      const newSavedForLater = {
        ...prev.savedForLater,
        [key]: !isCurrentlySaved,
      };
      const newSavedItems = isCurrentlySaved
        ? prev.savedItems.filter((item) => item.key !== key)
        : itemData
          ? [...prev.savedItems, { key, type, id, ...itemData }]
          : prev.savedItems;

      return {
        ...prev,
        savedForLater: newSavedForLater,
        savedItems: newSavedItems,
      };
    });
  };

  const isLiked = (type, id) => {
    return interactions.likes[`${type}-${id}`] || false;
  };

  const isDownloaded = (type, id) => {
    return interactions.downloads[`${type}-${id}`] || false;
  };

  const isSavedForLater = (type, id) => {
    return interactions.savedForLater[`${type}-${id}`] || false;
  };

  const getLikesCount = () =>
    Object.values(interactions.likes).filter(Boolean).length;
  const getDownloadsCount = () =>
    Object.values(interactions.downloads).filter(Boolean).length;
  const getSavedForLaterCount = () =>
    Object.values(interactions.savedForLater).filter(Boolean).length;

  const getLikedItems = () => interactions.likedItems;
  const getDownloadedItems = () => interactions.downloadedItems;
  const getSavedItems = () => interactions.savedItems;

  return (
    <UserInteractionContext.Provider
      value={{
        interactions,
        toggleLike,
        toggleDownload,
        toggleSavedForLater,
        isLiked,
        isDownloaded,
        isSavedForLater,
        getLikesCount,
        getDownloadsCount,
        getSavedForLaterCount,
        getLikedItems,
        getDownloadedItems,
        getSavedItems,
      }}
    >
      {children}
    </UserInteractionContext.Provider>
  );
}
