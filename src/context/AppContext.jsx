import { createContext, useContext, useState } from "react";

const AppContext = createContext();

const AppProvider = ({children}) => {
    const [theme, setTheme] = useState("light");
    
    const handleToggleTheme = () => setTheme((prev) => prev === "light" ? "dark": "light");
    
    return <div style={theme === "dark" ? {backgroundColor: "black", color: "white"}: {}}>
        <AppContext.Provider value={{handleToggleTheme, theme}}>
            {children}
        </AppContext.Provider>
    </div>
}

// Custom Hook 
export const useGlobalAppContext = () => useContext(AppContext);

export default AppProvider;