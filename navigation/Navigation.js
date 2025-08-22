import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PostJobScreen from "../Screens/PostJobScreen";
import LoginScreen from "../Screens/LoginScreen";
import JobsFeed from "../componentes/jobsFeed";

const Stack = createNativeStackNavigator();

export default function Navigation() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Feeds" component={JobsFeed} />
      <Stack.Screen name="PostJob" component={PostJobScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
  );
}
