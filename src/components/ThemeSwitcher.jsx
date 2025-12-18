import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useContext(AppContext);

  return (
    <section className="theme-switcher">
      <p>
        Поточна тема: <strong>{theme === "light" ? "Light" : "Dark"}</strong>
      </p>
      <button className="theme-switcher__button" onClick={toggleTheme}>
        Змінити тему
      </button>
    </section>
  );
};

export default ThemeSwitcher;
