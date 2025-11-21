import React, { useState, useEffect, useCallback } from "react";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useFocusEffect } from "@react-navigation/native";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { CourseCard } from "@/components/CourseCard";
import { CategoryChip } from "@/components/CategoryChip";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { StorageService } from "@/services/storage";
import type { Course } from "@/types/models";
import type { LearnStackParamList } from "@/navigation/LearnStackNavigator";

const categories = ["All", "AI Basics", "ML", "Prompt Engineering", "Tools"];

type CoursesScreenProps = {
  navigation: NativeStackNavigationProp<LearnStackParamList, "Courses">;
};

export default function CoursesScreen({ navigation }: CoursesScreenProps) {
  const { theme } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [refreshing, setRefreshing] = useState(false);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);

  const loadData = useCallback(async () => {
    const [enrolled, allCourses] = await Promise.all([
      StorageService.getEnrolledCourses(),
      StorageService.getCourses(),
    ]);
    setEnrolledCourses(enrolled);
    const available = allCourses.filter(c => !enrolled.some(e => e.id === c.id));
    setAvailableCourses(available);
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

  return (
    <ScreenScrollView
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {enrolledCourses.length > 0 && (
        <>
          <ThemedText style={styles.sectionTitle}>Continue Learning</ThemedText>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.horizontalScroll}
          >
            {enrolledCourses.map((course) => (
              <View key={course.id} style={styles.horizontalCard}>
                <CourseCard
                  course={course}
                  onPress={() => navigation.navigate("CourseDetail", { courseId: course.id })}
                  variant="horizontal"
                />
              </View>
            ))}
          </ScrollView>
        </>
      )}

      <ThemedText style={styles.sectionTitle}>Explore Courses</ThemedText>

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

      <View style={styles.grid}>
        {availableCourses.length === 0 ? (
          <View style={styles.emptyState}>
            <Feather name="book-open" size={48} color={theme.textSecondary} />
            <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
              No courses available
            </ThemedText>
          </View>
        ) : (
          availableCourses.map((course) => (
            <View key={course.id} style={styles.gridItem}>
              <CourseCard
                course={course}
                onPress={() => navigation.navigate("CourseDetail", { courseId: course.id })}
              />
            </View>
          ))
        )}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: Spacing.lg,
    marginTop: Spacing.md,
  },
  horizontalScroll: {
    marginBottom: Spacing.xl,
    marginHorizontal: -Spacing.lg,
  },
  horizontalCard: {
    width: 320,
    marginLeft: Spacing.lg,
  },
  categoriesContainer: {
    maxHeight: 50,
    marginHorizontal: -Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing["2xl"] * 2,
    width: "100%",
  },
  emptyText: {
    fontSize: 16,
    marginTop: Spacing.lg,
  },
});
