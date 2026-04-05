import { useState, useEffect } from 'react';
import { fetchweather } from '../api/weather';


function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}


export function WeatherApp() {
   const [city, setCity] = useState('')
    const [weather, setWeather] = useState<{city: string; temperature: number} | null>(null);


const [loading, setLoading] = useState(false);

const debouncedCity = useDebounce(city, 500);

useEffect(() => {
  if (!debouncedCity) {
    seterror("Kota tidak boleh kosong");
    setWeather(null);
    return;
  }

  setLoading(true);
  seterror("");

  fetchweather(debouncedCity)
    .then((data) => {
      setWeather(data);
    })
    .catch(() => {
      seterror("Gagal mengambil data");
      setWeather(null);
    })
    .finally(() => {
      setLoading(false);
    });
}, [debouncedCity]);


const handlerOnChange =(e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value);
    seterror("");
}


const [error, seterror] = useState("");


return <>
   <h1>weather app</h1>
   <input type="text"
    placeholder="enter city" 
    value={city}
    onChange={handlerOnChange}/>

    {error && <p style={{color: 'red'}}>{error}</p>}
    {loading && <p>Loading...</p>}
    {weather && (
      <p>
        {weather.city}: {weather.temperature}°C
      </p>
    )}
    
</>

}