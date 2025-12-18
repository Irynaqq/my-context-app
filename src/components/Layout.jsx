import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import ThemeSwitcher from "./ThemeSwitcher.jsx";
import UserSection from "./UserSection.jsx";

const Layout = () => {
  const { theme } = useContext(AppContext);

  return (
    <div className={`app app--${theme}`}>
      <header className="app__header">
        <h1>React Context Demo</h1>
      </header>

      <main className="app__main">
        <ThemeSwitcher />
        <UserSection />
      </main>
    </div>
  );
};

export default Layout;
