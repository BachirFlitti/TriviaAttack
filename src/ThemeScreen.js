
import React, { useContext } from "react";
import { View, Text, Button } from "react-native";
import { ThemeContext } from "./ThemeContext";

export default function ThemeScreen({ navigation }) {
    const {
    darkMode,
    setDarkMode,
    setTheme,
    backgroundColor,
    textColor
} = useContext(ThemeContext);
    

    return (
        <View style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: backgroundColor,
            padding: 20
        }}>

            <Text style={{ fontSize: 30, color: textColor }}>
                Theme Settings
            </Text>

            <Text style={{ color: textColor, margin: 15 }}>
                Choose a Color
            </Text>

            <Button title="Blue Theme" color="#9500ff" onPress={() => setTheme("blue")} />
            <Button title="Red Theme" color="#9500ff" onPress={() => setTheme("red")} />
            <Button title="Green Theme" color="#9500ff" onPress={() => setTheme("green")} />

            <Text style={{ color: textColor, margin: 15 }}>
                Dark Mode
            </Text>

            <Button
                color="#9500ff"
                title={darkMode ? "Turn Dark Mode Off" : "Turn Dark Mode On"}
                onPress={() => setDarkMode(!darkMode)}
            />

            <View style={{ marginTop: 25 }}>
                <Button
                    color="#9500ff"
                    title="Back Home"
                    onPress={() => navigation.navigate("Home")}
                />
            </View>

        </View>
    );
}
