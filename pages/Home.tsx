
import { useGetGroceriesQuery } from "../src/store/productsApi"
import Loading from '../components/Loading';
import ErrorComponent from '../components/ErrorComponent'
import placeholder from "../src/assets/placeholder.png"
import { Link } from "react-router-dom";

export default function Home(){
    const {data: products, isLoading, isError, refetch} = useGetGroceriesQuery({limit:3});

    return(
        <div className="bg-[#F0FEE2]">
            <div className="mx-auto flex flex-col justify-center items-center max-w-[67rem] gap-[5rem] text-center px-4">
                <h1 className="font-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#353640]">Rent your own field, invest in farming, and grow your own vegetables</h1>
                {!isLoading && !isError && (
                    <Link to="/locations">
                        <button className="bg-[#68D017] py-[1rem] px-[2rem] text-[#FFFFFF] font-bold rounded-lg cursor-pointer transition-all duration-200 hover:scale-105">Let’s start</button>
            
                    </Link>
                )}
            </div>
            <div >
                {isLoading && (
                   <Loading/>
                )}

                {isError && (
                    <ErrorComponent tryAgain={refetch}/>
                )}
                <div className="flex flex-col md:flex-row items-center gap-[1.5rem] md:gap-[2.8rem] justify-center px-4 mt-[3rem] md:mt-[9rem]">
                    {products?.map(product => (
                        <div 
                            key={product.id}
                            className="relative rounded-2xl overflow-hidden h-[23rem] bg-green-200 w-full max-w-[22rem] md:w-auto md:max-w-none cursor-pointer hover:shadow-2xl"
                        >
                            <img 
                                src={ product.images[0] ?? placeholder}
                                alt={product.title}
                                className="object-cover w-full h-full"

                            />
                            <p 
                                className="absolute bottom-4 left-4 right-4 py-[1rem] px-[0.5rem] bg-[#FFFFFF] rounded-lg"
                            >
                                {product.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            
        </div>
    )
}