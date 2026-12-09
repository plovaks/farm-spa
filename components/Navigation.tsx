import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { RootState } from "../src/store/store"

export default function Navigation(){
    const cartItems = useSelector((state: RootState) => state.cart);
    const totalCount = cartItems.reduce((acc, item) => acc += item.quantity, 0)

    return (
        <nav className="py-[2rem] flex justify-end gap-[2.5rem] ">
            <ul className="flex gap-[2.5rem] ">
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
            <span className="relative">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="23" viewBox="0 0 22 23" fill="none">
                    <path d="M14.2 7.6V4.6C14.2 2.61178 12.5882 1 10.6 1C8.61177 1 7 2.61177 7 4.6V7.6M3.32727 21.4H17.8727C19.158 21.4 20.2 20.3774 20.2 19.116L18.7091 6.99997C18.7091 5.73854 17.6671 4.71595 16.3818 4.71595H4.52727C3.24196 4.71595 2.2 5.73854 2.2 6.99997L1 19.116C1 20.3774 2.04196 21.4 3.32727 21.4Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
                </svg>

                {totalCount > 0 && (
                    <span className="absolute -top-2 -right-2.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#68D017] text-white text-xs font-medium">
                        {totalCount}
                    </span>
                )}
            </span>
            
        </nav>
        
    )
}