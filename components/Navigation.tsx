import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../src/store/store";
import profile from "../src/assets/profile.png";
import { useGetGroceriesQuery } from "../src/store/productsApi";
import { useState } from "react";

export default function Navigation() {
    const cartItems = useSelector((state: RootState) => state.cart);
    const [showMenu, setShowMenu] = useState<boolean>(false);
    const totalCount = cartItems.length;
    const { isLoading } = useGetGroceriesQuery();

    return (
        <nav className="relative py-[2rem] flex justify-between md:justify-end gap-[1.5rem] md:gap-[2.5rem] items-center">
            <div className="md:hidden cursor-pointer" onClick={() => setShowMenu((prev) => !prev)}>
                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24">
                    <path
                        fill="none"
                        stroke="#68d017"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d={showMenu ? "M6 6l12 12M6 18L18 6" : "M5 5h14M5 12h14M5 19h14"}
                    />
                </svg>
            </div>
            {showMenu && (
                <ul className="md:hidden absolute top-full left-0 w-full bg-white rounded-xl shadow-md flex flex-col gap-[1rem] py-[1rem] px-[1.5rem] z-50">
                    <li><Link to="/" onClick={() => setShowMenu(false)}>Home</Link></li>
                    <li><Link to="/locations" onClick={() => setShowMenu(false)}>Locations</Link></li>
                    <li><Link to="/contacts" onClick={() => setShowMenu(false)}>Contacts</Link></li>
                    <li><Link to="/shop" onClick={() => setShowMenu(false)}>Shop</Link></li>
                    <li><Link to="/wallet" onClick={() => setShowMenu(false)}>Wallet</Link></li>
                </ul>
            )}
            <ul className="hidden md:flex gap-[2.5rem]">
                <li>
                    <NavLink to="/" className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/locations" className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                        Locations
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contacts" className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                        Contacts
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/shop" className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                        Shop
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/wallet" className={({ isActive }) => (isActive ? "underline underline-offset-8 decoration-[#68D017]" : "opacity-50")}>
                        Wallet
                    </NavLink>
                </li>
            </ul>
            <div className="flex items-center gap-[1.5rem] md:gap-[2.5rem]">
                <Link to="/shop">
                    <span className="relative block">
                        <svg xmlns="http://w3.org" width="22" height="23" viewBox="0 0 22 23" fill="none">
                            <path d="M14.2 7.6V4.6C14.2 2.61178 12.5882 1 10.6 1C8.61177 1 7 2.61177 7 4.6V7.6M3.32727 21.4H17.8727C19.158 21.4 20.2 20.3774 20.2 19.116L18.7091 6.99997C18.7091 5.73854 17.6671 4.71595 16.3818 4.71595H4.52727C3.24196 4.71595 2.2 5.73854 2.2 6.99997L1 19.116C1 20.3774 2.04196 21.4 3.32727 21.4Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" stroke="black" />
                        </svg>
                        {!isLoading && totalCount > 0 && (
                            <span className="absolute -top-2 -right-2.5 flex items-center justify-center w-5 h-5 rounded-full bg-[#68D017] text-white text-xs font-medium">
                                {totalCount}
                            </span>
                        )}
                    </span>
                </Link>

                <div className="flex items-center gap-[0.8rem]">
                    <img src={profile} alt="Profile" />
                    <svg xmlns="http://w3.org" width="14" height="8" viewBox="0 0 14 8" fill="none">
                        <path d="M9.12018 6.2958L13.7102 1.7058C13.8964 1.51844 14.001 1.26498 14.001 1.0008C14.001 0.736612 13.8964 0.483161 13.7102 0.295798C13.6172 0.20207 13.5066 0.127676 13.3848 0.0769071C13.2629 0.0261384 13.1322 -3.79756e-08 13.0002 -4.3746e-08C12.8682 -4.95165e-08 12.7375 0.0261384 12.6156 0.0769071C12.4937 0.127676 12.3831 0.20207 12.2902 0.295798L7.71018 4.8958C7.61722 4.98953 7.50662 5.06392 7.38476 5.11469C7.2629 5.16546 7.13219 5.1916 7.00018 5.1916C6.86817 5.1916 6.73747 5.16546 6.61561 5.11469C6.49375 5.06392 6.38315 4.98953 6.29018 4.8958L1.71018 0.295798C1.5232 0.107494 1.26908 0.00117936 1.00372 0.000241665C0.738355 -0.000696028 0.483486 0.103821 0.295182 0.290799C0.106879 0.477776 0.000562636 0.731898 -0.000374838 0.997262C-0.00131231 1.26263 0.103206 1.51749 0.290183 1.7058L4.88018 6.2958C5.44268 6.8576 6.20518 7.17316 7.00018 7.17316C7.79519 7.17316 8.55768 6.8576 9.12018 6.2958V6.2958Z" fill="black" />
                    </svg>
                </div>
            </div>
        </nav>
    );
}
