

export default function ErrorComponent({tryAgain}: {tryAgain:() => void} ){
    return (
        <div className="flex flex-col items-center gap-[1rem] mt-[3rem]">
            <p className="text-xl text-red-600">Error loading products</p>
                <button
                    onClick={tryAgain}
                    className="bg-[#68D017] py-[1rem] px-[2rem] text-[#FFFFFF] font-bold rounded-lg cursor-pointer"
                >
                    Try again
                </button>
        </div>
    )
}