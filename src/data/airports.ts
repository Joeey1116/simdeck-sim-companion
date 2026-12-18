/** Major US airports (from the FamCharts v1 dataset, Dec 18 2026). */
export interface Airport { icao: string; iata: string; name: string; city: string; lat: number; lon: number }
export const AIRPORTS: Airport[] = [
  { icao: 'KJFK', iata: 'JFK', name: "John F. Kennedy Intl", city: "New York, NY", lat: 40.6413, lon: -73.7781 },
  { icao: 'KLGA', iata: 'LGA', name: "LaGuardia", city: "New York, NY", lat: 40.7769, lon: -73.8740 },
  { icao: 'KEWR', iata: 'EWR', name: "Newark Liberty Intl", city: "Newark, NJ", lat: 40.6895, lon: -74.1745 },
  { icao: 'KATL', iata: 'ATL', name: "Hartsfield\u2013Jackson Atlanta Intl", city: "Atlanta, GA", lat: 33.6407, lon: -84.4277 },
  { icao: 'KDFW', iata: 'DFW', name: "Dallas/Fort Worth Intl", city: "Dallas, TX", lat: 32.8998, lon: -97.0403 },
  { icao: 'KDEN', iata: 'DEN', name: "Denver Intl", city: "Denver, CO", lat: 39.8561, lon: -104.6737 },
  { icao: 'KORD', iata: 'ORD', name: "Chicago O'Hare Intl", city: "Chicago, IL", lat: 41.9742, lon: -87.9073 },
  { icao: 'KLAX', iata: 'LAX', name: "Los Angeles Intl", city: "Los Angeles, CA", lat: 33.9416, lon: -118.4085 },
  { icao: 'KCLT', iata: 'CLT', name: "Charlotte Douglas Intl", city: "Charlotte, NC", lat: 35.2144, lon: -80.9473 },
  { icao: 'KLAS', iata: 'LAS', name: "Harry Reid Intl", city: "Las Vegas, NV", lat: 36.0840, lon: -115.1537 },
  { icao: 'KPHX', iata: 'PHX', name: "Phoenix Sky Harbor Intl", city: "Phoenix, AZ", lat: 33.4373, lon: -112.0078 },
  { icao: 'KMIA', iata: 'MIA', name: "Miami Intl", city: "Miami, FL", lat: 25.7959, lon: -80.2870 },
  { icao: 'KSEA', iata: 'SEA', name: "Seattle\u2013Tacoma Intl", city: "Seattle, WA", lat: 47.4502, lon: -122.3088 },
  { icao: 'KIAH', iata: 'IAH', name: "George Bush Intercontinental", city: "Houston, TX", lat: 29.9902, lon: -95.3368 },
  { icao: 'KMCO', iata: 'MCO', name: "Orlando Intl", city: "Orlando, FL", lat: 28.5455, lon: -81.3081 },
  { icao: 'KSFO', iata: 'SFO', name: "San Francisco Intl", city: "San Francisco, CA", lat: 37.6213, lon: -122.3790 },
  { icao: 'KBOS', iata: 'BOS', name: "Boston Logan Intl", city: "Boston, MA", lat: 42.3656, lon: -71.0096 },
  { icao: 'KDTW', iata: 'DTW', name: "Detroit Metropolitan", city: "Detroit, MI", lat: 42.2162, lon: -83.3554 },
  { icao: 'KFLL', iata: 'FLL', name: "Fort Lauderdale Intl", city: "Fort Lauderdale, FL", lat: 26.0726, lon: -80.1527 },
  { icao: 'KMSP', iata: 'MSP', name: "Minneapolis\u2013St. Paul Intl", city: "Minneapolis, MN", lat: 44.8848, lon: -93.2223 },
  { icao: 'KBWI', iata: 'BWI', name: "Baltimore/Washington Intl", city: "Baltimore, MD", lat: 39.1774, lon: -76.6684 },
  { icao: 'KSLC', iata: 'SLC', name: "Salt Lake City Intl", city: "Salt Lake City, UT", lat: 40.7899, lon: -111.9791 },
  { icao: 'KDCA', iata: 'DCA', name: "Ronald Reagan Washington National", city: "Washington, DC", lat: 38.8512, lon: -77.0402 },
  { icao: 'KSAN', iata: 'SAN', name: "San Diego Intl", city: "San Diego, CA", lat: 32.7338, lon: -117.1933 },
  { icao: 'KTPA', iata: 'TPA', name: "Tampa Intl", city: "Tampa, FL", lat: 27.9755, lon: -82.5332 },
  { icao: 'KAUS', iata: 'AUS', name: "Austin\u2013Bergstrom Intl", city: "Austin, TX", lat: 30.1975, lon: -97.6664 },
  { icao: 'KBNA', iata: 'BNA', name: "Nashville Intl", city: "Nashville, TN", lat: 36.1263, lon: -86.6774 },
  { icao: 'KMDW', iata: 'MDW', name: "Chicago Midway Intl", city: "Chicago, IL", lat: 41.7868, lon: -87.7522 },
  { icao: 'KSTL', iata: 'STL', name: "St. Louis Lambert Intl", city: "St. Louis, MO", lat: 38.7487, lon: -90.3700 },
  { icao: 'KPDX', iata: 'PDX', name: "Portland Intl", city: "Portland, OR", lat: 45.5898, lon: -122.5951 },
  { icao: 'KHOU', iata: 'HOU', name: "William P. Hobby", city: "Houston, TX", lat: 29.6454, lon: -95.2789 },
  { icao: 'KDAL', iata: 'DAL', name: "Dallas Love Field", city: "Dallas, TX", lat: 32.8471, lon: -96.8518 },
  { icao: 'KMCI', iata: 'MCI', name: "Kansas City Intl", city: "Kansas City, MO", lat: 39.2976, lon: -94.7139 },
  { icao: 'KRDU', iata: 'RDU', name: "Raleigh\u2013Durham Intl", city: "Raleigh, NC", lat: 35.8801, lon: -78.7880 },
  { icao: 'KSMF', iata: 'SMF', name: "Sacramento Intl", city: "Sacramento, CA", lat: 38.6954, lon: -121.5908 },
  { icao: 'KSNA', iata: 'SNA', name: "John Wayne Airport", city: "Orange County, CA", lat: 33.6757, lon: -117.8682 },
  { icao: 'KSAT', iata: 'SAT', name: "San Antonio Intl", city: "San Antonio, TX", lat: 29.5337, lon: -98.4698 },
  { icao: 'KRSW', iata: 'RSW', name: "Southwest Florida Intl", city: "Fort Myers, FL", lat: 26.5362, lon: -81.7552 },
  { icao: 'KPBI', iata: 'PBI', name: "Palm Beach Intl", city: "West Palm Beach, FL", lat: 26.6832, lon: -80.0956 },
  { icao: 'KCLE', iata: 'CLE', name: "Cleveland Hopkins Intl", city: "Cleveland, OH", lat: 41.4117, lon: -81.8498 },
  { icao: 'KIND', iata: 'IND', name: "Indianapolis Intl", city: "Indianapolis, IN", lat: 39.7173, lon: -86.2944 },
  { icao: 'KPIT', iata: 'PIT', name: "Pittsburgh Intl", city: "Pittsburgh, PA", lat: 40.4915, lon: -80.2329 },
  { icao: 'KCMH', iata: 'CMH', name: "John Glenn Columbus Intl", city: "Columbus, OH", lat: 39.9980, lon: -82.8919 },
  { icao: 'KMKE', iata: 'MKE', name: "Milwaukee Mitchell Intl", city: "Milwaukee, WI", lat: 42.9472, lon: -87.8966 },
  { icao: 'KABQ', iata: 'ABQ', name: "Albuquerque Intl Sunport", city: "Albuquerque, NM", lat: 35.0402, lon: -106.6090 },
  { icao: 'KTUS', iata: 'TUS', name: "Tucson Intl", city: "Tucson, AZ", lat: 32.1161, lon: -110.9410 },
  { icao: 'KELP', iata: 'ELP', name: "El Paso Intl", city: "El Paso, TX", lat: 31.8072, lon: -106.3776 },
  { icao: 'KOKC', iata: 'OKC', name: "Will Rogers World", city: "Oklahoma City, OK", lat: 35.3931, lon: -97.6007 },
  { icao: 'KANC', iata: 'ANC', name: "Ted Stevens Anchorage Intl", city: "Anchorage, AK", lat: 61.1743, lon: -149.9962 },
  { icao: 'KSJC', iata: 'SJC', name: "San Jos\u00e9 Intl", city: "San Jose, CA", lat: 37.3639, lon: -121.9289 },
  { icao: 'KOAK', iata: 'OAK', name: "Oakland Intl", city: "Oakland, CA", lat: 37.7126, lon: -122.2197 },
  { icao: 'KMSY', iata: 'MSY', name: "Louis Armstrong New Orleans Intl", city: "New Orleans, LA", lat: 29.9934, lon: -90.2580 },
  { icao: 'KMEM', iata: 'MEM', name: "Memphis Intl", city: "Memphis, TN", lat: 35.0424, lon: -89.9767 },
];

export function searchAirports(q: string, limit = 8): Airport[] {
  const s = q.trim().toUpperCase();
  if (!s) return AIRPORTS.slice(0, limit);
  return AIRPORTS.filter(
    (a) =>
      a.icao.includes(s) ||
      a.iata.includes(s) ||
      a.name.toUpperCase().includes(s) ||
      a.city.toUpperCase().includes(s),
  ).slice(0, limit);
}
export function airportByIcao(icao: string): Airport | undefined {
  return AIRPORTS.find((a) => a.icao === icao.trim().toUpperCase());
}
