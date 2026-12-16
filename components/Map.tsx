export default function Map({points, mapUrl} : {points:string, mapUrl:string}) {
    return (
        <div className="w-full h-full">
            {points ? (
                <img src={mapUrl} alt="Map" className="rounded-2xl w-full h-full object-cover" />
            ) : (
                <p className="text-gray-500">No coordinates</p>
            )}
        </div>
    )
}