// Dynamic static local dataset store for GeoBuddy
// Contains complete localized listings for the travel hubs and live location fallback.

export const HUB_LOCATIONS = [
  "New Delhi Railway Station",
  "Mumbai Railway Station",
  "Kolkata Airport",
  "Bangalore Airport",
  "IIT Patna",
  "Your Current Location"
];

export const HOTELS_DATA = [
  // --- New Delhi Railway Station ---
  {
    hub: "New Delhi Railway Station",
    name: "Hotel Prince Palace (Paharganj)",
    tier: "3-Star Hotel",
    price: 1800,
    rating: 4.2,
    reviews: 340,
    address: "1234, Lane 4, Paharganj, Near NDLS, New Delhi",
    contact: "+91 11-23589922"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Paharganj Inn & Suites",
    tier: "3-Star Hotel",
    price: 2200,
    rating: 4.4,
    reviews: 410,
    address: "45, Main Bazaar Road, Paharganj, New Delhi",
    contact: "+91 11-43281144"
  },
  {
    hub: "New Delhi Railway Station",
    name: "The Connaught Imperial",
    tier: "5-Star Luxury",
    price: 7500,
    rating: 4.8,
    reviews: 680,
    address: "Connaught Place Radial Rd, New Delhi",
    contact: "+91 11-66778899"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Smyle Inn Budget Rooms",
    tier: "Budget Hostel",
    price: 850,
    rating: 4.0,
    reviews: 190,
    address: "916, Gali Chandi Wali, Paharganj, New Delhi",
    contact: "+91 9811234567"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Hotel Hari Piorko",
    tier: "3-Star Hotel",
    price: 1950,
    rating: 4.1,
    reviews: 520,
    address: "Main Bazar, Paharganj, Opposite NDLS, New Delhi",
    contact: "+91 11-23563911"
  },

  // --- Mumbai Railway Station ---
  {
    hub: "Mumbai Railway Station",
    name: "Colaba Backpacker Hostel",
    tier: "Budget Hostel",
    price: 900,
    rating: 4.3,
    reviews: 280,
    address: "Arthur Bunder Road, Near Taj, Colaba, Mumbai",
    contact: "+91 22-22851122"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Chhatrapati Shivaji Heritage Hotel",
    tier: "3-Star Hotel",
    price: 3100,
    rating: 4.4,
    reviews: 320,
    address: "N.M. Road, Fort, Opposite CST Station, Mumbai",
    contact: "+91 22-44558899"
  },
  {
    hub: "Mumbai Railway Station",
    name: "The Taj Mahal Tower Gateway",
    tier: "5-Star Luxury",
    price: 12000,
    rating: 4.9,
    reviews: 2100,
    address: "Apollo Bandar, Colaba, Mumbai",
    contact: "+91 22-66653366"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Hotel City Palace CST",
    tier: "3-Star Hotel",
    price: 2600,
    rating: 4.1,
    reviews: 410,
    address: "Opposite CST Main Gate, Fort, Mumbai",
    contact: "+91 22-22615545"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Sea Shore Transit Rooms",
    tier: "Budget Hostel",
    price: 1100,
    rating: 4.0,
    reviews: 150,
    address: "Marine Drive Promenade, Mumbai",
    contact: "+91 9821455667"
  },

  // --- Kolkata Airport ---
  {
    hub: "Kolkata Airport",
    name: "Dum Dum Plaza Transit Hotel",
    tier: "3-Star Hotel",
    price: 1850,
    rating: 4.1,
    reviews: 290,
    address: "Jessore Road, Near Gate 1 CCU, Kolkata",
    contact: "+91 33-25114545"
  },
  {
    hub: "Kolkata Airport",
    name: "The Westin Rajarhat",
    tier: "5-Star Luxury",
    price: 8000,
    rating: 4.8,
    reviews: 1150,
    address: "New Town Action Area II, near Airport, Kolkata",
    contact: "+91 33-40371234"
  },
  {
    hub: "Kolkata Airport",
    name: "Airport Backpackers Inn",
    tier: "Budget Hostel",
    price: 750,
    rating: 4.3,
    reviews: 180,
    address: "Kazi Nazrul Islam Ave, VIP Road, Kolkata",
    contact: "+91 9830554433"
  },
  {
    hub: "Kolkata Airport",
    name: "Hotel O2 VIP",
    tier: "3-Star Hotel",
    price: 2400,
    rating: 4.2,
    reviews: 380,
    address: "VIP Road, Near Airport Gate No. 1, Kolkata",
    contact: "+91 33-25110300"
  },
  {
    hub: "Kolkata Airport",
    name: "Holiday Inn Express Airport",
    tier: "3-Star Hotel",
    price: 3100,
    rating: 4.5,
    reviews: 670,
    address: "New Town Road, Chinar Park, Kolkata",
    contact: "+91 33-71013333"
  },

  // --- Bangalore Airport ---
  {
    hub: "Bangalore Airport",
    name: "Devanahalli Business Suites",
    tier: "3-Star Hotel",
    price: 2800,
    rating: 4.3,
    reviews: 420,
    address: "NH44, Devanahalli, near BLR Airport, Bangalore",
    contact: "+91 80-49658899"
  },
  {
    hub: "Bangalore Airport",
    name: "Signature Club Resort",
    tier: "3-Star Hotel",
    price: 3500,
    rating: 4.5,
    reviews: 680,
    address: "Brigade Orchards, Devanahalli, Bangalore",
    contact: "+91 80-23011122"
  },
  {
    hub: "Bangalore Airport",
    name: "Taj Bangalore (Airport Road)",
    tier: "5-Star Luxury",
    price: 11000,
    rating: 4.9,
    reviews: 1850,
    address: "Opposite BLR Airport Terminal, Devanahalli, Bangalore",
    contact: "+91 80-66900111"
  },
  {
    hub: "Bangalore Airport",
    name: "Devanahalli Budget Backpacker Hub",
    tier: "Budget Hostel",
    price: 950,
    rating: 4.1,
    reviews: 140,
    address: "Main Road, Devanahalli Town, Bangalore",
    contact: "+91 9900332211"
  },
  {
    hub: "Bangalore Airport",
    name: "Hotel Airport Renaissance",
    tier: "3-Star Hotel",
    price: 2900,
    rating: 4.2,
    reviews: 310,
    address: "Airport Road, Sadahalli Gate, Bangalore",
    contact: "+91 80-41123456"
  },

  // --- IIT Patna ---
  {
    hub: "IIT Patna",
    name: "IIT Patna Guest House",
    tier: "3-Star Hotel",
    price: 1500,
    rating: 4.6,
    reviews: 140,
    address: "IIT Patna Campus, Bihta, Patna, Bihar 801103",
    contact: "+91 612-3028001"
  },
  {
    hub: "IIT Patna",
    name: "The Royal Bihta Resort",
    tier: "5-Star Luxury",
    price: 6500,
    rating: 4.4,
    reviews: 75,
    address: "Bihta-Aurangabad Road, near IIT Campus, Patna",
    contact: "+91 9123456789"
  },
  {
    hub: "IIT Patna",
    name: "Youth Student Hostel Bihta",
    tier: "Budget Hostel",
    price: 600,
    rating: 4.1,
    reviews: 210,
    address: "Amhara Chauk, Bihta, Patna",
    contact: "+91 9876543210"
  },
  {
    hub: "IIT Patna",
    name: "Hotel Bihta Continental",
    tier: "3-Star Hotel",
    price: 2200,
    rating: 4.3,
    reviews: 110,
    address: "Main Road, Near Bihta Railway Station, Patna",
    contact: "+91 612-4029191"
  },
  {
    hub: "IIT Patna",
    name: "Chanakya International Bihta",
    tier: "3-Star Hotel",
    price: 2800,
    rating: 4.5,
    reviews: 95,
    address: "SH-2, Bihta Sarmera Highway, Patna",
    contact: "+91 9988776655"
  },

  // --- Your Current Location ---
  {
    hub: "Your Current Location",
    name: "Meridian Nearby Suites",
    tier: "3-Star Hotel",
    price: 2100,
    rating: 4.5,
    reviews: 320,
    address: "Nearby District Main Road, Coordinates Proximity",
    contact: "+91 1800-LOCAL-STAY"
  },
  {
    hub: "Your Current Location",
    name: "Horizon View Grand",
    tier: "5-Star Luxury",
    price: 8500,
    rating: 4.9,
    reviews: 1240,
    address: "City Vantage Boulevard, Coordinates Proximity",
    contact: "+91 1800-HEAVEN"
  },
  {
    hub: "Your Current Location",
    name: "The Urban Backpackers Hub",
    tier: "Budget Hostel",
    price: 900,
    rating: 4.2,
    reviews: 180,
    address: "Downtown Lane 2, Coordinates Proximity",
    contact: "+91 9900112233"
  },
  {
    hub: "Your Current Location",
    name: "Elite Gateway Stay",
    tier: "3-Star Hotel",
    price: 3200,
    rating: 4.4,
    reviews: 510,
    address: "Aviation/Metro Link Road, Coordinates Proximity",
    contact: "+91 80-LOCAL-ELITE"
  },
  {
    hub: "Your Current Location",
    name: "Apex Park Plaza",
    tier: "3-Star Hotel",
    price: 2500,
    rating: 4.3,
    reviews: 420,
    address: "Financial Hub Expressway, Coordinates Proximity",
    contact: "+91 80-APEX-STAY"
  }
];

