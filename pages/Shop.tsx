import { useSelector} from "react-redux"
import { RootState } from "../src/store/store"
import { Link } from "react-router-dom";

export default function Shop(){
    const products = useSelector((state:RootState) => state.cart);

    if (products.length === 0){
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
            <div className="grid grid-cols-3">
                {products.map((product) => (
                    <div 
                        key={product.id}
                        className="bg-[#F1F1F1]"
                    >
                        <img
                            src={product.images[0]}
                        />
                        <h2>{product.title}</h2>
                        <p>{product?.location?.country}</p>
                        <p>{product.description}</p>
                        <p>Price: {product.price}</p>
                        <p>Quantity: {product.quantity}</p>
                    </div>
                ))}
            </div>
        </>
    )
}