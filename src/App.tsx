import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom"
import Layout from "../components/Layout"
import Home from "../pages/Home"
import Locations from "../pages/Locations"
import Shop from "../pages/Shop"
import Contacts from "../pages/Contacts"
import Wallet from "../pages/Wallet"
import NotFound from "../pages/NotFound"

export default function App(){
    return (
       <BrowserRouter>
        <Routes>
            <Route element={<Layout/>}>
                <Route path="/" element={<Home/>}/>
                <Route path="/home" element={<Navigate to="/" replace/>}/>
                <Route path="/locations" element={<Locations/>}/>
                <Route path="/shop" element={<Shop/>}/>
                <Route path="/wallet" element={<Wallet/>}/>
                <Route path="/contacts" element={<Contacts/>}/>
                <Route path="*" element={<NotFound/>}/>
            </Route>
        </Routes>
       </BrowserRouter>
    )
}