import React from "react";
import { View, StyleSheet, Pressable, Image } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "./ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { Course } from "@/types/models";

interface CourseCardProps {
  course: Course;
  onPress: () => void;
  variant?: "grid" | "horizontal";
}

export function CourseCard({ course, onPress, variant = "grid" }: CourseCardProps) {
  const { theme } = useTheme();

  const renderProgress = () => {
    if (!course.progress) return null;
    return (
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundTertiary }]}>
          <View
            style={[
              styles.progressFill,
              { backgroundColor: theme.accent, width: `${course.progress}%` },
            ]}
          />
        </View>
        <ThemedText style={[styles.progressText, { color: theme.textSecondary }]}>
          {course.progress}% complete
        </ThemedText>
      </View>
    );
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.backgroundDefault },
        variant === "horizontal" && styles.horizontal,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={{ uri: course.thumbnail }}
        style={variant === "horizontal" ? styles.thumbnailHorizontal : styles.thumbnail}
      />
      <View style={styles.content}>
        <ThemedText style={styles.title} numberOfLines={2}>
          {course.title}
        </ThemedText>
        <ThemedText style={[styles.instructor, { color: theme.textSecondary }]}>
          {course.instructor}
        </ThemedText>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Feather name="clock" size={14} color={theme.textSecondary} />
            <ThemedText style={[styles.metaText, { color: theme.textSecondary }]}>
              {course.duration}
            </ThemedText>
          </View>
          <View style={styles.metaItem}>
            <Feather name="star" size={14} color={theme.accent} />
            <ThemedText style={[styles.metaText, { color: theme.textSecondary }]}>
              {course.rating}
            </ThemedText>
          </View>
        </View>
        {renderProgress()}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    marginBottom: Spacing.md,
  },
  horizontal: {
    flexDirection: "row",
  },
  pressed: {
    opacity: 0.7,
  },
  thumbnail: {
    width: "100%",
    height: 120,
  },
  thumbnailHorizontal: {
    width: 100,
    height: 100,
  },
  content: {
    padding: Spacing.md,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  instructor: {
    fontSize: 14,
    marginBottom: Spacing.sm,
  },
  meta: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  metaText: {
    fontSize: 13,
  },
  progressContainer: {
    marginTop: Spacing.sm,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
  },
  progressText: {
    fontSize: 12,
    marginTop: 4,
  },
});
