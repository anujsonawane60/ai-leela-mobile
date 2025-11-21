import React, { useState } from "react";
import { View, StyleSheet, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "./ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { AITool } from "@/types/models";

interface ToolCardProps {
  tool: AITool;
  onPress: () => void;
  onBookmarkToggle?: () => void;
}

export function ToolCard({ tool, onPress, onBookmarkToggle }: ToolCardProps) {
  const { theme } = useTheme();

  const handleBookmark = () => {
    if (onBookmarkToggle) {
      onBookmarkToggle();
    }
  };

  const getPricingColor = () => {
    if (tool.pricing === "Free") return theme.accent;
    if (tool.pricing === "Freemium") return theme.secondary;
    return theme.primary;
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
        <View style={[styles.iconContainer, { backgroundColor: theme.backgroundSecondary }]}>
          <Feather name={tool.icon as any} size={24} color={theme.primary} />
        </View>
        <Pressable
          onPress={handleBookmark}
          style={({ pressed }) => [styles.bookmark, pressed && styles.pressed]}
        >
          <Feather
            name={tool.isBookmarked ? "bookmark" : "bookmark"}
            size={20}
            color={tool.isBookmarked ? theme.primary : theme.textSecondary}
            fill={tool.isBookmarked ? theme.primary : "transparent"}
          />
        </Pressable>
      </View>

      <ThemedText style={styles.name}>{tool.name}</ThemedText>
      <ThemedText style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
        {tool.description}
      </ThemedText>

      <View style={styles.footer}>
        <View style={[styles.badge, { backgroundColor: theme.backgroundSecondary }]}>
          <ThemedText style={[styles.badgeText, { color: theme.textSecondary }]}>
            {tool.category}
          </ThemedText>
        </View>
        <ThemedText style={[styles.pricing, { color: getPricingColor() }]}>
          {tool.pricing}
        </ThemedText>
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
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  bookmark: {
    padding: Spacing.xs,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  pricing: {
    fontSize: 13,
    fontWeight: "600",
  },
});
