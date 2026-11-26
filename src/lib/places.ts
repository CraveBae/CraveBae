/**
 * Local knowledge for the free parser.
 * Each entry: the name we show, then the ways people write it in captions
 * (English, Tenglish spellings, Telugu script, Hindi). All matching is lowercase.
 * Add more spellings here as we see real reels — this list is the "brain" of free mode.
 */

export type Entry = { name: string; aliases: string[] };

export const CITIES: Entry[] = [
  { name: "Visakhapatnam", aliases: ["visakhapatnam", "vizag", "vishakapatnam", "visakha", "vsp", "విశాఖపట్నం", "విశాఖ", "వైజాగ్"] },
  { name: "Kakinada", aliases: ["kakinada", "kkd", "కాకినాడ"] },
  { name: "Rajahmundry", aliases: ["rajahmundry", "rajamahendravaram", "rajamundry", "rjy", "రాజమండ్రి", "రాజమహేంద్రవరం"] },
  { name: "Amalapuram", aliases: ["amalapuram", "అమలాపురం"] },
  { name: "Ramachandrapuram", aliases: ["ramachandrapuram", "రామచంద్రపురం"] },
  { name: "Samalkot", aliases: ["samalkot", "samalkota", "సామర్లకోట"] },
  { name: "Peddapuram", aliases: ["peddapuram", "పెద్దాపురం"] },
  { name: "Mandapeta", aliases: ["mandapeta", "మండపేట"] },
  { name: "Tuni", aliases: ["tuni", "తుని"] },
  { name: "Atreyapuram", aliases: ["atreyapuram", "ఆత్రేయపురం"] },
  { name: "Araku", aliases: ["araku", "అరకు"] },
  { name: "Anakapalli", aliases: ["anakapalli", "anakapalle", "అనకాపల్లి"] },
  { name: "Vizianagaram", aliases: ["vizianagaram", "vizianagaram", "విజయనగరం"] },
  { name: "Eluru", aliases: ["eluru", "ఏలూరు"] },
  { name: "Bhimavaram", aliases: ["bhimavaram", "భీమవరం"] },
  { name: "Tanuku", aliases: ["tanuku", "తణుకు"] },
  { name: "Vijayawada", aliases: ["vijayawada", "bezawada", "vja", "విజయవాడ", "బెజవాడ"] },
  { name: "Guntur", aliases: ["guntur", "గుంటూరు"] },
  { name: "Hyderabad", aliases: ["hyderabad", "hyd", "హైదరాబాద్"] },
];

/** Well-known areas, mapped to their city, so "MVP Colony" alone still tells us Vizag. */
export const AREAS: { name: string; city: string; aliases: string[] }[] = [
  { name: "MVP Colony", city: "Visakhapatnam", aliases: ["mvp colony", "mvp"] },
  { name: "Dwaraka Nagar", city: "Visakhapatnam", aliases: ["dwaraka nagar", "dwarakanagar", "dwaraka"] },
  { name: "RK Beach", city: "Visakhapatnam", aliases: ["rk beach", "ramakrishna beach"] },
  { name: "Beach Road", city: "Visakhapatnam", aliases: ["beach road"] },
  { name: "Gajuwaka", city: "Visakhapatnam", aliases: ["gajuwaka", "గాజువాక"] },
  { name: "Madhurawada", city: "Visakhapatnam", aliases: ["madhurawada", "మధురవాడ"] },
  { name: "Siripuram", city: "Visakhapatnam", aliases: ["siripuram"] },
  { name: "Jagadamba", city: "Visakhapatnam", aliases: ["jagadamba"] },
  { name: "Rushikonda", city: "Visakhapatnam", aliases: ["rushikonda", "rishikonda"] },
  { name: "Seethammadhara", city: "Visakhapatnam", aliases: ["seethammadhara", "seethammadara"] },
  { name: "Asilmetta", city: "Visakhapatnam", aliases: ["asilmetta"] },
  { name: "Pendurthi", city: "Visakhapatnam", aliases: ["pendurthi"] },
  { name: "Bhimili", city: "Visakhapatnam", aliases: ["bhimili", "bheemili", "bheemunipatnam"] },
  { name: "Main Road", city: "Kakinada", aliases: ["kakinada main road"] },
  { name: "Jagannaickpur", city: "Kakinada", aliases: ["jagannaickpur", "jagannaikpur"] },
  { name: "Sarpavaram", city: "Kakinada", aliases: ["sarpavaram"] },
  { name: "Ramanayyapeta", city: "Kakinada", aliases: ["ramanayyapeta"] },
  { name: "Danavaipeta", city: "Rajahmundry", aliases: ["danavaipeta"] },
  { name: "Kotipalli Bus Stand", city: "Rajahmundry", aliases: ["kotipalli bus stand"] },
  { name: "Pushkar Ghat", city: "Rajahmundry", aliases: ["pushkar ghat", "pushkara ghat"] },
  { name: "Innespeta", city: "Rajahmundry", aliases: ["innespeta"] },
  { name: "Morampudi", city: "Rajahmundry", aliases: ["morampudi"] },
];

