import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Footer } from "./components/Footer"
import ListingCard from "./components/ListingCard"
import { ListingCard2 } from "./components/ListingCard2"
import { Login } from "./components/Login"
import Navbar from "./components/Navbar"
import NavContent from "./components/NavData"
import { DisplayContent } from "./components/DisplayContent"




const App = () => {
  return (
    <div>
      <BrowserRouter>


        <Routes>
          <Route path="/" element={<><Navbar />
            <NavContent />
            <ListingCard />
            <ListingCard2 /></>} />
          <Route path="/login" element={<Login />} />
          <Route path="/post/:id" element={<DisplayContent />} />
        </Routes>
        <Footer />
      </BrowserRouter>

    </div>
  )
}

export default App
