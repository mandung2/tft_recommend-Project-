import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./pages/Main";
import RecommendList from "./pages/RecommendList";
import MetaDetail from "./pages/MetaDetail";
import MetaRank from "./pages/MetaRank";
import Login from "./pages/Login";
import Join from "./pages/Join";
import BoardList from "./pages/BoardList";
import BoardDetail from "./pages/BoardDetail";
import BoardWrite from "./pages/BoardWrite";
import BoardUpdate from "./pages/BoardUpdate";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/recommend/forme" element={<RecommendList />} />
          <Route path="/recommend/forme/:units" element={<RecommendList />} />
          <Route path="/recommend/detail/:id" element={<MetaDetail />} />
          <Route path="/recommend/rank" element={<MetaRank />} />
          <Route path="/member/login" element={<Login />} />
          <Route path="/member/join" element={<Join />} />
          <Route path="/board" element={<BoardList />} />
          <Route path="/board/detail/:id" element={<BoardDetail />} />
          <Route path="/board/write" element={<BoardWrite />} />
          <Route path="/board/update/:id" element={<BoardUpdate />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
export default App;