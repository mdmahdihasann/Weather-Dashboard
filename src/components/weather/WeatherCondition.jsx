import TempMaxImg from "../../assets/icons/temp-max.svg";
import TempMinImg from "../../assets/icons/temp-min.svg";
import HumidityImg from "../../assets/icons/humidity.svg";
import CloudImg from "../../assets/icons/cloud.svg";
import WindImg from "../../assets/icons/wind.svg";

import { useContext } from "react";
import { WeatherContext } from "../../contexts";

const WeatherCondition = () => {
  const {weatherData} = useContext(WeatherContext);
  const {maxTemperature, minTemperature, humidity, cloudPercentage, wind, climate} = weatherData;
  return (
    <div>
      <p class="text-sm lg:text-lg font-bold uppercase mb-8">
        The Climate is <u>{climate}</u>
      </p>
      <ul class="space-y-6 lg:space-y-6">
        <li class="text-sm lg:text-lg flex items-center justify-between space-x-4">
          <span>Temp max</span>
          <div class="inline-flex space-x-4">
            <p>{Math.round(maxTemperature)}°</p>
            <img src={TempMaxImg} alt="temp-max" />
          </div>
        </li>
        <li class="text-sm lg:text-lg flex items-center justify-between space-x-4">
          <span>Temp min</span>
          <div class="inline-flex space-x-4">
            <p>{Math.round(minTemperature)}°</p>
            <img src={TempMinImg} alt="temp-min" />
          </div>
        </li>
        <li class="text-sm lg:text-lg flex items-center justify-between space-x-4">
          <span>Humadity</span>
          <div class="inline-flex space-x-4">
            <p>{humidity}%</p>
            <img src={HumidityImg} alt="humidity" />
          </div>
        </li>
        <li class="text-sm lg:text-lg flex items-center justify-between space-x-4">
          <span>Cloudy</span>
          <div class="inline-flex space-x-4">
            <p>{cloudPercentage}%</p>
            <img src={CloudImg} alt="cloudy" />
          </div>
        </li>
        <li class="text-sm lg:text-lg flex items-center justify-between space-x-4">
          <span>Wind</span>
          <div class="inline-flex space-x-4">
            <p>{wind}km/h</p>
            <img src={WindImg} alt="wind" />
          </div>
        </li>
      </ul>
    </div>
  );
};

export default WeatherCondition;
