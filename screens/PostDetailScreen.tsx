import React, { useState } from "react";
import { View, StyleSheet, Image, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ScreenKeyboardAwareScrollView } from "@/components/ScreenKeyboardAwareScrollView";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { mockPosts } from "@/data/mockData";

export default function PostDetailScreen() {
  const { theme } = useTheme();
  const post = mockPosts[0];
  const [comment, setComment] = useState("");
  const [isLiked, setIsLiked] = useState(post.isLiked);

  const mockComments = [
    {
      id: "1",
      userName: "John Doe",
      avatar: "https://i.pravatar.cc/150?img=15",
      content: "Great insights! Thanks for sharing.",
      timestamp: "2h ago",
    },
    {
      id: "2",
      userName: "Jane Smith",
      avatar: "https://i.pravatar.cc/150?img=20",
      content: "I had the same experience with this course!",
      timestamp: "4h ago",
    },
  ];

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={[styles.postContainer, { backgroundColor: theme.backgroundDefault }]}>
        <View style={styles.header}>
          <Image source={{ uri: post.userAvatar }} style={styles.avatar} />
          <View style={styles.userInfo}>
            <ThemedText style={styles.userName}>{post.userName}</ThemedText>
            <ThemedText style={[styles.time, { color: theme.textSecondary }]}>
              3 hours ago
            </ThemedText>
          </View>
        </View>

        <ThemedText style={styles.content}>{post.content}</ThemedText>

        <View style={styles.actions}>
          <Pressable
            onPress={() => setIsLiked(!isLiked)}
            style={({ pressed }) => [styles.action, pressed && styles.pressed]}
          >
            <Feather
              name="heart"
              size={22}
              color={isLiked ? theme.primary : theme.textSecondary}
            />
            <ThemedText style={[styles.actionText, { color: theme.textSecondary }]}>
              {post.likes}
            </ThemedText>
          </Pressable>

          <View style={styles.action}>
            <Feather name="message-circle" size={22} color={theme.textSecondary} />
            <ThemedText style={[styles.actionText, { color: theme.textSecondary }]}>
              {post.comments}
            </ThemedText>
          </View>

          <Pressable style={({ pressed }) => [styles.action, pressed && styles.pressed]}>
            <Feather name="share" size={22} color={theme.textSecondary} />
          </Pressable>
        </View>
      </View>

      <ThemedText style={styles.commentsTitle}>Comments</ThemedText>

      {mockComments.map((c) => (
        <View
          key={c.id}
          style={[styles.commentContainer, { backgroundColor: theme.backgroundDefault }]}
        >
          <Image source={{ uri: c.avatar }} style={styles.commentAvatar} />
          <View style={styles.commentContent}>
            <ThemedText style={styles.commentUser}>{c.userName}</ThemedText>
            <ThemedText style={styles.commentText}>{c.content}</ThemedText>
            <ThemedText style={[styles.commentTime, { color: theme.textSecondary }]}>
              {c.timestamp}
            </ThemedText>
          </View>
        </View>
      ))}

      <View style={[styles.inputContainer, { backgroundColor: theme.backgroundDefault }]}>
        <TextInput
          style={[styles.input, { color: theme.text }]}
          placeholder="Add a comment..."
          placeholderTextColor={theme.textSecondary}
          value={comment}
          onChangeText={setComment}
        />
        <Pressable
          style={({ pressed }) => [
            styles.sendButton,
            { backgroundColor: theme.primary },
            pressed && styles.pressed,
          ]}
        >
          <Feather name="send" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  postContainer: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: Spacing.md,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontWeight: "600",
    fontSize: 16,
  },
  time: {
    fontSize: 14,
    marginTop: 2,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: Spacing.lg,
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
    fontSize: 15,
  },
  pressed: {
    opacity: 0.7,
  },
  commentsTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.md,
  },
  commentContainer: {
    flexDirection: "row",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: Spacing.md,
  },
  commentContent: {
    flex: 1,
  },
  commentUser: {
    fontWeight: "600",
    fontSize: 14,
    marginBottom: 4,
  },
  commentText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 4,
  },
  commentTime: {
    fontSize: 12,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
});
