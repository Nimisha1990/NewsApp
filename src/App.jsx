import React, {useState} from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import News from "./components/News";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

const App = () => {
  const [progress, setProgress] = useState(0);
  const pageSize = 15;
  const apiKey = import.meta.env.VITE_NEWS_API_KEY; // Access the API key from environment variables

  return (
    <div className="App">
      <Router>
        <Navbar />
        <LoadingBar color="#f11946" progress={progress} />

        <Routes>
           

            <Route
  path="/home"
  element={
    <News
      setProgress={setProgress}
      key="general"
      pageSize={pageSize}
      country="us"
      category="general"
      apiKey={apiKey}
    />
  }
/>

            <Route
              exact
              path="/business"
              element={
                <News setProgress={setProgress}
                  key="business"
                  pageSize={pageSize}
                  country="us"
                  category="business" 
                  apiKey={apiKey}
                />
              }
            />

            <Route
              exact
              path="/entertainment"
              element={
                <News setProgress={setProgress}
                  key="entertainment"
                  pageSize={pageSize}
                  country="us"
                  category="entertainment"
                  apiKey={apiKey}
                />
              }
            />
            <Route
              exact
              path="/general"
              element={
                <News setProgress={setProgress}
                  key="general"
                  pageSize={pageSize}
                  country="us"
                  category="general"
                  apiKey={apiKey}
                />
              }
            />

            <Route
              exact
              path="/health"
              element={
                <News setProgress={setProgress}
                  key="health"
                  pageSize={pageSize}
                  country="us"
                  category="health"
                  apiKey={apiKey}
                />
              }
            />
            <Route
              exact
              path="/science"
              element={
                <News setProgress={setProgress}
                  key="science"
                  pageSize={pageSize}
                  country="us"
                  category="science"
                  apiKey={apiKey}
                />
              }
            />

            <Route
              exact
              path="/sports"
              element={
                <News setProgress={setProgress}
                  key="sports"
                  pageSize={pageSize}
                  country="us"
                  category="sports"
                  apiKey={apiKey}
                />
              }
            />
            <Route
              exact
              path="/technology"
              element={
                <News setProgress={setProgress}
                  key="technology"
                  pageSize={pageSize}
                  country="us"
                  category="technology"
                  apiKey={apiKey}
                />
              }
            />
          </Routes>
        </Router>
       
      </div>
    );
  
}

export default App; 