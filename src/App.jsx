import React, { useMemo } from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Router from "./config/router";
import { useTheme } from "./config/theme";

function App() {
  const { resolvedTheme } = useTheme();

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: resolvedTheme,
          primary: {
            main: "#0095F6",
          },
          background:
            resolvedTheme === "dark"
              ? { default: "#0f1115", paper: "#181b21" }
              : { default: "#ffffff", paper: "#ffffff" },
        },
        typography: {
          fontFamily:
            '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        },
      }),
    [resolvedTheme],
  );

  return (
    <ThemeProvider theme={muiTheme}>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
