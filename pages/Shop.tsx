import { useState } from "react";
import type { TitleSortOrder, DateFilter } from "../types";
import { useCartItems } from "../src/hooks/useCartItems";
import { Link } from "react-router-dom";

export default function Shop(){
    const [showMap, setShowMap] = useState<boolean>(false);
    const [isError, setIsError] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const { items, isEmpty, sortType, setSortType, filterType, setFilterType } = useCartItems();
    const points = items.filter((item) => item.location).map((item) => `${item.location!.lng},${item.location!.lat},pm2gnm`).join("~");
    const mapUrl = `https://static-maps.yandex.ru/v1?lang=ru_RU&pt=${points}&apikey=${process.env.YANDEX_API_KEY}`;

     if (isError) {
        return (
            <div className="flex flex-col items-center justify-center gap-[1rem] my-[5rem] text-center">
                <p className="text-xl text-red-600">Failed to load products</p>
                <button
                    onClick={() => {
                        setIsError(false);
                        setIsLoading(true);
                    }}
                    className="bg-[#68D017] py-[0.8rem] px-[2rem] text-[#FFFFFF] font-bold rounded-lg cursor-pointer"
                >
                    Try again
                </button>
            </div>
        );
    }
    if (isEmpty){
        return (
            <div className="flex flex-col  gap-[2rem] text-center my-[2rem]">
                <h1 className="font-serif text-[2rem]">Cart is empty</h1>
                <Link to="/locations">
                    <button className="bg-[#68D017] p-[0.8rem] rounded-xl text-[#FFFFFF] cursor-pointer">Go to products page</button>
                </Link>
            </div>
        )
        
    }
    return (
       <>
            {isLoading && (
                <p className="text-center text-2xl text-[#353640] my-[5rem]">
                    Loading products...
                </p>
            )}

            <div className={isLoading ? "hidden" : ""}>
                <div className="flex flex-wrap justify-center md:justify-end items-center gap-[1rem] md:gap-[2rem] py-[1rem] md:py-[2rem] my-[1rem]">
                <div>
                    <label>
                        Sort by
                        <select
                            id="sort"
                            className="font-medium"
                            value={sortType}
                            onChange={(e) => setSortType(e.target.value as TitleSortOrder)}
                        >
                            <option value="all">All</option>
                            <option value="asc">Ascending order</option>
                            <option value="desc">Descending order</option>
                        </select>
                    </label>
                </div>

                <div>
                    <label>
                        <p className="flex gap-[1rem] items-center border p-[10px] rounded-xl">
                            Filter
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
                                <path d="M10.9298 22.7495C10.4498 22.7495 9.96985 22.6296 9.52985 22.3896C8.63985 21.8896 8.1098 20.9995 8.1098 19.9895V14.6396C8.1098 14.1296 7.77979 13.3795 7.46979 12.9895L3.6698 8.99954C3.0398 8.36954 2.5498 7.26953 2.5498 6.45953V4.13956C2.5498 2.52956 3.76982 1.26953 5.31982 1.26953H18.6598C20.1898 1.26953 21.4298 2.50955 21.4298 4.03955V6.25955C21.4298 7.30955 20.7998 8.51953 20.1998 9.10953C19.9098 9.39953 19.4298 9.39953 19.1398 9.10953C18.8498 8.81953 18.8498 8.33953 19.1398 8.04953C19.5098 7.67953 19.9298 6.84955 19.9298 6.25955V4.03955C19.9298 3.33955 19.3598 2.76953 18.6598 2.76953H5.31982C4.60982 2.76953 4.0498 3.36956 4.0498 4.13956V6.45953C4.0498 6.82953 4.34981 7.55955 4.73981 7.94955L8.58984 11.9995C9.09984 12.6295 9.59979 13.6896 9.59979 14.6396V19.9895C9.59979 20.6495 10.0498 20.9695 10.2498 21.0795C10.6798 21.3195 11.1898 21.3095 11.5898 21.0695L12.9898 20.1696C13.3398 19.9496 13.7998 20.0495 14.0298 20.3995C14.2498 20.7495 14.1498 21.2095 13.8098 21.4395L12.3998 22.3495C11.9498 22.6095 11.4398 22.7495 10.9298 22.7495Z" fill="black" />
                                <path d="M13.6907 18.8898C13.3107 18.8898 12.9507 18.7497 12.6907 18.4897C12.3807 18.1797 12.2407 17.7297 12.3107 17.2597L12.5007 15.9097C12.5507 15.5597 12.7607 15.1497 13.0107 14.8997L16.5506 11.3597C17.0306 10.8797 17.5007 10.6297 18.0107 10.5797C18.6307 10.5197 19.2507 10.7797 19.8307 11.3597C20.4107 11.9397 20.6706 12.5497 20.6106 13.1797C20.5606 13.6797 20.3007 14.1598 19.8307 14.6398L16.2906 18.1797C16.0406 18.4297 15.6207 18.6397 15.2707 18.6897L13.9206 18.8797C13.8406 18.8897 13.7707 18.8898 13.6907 18.8898ZM18.1807 12.0597C18.1707 12.0597 18.1607 12.0597 18.1507 12.0597C18.0107 12.0697 17.8206 12.1897 17.6106 12.4097L14.0707 15.9498C14.0407 15.9798 13.9907 16.0797 13.9907 16.1197L13.8107 17.3697L15.0607 17.1897C15.1007 17.1797 15.2006 17.1297 15.2306 17.0997L18.7707 13.5597C18.9807 13.3497 19.1107 13.1597 19.1207 13.0197C19.1407 12.8197 18.9407 12.5797 18.7707 12.4097C18.6107 12.2497 18.3807 12.0597 18.1807 12.0597Z" fill="black" />
                                <path d="M18.7897 15.3603C18.7197 15.3603 18.6498 15.3503 18.5898 15.3303C17.2698 14.9603 16.2197 13.9103 15.8497 12.5903C15.7397 12.1903 15.9697 11.7803 16.3697 11.6603C16.7697 11.5503 17.1797 11.7803 17.2897 12.1803C17.5197 13.0003 18.1697 13.6503 18.9897 13.8803C19.3897 13.9903 19.6198 14.4103 19.5098 14.8103C19.4198 15.1503 19.1197 15.3603 18.7897 15.3603Z" fill="black" />
                            </svg>
                            <select
                                id="filter"
                                className="font-medium"
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value as DateFilter)}
                            >
                                <option value="all">All</option>
                                <option value="new">New</option>
                                <option value="old">Old</option>
                            </select>
                        </p>
                    </label>
                </div>

                <button
                    className="flex items-center gap-[0.8rem] text-white bg-[#68D017] rounded-xl py-[0.8rem] px-[2rem] cursor-pointer"
                    onClick={() => setShowMap((prev) => !prev)}
                >
                    <svg xmlns="http://w3.org" width="18" height="22" viewBox="0 0 18 22" fill="none">
                        <path d="M16.0261 8.51304C16.0261 13.5217 8.51304 20.2 8.51304 20.2C8.51304 20.2 1 13.5217 1 8.51304C1 4.3637 4.3637 1 8.51304 1C12.6624 1 16.0261 4.3637 16.0261 8.51304ZM10.9134 8.20015C10.9134 9.52563 9.83883 10.6002 8.51335 10.6002C7.18787 10.6002 6.11335 9.52563 6.11335 8.20015C6.11335 6.87467 7.18787 5.80015 8.51335 5.80015C9.83883 5.80015 10.9134 6.87467 10.9134 8.20015Z" strokeWidth="2" stroke="white" />
                    </svg>
                    {showMap ? "Hide map" : "Map"}
                </button>
                 </div>
                <div className={showMap ? "flex flex-col lg:flex-row gap-[2rem] lg:gap-[6rem] justify-between items-start" : ""}>
                    <div
                        className={
                            showMap
                                ? "flex flex-col gap-[1.5rem] max-h-[30rem] overflow-y-auto px-[0.5rem] w-full lg:w-[35rem] lg:shrink-0"
                                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem] md:gap-[2rem]"
                        }
                    >
                        {items.map((product) => (
                            <div key={product.id} className="bg-[#F1F1F1] rounded-2xl">
                                <img
                                    src={product.images[0]}
                                    className="w-[12rem] sm:w-[15rem] mx-auto block"
                                    onLoad={() => setIsLoading(false)}
                                    onError={() => {
                                        setIsLoading(false);
                                        setIsError(true);
                                    }}
                                />
                                <div className="p-[1rem] md:p-[1.8rem] flex flex-col gap-[0.8rem]">
                                    <h2 className="font-medium text-[1.5rem]">{product.title}</h2>
                                    <p>{product?.location?.country}</p>
                                    <p>{product.description}</p>
                                    <p>Price: {product.price} $</p>
                                    <p>Quantity: {product.quantity}</p>
                                    <div className="flex flex-wrap mt-[0.8rem] gap-[0.8rem]">
                                        <button className="cursor-pointer bg-transparent font-medium border-2 rounded-xl border-[#68D017] py-[0.8rem] px-[2rem]">
                                            Invest
                                        </button>
                                        <button className="cursor-pointer text-[#68D017] bg-transparent border-none font-medium py-[1rem] px-[2rem]">
                                            Reserve
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    
                    {showMap && (
                        <div className="w-full lg:w-auto lg:shrink-0">
                            {points ? (
                                <img src={mapUrl} alt="Map" className="rounded-2xl w-full max-w-[450px] h-auto mx-auto" />
                            ) : (
                                <p className="text-gray-500">No coordinates</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
            
        </>
    )
}

