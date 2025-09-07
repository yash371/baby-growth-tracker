import { StatusBar } from "expo-status-bar";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useEffect, useState } from "react";
import { initStroage, resetAll } from "./src/storage/storage";
import { NavigationContainer } from "@react-navigation/native";
import ProfileScreen from "./src/screens/ProfileScreen";
import MeasurementScreen from "./src/screens/MeasurementScreen";
import HistroryScreen from "./src/screens/HistroryScreen";
import ChartScreen from "./src/screens/ChartScreen";
import LMSChartScreen from "./src/screens/LMSChartScreen";
import LMSZScoreChartScreen from "./src/screens/LMSZScoreChartScreen";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      await initStroage();
      setReady(true);
    })();
  }, []);

  const resetAllData = async () => {
    Alert.alert("Warning", "Reset Data, Are you sure?", [
      { text: "Cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: async () => await resetAll(),
      },
    ]);
  };
  if (!ready) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Loading…</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: string = "";

            if (route.name === "Profile") {
              iconName = focused ? "person" : "person-outline";
            } else if (route.name === "Add") {
              iconName = focused ? "add-circle" : "add-circle-outline";
            } else if (route.name === "History") {
              iconName = focused ? "list" : "list-outline";
            } else if (route.name === "Charts") {
              iconName = focused ? "bar-chart" : "bar-chart-outline";
            } else if (route.name === "LMS Charts") {
              iconName = focused ? "analytics" : "analytics-outline";
            } else if (route.name === "LMS Z-Score Charts") {
              iconName = focused ? "pie-chart" : "pie-chart-outline";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#007bff",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Profile" component={ProfileScreen} />
        <Tab.Screen
          name="Add"
          component={MeasurementScreen}
          options={{ tabBarLabel: "Add/Edit", headerTitle: "Add / Edit" }}
        />
        <Tab.Screen
          name="History"
          component={HistroryScreen}
          options={{
            headerRight: () => (
              <TouchableOpacity
                onPress={resetAllData}
                style={{ marginRight: 15 }}
              >
                <Ionicons name="refresh" size={24} color="#000" />
              </TouchableOpacity>
            ),
          }}
        />
        <Tab.Screen name="Charts" component={ChartScreen} />
        <Tab.Screen
          name="LMS Charts"
          component={LMSChartScreen}
          options={{ tabBarLabel: "LMS" }}
        />
        <Tab.Screen
          name="LMS Z-Score Charts"
          component={LMSZScoreChartScreen}
          options={{ tabBarLabel: "Z-Score" }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
