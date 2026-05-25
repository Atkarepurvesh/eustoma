export interface ShippingRate {
  kg5: number;
  kg10: number;
  kg20: number;
  kg25: number;
}

export interface ShippingZone {
  zone: number;
  label: string;
  rates: ShippingRate;
}

export const SHIPPING_ZONES: ShippingZone[] = [
  { zone: 1, label: "South Asia", rates: { kg5: 22, kg10: 38, kg20: 68, kg25: 82 } },
  { zone: 2, label: "Southeast Asia", rates: { kg5: 42, kg10: 72, kg20: 125, kg25: 148 } },
  { zone: 3, label: "Middle East & Gulf", rates: { kg5: 48, kg10: 85, kg20: 148, kg25: 178 } },
  { zone: 4, label: "East Asia", rates: { kg5: 58, kg10: 102, kg20: 178, kg25: 212 } },
  { zone: 5, label: "Central Asia & Caucasus", rates: { kg5: 65, kg10: 115, kg20: 198, kg25: 238 } },
  { zone: 6, label: "North Africa", rates: { kg5: 68, kg10: 118, kg20: 205, kg25: 245 } },
  { zone: 7, label: "West Africa", rates: { kg5: 72, kg10: 125, kg20: 218, kg25: 260 } },
  { zone: 8, label: "East Africa", rates: { kg5: 70, kg10: 122, kg20: 212, kg25: 252 } },
  { zone: 9, label: "Central & Southern Africa", rates: { kg5: 78, kg10: 135, kg20: 235, kg25: 280 } },
  { zone: 10, label: "Western Europe", rates: { kg5: 82, kg10: 142, kg20: 248, kg25: 295 } },
  { zone: 11, label: "Eastern Europe", rates: { kg5: 78, kg10: 138, kg20: 240, kg25: 285 } },
  { zone: 12, label: "North America", rates: { kg5: 92, kg10: 162, kg20: 282, kg25: 335 } },
  { zone: 13, label: "Latin America & Caribbean", rates: { kg5: 98, kg10: 172, kg20: 298, kg25: 355 } },
  { zone: 14, label: "Oceania & Pacific", rates: { kg5: 88, kg10: 155, kg20: 270, kg25: 320 } },
];

export interface CountryShipping {
  name: string;
  code: string;
  flag: string;
  zone: number;
}

