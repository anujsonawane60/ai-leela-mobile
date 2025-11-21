import React, { useState, useCallback } from "react";
import { View, StyleSheet, ScrollView, RefreshControl, Pressable, Image, Modal, TextInput } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { PostCard } from "@/components/PostCard";
import { CategoryChip } from "@/components/CategoryChip";
import { FloatingActionButton } from "@/components/FloatingActionButton";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { StorageService } from "@/services/storage";
import type { Post, UserProfile } from "@/types/models";
import type { FeedStackParamList } from "@/navigation/FeedStackNavigator";

const categories = ["All", "Trending", "Following", "AI Tools", "Tutorials"];

type FeedScreenProps = {
  navigation: NativeStackNavigationProp<FeedStackParamList, "Feed">;
};

export default function FeedScreen({ navigation }: FeedScreenProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [postContent, setPostContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  const loadData = useCallback(async () => {
    const [postsData, userData] = await Promise.all([
      StorageService.getPosts(),
      StorageService.getUserProfile(),
    ]);
    setPosts(postsData);
    setCurrentUser(userData);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleCreatePost = async () => {
    if (!postContent.trim() || !currentUser) return;

    const newPost: Post = {
      id: `p${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: postContent,
      timestamp: new Date(),
      likes: 0,
      comments: 0,
      isLiked: false,
    };

    await StorageService.addPost(newPost);
    setShowCreatePost(false);
    setPostContent("");
    await loadData();
  };

  return (
    <>
      <ThemedView style={styles.container}>
        <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
          <View style={styles.headerContent}>
            <Image
              source={require("../assets/images/icon.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <ThemedText style={styles.appName}>aileela</ThemedText>
          </View>
          <Pressable style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
            <Feather name="search" size={22} color={theme.text} />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <CategoryChip
              key={category}
              label={category}
              isSelected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>

        <ScrollView
          style={styles.feed}
          contentContainerStyle={[
            styles.feedContent,
            { paddingBottom: tabBarHeight + Spacing.xl },
          ]}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {posts.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="message-circle" size={48} color={theme.textSecondary} />
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                No posts yet. Be the first to share!
              </ThemedText>
            </View>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onPress={() => navigation.navigate("PostDetail", { postId: post.id })}
                onLikeToggle={async () => {
                  await StorageService.toggleLike(post.id);
                  await loadData();
                }}
              />
            ))
          )}
        </ScrollView>
      </ThemedView>

      <FloatingActionButton onPress={() => setShowCreatePost(true)} />

      <Modal
        visible={showCreatePost}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowCreatePost(false)}
      >
        <ThemedView style={styles.modalContainer}>
          <View style={[styles.modalHeader, { paddingTop: insets.top + Spacing.md }]}>
            <Pressable
              onPress={() => setShowCreatePost(false)}
              style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            >
              <ThemedText style={[styles.modalAction, { color: theme.textSecondary }]}>
                Cancel
              </ThemedText>
            </Pressable>
            <ThemedText style={styles.modalTitle}>Create Post</ThemedText>
            <Pressable
              onPress={handleCreatePost}
              style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
            >
              <ThemedText style={[styles.modalAction, { color: theme.primary }]}>
                Post
              </ThemedText>
            </Pressable>
          </View>

          <ScrollView
            style={styles.modalContent}
            contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xl }}
          >
            {currentUser && (
              <View style={styles.postHeader}>
                <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
                <ThemedText style={styles.userName}>{currentUser.name}</ThemedText>
              </View>
            )}

            <TextInput
              style={[styles.input, { color: theme.text }]}
              placeholder="Share your AI journey..."
              placeholderTextColor={theme.textSecondary}
              multiline
              value={postContent}
              onChangeText={setPostContent}
              autoFocus
            />

            <View style={styles.inputActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.inputAction,
                  { backgroundColor: theme.backgroundDefault },
                  pressed && styles.pressed,
                ]}
              >
                <Feather name="image" size={20} color={theme.textSecondary} />
                <ThemedText style={{ color: theme.textSecondary }}>Image</ThemedText>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.inputAction,
                  { backgroundColor: theme.backgroundDefault },
                  pressed && styles.pressed,
                ]}
              >
                <Feather name="link" size={20} color={theme.textSecondary} />
                <ThemedText style={{ color: theme.textSecondary }}>Link</ThemedText>
              </Pressable>
            </View>
          </ScrollView>
        </ThemedView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 32,
    height: 32,
    marginRight: Spacing.sm,
  },
  appName: {
    fontSize: 22,
    fontWeight: "700",
  },
  iconButton: {
    padding: Spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  categoriesContainer: {
    maxHeight: 50,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  feed: {
    flex: 1,
  },
  feedContent: {
    paddingHorizontal: Spacing.lg,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "600",
  },
  modalAction: {
    fontSize: 16,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: Spacing.md,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600",
  },
  input: {
    fontSize: 16,
    minHeight: 150,
    textAlignVertical: "top",
  },
  inputActions: {
    flexDirection: "row",
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  inputAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["2xl"] * 2,
  },
  emptyText: {
    fontSize: 16,
    marginTop: Spacing.lg,
  },
});
