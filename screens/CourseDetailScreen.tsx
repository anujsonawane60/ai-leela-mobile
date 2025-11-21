import React, { useState, useEffect } from "react";
import { View, StyleSheet, Image, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { ScreenScrollView } from "@/components/ScreenScrollView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { StorageService } from "@/services/storage";
import type { Course } from "@/types/models";
import type { LearnStackParamList } from "@/navigation/LearnStackNavigator";

type Props = NativeStackScreenProps<LearnStackParamList, "CourseDetail">;

export default function CourseDetailScreen({ route }: Props) {
  const { theme } = useTheme();
  const { courseId } = route.params;
  const [course, setCourse] = useState<Course | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  useEffect(() => {
    loadCourse();
  }, [courseId]);

  const loadCourse = async () => {
    const courses = await StorageService.getCourses();
    const foundCourse = courses.find(c => c.id === courseId);
    if (foundCourse) {
      setCourse(foundCourse);
      const enrollments = await StorageService.getEnrollments();
      setIsEnrolled(enrollments.includes(courseId));
    }
  };

  const handleEnrollToggle = async () => {
    if (isEnrolled) {
      await StorageService.unenrollCourse(courseId);
    } else {
      await StorageService.enrollCourse(courseId);
    }
    await loadCourse();
  };

  if (!course) {
    return (
      <ScreenScrollView>
        <View style={styles.emptyState}>
          <Feather name="book-open" size={48} color={theme.textSecondary} />
          <ThemedText style={[styles.emptyText, { color: theme.textSecondary }]}>
            Course not found
          </ThemedText>
        </View>
      </ScreenScrollView>
    );
  }

  const sections = [
    {
      id: "1",
      title: "Introduction to AI",
      lessons: ["What is AI?", "History of AI", "Types of AI"],
    },
    {
      id: "2",
      title: "Machine Learning Basics",
      lessons: ["Supervised Learning", "Unsupervised Learning", "Neural Networks"],
    },
    {
      id: "3",
      title: "Practical Applications",
      lessons: ["Real-world Use Cases", "Building Your First Model", "Best Practices"],
    },
  ];

  return (
    <ScreenScrollView>
      <Image source={{ uri: course.thumbnail }} style={styles.hero} />

      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.title}>{course.title}</ThemedText>
        </View>

        <ThemedText style={[styles.instructor, { color: theme.textSecondary }]}>
          {course.instructor}
        </ThemedText>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Feather name="clock" size={18} color={theme.textSecondary} />
            <ThemedText style={[styles.statText, { color: theme.textSecondary }]}>
              {course.duration}
            </ThemedText>
          </View>
          <View style={styles.stat}>
            <Feather name="book-open" size={18} color={theme.textSecondary} />
            <ThemedText style={[styles.statText, { color: theme.textSecondary }]}>
              {course.lessons} lessons
            </ThemedText>
          </View>
          <View style={styles.stat}>
            <Feather name="bar-chart" size={18} color={theme.textSecondary} />
            <ThemedText style={[styles.statText, { color: theme.textSecondary }]}>
              {course.level}
            </ThemedText>
          </View>
          <View style={styles.stat}>
            <Feather name="star" size={18} color={theme.accent} />
            <ThemedText style={[styles.statText, { color: theme.textSecondary }]}>
              {course.rating}
            </ThemedText>
          </View>
        </View>

        {course.progress !== undefined && (
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <ThemedText style={styles.progressLabel}>Your Progress</ThemedText>
              <ThemedText style={[styles.progressPercent, { color: theme.accent }]}>
                {course.progress}%
              </ThemedText>
            </View>
            <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: theme.accent, width: `${course.progress}%` },
                ]}
              />
            </View>
          </View>
        )}

        <ThemedText style={styles.sectionTitle}>About This Course</ThemedText>
        <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
          {course.description}
        </ThemedText>

        <ThemedText style={styles.sectionTitle}>Course Content</ThemedText>
        {sections.map((section) => (
          <View
            key={section.id}
            style={[styles.accordion, { backgroundColor: theme.backgroundDefault }]}
          >
            <Pressable
              onPress={() =>
                setExpandedSection(expandedSection === section.id ? null : section.id)
              }
              style={({ pressed }) => [styles.accordionHeader, pressed && styles.pressed]}
            >
              <ThemedText style={styles.accordionTitle}>{section.title}</ThemedText>
              <Feather
                name={expandedSection === section.id ? "chevron-up" : "chevron-down"}
                size={20}
                color={theme.textSecondary}
              />
            </Pressable>
            {expandedSection === section.id && (
              <View style={styles.accordionContent}>
                {section.lessons.map((lesson, index) => (
                  <View key={index} style={styles.lesson}>
                    <Feather name="play-circle" size={18} color={theme.textSecondary} />
                    <ThemedText style={styles.lessonText}>{lesson}</ThemedText>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        <View style={styles.buttonContainer}>
          <Button onPress={handleEnrollToggle}>
            {isEnrolled ? "Unenroll" : "Enroll Now"}
          </Button>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    width: "100%",
    height: 220,
  },
  content: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: Spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 24,
    fontWeight: "700",
    marginRight: Spacing.md,
  },
  instructor: {
    fontSize: 16,
    marginBottom: Spacing.lg,
  },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  statText: {
    fontSize: 14,
  },
  pressed: {
    opacity: 0.7,
  },
  progressSection: {
    marginBottom: Spacing.xl,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  progressLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
  progressPercent: {
    fontSize: 15,
    fontWeight: "600",
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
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
  accordion: {
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.md,
    overflow: "hidden",
  },
  accordionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: Spacing.lg,
  },
  accordionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  accordionContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  lesson: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  lessonText: {
    fontSize: 14,
  },
  buttonContainer: {
    marginTop: Spacing.xl,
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
