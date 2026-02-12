import React from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Main from "./components/Main/Main";
import { GeminiProvider } from "./context/context";

const App= () => {
  return (
    <GeminiProvider>
      <Sidebar/>
      <Main/>
    </GeminiProvider>
  );
}
export default App;