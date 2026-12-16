export default function MenuIcon({showMenu}: {showMenu:boolean}) {
    return (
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
    )
}