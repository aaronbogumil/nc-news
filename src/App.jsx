import Header from "./components/Header";
import UseData from "./components/UseData";
import { Route, Routes, Navigate } from "react-router";
import SingleArticle from "./components/SingleArticle";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<UseData />} />
        <Route path={"/api/articles/:article_id"} element={<SingleArticle />} />
      </Routes>
    </>
  );
}

export default App;
