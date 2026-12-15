/** @format */

import React, {useState} from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import HotelDetailsScreen from "./src/screens/HotelDetailsScreen";
import ReviewScreen from "./src/screens/ReviewScreen";


const Stack = createNativeStackNavigator();

const navigator = () => {


  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Home'>
      <Stack.Screen name="Home"
      component={HomeScreen}
      />
        <Stack.Screen name="HotelDetails"
      component={HotelDetailsScreen}
      />
      <Stack.Screen name="Reviews"
      component={ReviewScreen}
      />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default navigator;
