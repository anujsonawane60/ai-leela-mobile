import React, { useState } from "react";
import { View, StyleSheet, ScrollView, RefreshControl, TextInput, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ToolCard } from "@/components/ToolCard";
import { CategoryChip } from "@/components/CategoryChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { mockTools } from "@/data/mockData";
import type { ToolsStackParamList } from "@/navigation/ToolsStackNavigator";

const categories = ["All", "Writing", "Design", "Code", "Audio", "Video", "Image"];

type ToolsScreenProps = {
  navigation: NativeStackNavigationProp<ToolsStackParamList, "Tools">;
};

export default function ToolsScreen({ navigation }: ToolsScreenProps) {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const featuredTools = mockTools.filter((t) => t.isFeatured);
  const allTools = mockTools;

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <ScreenScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={[styles.searchContainer, { backgroundColor: theme.backgroundDefault }]}>
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          style={[styles.searchInput, { color: theme.text }]}
          placeholder="Search AI tools..."
          placeholderTextColor={theme.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")}>
            <Feather name="x" size={20} color={theme.textSecondary} />
          </Pressable>
        )}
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

      <ThemedText style={styles.sectionTitle}>Featured Tools</ThemedText>
      {featuredTools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          onPress={() => navigation.navigate("ToolDetail", { toolId: tool.id })}
        />
      ))}

      <ThemedText style={styles.sectionTitle}>All Tools</ThemedText>
      {allTools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          onPress={() => navigation.navigate("ToolDetail", { toolId: tool.id })}
        />
      ))}
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  categoriesContainer: {
    maxHeight: 50,
    marginHorizontal: -Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: Spacing.lg,
    marginTop: Spacing.md,
  },
});
