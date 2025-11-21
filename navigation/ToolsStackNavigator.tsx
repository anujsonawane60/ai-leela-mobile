import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ToolsScreen from "@/screens/ToolsScreen";
import ToolDetailScreen from "@/screens/ToolDetailScreen";
import { useTheme } from "@/hooks/useTheme";
import { getCommonScreenOptions } from "./screenOptions";

export type ToolsStackParamList = {
  Tools: undefined;
  ToolDetail: { toolId: string };
};

const Stack = createNativeStackNavigator<ToolsStackParamList>();

export default function ToolsStackNavigator() {
  const { theme, isDark } = useTheme();
  
  return (
    <Stack.Navigator screenOptions={getCommonScreenOptions({ theme, isDark })}>
      <Stack.Screen
        name="Tools"
        component={ToolsScreen}
        options={{
          headerTitle: "AI Tools",
        }}
      />
      <Stack.Screen
        name="ToolDetail"
        component={ToolDetailScreen}
        options={{
          headerTitle: "Tool",
        }}
      />
    </Stack.Navigator>
  );
}
