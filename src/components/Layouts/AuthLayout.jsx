import React, { useContext } from "react";
import Logo from "../Elements/Logo";
import { ThemeContext } from "../../context/themeContext";

function AuthLayout(props) {
  const { children } = props;
  const { theme } = useContext(ThemeContext);

  return (
    <>
      <main
        className={`min-h-screen flex justify-center items-center bg-special-mainBg ${theme.name}`}
      >
        {/* Container utama */}
        <div className="w-full max-w-sm">
          <Logo />
          {children}
        </div>
      </main>
    </>
  );
}

export default AuthLayout;
