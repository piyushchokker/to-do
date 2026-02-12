import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="role-selection" />
        <Stack.Screen name="student/index" />
        <Stack.Screen name="student/bus" />
        <Stack.Screen name="student/hostel" />
        <Stack.Screen name="student/krmu" />
        <Stack.Screen name="admin/index" />
      </Stack>
    </>
  );
}
