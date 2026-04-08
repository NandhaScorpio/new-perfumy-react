import Navbar from "./components/navbar"
import ProductBox from "./components/productBox";
import Searchbar from "./components/searchbar";
import AboutUs from "./components/aboutUs"
import Contact from "./components/contact"
import "./style.css" 

const App = () => {
  return(
    <div>
      <Navbar></Navbar>
      <Searchbar></Searchbar>
      <ProductBox></ProductBox>
      <AboutUs></AboutUs>
      <Contact></Contact>
    </div>
  )
}

export default App;
