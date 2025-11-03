import { useContext } from "react";
import { WeatherContext } from "../../contexts";
import PinImage from "../../assets/pin.svg";
import CloudIcon from "../../assets/cloud.svg"
import HazeIcon from "../../assets/haze.svg"
import RainyIcon from "../../assets/rainy.svg"
import SunIcon from "../../assets/sun.svg"
import ThunderIcon from "../../assets/thunder.svg"
import DrizzleIcon from "../../assets/Drizzle.svg"
import getDateTimeFormate from "../../utils/date-utils";



const WeatherHeadline = () => {
  const { weatherData } = useContext(WeatherContext);
  const { location, climate, temperature, time } = weatherData;

  function getClimate(climate) {
    switch(climate){
      case "Rain":
        return RainyIcon;
      case "Clouds":
        return CloudIcon;
      case "Haze":
        return HazeIcon;
      case "Thunder":
        return ThunderIcon;
      case "Drizzle":
        return DrizzleIcon;
      default:
        return SunIcon
    }
  } 
  return (
    <div>
      <div class="max-md:flex items-center justify-between md:-mt-10">
        <img src={getClimate(climate)} alt="cloud" />
        <div class="max-md:flex items-center max-md:space-x-4">
          <h1 class="text-[60px] lg:text-[80px] xl:text-[100px] leading-none md:mb-4">
            {Math.round(temperature)}°
          </h1>
          <div class="flex items-center space-x-4 md:mb-4">
            <img src={PinImage} />
            <h2 class="text-[30px] lg:text-[50px]">{location}</h2>
          </div>
        </div>
      </div>
      <p class="text-sm lg:text-lg">{getDateTimeFormate(time, "time", false)}, {getDateTimeFormate(time, "date", false)}</p>
    </div>
  );
};

export default WeatherHeadline;