export const DINING_DATA = [
  // --- New Delhi Railway Station ---
  {
    hub: "New Delhi Railway Station",
    name: "Shree Gopal Veg Restaurant",
    preference: "Veg Indian",
    price: 350,
    rating: 4.5,
    reviews: 580,
    address: "Connaught Circus, Block G, CP, New Delhi",
    contact: "+91 9999123456"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Kake Di Hatta (CP Outlet)",
    preference: "Non-Veg",
    price: 500,
    rating: 4.7,
    reviews: 1250,
    address: "Outer Circle, Radial Road 5, Connaught Place, New Delhi",
    contact: "+91 11-23413922"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Wenger's Deli & Cafe",
    preference: "Continental",
    price: 600,
    rating: 4.6,
    reviews: 820,
    address: "A-Block, Connaught Place, New Delhi",
    contact: "+91 11-23328589"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Bikanervala NDLS Food Court",
    preference: "Veg Indian",
    price: 280,
    rating: 4.3,
    reviews: 440,
    address: "Platform 1 Complex, NDLS Station, New Delhi",
    contact: "+91 11-23214555"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Golden Dragon Chinese & Noodle Bar",
    preference: "Chinese",
    price: 450,
    rating: 4.4,
    reviews: 620,
    address: "Block H, Connaught Place, New Delhi",
    contact: "+91 11-23321234"
  },

  // --- Mumbai Railway Station ---
  {
    hub: "Mumbai Railway Station",
    name: "Pancham Puriwala (Fort)",
    preference: "Veg Indian",
    price: 250,
    rating: 4.6,
    reviews: 1450,
    address: "Perin Nariman Street, opposite CST, Fort, Mumbai",
    contact: "+91 22-22641951"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Leopold Cafe & Bar",
    preference: "Continental",
    price: 750,
    rating: 4.5,
    reviews: 2500,
    address: "Colaba Causeway, Colaba, Mumbai",
    contact: "+91 22-22873601"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Kyani & Co. Parsi Bakery",
    preference: "Non-Veg",
    price: 350,
    rating: 4.4,
    reviews: 1800,
    address: "JSS Road, Jer Mahal Estate, Marine Lines, Mumbai",
    contact: "+91 22-22011464"
  },
  {
    hub: "Mumbai Railway Station",
    name: "CST Food Plaza Pure Veg",
    preference: "Veg Indian",
    price: 300,
    rating: 4.2,
    reviews: 540,
    address: "Platform 13 Concours, CST Station, Mumbai",
    contact: "+91 22-22631551"
  },
  {
    hub: "Mumbai Railway Station",
    name: "CST Sizzling Wok (Chinese)",
    preference: "Chinese",
    price: 380,
    rating: 4.3,
    reviews: 410,
    address: "DN Road, Near CST Station, Fort, Mumbai",
    contact: "+91 22-22634455"
  },

  // --- Kolkata Airport ---
  {
    hub: "Kolkata Airport",
    name: "Balaram Mullick Sweet & Dining",
    preference: "Veg Indian",
    price: 250,
    rating: 4.8,
    reviews: 950,
    address: "VIP Road VIP Enclave, Dum Dum, Kolkata",
    contact: "+91 9831012345"
  },
  {
    hub: "Kolkata Airport",
    name: "Arsalan Biryani Hub",
    preference: "Non-Veg",
    price: 450,
    rating: 4.7,
    reviews: 3100,
    address: "Chinar Park Crossing, VIP Road, Kolkata",
    contact: "+91 33-25708899"
  },
  {
    hub: "Kolkata Airport",
    name: "Aminia Fine Mughlai Dining",
    preference: "Non-Veg",
    price: 400,
    rating: 4.5,
    reviews: 1890,
    address: "Rajarhat Main Road, Chinar Park, Kolkata",
    contact: "+91 33-40081234"
  },
  {
    hub: "Kolkata Airport",
    name: "Fly Kouzina (Theme Diner)",
    preference: "Veg Indian",
    price: 550,
    rating: 4.6,
    reviews: 720,
    address: "AD-Block, Salt Lake Sector 1, near Airport, Kolkata",
    contact: "+91 33-40631030"
  },
  {
    hub: "Kolkata Airport",
    name: "The Airport Cafe & Pastry",
    preference: "Continental",
    price: 500,
    rating: 4.3,
    reviews: 320,
    address: "Internal Terminal Complex, CCU Airport, Kolkata",
    contact: "+91 33-25112525"
  },
  {
    hub: "Kolkata Airport",
    name: "The Mainland China CCU",
    preference: "Chinese",
    price: 600,
    rating: 4.7,
    reviews: 1540,
    address: "Rajarhat Main Road near CCU Gate, Kolkata",
    contact: "+91 33-40056677"
  },

  // --- Bangalore Airport ---
  {
    hub: "Bangalore Airport",
    name: "Deccan Airport Road Cafe",
    preference: "Continental",
    price: 650,
    rating: 4.6,
    reviews: 880,
    address: "Kempegowda Int'l Airport Road, Bangalore",
    contact: "+91 80-42111555"
  },
  {
    hub: "Bangalore Airport",
    name: "MTR - Mavalli Tiffin Room",
    preference: "Veg Indian",
    price: 350,
    rating: 4.7,
    reviews: 2200,
    address: "Departure Terminal Ground Level, BLR Airport, Bangalore",
    contact: "+91 80-22230007"
  },
  {
    hub: "Bangalore Airport",
    name: "The Windmills Craftworks - Luxury",
    preference: "Non-Veg",
    price: 900,
    rating: 4.8,
    reviews: 4100,
    address: "Whitefield Road, Route link, Bangalore",
    contact: "+91 80-25692012"
  },
  {
    hub: "Bangalore Airport",
    name: "Vasudev Adiga's Pure Veg",
    preference: "Veg Indian",
    price: 280,
    rating: 4.4,
    reviews: 1400,
    address: "Sadahalli Gate, Kempegowda Airport Road, Bangalore",
    contact: "+91 9900223344"
  },
  {
    hub: "Bangalore Airport",
    name: "Nandi Hill Sunset Diner",
    preference: "Continental",
    price: 450,
    rating: 4.2,
    reviews: 512,
    address: "Devanahalli Bypass Road, Bangalore",
    contact: "+91 80-23114567"
  },
  {
    hub: "Bangalore Airport",
    name: "Sichuan Boulevard & Dim sum Bar",
    preference: "Chinese",
    price: 520,
    rating: 4.5,
    reviews: 780,
    address: "Sadahalli bypass lane, Kempegowda Airport Road, Bangalore",
    contact: "+91 80-41223344"
  },

  // --- IIT Patna ---
  {
    hub: "IIT Patna",
    name: "IITP Central Mess & Food Court",
    preference: "Veg Indian",
    price: 120,
    rating: 4.5,
    reviews: 890,
    address: "Block 9, IIT Patna Campus, Bihta",
    contact: "+91 612-3028123"
  },
  {
    hub: "IIT Patna",
    name: "Bihta Handi Biryani",
    preference: "Non-Veg",
    price: 250,
    rating: 4.4,
    reviews: 320,
    address: "Main Road Opp IIT Gate 1, Bihta, Patna",
    contact: "+91 9304123456"
  },
  {
    hub: "IIT Patna",
    name: "The Nescafe Campus Corner & Cafe",
    preference: "Continental",
    price: 180,
    rating: 4.2,
    reviews: 640,
    address: "Admin Building Quadrangle, IIT Patna",
    contact: "Internal Extension 404"
  },
  {
    hub: "IIT Patna",
    name: "Maurya Vihar Pure Veg Restaurant",
    preference: "Veg Indian",
    price: 220,
    rating: 4.3,
    reviews: 180,
    address: "Amhara Road, Bihta, Patna",
    contact: "+91 9470123456"
  },
  {
    hub: "IIT Patna",
    name: "Patna Highway Express Diner",
    preference: "Continental",
    price: 350,
    rating: 4.1,
    reviews: 150,
    address: "NH-30, Bihta Bypass, Patna",
    contact: "+91 9155011223"
  },
  {
    hub: "IIT Patna",
    name: "Red Dragon IITP Chinese Diner",
    preference: "Chinese",
    price: 180,
    rating: 4.4,
    reviews: 290,
    address: "Bihta Main Crossing near IIT Gate 1, Patna",
    contact: "+91 9304322110"
  },

  // --- Your Current Location ---
  {
    hub: "Your Current Location",
    name: "The Local Green Bistro",
    preference: "Veg Indian",
    price: 320,
    rating: 4.6,
    reviews: 410,
    address: "Culinary lane, 2 mins from detected location",
    contact: "+91 1800-EAT-VEG"
  },
  {
    hub: "Your Current Location",
    name: "Signature Spice Grill",
    preference: "Non-Veg",
    price: 480,
    rating: 4.7,
    reviews: 840,
    address: "High Street Food Court, detected location proximity",
    contact: "+91 1800-GRILL"
  },
  {
    hub: "Your Current Location",
    name: "Fusion Bistro & Lounge",
    preference: "Continental",
    price: 550,
    rating: 4.5,
    reviews: 320,
    address: "Downtown Square, 5 mins from detected location",
    contact: "+91 1800-DELI-FOOD"
  },
  {
    hub: "Your Current Location",
    name: "The Daily Catch Fine Dining",
    preference: "Non-Veg",
    price: 750,
    rating: 4.8,
    reviews: 1450,
    address: "Marine Avenue Promenade, Coordinates Proximity",
    contact: "+91 1800-SEAFOOD"
  },
  {
    hub: "Your Current Location",
    name: "Botanical Garden Cafe",
    preference: "Continental",
    price: 400,
    rating: 4.3,
    reviews: 210,
    address: "Serene Lake Bypass, detected location area",
    contact: "+91 1800-GARDEN"
  },
  {
    hub: "Your Current Location",
    name: "Oriental Express Street Chinese",
    preference: "Chinese",
    price: 250,
    rating: 4.2,
    reviews: 130,
    address: "Food Street Market, detected location area",
    contact: "+91 1800-CHINESE"
  }
];

