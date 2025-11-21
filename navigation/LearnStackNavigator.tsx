import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CoursesScreen from "@/screens/CoursesScreen";
import CourseDetailScreen from "@/screens/CourseDetailScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "./screenOptions";

export type LearnStackParamList = {
  Courses: undefined;
  CourseDetail: { courseId: string };
};

const Stack = createNativeStackNavigator<LearnStackParamList>();

export default function LearnStackNavigator() {
  const { theme, isDark } = useTheme();
  
  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Courses"
        component={CoursesScreen}
        options={{
          headerTitle: "Courses",
        }}
      />
      <Stack.Screen
        name="CourseDetail"
        component={CourseDetailScreen}
        options={{
          headerTitle: "Course",
        }}
      />
    </Stack.Navigator>
  );
}
