import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../src/store/store";
import profile from "../src/assets/profile.png";
import { useGetGroceriesQuery } from "../src/store/productsApi";
import { useState } from "react";
import BottomArrowIcon from './icons/BottomArrowIcon';
import CartIcon from './icons/CartIcon';
import MenuIcon from './icons/MenuIcon';

const navLinks = [
    {to: '/', name: 'Home'},
    {to: '/locations', name: 'Locations'},
    {to: '/contacts', name: 'Contacts'},
    {to: '/shop', name: 'Shop'},
    {to: '/wallet', name: 'Wallet'}

]

export default function Navigation() {
    const cartItems = useSelector((state: RootState) => state.cart);
    const [showMenu, setShowMenu] = useState<boolean>(false);
    const totalCount = cartItems.length;
    const { isLoading } = useGetGroceriesQuery();

    return (
        <nav className="relative py-[2rem] flex justify-between md:justify-end gap-[1.5rem] md:gap-[2.5rem] items-center">
            <div className="md:hidden cursor-pointer" onClick={() => setShowMenu((prev) => !prev)}>
                <MenuIcon showMenu={showMenu}/>
            </div>
            {showMenu && (
                <ul className="md:hidden absolute top-full left-0 w-full bg-white rounded-xl shadow-md flex flex-col gap-[1rem] py-[1rem] px-[1.5rem] z-50">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link to={link.to} onClick={() => setShowMenu(false)}>
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
            <ul className="hidden md:flex gap-[2.5rem]">
                {navLinks.map((link) => (
                    <li key={link.name}>
                        <NavLink to={link.to} className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                            {link.name}
                        </NavLink>
                    </li>
                ))}
                
            </ul>
            <div className="flex items-center gap-[1.5rem] md:gap-[2.5rem]">
                <Link to="/shop">
                    <span className="relative block">
                        <CartIcon/>
                        {!isLoading && totalCount > 0 && (
                            <span className="absolute -top-2 -right-2.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#68D017] text-white text-xs font-medium">
                                {totalCount}
                            </span>
                        )}
                    </span>
                </Link>

                <div className="flex items-center gap-[0.8rem]">
                    <img src={profile} alt="Profile" />
                    <BottomArrowIcon/>
                </div>
            </div>
        </nav>
    );
}
