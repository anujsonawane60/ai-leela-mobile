import React, { useState } from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "./ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Post } from "@/types/models";

interface PostCardProps {
  post: Post;
  onPress: () => void;
  onLikeToggle?: () => void;
}

export function PostCard({ post, onPress, onLikeToggle }: PostCardProps) {
  const { theme } = useTheme();

  const handleLike = () => {
    if (onLikeToggle) {
      onLikeToggle();
    }
  };

  const formatTime = (date: Date) => {
    const timestamp = date instanceof Date ? date.getTime() : new Date(date).getTime();
    const diff = Date.now() - timestamp;
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return `${Math.floor(diff / 60000)}m`;
    if (hours < 24) return `${hours}h`;
    return `${Math.floor(hours / 24)}d`;
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <Image source={{ uri: post.userAvatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <ThemedText style={styles.userName}>{post.userName}</ThemedText>
          <ThemedText style={[styles.time, { color: theme.textSecondary }]}>
            {formatTime(post.timestamp)}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.content}>{post.content}</ThemedText>

      <View style={styles.actions}>
        <Pressable
          onPress={handleLike}
          style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        >
          <Feather
            name="heart"
            size={20}
            color={post.isLiked ? theme.primary : theme.textSecondary}
            style={post.isLiked ? styles.filled : undefined}
          />
          <ThemedText style={[styles.actionText, { color: theme.textSecondary }]}>
            {post.likes}
          </ThemedText>
        </Pressable>

        <View style={styles.action}>
          <Feather name="message-circle" size={20} color={theme.textSecondary} />
          <ThemedText style={[styles.actionText, { color: theme.textSecondary }]}>
            {post.comments}
          </ThemedText>
        </View>

        <Pressable style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
          <Feather name="share" size={20} color={theme.textSecondary} />
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  pressed: {
    opacity: 0.7,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontWeight: "600",
    fontSize: 15,
  },
  time: {
    fontSize: 13,
    marginTop: 2,
  },
  content: {
    fontSize: 15,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xl,
  },
  action: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  actionText: {
    fontSize: 14,
  },
  filled: {
    opacity: 1,
  },
});
