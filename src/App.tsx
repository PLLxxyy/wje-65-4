import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Browse from "@/pages/Browse";
import Detail from "@/pages/Detail";
import Favorites from "@/pages/Favorites";
import Shopping from "@/pages/Shopping";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-24 pb-12 px-4 md:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/browse" element={<Browse />} />
            <Route path="/vegetable/:id" element={<Detail />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/shopping" element={<Shopping />} />
            <Route path="*" element={
              <div className="text-center py-20">
                <h1 className="text-4xl font-display text-chalk mb-4">404</h1>
                <p className="text-chalk/70">页面走丢了，去看看其他蔬菜吧~</p>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
