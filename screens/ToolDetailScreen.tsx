import React, { useState, useEffect } from "react";
import { View, StyleSheet, Pressable, ScrollView, Linking } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { ToolCard } from "@/components/ToolCard";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { StorageService } from "@/services/storage";
import type { AITool } from "@/types/models";
import type { ToolsStackParamList } from "@/navigation/ToolsStackNavigator";

type Props = NativeStackScreenProps<ToolsStackParamList, "ToolDetail">;

export default function ToolDetailScreen({ route, navigation }: Props) {
  const { theme } = useTheme();
  const { toolId } = route.params;
  const [tool, setTool] = useState<AITool | null>(null);
  const [relatedTools, setRelatedTools] = useState<AITool[]>([]);

  useEffect(() => {
    loadTool();
  }, [toolId]);

  const loadTool = async () => {
    const tools = await StorageService.getTools();
    const foundTool = tools.find(t => t.id === toolId);
    if (foundTool) {
      setTool(foundTool);
      const related = tools.filter(t => t.id !== toolId).slice(0, 3);
      setRelatedTools(related);
    }
  };

  const handleBookmarkToggle = async () => {
    await StorageService.toggleBookmark(toolId);
    await loadTool();
  };

  if (!tool) {
    return (
      <ScreenScrollView>
        <View style={styles.emptyState}>
          <Feather name="tool" size={48} color={theme.textSecondary} />
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Tool not found
          </ThemedText>
        </View>
      </ScreenScrollView>
    );
  }

  const features = [
    "Advanced natural language processing",
    "Code generation and debugging",
    "Creative writing assistance",
    "Research and summarization",
    "Multiple language support",
  ];

  const handleVisit = async () => {
    try {
      await Linking.openURL(tool.url);
    } catch (error) {
      console.log("Failed to open URL:", error);
    }
  };

  return (
    <ScreenScrollView>
      <View style={styles.header}>
        <View style={[styles.iconContainer, { backgroundColor: theme.backgroundSecondary }]}>
          <Feather name={tool.icon as any} size={48} color={theme.primary} />
        </View>
        <Pressable
          onPress={handleBookmarkToggle}
          style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        >
          <Feather
            name={tool.isBookmarked ? "bookmark" : "bookmark"}
            size={24}
            color={tool.isBookmarked ? theme.primary : theme.textSecondary}
            fill={tool.isBookmarked ? theme.primary : "transparent"}
          />
        </Pressable>
      </View>

      <ThemedText style={styles.name}>{tool.name}</ThemedText>

      <View style={styles.badges}>
        <View style={[styles.badge, { backgroundColor: theme.backgroundSecondary }]}>
          <ThemedText style={[styles.badgeText, { color: theme.textSecondary }]}>
            {tool.category}
          </ThemedText>
        </View>
        <View
          style={[
            styles.badge,
            {
              backgroundColor:
                tool.pricing === "Free"
                  ? theme.accent + "20"
                  : tool.pricing === "Freemium"
                    ? theme.secondary + "20"
                    : theme.primary + "20",
            },
          ]}
        >
          <ThemedText
            style={[
              styles.badgeText,
              {
                color:
                  tool.pricing === "Free"
                    ? theme.accent
                    : tool.pricing === "Freemium"
                      ? theme.secondary
                      : theme.primary,
              },
            ]}
          >
            {tool.pricing}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.sectionTitle}>About</ThemedText>
      <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
        {tool.description}
      </ThemedText>

      <ThemedText style={styles.sectionTitle}>Key Features</ThemedText>
      {features.map((feature, index) => (
        <View key={index} style={styles.feature}>
          <Feather name="check-circle" size={20} color={theme.accent} />
          <ThemedText style={styles.featureText}>{feature}</ThemedText>
        </View>
      ))}

      <View style={styles.buttonContainer}>
        <Button onPress={handleVisit}>Visit Website</Button>
      </View>

      <ThemedText style={styles.sectionTitle}>Related Tools</ThemedText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.relatedScroll}
        contentContainerStyle={styles.relatedContent}
      >
        {relatedTools.map((t) => (
          <View key={t.id} style={styles.relatedCard}>
            <ToolCard 
              tool={t} 
              onPress={() => navigation.navigate("ToolDetail", { toolId: t.id })}
              onBookmarkToggle={async () => {
                await StorageService.toggleBookmark(t.id);
                await loadTool();
              }}
            />
          </View>
        ))}
      </ScrollView>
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
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {
    padding: Spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
  name: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.md,
  },
  badges: {
    flexDirection: "row",
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: "600",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: Spacing.md,
    marginTop: Spacing.md,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  featureText: {
    flex: 1,
    fontSize: 15,
  },
  buttonContainer: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  relatedScroll: {
    marginHorizontal: -Spacing.lg,
  },
  relatedContent: {
    paddingHorizontal: Spacing.lg,
  },
  relatedCard: {
    width: 280,
    marginRight: Spacing.md,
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
