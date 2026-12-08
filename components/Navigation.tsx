import { NavLink } from "react-router-dom"
export default function Navigation(){
    return (
        <nav className="py-[2rem]">
            <ul className="flex gap-[2.5rem] justify-end">
                <li>
                    <NavLink to="/" className={({isActive}) => (isActive ? "font-bold underline" : "")}> 
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/locations" className={({isActive}) => (isActive ? "font-bold underline" : "")}>
                        Locations
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contacts" className={({isActive}) => (isActive ? "font-bold underline" : "")}>
                        Contacts
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/shop" className={({isActive}) => (isActive ? "font-bold underline" : "")}>
                        Shop
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/wallet" className={({isActive}) => (isActive ? "font-bold underline" : "")}>
                        Wallet
                    </NavLink>
                </li>
            </ul>
        </nav>
        
    )
}