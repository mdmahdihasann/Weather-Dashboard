import { useEffect, useState, useContext } from "react";
import HeartIcon from "../../assets/heart.svg";
import RedHeartIcon from "../../assets/heart-red.svg";

import { FevouriteContext, WeatherContext } from "../../contexts";

function AddToFavourite() {
  
  const {favourites, addToFavourite, removeFavourite} =useContext(FevouriteContext);
  const {weatherData} = useContext(WeatherContext);
  const [isFavourite, setIsFavourite] = useState(false);
  const {latitude, longitude, location} = weatherData;

  useEffect(()=>{
        const found = favourites.find((prv)=> prv.location === location);
        setIsFavourite(found)
  },[favourites, location])

  function handleFavourite(){
    const found = favourites.find((prv)=> prv.location === location);
    if(!found){
      addToFavourite(longitude, latitude, location);
    }else{
      removeFavourite(location)
    }
    setIsFavourite(!isFavourite)
  }
  return (
    <div className="md:col-span-2">
      <div className="flex items-center justify-end space-x-6">
        <button className="text-sm md:text-base inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#C5C5C54D]"
        onClick={handleFavourite}
        >
          <span>Add to Favourite</span>
          <img src={isFavourite ? RedHeartIcon : HeartIcon} alt="Heart" />
        </button>
      </div>
    </div>
  );
}

export default AddToFavourite;
