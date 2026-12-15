import {View, Text, Button, Image, FlatList} from "react-native";
import React, {useEffect, useState, useContext} from "react";
import { getQuestions } from "../../services/api";
import { ThemeContext } from "./ThemeContext";

const decodeHTML = (text) => {
    return text
        .replace(/&#039;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&eacute;/g, "é")
        .replace(/&ouml;/g, "ö")
        .replace(/&uuml;/g, "ü")
        .replace(/&auml;/g, "ä")
        .replace(/&egrave;/g, "è")
        .replace(/&rsquo;/g, "’")
        .replace(/&lsquo;/g, "‘")
        .replace(/&rdquo;/g, "”")
        .replace(/&ldquo;/g, "“")
        .replace(/&mdash;/g, "—")
        .replace(/&ndash;/g, "–")
        .replace(/&nbsp;/g, " ");
};
export default function GameScreen({ navigation }){
   const [totalAnswered, setTotalAnswered] = useState(0);
const [correctAnswers, setCorrectAnswers] = useState(0);
    const { backgroundColor, textColor } = useContext(ThemeContext);
   const [questions, setQuestions] = useState([]);
   const [currentQuestion, setCurrentQuestion] = useState(0);
   const [options, setOptions] = useState([]);
   const [score, setScore] = useState(0);
   const [feedback, setFeedback] = useState("");
   const [loading, setLoading] = useState(true);
   const [answered, setAnswered] = useState(false);
   const [timeLeft, setTimeLeft] = useState(100);
   const [streak, setStreak] = useState(0);
   const [Right, SetRight] = useState(0);
    
    useEffect(() => {
            const loadQuestions = async () => {
            const data = await getQuestions();

            setQuestions(data);
            setLoading(false);
        };

        loadQuestions();
    }, []);
useEffect(() => {
    if (loading || questions.length === 0 || timeLeft <= 0) {
        return;
    }

    const timer = setInterval(() => {
        setTimeLeft(previous => Math.max(0,previous - 1));
    }, 1000);

    return () => clearInterval(timer);
}, [loading, questions.length, timeLeft]);

useEffect(() => {
    if (timeLeft <= 0 && !loading && questions.length > 0) {
        navigation.navigate("Result", { score: score });
    }
}, [timeLeft, loading, questions.length, navigation, score]);

    useEffect(()=>{
    if (questions.length>0){
        const question = questions[currentQuestion]
        const answers=[
            ...question.incorrect_answers,
            question.correct_answer
        ];
        setOptions(answers.sort(()=> Math.random()-0.5));
    }
},[questions,currentQuestion]);


const checkAnswer=(selected)=>{
    if (answered) return;

    setAnswered(true);
    setTotalAnswered(previous => previous + 1);
if (selected === questions[currentQuestion].correct_answer) {
    const newStreak = streak + 1;
    setStreak(newStreak);
    setFeedback("Correct!");

    setScore(previous => previous + (10 * newStreak));
    setTimeLeft(previous => previous + (10 * newStreak));

} else {
    setFeedback("Wrong Answer!");
    setStreak(0);
    setTimeLeft(previous => previous - 10);
}
};

const nextQuestion = () => {
    if (currentQuestion === questions.length - 1) {
        navigation.navigate("Result", { score: score });
        return;
    }

    setCurrentQuestion(previous => previous + 1);
    setFeedback("");
    setAnswered(false);
};

if (loading) {
    return(
     <View style={{
    flex: 1,
    padding: 20,
    backgroundColor: backgroundColor
}}>
     <Text>Loading questions...</Text>;
    </View> 
    );
}
if (questions.length === 0){
    return(
        <View>
            <Text style={{ color: textColor }}>Could Not Load</Text>
            <Button
            color="#9500ff"
            title="Back Home"
            onPress={()=>navigation.navigate("Home")}
            />
        </View>
    )
}
return (
        <View style={{
    flex: 1,
    padding: 20,
    backgroundColor: backgroundColor
}}>

           <Text style={{ color: textColor, textAlign: "center", fontSize:36,
    fontWeight: "bold", }}>Trivia Attack!</Text>

                       <Text style={{ color: textColor, textAlign: "center"}}>
                Question: {currentQuestion + 1} / {questions.length}
            </Text>
            <Text style={{ color: textColor, textAlign: "center", fontSize:36,
    fontWeight: "bold", }}>
              {decodeHTML(questions[currentQuestion].question)}
            </Text>

    <View style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 15
}}>
    <FlatList
    data={options}
    keyExtractor={(item, index) => index.toString()}
    numColumns={2}
    renderItem={({ item }) => (
        <View style={{ width: "50%", padding: 5 }}>
            <Button
                color="#9500ff"
                title={decodeHTML(item)}
                onPress={() => checkAnswer(item)}
                disabled={answered || timeLeft <= 0}
            />
        </View>
    )}
/>
</View>
 {/*How The Answer is Worked*/}
            <Text style={{ color: textColor, textAlign: "center"}}>{feedback}</Text>

            {answered && timeLeft > 0 &&(
                <Button
                color="#9500ff"
                    title="Next Question"
                    onPress={nextQuestion}
                />
            )}
            <br></br>
            <Text style={{ color: textColor, textAlign: "center"}}>
            Score
            </Text>
            <Text style={{ color: textColor, textAlign: "center", fontSize: 40, fontWeight: "bold"}}>
            {score}
            </Text>
<Text style={{ color: textColor, textAlign: "center"}}>Time</Text>
<Text style={{ color: textColor, textAlign: "center", fontSize: 40, fontWeight: "bold"}}>{timeLeft}</Text>

            <Button
            color="#9500ff"
                title="View Results"
                onPress={() => navigation.navigate("Result", {
                    score: score
                })}
            />

        </View>
    );

}