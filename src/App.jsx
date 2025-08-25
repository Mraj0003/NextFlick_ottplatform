import { useEffect } from "react";
import "./App.scss";

import { Footer, Header } from "./components";
import AllRouters from "./routers/Allrouters";

function App() {
  useEffect(() => {
    document.title = "NextFlick";
  }, []);
  return (
    <div>
      <Header />
      <AllRouters />
      <Footer />
    </div>
  );
}

export default App;
