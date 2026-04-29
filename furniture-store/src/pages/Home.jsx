import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StylishCollection from "../components/StylishCollection";
import LatestTrends from "../components/LatestTrends";
import FashionTrends from "../components/FashionTrends";
import SuccessHistory from "../components/SuccessHistory";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-gradient-to-br from-bg-purple-100 via-white to-pink-200">
      <Navbar />
      <Hero />
      <StylishCollection/>
      <LatestTrends/>
      <FashionTrends/>
      <SuccessHistory/>
      <Footer/>
    </main>
  );
}