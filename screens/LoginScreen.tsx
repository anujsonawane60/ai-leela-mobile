import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import { apiService } from "@/services/api";
import { AuthService } from "@/services/auth";

type LoginScreenProps = {
  onLoginSuccess: () => void;
};

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.login(email.toLowerCase().trim(), password);

      if (response.access_token) {
        // Save tokens
        await AuthService.saveTokens(
          response.access_token,
          response.refresh_token
        );

        // Save user data
        if (response.user) {
          await AuthService.saveUserData({
            id: response.user.id,
            email: response.user.email,
            username: response.user.username,
            name: response.user.name,
            avatar: response.user.avatar,
            bio: response.user.bio,
            is_admin: response.user.is_admin,
            email_verified_at: response.user.email_verified_at,
          });
        }

        Alert.alert("Success", "Welcome to AI Leela!", [
          { text: "OK", onPress: onLoginSuccess }
        ]);
      }
    } catch (error: any) {
      console.error("Login error:", error);
      const errorMessage = error.response?.data?.message ||
                          error.response?.data?.error ||
                          "Failed to login. Please check your credentials.";
      Alert.alert("Login Failed", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleTestLogin = () => {
    setEmail("test@aileela.com");
    setPassword("test123");
    Alert.alert(
      "Test Account",
      "You can create a test account on your backend or use your existing credentials.",
      [{ text: "OK" }]
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ThemedView style={styles.container}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            { paddingTop: insets.top + Spacing["2xl"] },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Image
              source={require("../assets/images/icon.png")}
              style={styles.logo}
              resizeMode="contain"
            />
            <ThemedText style={styles.appName}>aileela</ThemedText>
            <ThemedText style={[styles.tagline, { color: theme.textSecondary }]}>
              Your AI Learning Platform
            </ThemedText>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Email</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.backgroundDefault,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholder="Enter your email"
                placeholderTextColor={theme.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
                editable={!loading}
              />
            </View>

            <View style={styles.inputGroup}>
              <ThemedText style={styles.label}>Password</ThemedText>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: theme.backgroundDefault,
                    color: theme.text,
                    borderColor: theme.border,
                  },
                ]}
                placeholder="Enter your password"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoComplete="password"
                editable={!loading}
              />
            </View>

            <Button
              title={loading ? "Logging in..." : "Login"}
              onPress={handleLogin}
              style={styles.loginButton}
              disabled={loading}
            />

            {loading && (
              <ActivityIndicator
                size="small"
                color={theme.primary}
                style={styles.loader}
              />
            )}

            <Button
              title="Use Test Account Info"
              onPress={handleTestLogin}
              style={[styles.testButton, { backgroundColor: theme.backgroundElevated }]}
              disabled={loading}
            />
          </View>

          <View style={styles.footer}>
            <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
              Don't have an account?
            </ThemedText>
            <ThemedText style={[styles.footerText, { color: theme.textSecondary }]}>
              Create one on the web platform first.
            </ThemedText>
          </View>
        </ScrollView>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing["2xl"],
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["2xl"] * 1.5,
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: Spacing.lg,
  },
  appName: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  tagline: {
    fontSize: 16,
  },
  form: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: Spacing.sm,
  },
  input: {
    height: 50,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    fontSize: 16,
    borderWidth: 1,
  },
  loginButton: {
    marginTop: Spacing.xl,
  },
  testButton: {
    marginTop: Spacing.md,
  },
  loader: {
    marginTop: Spacing.md,
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing["2xl"],
  },
  footerText: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
});
