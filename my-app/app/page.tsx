import PropertyListing from "./components/PropertyListing";
import Hero from "./components/Hero";
import Howitworks from "./components/Howitworks";
import Moreinfo from "./components/Moreinfo";
import Addproperty from "./components/Addproperty";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <main>
      <Hero />
      <PropertyListing/>
      <Moreinfo/>
      <Howitworks/>
      <Addproperty/>
    </main>
  );
}