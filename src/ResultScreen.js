import React, { useContext } from "react";
import { View, Text, Button, Image } from "react-native";
import { ThemeContext } from "./ThemeContext";

export default function ResultScreen({ route, navigation }){
       const score = route.params?.score ?? 0;
    const { backgroundColor, textColor } = useContext(ThemeContext);

    let link = require("./Images/F.png");
    let rank = "F";
    let quote = "You are unskilled";

    if (score >= 300) {
        rank = "SS";
        link = require("./Images/SS.png");
        quote = "You are a legend";
    } else if (score >= 250) {
        rank = "S";
        link = require("./Images/S.png");
        quote = "You are a master";
    } else if (score >= 200) {
        rank = "A";
        link = require("./Images/A.png");
        quote = "You are talented";
    } else if (score >= 150) {
        rank = "B";
        link = require("./Images/B.png");
        quote = "You are skilled";
    } else if (score >= 100) {
        rank = "C";
        link = require("./Images/C.png");
        quote = "You have some skill";
    } else if (score >= 50) {
        rank = "D";
        link = require("./Images/D.png");
        quote = "You have little skill";
    }

return(
    <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        backgroundColor: backgroundColor
    }}>
        <Text style={{ color: textColor, fontSize: 30 }}>
            Results Screen
        </Text>


        <Text style={{ color: textColor }}>
            Your Final Score: {score}
        </Text>
        <br></br>
        
        <Text style={{ color: textColor }}>
        Rank
        </Text>
        <Text style={{ color: textColor, fontSize: 60 }}>
        {rank}
        </Text>
                     <Image
                source={link}
                style={{
                    width: 200,
                    height: 150,
                    resizeMode: "contain",
                    alignSelf: "center",
                    marginBottom: 20
                }}
            />
         <Text style={{ color: textColor, fontSize: 60 }}>
        {quote}
        </Text>
         
        <Button
        color="#9500ff"
            title="Back to Home"
            onPress={() => navigation.navigate("Home")}
        />
    </View>
    );
}