export const TRANSIT_DATA = [
  // --- New Delhi Railway Station ---
  {
    hub: "New Delhi Railway Station",
    name: "Delhi Prepaid Taxi (Swift Dzire)",
    type: "4-Seater Car",
    price: 1200,
    rating: 4.3,
    reviews: 120,
    driver: "Ramesh Kumar",
    contact: "+91 9012345678"
  },
  {
    hub: "New Delhi Railway Station",
    name: "NDLS Scooter & Bike Rental",
    type: "Bike",
    price: 450,
    rating: 4.5,
    reviews: 200,
    driver: "BikeGo Delhi Operator",
    contact: "+91 9876543210"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Yamaha FZ Sport Rental",
    type: "Bike",
    price: 550,
    rating: 4.2,
    reviews: 85,
    driver: "WheelzOnRent Delhi Hub",
    contact: "+91 9123456780"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Hatchback Cruise (Maruti WagonR)",
    type: "Hatchback",
    price: 950,
    rating: 4.4,
    reviews: 160,
    driver: "Mohammad Yusuf",
    contact: "+91 9345678901"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Premium Deluxe Sedan Fleet",
    type: "4-Seater Car",
    price: 1600,
    rating: 4.6,
    reviews: 98,
    driver: "Satnam Singh",
    contact: "+91 9567890123"
  },
  {
    hub: "New Delhi Railway Station",
    name: "Delhi Zoom SUV (Toyota Innova Crysta)",
    type: "SUV",
    price: 2400,
    rating: 4.7,
    reviews: 320,
    driver: "Jaspreet Singh",
    contact: "+91 9899123456"
  },

  // --- Mumbai Railway Station ---
  {
    hub: "Mumbai Railway Station",
    name: "Classic Black-Yellow Padmini",
    type: "Hatchback",
    price: 900,
    rating: 4.5,
    reviews: 300,
    driver: "Tukaram Shinde",
    contact: "+91 9819123456"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Mumbai Transit Cab (Swift Dzire)",
    type: "4-Seater Car",
    price: 1400,
    rating: 4.4,
    reviews: 240,
    driver: "Vinayak Patil",
    contact: "+91 9820456123"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Royal Enfield Bullet Rental",
    type: "Bike",
    price: 750,
    rating: 4.6,
    reviews: 110,
    driver: "Mumbai Bike Rentals Inc.",
    contact: "+91 9833445566"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Kala Ghoda Rent-a-Scooty",
    type: "Bike",
    price: 400,
    rating: 4.1,
    reviews: 70,
    driver: "ScootRent Mumbai Station Depot",
    contact: "+91 9811223344"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Chiku Cab Hatchback",
    type: "Hatchback",
    price: 1050,
    rating: 4.3,
    reviews: 130,
    driver: "Santosh Kadam",
    contact: "+91 9765432109"
  },
  {
    hub: "Mumbai Railway Station",
    name: "Mumbai Pride SUV Cruiser (Mahindra XUV700)",
    type: "SUV",
    price: 2600,
    rating: 4.6,
    reviews: 190,
    driver: "Sanjay Shinde",
    contact: "+91 9821345678"
  },

  // --- Kolkata Airport ---
  {
    hub: "Kolkata Airport",
    name: "Vintage Yellow Ambassador Cab",
    type: "Hatchback",
    price: 850,
    rating: 4.4,
    reviews: 540,
    driver: "Subhas Datta",
    contact: "+91 9433012345"
  },
  {
    hub: "Kolkata Airport",
    name: "City Airport App-Cab",
    type: "4-Seater Car",
    price: 1200,
    rating: 4.3,
    reviews: 380,
    driver: "Koushik Banerjee",
    contact: "+91 9836054321"
  },
  {
    hub: "Kolkata Airport",
    name: "Kolkata Cruise-On (TVS Apache)",
    type: "Bike",
    price: 450,
    rating: 4.2,
    reviews: 120,
    driver: "Kolkata Moto Rentals Agent",
    contact: "+91 9748011223"
  },
  {
    hub: "Kolkata Airport",
    name: "Scooty-Drive Airport Link",
    type: "Bike",
    price: 380,
    rating: 4.0,
    reviews: 90,
    driver: "CityScoot CCU Station",
    contact: "+91 9830112233"
  },
  {
    hub: "Kolkata Airport",
    name: "Maruti Ritz Fleet Service",
    type: "Hatchback",
    price: 950,
    rating: 4.3,
    reviews: 110,
    driver: "Bimal Soren",
    contact: "+91 9432098765"
  },
  {
    hub: "Kolkata Airport",
    name: "Kolkata Explorer SUV Fleet (Tata Safari)",
    type: "SUV",
    price: 2200,
    rating: 4.5,
    reviews: 135,
    driver: "Joydeb Das",
    contact: "+91 9830554433"
  },

  // --- Bangalore Airport ---
  {
    hub: "Bangalore Airport",
    name: "BLR Airport App-Cab (Toyota Etios)",
    type: "4-Seater Car",
    price: 1500,
    rating: 4.5,
    reviews: 720,
    driver: "Muniswamy Gowda",
    contact: "+91 9980123456"
  },
  {
    hub: "Bangalore Airport",
    name: "Vroom Rentals (RE Himalayan)",
    type: "Bike",
    price: 900,
    rating: 4.7,
    reviews: 140,
    driver: "Royal Roaders Bangalore Agent",
    contact: "+91 9880123456"
  },
  {
    hub: "Bangalore Airport",
    name: "ZoomScoot (TVS Jupiter)",
    type: "Bike",
    price: 350,
    rating: 4.1,
    reviews: 210,
    driver: "ZoomScoot Sadahalli Point",
    contact: "+91 9945012345"
  },
  {
    hub: "Bangalore Airport",
    name: "Mega Airport Hatchback (Celerio)",
    type: "Hatchback",
    price: 1100,
    rating: 4.3,
    reviews: 330,
    driver: "Girish Murthy",
    contact: "+91 9448012345"
  },
  {
    hub: "Bangalore Airport",
    name: "Limo-Luxury 4-Seater Cabs",
    type: "4-Seater Car",
    price: 2200,
    rating: 4.6,
    reviews: 180,
    driver: "Ananth Subramanian",
    contact: "+91 9901020304"
  },
  {
    hub: "Bangalore Airport",
    name: "BLR Corporate SUV (Innova Hycross)",
    type: "SUV",
    price: 3200,
    rating: 4.8,
    reviews: 420,
    driver: "Muralidharan K.",
    contact: "+91 9449012345"
  },

  // --- IIT Patna ---
  {
    hub: "IIT Patna",
    name: "Bihta Campus Eco-E-Rickshaw",
    type: "Bike",
    price: 150,
    rating: 4.5,
    reviews: 1200,
    driver: "Manoj Kumar",
    contact: "+91 9934055667"
  },
  {
    hub: "IIT Patna",
    name: "Patna Airport Shuttle (Aspirant Cab)",
    type: "4-Seater Car",
    price: 1800,
    rating: 4.6,
    reviews: 210,
    driver: "Rameshwar Singh",
    contact: "+91 9431055778"
  },
  {
    hub: "IIT Patna",
    name: "Bihta Station Express Cab (Swift)",
    type: "Hatchback",
    price: 800,
    rating: 4.3,
    reviews: 140,
    driver: "Vikash Yadav",
    contact: "+91 9122099887"
  },
  {
    hub: "IIT Patna",
    name: "IITP Student Cycle & Scooter Rental",
    type: "Bike",
    price: 200,
    rating: 4.7,
    reviews: 580,
    driver: "Green Wheels Campus Agent",
    contact: "Ext 889 campus"
  },
  {
    hub: "IIT Patna",
    name: "Mithila Premium Tour Cruiser",
    type: "4-Seater Car",
    price: 2500,
    rating: 4.8,
    reviews: 80,
    driver: "Shambhu Mishra",
    contact: "+91 9905044332"
  },
  {
    hub: "IIT Patna",
    name: "Bihta Highway Cruiser SUV (Mahindra Scorpio-N)",
    type: "SUV",
    price: 2000,
    rating: 4.6,
    reviews: 88,
    driver: "Sanjeev Verma",
    contact: "+91 9934112233"
  },

  // --- Your Current Location ---
  {
    hub: "Your Current Location",
    name: "Quick Transit Cab (Swift Dzire)",
    type: "4-Seater Car",
    price: 1100,
    rating: 4.5,
    reviews: 350,
    driver: "Dynamic Nearest Driver",
    contact: "+91 1800-CAB-CAB"
  },
  {
    hub: "Your Current Location",
    name: "MetroLink Cruiser",
    type: "Hatchback",
    price: 850,
    rating: 4.4,
    reviews: 210,
    driver: "Local Ride Share Operator",
    contact: "+91 1800-RIDE-NOW"
  },
  {
    hub: "Your Current Location",
    name: "Vespa & Activa Scooters Rental",
    type: "Bike",
    price: 400,
    rating: 4.6,
    reviews: 120,
    driver: "BikesGo Station Lead",
    contact: "+91 1800-SCOOT"
  },
  {
    hub: "Your Current Location",
    name: "Royal Cruiser Royal Enfield Rental",
    type: "Bike",
    price: 800,
    rating: 4.8,
    reviews: 90,
    driver: "RideStars Premium Garage",
    contact: "+91 1800-BULLET"
  },
  {
    hub: "Your Current Location",
    name: "Black-Car Services Premium VIP Sedan",
    type: "4-Seater Car",
    price: 2000,
    rating: 4.9,
    reviews: 150,
    driver: "Chauffeur Executive",
    contact: "+91 1800-LIMO-VIP"
  },
  {
    hub: "Your Current Location",
    name: "Local Premium Ride Share SUV (Kia Carens)",
    type: "SUV",
    price: 1800,
    rating: 4.5,
    reviews: 75,
    driver: "Proximity SUV Host",
    contact: "+91 1800-SUV-RIDE"
  }
];
