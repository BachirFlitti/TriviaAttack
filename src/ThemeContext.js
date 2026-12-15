
import React, { createContext, useState } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [darkMode, setDarkMode] = useState(false);
    const [theme, setTheme] = useState("blue");

    let backgroundColor = "white";
    let textColor = "black";

    if (darkMode) {
        backgroundColor = "#222222";
        textColor = "white";
    } else if (theme === "blue") {
        backgroundColor = "#D6EAF8";
    } else if (theme === "red") {
        backgroundColor = "#F5B7B1";
    } else if (theme === "green") {
        backgroundColor = "#D5F5E3";
    }

    return (
        <ThemeContext.Provider value={{
            darkMode,
            setDarkMode,
            theme,
            setTheme,
            backgroundColor,
            textColor
        }}>
            {children}
        </ThemeContext.Provider>
    );
}
