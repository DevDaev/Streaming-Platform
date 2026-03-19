import React, { useState } from "react";
import styles from "../components css/Dashboard.module.css";
import { useUserInteraction } from "../context/useUserInteraction";

function Dashboard() {
  const {
    getLikesCount,
    getDownloadsCount,
    getSavedForLaterCount,
    getLikedItems,
    getSavedItems,
    getDownloadedItems,
  } = useUserInteraction();
  const [activeTab, setActiveTab] = useState("stats");

  // Helper function to filter items by type
  const filterItemsByType = (items, type) => {
    return items.filter((item) => item.type === type);
  };

  // Helper function to render items section by type
  const renderItemSection = (items, type, typeLabel, typeIcon) => {
    const filteredItems = filterItemsByType(items, type);
    if (filteredItems.length === 0) return null;

    return (
      <div key={type} className={styles.itemsTypeSection}>
        <h3 className={styles.typeSectionTitle}>
          {typeIcon} {typeLabel}
        </h3>
        <div className={styles.itemsList}>
          {filteredItems.map((item) => (
            <div key={item.key} className={styles.itemCard}>
              {item.poster && (
                <img
                  src={item.poster}
                  alt={item.title}
                  className={styles.itemImage}
                />
              )}
              {item.cover && (
                <img
                  src={item.cover}
                  alt={item.title}
                  className={styles.itemImage}
                />
              )}
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.itemImage}
                />
              )}
              <div className={styles.itemInfo}>
                <h4>{item.title}</h4>
                {item.artist && <p className={styles.artist}>{item.artist}</p>}
                {item.album && <p className={styles.artist}>{item.album}</p>}
                {item.rating && (
                  <p className={styles.rating}>⭐ {item.rating}</p>
                )}
                {item.photographer && (
                  <p className={styles.artist}>By {item.photographer}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const [userData] = useState({
    name: "Dev Daev",
    email: "dev.daev@example.com",
    joinDate: "Jan 2024",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DevDaev",
    stats: {
      favorites: getLikesCount(),
      watchlist: getSavedForLaterCount(),
      completed: getDownloadsCount(),
      hours: 156,
    },
    recentActivity: [
      { type: "movie", title: "Inception", date: "2 days ago", rating: 5 },
      { type: "series", title: "Breaking Bad", date: "1 week ago", rating: 5 },
      {
        type: "music",
        title: "Blinding Lights",
        date: "3 days ago",
        rating: 4,
      },
    ],
  });

  return (
    <div className={styles.dashboardContainer}>
      {/* Header Section */}
      <div className={styles.headerSection}>
        <h1>Personal Dashboard</h1>
        <p>Welcome back! Here's your entertainment summary</p>
      </div>

      {/* Profile Card */}
      <div className={styles.profileCard}>
        <div className={styles.profileHeader}>
          <div className={styles.profileImageWrapper}>
            <img
              src={userData.avatar}
              alt={userData.name}
              className={styles.profileImage}
            />
          </div>
          <div className={styles.profileInfo}>
            <h2>{userData.name}</h2>
            <p className={styles.email}>{userData.email}</p>
            <span className={styles.joinBadge}>
              Member since {userData.joinDate}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className={styles.statsGrid}>
        <div
          className={styles.statCard}
          onClick={() => setActiveTab("likes")}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.statIcon}>❤️</div>
          <div className={styles.statContent}>
            <h3>{userData.stats.favorites}</h3>
            <p>Likes</p>
          </div>
        </div>
        <div
          className={styles.statCard}
          onClick={() => setActiveTab("saved")}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.statIcon}>🔖</div>
          <div className={styles.statContent}>
            <h3>{userData.stats.watchlist}</h3>
            <p>Saved for Later</p>
          </div>
        </div>
        <div
          className={styles.statCard}
          onClick={() => setActiveTab("downloads")}
          style={{ cursor: "pointer" }}
        >
          <div className={styles.statIcon}>⬇️</div>
          <div className={styles.statContent}>
            <h3>{userData.stats.completed}</h3>
            <p>Downloads</p>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>⏱️</div>
          <div className={styles.statContent}>
            <h3>{userData.stats.hours}h</h3>
            <p>Hours Watched</p>
          </div>
        </div>
      </div>

      {/* Tabs Content */}
      {activeTab === "likes" && (
        <div className={styles.activitySection}>
          <h2>❤️ Liked Items</h2>
          {getLikedItems().length > 0 ? (
            <div className={styles.typesContainer}>
              {renderItemSection(getLikedItems(), "movie", "Movies", "🎬")}
              {renderItemSection(getLikedItems(), "series", "TV Series", "📺")}
              {renderItemSection(getLikedItems(), "music", "Music", "🎵")}
              {renderItemSection(getLikedItems(), "photos", "Photos", "📸")}
            </div>
          ) : (
            <p className={styles.emptyMessage}>
              No liked items yet. Start liking your favorites!
            </p>
          )}
        </div>
      )}

      {activeTab === "saved" && (
        <div className={styles.activitySection}>
          <h2>🔖 Saved for Later</h2>
          {getSavedItems().length > 0 ? (
            <div className={styles.typesContainer}>
              {renderItemSection(getSavedItems(), "movie", "Movies", "🎬")}
              {renderItemSection(getSavedItems(), "series", "TV Series", "📺")}
              {renderItemSection(getSavedItems(), "music", "Music", "🎵")}
              {renderItemSection(getSavedItems(), "photos", "Photos", "📸")}
            </div>
          ) : (
            <p className={styles.emptyMessage}>
              No saved items yet. Save items to watch later!
            </p>
          )}
        </div>
      )}

      {activeTab === "downloads" && (
        <div className={styles.activitySection}>
          <h2>⬇️ Downloaded Items</h2>
          {getDownloadedItems().length > 0 ? (
            <div className={styles.typesContainer}>
              {renderItemSection(getDownloadedItems(), "movie", "Movies", "🎬")}
              {renderItemSection(
                getDownloadedItems(),
                "series",
                "TV Series",
                "📺",
              )}
              {renderItemSection(getDownloadedItems(), "music", "Music", "🎵")}
              {renderItemSection(
                getDownloadedItems(),
                "photos",
                "Photos",
                "📸",
              )}
            </div>
          ) : (
            <p className={styles.emptyMessage}>
              No downloaded items yet. Start downloading!
            </p>
          )}
        </div>
      )}

      {activeTab === "stats" && (
        <div className={styles.activitySection}>
          <h2>Recent Activity</h2>
          <div className={styles.activityList}>
            {userData.recentActivity.map((activity, index) => (
              <div key={index} className={styles.activityItem}>
                <div className={styles.activityIcon}>
                  {activity.type === "movie"
                    ? "🎬"
                    : activity.type === "series"
                      ? "📺"
                      : "🎵"}
                </div>
                <div className={styles.activityContent}>
                  <h4>{activity.title}</h4>
                  <span className={styles.activityDate}>{activity.date}</span>
                </div>
                <div className={styles.activityRating}>
                  <span className={styles.stars}>★ {activity.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
