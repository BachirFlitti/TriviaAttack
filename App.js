/** @format */

import React, {useState} from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import GameScreen from "./src/screens/GameScreen";
import ResultScreen from "./src/screens/ResultScreen";
import ThemeScreen from "./src/screens/ThemeScreen";
import { ThemeProvider } from "./src/screens/ThemeContext";

const Stack = createNativeStackNavigator();

const navigator = () => {


 return (
    <ThemeProvider>
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Game" component={GameScreen} />
                <Stack.Screen name="Result" component={ResultScreen} />
                <Stack.Screen name="Theme" component={ThemeScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    </ThemeProvider>
);
};

export default navigator;
