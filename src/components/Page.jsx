import Header from "./header/Header";
import WeatherBoard from "./weather/WeatherBoard";
import ClearSkyImg from "../assets/backgrounds/clear-sky.jpg";
import FewCloudsImg from "../assets/backgrounds/few-clouds.jpg";
import MistImg from "../assets/backgrounds/mist.jpeg";
import RainDayImg from "../assets/backgrounds/rainy-day.jpg";
import ScatteredCloudsImg from "../assets/backgrounds/scattered-clouds.jpg";
import ShowerRainImg from "../assets/backgrounds/shower-rain.jpg";
import SnowImg from "../assets/backgrounds/snow.jpg";
import SunnyImg from "../assets/backgrounds/sunny.jpg";
import ThunderstormImg from "../assets/backgrounds/thunderstorm.jpg";
import WinterImg from "../assets/backgrounds/winter.jpg";
import { useContext } from "react";
import { WeatherContext } from "../contexts";

const Page = () => {
  const { weatherData, loading } = useContext(WeatherContext);
  const { climate } = weatherData;

  function getClimateImg(climate) {
    switch (climate) {
      case "Rain":
        return RainDayImg;
      case "Clouds":
        return ScatteredCloudsImg;
      case "Clear":
        return ClearSkyImg;
      case "Snow":
        return SnowImg;
      case "Thunder":
        return ThunderstormImg;
      case "Fog":
        return WinterImg;
      case "Haze":
        return FewCloudsImg;
      case "Mist":
        return MistImg;
      default:
        return ClearSkyImg;
    }
  }
  return (
    <>
      {loading.state ? (
        <div className="flex justify-center items-center h-screen">
          <p>{loading.message}</p>
        </div>
      ) : (
        <div
          className="grid place-items-center h-screen"
          style={{
            backgroundImage: `url(${getClimateImg(climate)})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Header />
          <main>
            <section class="">
              <WeatherBoard />
            </section>
          </main>
        </div>
      )}
    </>
  );
};

export default Page;
