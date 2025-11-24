import React, { useState, useCallback } from "react";
import { View, StyleSheet, ScrollView, RefreshControl, Pressable, Image, ActivityIndicator } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { PostCard } from "@/components/PostCard";
import { CategoryChip } from "@/components/CategoryChip";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { apiService } from "@/services/api";
import { transformBackendPosts } from "@/utils/postTransformer";
import type { Post } from "@/types/models";
import type { FeedStackParamList } from "@/navigation/FeedStackNavigator";

const categories = ["All", "Trending", "AI Tools", "Tutorials"];

type FeedScreenProps = {
  navigation: NativeStackNavigationProp<FeedStackParamList, "Feed">;
};

export default function FeedScreen({ navigation }: FeedScreenProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch public global feed
      console.log("Fetching global feed...");
      const response = await apiService.getGlobalFeed(1, 20);
      console.log("Response received:", JSON.stringify(response, null, 2));

      // Check if response has posts
      if (!response || !response.posts) {
        console.warn("No posts in response:", response);
        setPosts([]);
        return;
      }

      console.log(`Transforming ${response.posts.length} posts...`);

      // Transform backend posts to mobile format
      const transformedPosts = transformBackendPosts(response.posts || []);
      console.log(`Successfully transformed ${transformedPosts.length} posts`);

      setPosts(transformedPosts);
    } catch (error: any) {
      console.error("Error loading feed:", error);
      console.error("Error details:", {
        message: error.message,
        response: error.response?.data,
        stack: error.stack
      });

      const errorMsg = error.response?.data?.message || error.message || "Failed to load posts";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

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
            { paddingBottom: insets.bottom + Spacing.xl },
          ]}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {loading && posts.length === 0 ? (
            <View style={styles.emptyState}>
              <ActivityIndicator size="large" color={theme.primary} />
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary, marginTop: Spacing.lg }]}>
                Loading posts...
              </ThemedText>
            </View>
          ) : error && posts.length === 0 ? (
            <View style={styles.emptyState}>
              <Feather name="alert-circle" size={48} color={theme.textSecondary} />
              <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
                {error}
              </ThemedText>
              <Button
                title="Retry"
                onPress={loadData}
                style={{ marginTop: Spacing.lg }}
              />
            </View>
          ) : posts.length === 0 ? (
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
              />
            ))
          )}
        </ScrollView>
      </ThemedView>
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