export const DISHES: Entry[] = [
  // Biryani & rice
  { name: "Biryani", aliases: ["biryani", "biriyani", "biriani", "బిర్యానీ", "బిర్యాని", "बिरयानी"] },
  { name: "Mandi", aliases: ["mandi", "మండి"] },
  { name: "Pulao", aliases: ["pulao", "pulav", "పులావ్"] },
  { name: "Fried Rice", aliases: ["fried rice", "ఫ్రైడ్ రైస్"] },
  { name: "Pulihora", aliases: ["pulihora", "పులిహోర"] },
  { name: "Andhra Meals", aliases: ["meals", "full meals", "bhojanam", "భోజనం", "thali", "थाली"] },
  // Tiffins
  { name: "Dosa", aliases: ["dosa", "dosai", "దోస", "దోశ", "डोसा"] },
  { name: "Idli", aliases: ["idli", "idly", "ఇడ్లీ", "इडली"] },
  { name: "Pesarattu", aliases: ["pesarattu", "పెసరట్టు"] },
  { name: "Punugulu", aliases: ["punugulu", "punukulu", "పునుగులు"] },
  { name: "Vada", aliases: ["vada", "garelu", "గారెలు", "వడ"] },
  { name: "Upma", aliases: ["upma", "ఉప్మా"] },
  { name: "Mysore Bajji", aliases: ["mysore bajji", "mysore bonda"] },
  { name: "Mirchi Bajji", aliases: ["mirchi bajji", "mirapakaya bajji", "మిర్చి బజ్జీ", "మిరపకాయ బజ్జీ"] },
  { name: "Bajji", aliases: ["bajji", "బజ్జీ"] },
  { name: "Poori", aliases: ["poori", "puri", "పూరీ"] },
  { name: "Parotta", aliases: ["parotta", "porotta", "paratha", "పరోటా"] },
  // Andhra curries & seafood
  { name: "Prawn Fry", aliases: ["prawn fry", "prawns fry", "royyala vepudu", "royyalu", "రొయ్యల వేపుడు", "రొయ్యలు"] },
  { name: "Fish Curry", aliases: ["fish curry", "chepala pulusu", "chepala", "చేపల పులుసు", "చేపలు"] },
  { name: "Fish Fry", aliases: ["fish fry", "చేప వేపుడు"] },
  { name: "Crab Curry", aliases: ["crab curry", "peetala", "పీతల"] },
  { name: "Gongura Mutton", aliases: ["gongura mutton", "గోంగూర మటన్"] },
  { name: "Gongura Chicken", aliases: ["gongura chicken", "గోంగూర చికెన్"] },
  { name: "Ulavacharu", aliases: ["ulavacharu", "ఉలవచారు"] },
  { name: "Natu Kodi Curry", aliases: ["natu kodi", "naatu kodi", "నాటు కోడి"] },
  { name: "Bamboo Chicken", aliases: ["bamboo chicken", "బొంగు చికెన్", "bongu chicken"] },
  { name: "Chicken 65", aliases: ["chicken 65", "చికెన్ 65"] },
  { name: "Chicken Fry", aliases: ["chicken fry", "kodi vepudu", "కోడి వేపుడు"] },
  { name: "Mutton Curry", aliases: ["mutton curry", "మటన్ కర్రీ"] },
  { name: "Haleem", aliases: ["haleem", "హలీమ్"] },
  { name: "Kebab", aliases: ["kebab", "kabab", "tikka", "tandoori"] },
  { name: "Shawarma", aliases: ["shawarma", "షవర్మా"] },
  { name: "Momos", aliases: ["momos", "momo", "మోమోస్"] },
  { name: "Noodles", aliases: ["noodles", "నూడుల్స్"] },
  // Street snacks / chaat
  { name: "Pani Puri", aliases: ["pani puri", "panipuri", "gol gappe", "golgappa", "పానీ పూరీ", "पानी पूरी"] },
  { name: "Chaat", aliases: ["chaat", "masala puri", "bhel puri", "చాట్"] },
  { name: "Samosa", aliases: ["samosa", "సమోసా", "समोसा"] },
  { name: "Pav Bhaji", aliases: ["pav bhaji", "పావ్ భాజీ"] },
  { name: "Burger", aliases: ["burger"] },
  { name: "Pizza", aliases: ["pizza"] },
  { name: "Sandwich", aliases: ["sandwich"] },
  // Sweets & drinks
  { name: "Kakinada Kaja", aliases: ["kakinada kaja", "kaja", "kajalu", "కాజా", "కాకినాడ కాజా"] },
  { name: "Pootharekulu", aliases: ["pootharekulu", "putharekulu", "పూతరేకులు"] },
  { name: "Bobbatlu", aliases: ["bobbatlu", "bobbatu", "పోలెలు", "బొబ్బట్లు"] },
  { name: "Ariselu", aliases: ["ariselu", "అరిసెలు"] },
  { name: "Jigarthanda", aliases: ["jigarthanda", "jigarthanda"] },
  { name: "Falooda", aliases: ["falooda", "faluda", "ఫలూదా"] },
  { name: "Ice Cream", aliases: ["ice cream", "icecream", "ఐస్ క్రీమ్"] },
  { name: "Kulfi", aliases: ["kulfi"] },
  { name: "Milkshake", aliases: ["milkshake", "shake"] },
  { name: "Juice", aliases: ["juice", "జ్యూస్"] },
  { name: "Filter Coffee", aliases: ["filter coffee", "coffee", "కాఫీ"] },
  { name: "Chai", aliases: ["chai", "tea", "irani chai", "టీ", "चाय"] },
  { name: "Cake", aliases: ["cake", "pastry"] },
];

/** Words that usually sit next to a shop name: "Sri Lakshmi Tiffins", "Raju Gari Dhaba". */
export const SPOT_WORDS = [
  "restaurant", "hotel", "mess", "dhaba", "cafe", "café", "bhavan", "bhavanam", "tiffins", "tiffin centre",
  "tiffin center", "centre", "center", "point", "stall", "bandi", "corner", "kitchen", "house", "bakery",
  "sweets", "dhaba", "biryani house", "mandi house", "food court", "foods", "darbar", "palace", "inn",
  "hotel", "గారి", "హోటల్", "మెస్", "బండి", "టిఫిన్స్", "भोजनालय", "ढाबा",
];
