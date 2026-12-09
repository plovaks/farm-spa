import { Outlet, useLocation} from "react-router-dom"
import Navigation from "./Navigation"




export default function Layout(){
    const {pathname} = useLocation();
    const isHome = pathname === '/';

    return(
        <div className={`py-[1rem] min-h-screen flex flex-col ${isHome ? "bg-[#F0FEE2]" : ""} px-[5rem]` }>
            <header>
                <Navigation/>
            </header>

            <main>
                <Outlet/>
            </main>
        </div>
    )
}