export const COUNTRIES: CountryShipping[] = [
  // Zone 1 — South Asia
  { name: "Afghanistan", code: "AF", flag: "🇦🇫", zone: 1 },
  { name: "Bangladesh", code: "BD", flag: "🇧🇩", zone: 1 },
  { name: "Bhutan", code: "BT", flag: "🇧🇹", zone: 1 },
  { name: "Maldives", code: "MV", flag: "🇲🇻", zone: 1 },
  { name: "Nepal", code: "NP", flag: "🇳🇵", zone: 1 },
  { name: "Pakistan", code: "PK", flag: "🇵🇰", zone: 1 },
  { name: "Sri Lanka", code: "LK", flag: "🇱🇰", zone: 1 },

  // Zone 2 — Southeast Asia
  { name: "Brunei", code: "BN", flag: "🇧🇳", zone: 2 },
  { name: "Cambodia", code: "KH", flag: "🇰🇭", zone: 2 },
  { name: "Indonesia", code: "ID", flag: "🇮🇩", zone: 2 },
  { name: "Laos", code: "LA", flag: "🇱🇦", zone: 2 },
  { name: "Malaysia", code: "MY", flag: "🇲🇾", zone: 2 },
  { name: "Myanmar", code: "MM", flag: "🇲🇲", zone: 2 },
  { name: "Philippines", code: "PH", flag: "🇵🇭", zone: 2 },
  { name: "Singapore", code: "SG", flag: "🇸🇬", zone: 2 },
  { name: "Thailand", code: "TH", flag: "🇹🇭", zone: 2 },
  { name: "Timor-Leste", code: "TL", flag: "🇹🇱", zone: 2 },
  { name: "Vietnam", code: "VN", flag: "🇻🇳", zone: 2 },

  // Zone 3 — Middle East & Gulf
  { name: "Bahrain", code: "BH", flag: "🇧🇭", zone: 3 },
  { name: "Egypt", code: "EG", flag: "🇪🇬", zone: 3 },
  { name: "Iran", code: "IR", flag: "🇮🇷", zone: 3 },
  { name: "Iraq", code: "IQ", flag: "🇮🇶", zone: 3 },
  { name: "Israel", code: "IL", flag: "🇮🇱", zone: 3 },
  { name: "Jordan", code: "JO", flag: "🇯🇴", zone: 3 },
  { name: "Kuwait", code: "KW", flag: "🇰🇼", zone: 3 },
  { name: "Lebanon", code: "LB", flag: "🇱🇧", zone: 3 },
  { name: "Oman", code: "OM", flag: "🇴🇲", zone: 3 },
  { name: "Palestine", code: "PS", flag: "🇵🇸", zone: 3 },
  { name: "Qatar", code: "QA", flag: "🇶🇦", zone: 3 },
  { name: "Saudi Arabia", code: "SA", flag: "🇸🇦", zone: 3 },
  { name: "Syria", code: "SY", flag: "🇸🇾", zone: 3 },
  { name: "Turkey", code: "TR", flag: "🇹🇷", zone: 3 },
  { name: "United Arab Emirates", code: "AE", flag: "🇦🇪", zone: 3 },
  { name: "Yemen", code: "YE", flag: "🇾🇪", zone: 3 },

  // Zone 4 — East Asia
  { name: "China", code: "CN", flag: "🇨🇳", zone: 4 },
  { name: "Hong Kong", code: "HK", flag: "🇭🇰", zone: 4 },
  { name: "Japan", code: "JP", flag: "🇯🇵", zone: 4 },
  { name: "Macau", code: "MO", flag: "🇲🇴", zone: 4 },
  { name: "Mongolia", code: "MN", flag: "🇲🇳", zone: 4 },
  { name: "North Korea", code: "KP", flag: "🇰🇵", zone: 4 },
  { name: "South Korea", code: "KR", flag: "🇰🇷", zone: 4 },
  { name: "Taiwan", code: "TW", flag: "🇹🇼", zone: 4 },

  // Zone 5 — Central Asia & Caucasus
  { name: "Armenia", code: "AM", flag: "🇦🇲", zone: 5 },
  { name: "Azerbaijan", code: "AZ", flag: "🇦🇿", zone: 5 },
  { name: "Georgia", code: "GE", flag: "🇬🇪", zone: 5 },
  { name: "Kazakhstan", code: "KZ", flag: "🇰🇿", zone: 5 },
  { name: "Kyrgyzstan", code: "KG", flag: "🇰🇬", zone: 5 },
  { name: "Tajikistan", code: "TJ", flag: "🇹🇯", zone: 5 },
  { name: "Turkmenistan", code: "TM", flag: "🇹🇲", zone: 5 },
  { name: "Uzbekistan", code: "UZ", flag: "🇺🇿", zone: 5 },

  // Zone 6 — North Africa
  { name: "Algeria", code: "DZ", flag: "🇩🇿", zone: 6 },
  { name: "Djibouti", code: "DJ", flag: "🇩🇯", zone: 6 },
  { name: "Eritrea", code: "ER", flag: "🇪🇷", zone: 6 },
  { name: "Ethiopia", code: "ET", flag: "🇪🇹", zone: 6 },
  { name: "Libya", code: "LY", flag: "🇱🇾", zone: 6 },
  { name: "Mauritania", code: "MR", flag: "🇲🇷", zone: 6 },
  { name: "Morocco", code: "MA", flag: "🇲🇦", zone: 6 },
  { name: "Somalia", code: "SO", flag: "🇸🇴", zone: 6 },
  { name: "Sudan", code: "SD", flag: "🇸🇩", zone: 6 },
  { name: "Tunisia", code: "TN", flag: "🇹🇳", zone: 6 },
  { name: "Western Sahara", code: "EH", flag: "🇪🇭", zone: 6 },

  // Zone 7 — West Africa
  { name: "Benin", code: "BJ", flag: "🇧🇯", zone: 7 },
  { name: "Burkina Faso", code: "BF", flag: "🇧🇫", zone: 7 },
  { name: "Cabo Verde", code: "CV", flag: "🇨🇻", zone: 7 },
  { name: "Cameroon", code: "CM", flag: "🇨🇲", zone: 7 },
  { name: "Chad", code: "TD", flag: "🇹🇩", zone: 7 },
  { name: "Cote d'Ivoire", code: "CI", flag: "🇨🇮", zone: 7 },
  { name: "Gambia", code: "GM", flag: "🇬🇲", zone: 7 },
  { name: "Ghana", code: "GH", flag: "🇬🇭", zone: 7 },
  { name: "Guinea", code: "GN", flag: "🇬🇳", zone: 7 },
  { name: "Guinea-Bissau", code: "GW", flag: "🇬🇼", zone: 7 },
  { name: "Liberia", code: "LR", flag: "🇱🇷", zone: 7 },
  { name: "Mali", code: "ML", flag: "🇲🇱", zone: 7 },
  { name: "Niger", code: "NE", flag: "🇳🇪", zone: 7 },
  { name: "Nigeria", code: "NG", flag: "🇳🇬", zone: 7 },
  { name: "Senegal", code: "SN", flag: "🇸🇳", zone: 7 },
  { name: "Sierra Leone", code: "SL", flag: "🇸🇱", zone: 7 },
  { name: "Togo", code: "TG", flag: "🇹🇬", zone: 7 },

  // Zone 8 — East Africa
  { name: "Burundi", code: "BI", flag: "🇧🇮", zone: 8 },
  { name: "Comoros", code: "KM", flag: "🇰🇲", zone: 8 },
  { name: "Kenya", code: "KE", flag: "🇰🇪", zone: 8 },
  { name: "Madagascar", code: "MG", flag: "🇲🇬", zone: 8 },
  { name: "Malawi", code: "MW", flag: "🇲🇼", zone: 8 },
  { name: "Mauritius", code: "MU", flag: "🇲🇺", zone: 8 },
  { name: "Mozambique", code: "MZ", flag: "🇲🇿", zone: 8 },
  { name: "Rwanda", code: "RW", flag: "🇷🇼", zone: 8 },
  { name: "Seychelles", code: "SC", flag: "🇸🇨", zone: 8 },
  { name: "South Sudan", code: "SS", flag: "🇸🇸", zone: 8 },
  { name: "Tanzania", code: "TZ", flag: "🇹🇿", zone: 8 },
  { name: "Uganda", code: "UG", flag: "🇺🇬", zone: 8 },
  { name: "Zambia", code: "ZM", flag: "🇿🇲", zone: 8 },
  { name: "Zimbabwe", code: "ZW", flag: "🇿🇼", zone: 8 },

  // Zone 9 — Central & Southern Africa
  { name: "Angola", code: "AO", flag: "🇦🇴", zone: 9 },
  { name: "Botswana", code: "BW", flag: "🇧🇼", zone: 9 },
  { name: "Central African Republic", code: "CF", flag: "🇨🇫", zone: 9 },
  { name: "Congo", code: "CG", flag: "🇨🇬", zone: 9 },
  { name: "DR Congo", code: "CD", flag: "🇨🇩", zone: 9 },
  { name: "Equatorial Guinea", code: "GQ", flag: "🇬🇶", zone: 9 },
  { name: "Eswatini", code: "SZ", flag: "🇸🇿", zone: 9 },
  { name: "Gabon", code: "GA", flag: "🇬🇦", zone: 9 },
  { name: "Lesotho", code: "LS", flag: "🇱🇸", zone: 9 },
  { name: "Namibia", code: "NA", flag: "🇳🇦", zone: 9 },
  { name: "Sao Tome and Principe", code: "ST", flag: "🇸🇹", zone: 9 },
  { name: "South Africa", code: "ZA", flag: "🇿🇦", zone: 9 },

  // Zone 10 — Western Europe
  { name: "Andorra", code: "AD", flag: "🇦🇩", zone: 10 },
  { name: "Austria", code: "AT", flag: "🇦🇹", zone: 10 },
  { name: "Belgium", code: "BE", flag: "🇧🇪", zone: 10 },
  { name: "Cyprus", code: "CY", flag: "🇨🇾", zone: 10 },
  { name: "Denmark", code: "DK", flag: "🇩🇰", zone: 10 },
  { name: "Finland", code: "FI", flag: "🇫🇮", zone: 10 },
  { name: "France", code: "FR", flag: "🇫🇷", zone: 10 },
  { name: "Germany", code: "DE", flag: "🇩🇪", zone: 10 },
  { name: "Greece", code: "GR", flag: "🇬🇷", zone: 10 },
  { name: "Iceland", code: "IS", flag: "🇮🇸", zone: 10 },
  { name: "Ireland", code: "IE", flag: "🇮🇪", zone: 10 },
  { name: "Italy", code: "IT", flag: "🇮🇹", zone: 10 },
  { name: "Liechtenstein", code: "LI", flag: "🇱🇮", zone: 10 },
  { name: "Luxembourg", code: "LU", flag: "🇱🇺", zone: 10 },
  { name: "Malta", code: "MT", flag: "🇲🇹", zone: 10 },
  { name: "Monaco", code: "MC", flag: "🇲🇨", zone: 10 },
  { name: "Netherlands", code: "NL", flag: "🇳🇱", zone: 10 },
  { name: "Norway", code: "NO", flag: "🇳🇴", zone: 10 },
  { name: "Portugal", code: "PT", flag: "🇵🇹", zone: 10 },
  { name: "San Marino", code: "SM", flag: "🇸🇲", zone: 10 },
  { name: "Spain", code: "ES", flag: "🇪🇸", zone: 10 },
  { name: "Sweden", code: "SE", flag: "🇸🇪", zone: 10 },
  { name: "Switzerland", code: "CH", flag: "🇨🇭", zone: 10 },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧", zone: 10 },
  { name: "Vatican City", code: "VA", flag: "🇻🇦", zone: 10 },

  // Zone 11 — Eastern Europe
  { name: "Albania", code: "AL", flag: "🇦🇱", zone: 11 },
  { name: "Belarus", code: "BY", flag: "🇧🇾", zone: 11 },
  { name: "Bosnia and Herzegovina", code: "BA", flag: "🇧🇦", zone: 11 },
  { name: "Bulgaria", code: "BG", flag: "🇧🇬", zone: 11 },
  { name: "Croatia", code: "HR", flag: "🇭🇷", zone: 11 },
  { name: "Czech Republic", code: "CZ", flag: "🇨🇿", zone: 11 },
  { name: "Estonia", code: "EE", flag: "🇪🇪", zone: 11 },
  { name: "Hungary", code: "HU", flag: "🇭🇺", zone: 11 },
  { name: "Kosovo", code: "XK", flag: "🇽🇰", zone: 11 },
  { name: "Latvia", code: "LV", flag: "🇱🇻", zone: 11 },
  { name: "Lithuania", code: "LT", flag: "🇱🇹", zone: 11 },
  { name: "Moldova", code: "MD", flag: "🇲🇩", zone: 11 },
  { name: "Montenegro", code: "ME", flag: "🇲🇪", zone: 11 },
  { name: "North Macedonia", code: "MK", flag: "🇲🇰", zone: 11 },
  { name: "Poland", code: "PL", flag: "🇵🇱", zone: 11 },
  { name: "Romania", code: "RO", flag: "🇷🇴", zone: 11 },
  { name: "Russia", code: "RU", flag: "🇷🇺", zone: 11 },
  { name: "Serbia", code: "RS", flag: "🇷🇸", zone: 11 },
  { name: "Slovakia", code: "SK", flag: "🇸🇰", zone: 11 },
  { name: "Slovenia", code: "SI", flag: "🇸🇮", zone: 11 },
  { name: "Ukraine", code: "UA", flag: "🇺🇦", zone: 11 },

  // Zone 12 — North America
  { name: "Canada", code: "CA", flag: "🇨🇦", zone: 12 },
  { name: "Mexico", code: "MX", flag: "🇲🇽", zone: 12 },
  { name: "United States", code: "US", flag: "🇺🇸", zone: 12 },

  // Zone 13 — Latin America & Caribbean
  { name: "Antigua and Barbuda", code: "AG", flag: "🇦🇬", zone: 13 },
  { name: "Argentina", code: "AR", flag: "🇦🇷", zone: 13 },
  { name: "Bahamas", code: "BS", flag: "🇧🇸", zone: 13 },
  { name: "Barbados", code: "BB", flag: "🇧🇧", zone: 13 },
  { name: "Belize", code: "BZ", flag: "🇧🇿", zone: 13 },
  { name: "Bolivia", code: "BO", flag: "🇧🇴", zone: 13 },
  { name: "Brazil", code: "BR", flag: "🇧🇷", zone: 13 },
  { name: "Chile", code: "CL", flag: "🇨🇱", zone: 13 },
  { name: "Colombia", code: "CO", flag: "🇨🇴", zone: 13 },
  { name: "Costa Rica", code: "CR", flag: "🇨🇷", zone: 13 },
  { name: "Cuba", code: "CU", flag: "🇨🇺", zone: 13 },
  { name: "Dominica", code: "DM", flag: "🇩🇲", zone: 13 },
  { name: "Dominican Republic", code: "DO", flag: "🇩🇴", zone: 13 },
  { name: "Ecuador", code: "EC", flag: "🇪🇨", zone: 13 },
  { name: "El Salvador", code: "SV", flag: "🇸🇻", zone: 13 },
  { name: "Grenada", code: "GD", flag: "🇬🇩", zone: 13 },
  { name: "Guatemala", code: "GT", flag: "🇬🇹", zone: 13 },
  { name: "Guyana", code: "GY", flag: "🇬🇾", zone: 13 },
  { name: "Haiti", code: "HT", flag: "🇭🇹", zone: 13 },
  { name: "Honduras", code: "HN", flag: "🇭🇳", zone: 13 },
  { name: "Jamaica", code: "JM", flag: "🇯🇲", zone: 13 },
  { name: "Nicaragua", code: "NI", flag: "🇳🇮", zone: 13 },
  { name: "Panama", code: "PA", flag: "🇵🇦", zone: 13 },
  { name: "Paraguay", code: "PY", flag: "🇵🇾", zone: 13 },
  { name: "Peru", code: "PE", flag: "🇵🇪", zone: 13 },
  { name: "Saint Kitts and Nevis", code: "KN", flag: "🇰🇳", zone: 13 },
  { name: "Saint Lucia", code: "LC", flag: "🇱🇨", zone: 13 },
  { name: "Saint Vincent and the Grenadines", code: "VC", flag: "🇻🇨", zone: 13 },
  { name: "Suriname", code: "SR", flag: "🇸🇷", zone: 13 },
  { name: "Trinidad and Tobago", code: "TT", flag: "🇹🇹", zone: 13 },
  { name: "Uruguay", code: "UY", flag: "🇺🇾", zone: 13 },
  { name: "Venezuela", code: "VE", flag: "🇻🇪", zone: 13 },

  // Zone 14 — Oceania & Pacific
  { name: "Australia", code: "AU", flag: "🇦🇺", zone: 14 },
  { name: "Fiji", code: "FJ", flag: "🇫🇯", zone: 14 },
  { name: "Kiribati", code: "KI", flag: "🇰🇮", zone: 14 },
  { name: "Marshall Islands", code: "MH", flag: "🇲🇭", zone: 14 },
  { name: "Micronesia", code: "FM", flag: "🇫🇲", zone: 14 },
  { name: "Nauru", code: "NR", flag: "🇳🇷", zone: 14 },
  { name: "New Zealand", code: "NZ", flag: "🇳🇿", zone: 14 },
  { name: "Palau", code: "PW", flag: "🇵🇼", zone: 14 },
  { name: "Papua New Guinea", code: "PG", flag: "🇵🇬", zone: 14 },
  { name: "Samoa", code: "WS", flag: "🇼🇸", zone: 14 },
  { name: "Solomon Islands", code: "SB", flag: "🇸🇧", zone: 14 },
  { name: "Tonga", code: "TO", flag: "🇹🇴", zone: 14 },
  { name: "Tuvalu", code: "TV", flag: "🇹🇻", zone: 14 },
  { name: "Vanuatu", code: "VU", flag: "🇻🇺", zone: 14 },
];

export type WeightKey = "kg5" | "kg10" | "kg20" | "kg25";

export const WEIGHT_OPTIONS: { key: WeightKey; label: string }[] = [
  { key: "kg5", label: "5 kg" },
  { key: "kg10", label: "10 kg" },
  { key: "kg20", label: "20 kg" },
  { key: "kg25", label: "25 kg" },
];

export function getShippingCost(countryCode: string, weight: WeightKey): number {
  const country = COUNTRIES.find(c => c.code === countryCode);
  if (!country) return 0;
  const zone = SHIPPING_ZONES.find(z => z.zone === country.zone);
  if (!zone) return 0;
  return zone.rates[weight];
}

export function getCountryByCode(code: string): CountryShipping | undefined {
  return COUNTRIES.find(c => c.code === code);
}

export function getZoneByNumber(zone: number): ShippingZone | undefined {
  return SHIPPING_ZONES.find(z => z.zone === zone);
}
