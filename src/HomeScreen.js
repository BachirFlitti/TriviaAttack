import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import { View, Text, FlatList, Image, StyleSheet, Button } from "react-native";
export default function HomeScreen({ navigation }) {
 const { backgroundColor, textColor } = useContext(ThemeContext);
  return(
  <View style={[styles.container, { backgroundColor: backgroundColor }]}>
    <Text style={[styles.title, { color: textColor }]}>Trivia Attack!</Text>

   <Text style={[styles.title, { color: textColor }]}>Test your knowledge of famous personalities!</Text>
    <Button
    title="Start"
    color="#9500ff"
    onPress={()=> navigation.navigate("Game")}
    />
    <br></br>
    <Button
    title="Change Theme"
    color="#9500ff"
    onPress={()=> navigation.navigate("Theme")}
    />
    </View>
 );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title:{
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 15,
  },

  description:{
    fontSize: 16,
    marginBottom: 25,
  },
});
