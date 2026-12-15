import SearchIcon from './icons/SearchIcon';
import { useRef } from 'react';

export default function Search({onSearch}:{onSearch: (value: string) => void}) {
    const inputRef= useRef<HTMLInputElement>(null);
    const handleSearchClick = () => {
        const value = (inputRef.current?.value ?? '').trim().slice(0, 50);
        onSearch(value);
    }
    
    return (
        <div className="flex items-center justify-between gap-2 w-full bg-[#EAEAEA] p-[0.6rem] rounded-3xl">
            <div className="flex flex-1 items-center gap-[0.8rem] p-[0.6rem] font-sans text-[#000000] font-normal">
                <SearchIcon />
                <input
                    type="text"
                    ref={inputRef}
                    placeholder="Search by city, country, title"
                    className="w-full bg-transparent outline-none "
                    maxLength={50}
                />
            </div>
            <button
                className="bg-[#68D017] rounded-2xl px-[1.2rem] md:px-[2.5rem] py-[1rem] text-[#FFFFFF] cursor-pointer"
                onClick={handleSearchClick}
            >
                Search
            </button>
        </div>
    )
}