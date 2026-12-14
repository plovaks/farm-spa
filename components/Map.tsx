export default function Map({points, mapUrl} : {points:string, mapUrl:string}) {
    return (
        <div className="w-full lg:w-auto lg:shrink-0">
            {points ? (
                <img src={mapUrl} alt="Map" className="rounded-2xl w-full max-w-[450px] h-auto mx-auto" />
            ) : (
                <p className="text-gray-500">No coordinates</p>
            )}
        </div>
    )
}