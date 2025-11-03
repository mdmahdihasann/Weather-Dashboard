import { useLocalStroge } from "../hooks";
import { FevouriteContext } from "../contexts";

const FavouriteProvider = ({ children }) => {
  const [favourites, setFavourites] = useLocalStroge("favourites", []);

  const addToFavourite = (latitude, longitude, location) => {
    setFavourites([
      ...favourites,
      {
        latitude: latitude,
        longitude: longitude,
        location: location,
      },
    ]);
  };

  const removeFavourite = (location) => {
    const restFavourite = favourites.filter((prv) => prv.location !== location);
    setFavourites(restFavourite);
  };

  return (
    <FevouriteContext.Provider
      value={{ favourites, addToFavourite, removeFavourite }}
    >
      {children}
    </FevouriteContext.Provider>
  );
};

export default FavouriteProvider;
