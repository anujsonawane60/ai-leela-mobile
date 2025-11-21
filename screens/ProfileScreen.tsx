import React, { useState, useCallback } from "react";
import { View, StyleSheet, Image, Pressable, RefreshControl } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { PostCard } from "@/components/PostCard";
import { CourseCard } from "@/components/CourseCard";
import { ToolCard } from "@/components/ToolCard";
import { CategoryChip } from "@/components/CategoryChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { StorageService } from "@/services/storage";
import type { ProfileStackParamList } from "@/navigation/ProfileStackNavigator";
import type { UserProfile, Post, Course, AITool } from "@/types/models";

const tabs = ["Posts", "Courses", "Saved"];

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<ProfileStackParamList, "Profile">;
};

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { theme } = useTheme();
  const [selectedTab, setSelectedTab] = useState("Posts");
  const [refreshing, setRefreshing] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [myPosts, setMyPosts] = useState<Post[]>([]);
  const [myCourses, setMyCourses] = useState<Course[]>([]);
  const [savedTools, setSavedTools] = useState<AITool[]>([]);

  const loadData = useCallback(async () => {
    const [user, posts, courses, tools] = await Promise.all([
      StorageService.getUserProfile(),
      StorageService.getPosts(),
      StorageService.getEnrolledCourses(),
      StorageService.getBookmarkedTools(),
    ]);

    setCurrentUser(user);
    setMyPosts(posts.filter((p) => p.userId === user?.id));
    setMyCourses(courses);
    setSavedTools(tools);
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

  const renderContent = () => {
    if (selectedTab === "Posts") {
      if (myPosts.length === 0) {
        return (
          <View style={styles.empty}>
            <Feather name="edit" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              No posts yet
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, { color: theme.textSecondary }]}>
              Share your AI journey with the community
            </ThemedText>
          </View>
        );
      }
      return myPosts.map((post) => (
        <PostCard key={post.id} post={post} onPress={() => {}} />
      ));
    }

    if (selectedTab === "Courses") {
      if (myCourses.length === 0) {
        return (
          <View style={styles.empty}>
            <Feather name="book-open" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              No enrolled courses
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, { color: theme.textSecondary }]}>
              Start learning today
            </ThemedText>
          </View>
        );
      }
      return myCourses.map((course) => (
        <View key={course.id} style={styles.courseCard}>
          <CourseCard course={course} onPress={() => {}} variant="horizontal" />
        </View>
      ));
    }

    if (selectedTab === "Saved") {
      if (savedTools.length === 0) {
        return (
          <View style={styles.empty}>
            <Feather name="bookmark" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              No saved tools
            </ThemedText>
            <ThemedText style={[styles.emptySubtext, { color: theme.textSecondary }]}>
              Bookmark tools you want to remember
            </ThemedText>
          </View>
        );
      }
      return savedTools.map((tool) => <ToolCard key={tool.id} tool={tool} onPress={() => {}} />);
    }

    return null;
  };

  if (!currentUser) {
    return null;
  }

  return (
    <ScreenScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        <Pressable
          onPress={() => {}}
          style={({ pressed }) => [styles.settingsButton, pressed && styles.pressed]}
        >
          <Feather name="settings" size={22} color={theme.text} />
        </Pressable>
      </View>

      <ThemedText style={styles.name}>{currentUser.name}</ThemedText>
      <ThemedText style={[styles.bio, { color: theme.textSecondary }]}>
        {currentUser.bio}
      </ThemedText>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <ThemedText style={styles.statValue}>{currentUser.followers}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
            Followers
          </ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText style={styles.statValue}>{currentUser.following}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
            Following
          </ThemedText>
        </View>
        <View style={styles.statItem}>
          <ThemedText style={styles.statValue}>{myPosts.length}</ThemedText>
          <ThemedText style={[styles.statLabel, { color: theme.textSecondary }]}>
            Posts
          </ThemedText>
        </View>
      </View>

      <Pressable
        onPress={() => {}}
        style={({ pressed }) => [
          styles.editButton,
          { borderColor: theme.primary },
          pressed && styles.pressed,
        ]}
      >
        <ThemedText style={[styles.editButtonText, { color: theme.primary }]}>
          Edit Profile
        </ThemedText>
      </Pressable>

      <View style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <CategoryChip
            key={tab}
            label={tab}
            isSelected={selectedTab === tab}
            onPress={() => setSelectedTab(tab)}
          />
        ))}
      </View>

      <View style={styles.content}>{renderContent()}</View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
  },
  settingsButton: {
    padding: Spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  bio: {
    fontSize: 15,
    marginBottom: Spacing.lg,
  },
  stats: {
    flexDirection: "row",
    gap: Spacing["3xl"],
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
  },
  editButton: {
    borderWidth: 1.5,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.md,
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: "600",
  },
  tabsContainer: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  content: {
    marginTop: Spacing.md,
  },
  courseCard: {
    marginBottom: Spacing.md,
  },
  empty: {
    alignItems: "center",
    paddingVertical: Spacing["5xl"],
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  emptySubtext: {
    fontSize: 14,
  },
});
