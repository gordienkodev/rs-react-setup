type WeatherResultsProps = {
  city: string;
  units: Units;
  current_condition: {
    temp_C: string;
    temp_F: string;
  }[];
};

type Units = 'metric' | 'imperial';

export const WeatherResults = ({ city, units, current_condition }: WeatherResultsProps) => {
  return (
    <>
      <h2>Weather Results</h2>
      <div>
        {city}:{' '}
        {units === 'metric'
          ? `${current_condition[0]?.temp_C}°C`
          : `${current_condition[0]?.temp_F}°F`}
      </div>
    </>
  );
};
