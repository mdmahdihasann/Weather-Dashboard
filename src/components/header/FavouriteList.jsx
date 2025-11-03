import { useContext } from "react";
import { FevouriteContext, LocationContext } from "../../contexts";
import {getLocationName} from "../../data/location-data"
const FavouriteList = () => {
  const { favourites } = useContext(FevouriteContext);
  const { setSelectedLocation } = useContext(LocationContext);
  function handleClick(fev){
    const data = getLocationName(fev.location);
    setSelectedLocation(data)
    
  }
  return (
    <div className="max-w-xs py-4 bg-white rounded-md border-gray-500 absolute right-0 top-16 text-black shadow-lg ">
      <h3 className="text-lg font-bold px-4">Favourite Locations</h3>
      <ul className="space-y-2 mt-4 *:py-2 *:px-4 *:cursor-pointer">
        {favourites.length > 0 ? (
          favourites.map((fev) => (
            <li key={fev.location} className="hover:bg-gray-200">
              <a onClick={() => handleClick(fev)}>{fev.location}</a>
            </li>
          ))
        ) : (
          <span>location Not Found</span>
        )}
      </ul>
    </div>
  );
};

export default FavouriteList;
