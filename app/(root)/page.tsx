import Contact from "./components/Contact/Contact";
import HeroBlock from "./components/HeroBlock/HeroBlock";
import HowltWorks from "./components/HowltWorks/HowltWorks";
import NavBar from "./components/NavBar/Navbar";
import Precing from "./components/Precing/Precing";


export default function Home() {

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
     <NavBar />

     <HeroBlock />

     <HowltWorks />

     <Precing />

     <Contact />
    </div>
  );
}
