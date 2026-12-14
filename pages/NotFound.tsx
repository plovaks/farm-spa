import { Link } from "react-router-dom"
export default function NotFound(){
    return(
         <div className="flex flex-col items-center justify-center py-20 text-center">
            <h1 className="text-6xl font-bold text-[#68D017]">404</h1>
            <p className="mt-4 text-xl text-[#9C9C9C]">Страница не найдена</p>
            <Link
                to="/"
                className="mt-6 rounded-lg bg-[#68D017] px-6 py-2.5 font-medium text-white"
            >
                To home page
            </Link>
        </div>
    )
}