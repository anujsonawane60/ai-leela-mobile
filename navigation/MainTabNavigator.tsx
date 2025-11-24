import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import FeedStackNavigator from "@/navigation/FeedStackNavigator";

// Simplified public feed app - no tabs, just the feed
export default function MainTabNavigator() {
  return <FeedStackNavigator />;
}
