import Image from "next/image";

type WeatherCardProps = {
  city: string;
  temp: number;
  condition: string;
  icon: string;
};

export default function WeatherCard({
  city,
  temp,
  condition,
  icon,
}: WeatherCardProps) {
  return (
    <div className="bg-amber-300 backdrop-blur-md rounded-2xl shadow-lg p-6 w-80 text-center">
      <h2 className="text-xl font-semibold text-gray-800">{city}</h2>
      <p className="text-4xl font-bold text-blue-600">{temp}°C</p>
      <p className="text-gray-600 capitalize">{condition}</p>
      <div className="mt-4">
        <Image
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={condition}
          width={100} // wajib
          height={100} // wajib
          className="mx-auto mt-4"
        />
      </div>
    </div>
  );
}
