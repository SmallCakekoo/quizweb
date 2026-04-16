import { useState } from "react";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";

export const About = () => {

  const [theme, setTheme] = useState("dark");
  
 return(
<h1>About</h1>

 )
};
