// Japan Itinerary Planner - Logic & Data

// Itinerary Data Templates
const itineraryTemplates = {
    "local-both": {
        title: "Seoul & Tokyo Return Traveler (Off-Beat & Local)",
        durationLabel: "13 Days",
        description: "Skip the tourist traps. A curated multi-country journey focusing on local neighborhoods, vintage shops, design museums, and hidden culinary spots in Seoul and Tokyo.",
        days: [
            {
                day: 1,
                title: "Arrive in Seoul & Retro 'Hipjiro' Vibe",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Arrival at Incheon (ICN)", desc: "Land on Air Premia YP112. Head directly to check into Crown Park Hotel Myeongdong." },
                    { name: "Euljiro 'Hipjiro' Alleys", desc: "Discover industrial printing shops turning into hidden cafes, and check out Ohaiyo Retro Bar, themed like a Japanese supermarket." },
                    { name: "Hidden Bars & Cyberpunk Neon", desc: "Find Ranch Brewing's hidden door behind a metallic red vending machine, and visit Art Monster's neon entry to try a craft beer flight." }
                ],
                food: "Honey-Garlic Fried Chicken at Manseon Hof",
                tip: "Ranch Brewing and Art Monster both offer convenient tablet ordering. Pour your own flight at Art Monster!"
            },
            {
                day: 2,
                title: "Creative Seongsu-Dong & Custom Scent Design",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Seongsu-dong Showrooms & Streetwear", desc: "Browse high-end streetwear pop-ups and the massive 4-story Kith Seoul flagship store, complete with Kith Treats." },
                    { name: "DIY Perfume Studio", desc: "Book a workshop to create your own signature Korean scent." },
                    { name: "Vinyl Seongsu / LP Listening", desc: "Wind down at Vinyl Seongsu with your own personal turntable and headphones, or chill at Kompakt Record Bar." }
                ],
                food: "Gamjatang (Pork Bone Stew) & Kompakt Cocktails",
                tip: "Kith Seoul flagships can get busy; visit early. End your day relaxing with vinyl records and a cocktail."
            },
            {
                day: 3,
                title: "Local Market Tasting & Mangwon-Dong Alleys",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Mangwon Market", desc: "A clean, neighborhood market loved by locals for its hand-cut noodles and croquettes." },
                    { name: "Mangwon Café hopping & LP Bars", desc: "Visit specialty coffee shops in the quiet residential alleys, or head to House of Vinyl in Mangwon for retro tunes." }
                ],
                food: "Hand-Cut Noodles & Marshmallow Ice Cream",
                tip: "Mangwon Market is a great, less-crowded alternative to Gwangjang Market."
            },
            {
                day: 4,
                title: "Contemporary Art & Designer Boutiques in Hannam",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Leeum Museum of Art", desc: "Admire traditional Korean art paired with international modern masterpieces in an architectural marvel." },
                    { name: "Hannam-dong Showrooms", desc: "Shop at curated flagship stores for Korean designer brands like Depound or Mardi Mercredi." }
                ],
                food: "Hannam-dong Wood-fired Roast Chicken",
                tip: "The Leeum Museum requires booking online in advance, especially for special exhibitions."
            },
            {
                day: 5,
                title: "Quiet West Palace Alleys & Pil-Dong Art Walk",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Seochon Neighborhood Walk", desc: "Stroll the quieter hanok alleys west of Gyeongbokgung palace, filled with local art galleries." },
                    { name: "Yesultong (Pil-dong) Art Street", desc: "Wander the creative streets of Pil-dong to see unique outdoor sculptures, vibrant murals, and 'window mini-museums'." },
                    { name: "Tongin Market Box Lunch", desc: "Exchange Won for traditional brass coins to fill a bento lunch box from different market stalls." }
                ],
                food: "Yeopjeon Bento (custom lunch box)",
                tip: "Yesultong is highly photogenic; keep an eye out for small window exhibitions hidden along the alley."
            },
            {
                day: 6,
                title: "Excursion: Incheon Port & Sindang-dong Cocktails",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Incheon Historic Streets", desc: "Take a day trip to explore Incheon's historic port, 19th-century architecture, and Korea's original Chinatown." },
                    { name: "Sindang-dong (Hip-dang-dong) Alleys", desc: "Explore this hot neighborhood. Open the secret post office box wall at Mailroom Cafe, and find the shamanic entrance to Zoo Sindang." }
                ],
                food: "Jajangmyeon & Zoo Sindang Zodiac Cocktails",
                tip: "Mailroom looks like a vintage post office but hides a gorgeous tavern interior, and Zoo Sindang features signature drinks themed around the zodiac."
            },
            {
                day: 7,
                title: "Skincare Shopping & Flight to Tokyo (YP735)",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "Myeongdong Skincare Stock-up", desc: "Pick up custom facial masks and skin serums at flagship outlets." },
                    { name: "Flight YP735 to Narita", desc: "Fly out from ICN to NRT. Board the Keisei Skyliner train to central Tokyo." }
                ],
                food: "Airport Cold Buckwheat Noodles & Tokyo Yakitori",
                tip: "Olive Young Myeongdong Town is massive but gets crowded. Go in the morning to shop peacefully."
            },
            {
                day: 8,
                title: "Welcome to Tokyo: Shibuya & Vintage Shimokitazawa",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Shibuya & Oku-Shibuya Walk", desc: "Check into sequence MIYASHITA Park and walk the vibrant streets. Experience Shibuya Crossing and stroll into the quieter, trendy Oku-Shibuya area." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Grab a pour-over at Coffee Supreme Tokyo or relax in the mid-century vintage Norwegian atmosphere of Fuglen Tokyo." },
                    { name: "🛍️ Shimokitazawa Vintage & Thrifting", desc: "Dive into Tokyo's indie fashion capital. Shop vintage gems at Flamingo (Americana retro), Chicago (large-scale thrift), New York Joe Exchange, and premium designer resale at Ragtag." },
                    { name: "☕ Shimokitazawa Cafes & Vibe", desc: "Explore the modern open-air hubs Reload and BONUS TRACK. Grab a famous 'dirty' espresso at Bear Pond Espresso, check out Ogawa Coffee Lab, or taste Totoro cream puffs at Shirohige's Cream Puff Factory." }
                ],
                food: "Shimokitazawa Soup Curry & Bear Pond Espresso",
                tip: "sequence MIYASHITA Park features gorgeous views of Shibuya and direct park access. Shops in Shimokita start opening around noon."
            },
            {
                day: 9,
                title: "Old-School Tokyo & Yanaka Ginza",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Yanaka & Nezu (Shitamachi)", desc: "Step back in time to one of Tokyo's most traditional neighborhoods. Stroll through the nostalgic Yanaka Ginza shopping street and visit the peaceful hillside torii gates at Nezu Shrine." },
                    { name: "🛍️ Yanaka Craft & Antique Shops", desc: "Browse small local shops featuring traditional pottery, Japanese paper, handmade leather bags, and retro wooden crafts." },
                    { name: "☕ Yanaka Nostalgic Cafes", desc: "Visit Kayaba Coffee (a famous 1930s kissaten in a restored wooden house), grab a pour-over at the design-centric CIBI, or buy fresh beans at Yanaka Coffee." }
                ],
                food: "Menchi-katsu (minced meat cutlet) & Taiyaki",
                tip: "Yanaka is best explored on foot; it is one of the few areas that survived WWII bomb damage."
            },
            {
                day: 10,
                title: "Retro Anime Hunting & Cozy Alleys",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Nakano Broadway Subculture Walk", desc: "Explore the multi-level indoor complex packed with vintage anime toys, rare console games, retro vinyl records, and classic animation cels." },
                    { name: "📍 Kichijoji & Harmonica Yokocho", desc: "Stroll through Kichijoji's trendy streets. Wander the narrow post-WWII alleys of Harmonica Yokocho, lined with tiny bars and eateries." },
                    { name: "🛍️ Kichijoji Indie Boutiques & Thrift", desc: "Walk down Nakamichi-dori street, home to charming local designers, antique shops, and curated secondhand fashion stores." },
                    { name: "☕ Kichijoji Cafe & Coffee Stops", desc: "Sample light-roast specialty single-origins at Light Up Coffee, or relax in the hidden, cozy Ryumon Coffee Stand." }
                ],
                food: "Sardine Tempura & Craft Beer",
                tip: "Nakano Broadway is much less chaotic than Akihabara and offers better deals on retro hobby items."
            },
            {
                day: 11,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 12,
                title: "Day Trip: Coastal Island of Enoshima",
                location: "Kamakura",
                image: "mount_fuji.png",
                activities: [
                    { name: "📍 Enoshima Island Coast Walk", desc: "Walk across the bridge to explore coastal caves, botanical gardens, and shrines." },
                    { name: "📍 Enoshima Iwaya Caves", desc: "Walk through natural tidal caves lit by candles." }
                ],
                food: "Enoshima Shirasu (baby anchovy) pizza",
                tip: "On a clear day, Enoshima offers breathtaking, unobstructed views of Mount Fuji over the water."
            },
            {
                day: 13,
                title: "Meguro Canals & Departure (YP736)",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Meguro & Nakameguro Canals", desc: "Stroll along the beautiful Meguro River canal, a trendy district filled with modern design studios, local boutiques, and cherry blossom trees." },
                    { name: "🛍️ Nakameguro Vintage & Lifestyle", desc: "Browse high-end secondhand shops, independent streetwear labels, and curated select shops like 1LDK along the quiet backstreets." },
                    { name: "☕ Meguro Specialty Coffee", desc: "Grab a fresh roast at Onibus Coffee Nakameguro (in a beautiful wooden cabin next to the train tracks) or marvel at the 4-story Starbucks Reserve Roastery Tokyo." },
                    { name: "🛫 Departure via Narita Express", desc: "Take the Narita Express train from Shibuya Station to Narita Airport (NRT), checking in for your Air Premia YP736 flight back to Seoul." }
                ],
                food: "Canal-side Espresso (Onibus Coffee) & Airport Bento",
                tip: "Stop by the four-story Starbucks Reserve Roastery Tokyo on Meguro River for an incredible architectural experience."
            }
        ]
    },
    "local-seoul": {
        title: "Seoul Return Traveler (Leg 1)",
        durationLabel: "7 Days",
        description: "Focus on local hangouts, vintage shopping, contemporary art, and lesser-known markets in Seoul.",
        days: [
            {
                day: 1,
                title: "Arrive in Seoul & Retro 'Hipjiro' Vibe",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Arrival at Incheon (ICN)", desc: "Land on Air Premia YP112. Head directly to check into Crown Park Hotel Myeongdong." },
                    { name: "Euljiro 'Hipjiro' Alleys", desc: "Discover industrial printing shops turning into hidden cafes, and check out Ohaiyo Retro Bar, themed like a Japanese supermarket." },
                    { name: "Hidden Bars & Cyberpunk Neon", desc: "Find Ranch Brewing's hidden door behind a metallic red vending machine, and visit Art Monster's neon entry to try a craft beer flight." }
                ],
                food: "Honey-Garlic Fried Chicken at Manseon Hof",
                tip: "Ranch Brewing and Art Monster both offer convenient tablet ordering. Pour your own flight at Art Monster!"
            },
            {
                day: 2,
                title: "Creative Seongsu-Dong & Custom Scent Design",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Seongsu-dong Showrooms & Streetwear", desc: "Browse high-end streetwear pop-ups and the massive 4-story Kith Seoul flagship store, complete with Kith Treats." },
                    { name: "DIY Perfume Studio", desc: "Book a workshop to create your own signature Korean scent." },
                    { name: "Vinyl Seongsu / LP Listening", desc: "Wind down at Vinyl Seongsu with your own personal turntable and headphones, or chill at Kompakt Record Bar." }
                ],
                food: "Gamjatang (Pork Bone Stew) & Kompakt Cocktails",
                tip: "Kith Seoul flagships can get busy; visit early. End your day relaxing with vinyl records and a cocktail."
            },
            {
                day: 3,
                title: "Local Market Tasting & Mangwon-Dong Alleys",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Mangwon Market", desc: "A clean, neighborhood market loved by locals for its hand-cut noodles and croquettes." },
                    { name: "Mangwon Café hopping & LP Bars", desc: "Visit specialty coffee shops in the quiet residential alleys, or head to House of Vinyl in Mangwon for retro tunes." }
                ],
                food: "Hand-Cut Noodles & Marshmallow Ice Cream",
                tip: "Mangwon Market is a great, less-crowded alternative to Gwangjang Market."
            },
            {
                day: 4,
                title: "Contemporary Art & Designer Boutiques in Hannam",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Leeum Museum of Art", desc: "Admire traditional Korean art paired with international modern masterpieces in an architectural marvel." },
                    { name: "Hannam-dong Showrooms", desc: "Shop at curated flagship stores for Korean designer brands like Depound or Mardi Mercredi." }
                ],
                food: "Hannam-dong Wood-fired Roast Chicken",
                tip: "The Leeum Museum requires booking online in advance, especially for special exhibitions."
            },
            {
                day: 5,
                title: "Quiet West Palace Alleys & Pil-Dong Art Walk",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Seochon Neighborhood Walk", desc: "Stroll the quieter hanok alleys west of Gyeongbokgung palace, filled with local art galleries." },
                    { name: "Yesultong (Pil-dong) Art Street", desc: "Wander the creative streets of Pil-dong to see unique outdoor sculptures, vibrant murals, and 'window mini-museums'." },
                    { name: "Tongin Market Box Lunch", desc: "Exchange Won for traditional brass coins to fill a bento lunch box from different market stalls." }
                ],
                food: "Yeopjeon Bento (custom lunch box)",
                tip: "Yesultong is highly photogenic; keep an eye out for small window exhibitions hidden along the alley."
            },
            {
                day: 6,
                title: "Excursion: Incheon Port & Sindang-dong Cocktails",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Incheon Historic Streets", desc: "Take a day trip to explore Incheon's historic port, 19th-century architecture, and Korea's original Chinatown." },
                    { name: "Sindang-dong (Hip-dang-dong) Alleys", desc: "Explore this hot neighborhood. Open the secret post office box wall at Mailroom Cafe, and find the shamanic entrance to Zoo Sindang." }
                ],
                food: "Jajangmyeon & Zoo Sindang Zodiac Cocktails",
                tip: "Mailroom looks like a vintage post office but hides a gorgeous tavern interior, and Zoo Sindang features signature drinks themed around the zodiac."
            },
            {
                day: 7,
                title: "Skincare Shopping & Flight to Tokyo (YP735)",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "Myeongdong Skincare Stock-up", desc: "Pick up custom facial masks and skin serums at flagship outlets." },
                    { name: "Flight YP735 to Narita", desc: "Fly out from ICN to NRT. Board the Keisei Skyliner train to central Tokyo." }
                ],
                food: "Airport Cold Buckwheat Noodles",
                tip: "Olive Young Myeongdong Town is massive but gets crowded. Go in the morning to shop peacefully."
            }
        ]
    },
    "local-tokyo": {
        title: "Tokyo Return Traveler (Leg 2)",
        durationLabel: "6 Days",
        description: "Skip the main shrines. Explore vintage districts, local strolling streets, niche hobby centers, and quiet coffee canals in Tokyo.",
        days: [
            {
                day: 1,
                title: "Welcome to Tokyo: Shibuya & Vintage Shimokitazawa",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🛫 Arrival in Tokyo", desc: "Arrive at Narita Airport (NRT) from Seoul (ICN) via flight YP735. Board the Keisei Skyliner to central Tokyo." },
                    { name: "📍 Shibuya & Oku-Shibuya Walk", desc: "Check into sequence MIYASHITA Park. Cross the famous Shibuya Crossing and wander into the quiet, trendy Oku-Shibuya backstreets." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Grab a custom pour-over at Coffee Supreme Tokyo or relax in the mid-century vintage Norwegian atmosphere of Fuglen Tokyo." },
                    { name: "🛍️ Shimokitazawa Vintage & Thrifting", desc: "Shop vintage apparel at Flamingo (Americana retro), Chicago (large-scale thrift/kimonos), New York Joe Exchange, and premium designer labels at Ragtag." },
                    { name: "☕ Shimokitazawa Cafes & Vibe", desc: "Walk through the Reload open-air complex. Sip a famous 'dirty' espresso at Bear Pond Espresso or check out Ogawa Coffee Lab." }
                ],
                food: "Shimokitazawa Soup Curry & Bear Pond Espresso",
                tip: "sequence MIYASHITA Park features gorgeous views of Shibuya and direct park access. Shops in Shimokita start opening around noon."
            },
            {
                day: 2,
                title: "Old-School Tokyo & Yanaka Ginza",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Yanaka & Nezu (Shitamachi)", desc: "Step back in time to one of Tokyo's most traditional neighborhoods. Stroll through the nostalgic Yanaka Ginza shopping street and visit the peaceful hillside torii gates at Nezu Shrine." },
                    { name: "🛍️ Yanaka Craft & Antique Shops", desc: "Browse small local shops featuring traditional pottery, Japanese paper, handmade leather bags, and retro wooden crafts." },
                    { name: "☕ Yanaka Nostalgic Cafes", desc: "Visit Kayaba Coffee (a famous 1930s kissaten in a restored wooden house), grab a pour-over at the design-centric CIBI, or buy fresh beans at Yanaka Coffee." }
                ],
                food: "Menchi-katsu (minced meat cutlet) & Taiyaki",
                tip: "Yanaka is best explored on foot; it is one of the few areas that survived WWII bomb damage."
            },
            {
                day: 3,
                title: "Retro Anime Hunting & Cozy Alleys",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Nakano Broadway Subculture Walk", desc: "Explore the multi-level indoor complex packed with vintage anime toys, rare console games, retro vinyl records, and classic animation cels." },
                    { name: "📍 Kichijoji & Harmonica Yokocho", desc: "Stroll through Kichijoji's trendy streets. Wander the narrow post-WWII alleys of Harmonica Yokocho, lined with tiny bars and eateries." },
                    { name: "🛍️ Kichijoji Indie Boutiques & Thrift", desc: "Walk down Nakamichi-dori street, home to charming local designers, antique shops, and curated secondhand fashion stores." },
                    { name: "☕ Kichijoji Cafe & Coffee Stops", desc: "Sample light-roast specialty single-origins at Light Up Coffee, or relax in the hidden, cozy Ryumon Coffee Stand." }
                ],
                food: "Sardine Tempura & Craft Beer",
                tip: "Nakano Broadway is much less chaotic than Akihabara and offers better deals on retro hobby items."
            },
            {
                day: 4,
                title: "Hidden Art Spaces & Specialty Coffee",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Kiyosumi-Shirakawa Canal Walk", desc: "Wander through a quiet neighborhood known for its historic canals, traditional gardens, and contemporary art culture." },
                    { name: "☕ Kiyosumi Coffee Crawl", desc: "Visit Leaves Coffee Roasters (famous for high-end beans in a converted warehouse), try Single O Hamacho, or visit the minimalist Blue Bottle Japan flagship." },
                    { name: "🛍️ Kuramae Craft Workshops", desc: "Cross over to nearby Kuramae to explore artisan leather studios, bespoke notebook shops, and custom tea houses." },
                    { name: "🎨 Museum of Contemporary Art Tokyo (MOT)", desc: "See cutting-edge contemporary installations, followed by a stroll through the classical Kiyosumi Gardens." }
                ],
                food: "Fukagawa Meshi (clams cooked in miso over rice)",
                tip: "Combine coffee tasting with a stroll through the scenic Kiyosumi Gardens nearby."
            },
            {
                day: 5,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 6,
                title: "Meguro Canals & Departure (YP736)",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Meguro & Nakameguro Canals", desc: "Stroll along the beautiful Meguro River canal, a trendy district filled with modern design studios, local boutiques, and cherry blossom trees." },
                    { name: "🛍️ Nakameguro Vintage & Lifestyle", desc: "Browse high-end secondhand shops, independent streetwear labels, and curated select shops like 1LDK along the quiet backstreets." },
                    { name: "☕ Meguro Specialty Coffee", desc: "Grab a fresh roast at Onibus Coffee Nakameguro (in a beautiful wooden cabin next to the train tracks) or marvel at the 4-story Starbucks Reserve Roastery Tokyo." },
                    { name: "🛫 Departure via Narita Express", desc: "Take the Narita Express train from Shibuya Station to Narita Airport (NRT), checking in for your Air Premia YP736 flight back to Seoul." }
                ],
                food: "Canal-side Espresso (Onibus Coffee) & Airport Bento",
                tip: "Stop by the four-story Starbucks Reserve Roastery Tokyo on Meguro River for an incredible architectural experience."
            }
        ]
    },
    "classic-both": {
        title: "Seoul & Tokyo Explorer (Full Trip)",
        durationLabel: "13 Days",
        description: "The ultimate dual-destination journey across South Korea and Japan, blending the historic temples, street markets, and modern tech centers of Seoul and Tokyo.",
        days: [
            {
                day: 1,
                title: "Welcome to Seoul (Arrival via YP112)",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Arrival at Incheon (ICN)", desc: "Land at 21:40 on Air Premia YP112 from SFO. Complete immigration and board the AREX Express train." },
                    { name: "Check-in at Crown Park Hotel Myeongdong", desc: "Check into your stylish hotel located in the heart of the Myeongdong shopping district." },
                    { name: "Late-Night Garlic Chicken", desc: "Wander over to nearby Euljiro Nogari Alley to grab warm garlic-crusted honey chicken and draft beer at Manseon Hof." }
                ],
                food: "Chimaek (Garlic Chicken at Manseon Hof & Beer)",
                tip: "Euljiro (Hipjiro) is right next to Myeongdong and stays lively very late."
            },
            {
                day: 2,
                title: "Joseon Dynasty Heritage & Hanok Village",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Gyeongbokgung Palace", desc: "Rent a traditional Hanbok dress to gain free entry and wander the majestic palace grounds." },
                    { name: "Bukchon Hanok Village", desc: "Stroll through a preserved neighborhood of traditional wooden courtyard homes dating back to the Joseon Dynasty." },
                    { name: "Insadong Antique Street", desc: "Explore traditional art galleries, paper shops, and a wooden tea house." }
                ],
                food: "Samgyetang (Ginseng Chicken Soup)",
                tip: "The palace guard changing ceremony happens daily at 10:00 AM and 2:00 PM."
            },
            {
                day: 3,
                title: "Futuristic Seoul & Streetwear Shopping",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Starfield Library (Gangnam)", desc: "See the towering, 13-meter high bookshelves in the center of the COEX mall." },
                    { name: "Apgujeong Rodeo Streetwear Crawl", desc: "Browse high-end streetwear flagships including Stüssy Seoul Chapter, Palace Skateboards, and BAPE Store Dosan." },
                    { name: "Bongeunsa Temple", desc: "Visit a peaceful Buddhist temple in the middle of Gangnam." },
                    { name: "Yeouido Hangang Park", desc: "Rent a bicycle along the Han River for a sunset picnic, and check out BAPE Store at The Hyundai Seoul." }
                ],
                food: "Hangang Han-River Instant Ramen",
                tip: "Apgujeong Rodeo is the main hub for streetwear in Gangnam. Use the automated ramen cookers at Han River!"
            },
            {
                day: 4,
                title: "Panoramic Vistas & Historic Street Food",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Namsan Seoul Tower", desc: "Ride the cable car up to the peak of Namsan Mountain for 360-degree skyline views." },
                    { name: "Myeongdong Shopping Street", desc: "Browse endless Korean cosmetics shops and try street foods." },
                    { name: "Gwangjang Market", desc: "Sit at a lively stall and eat traditional market food." },
                    { name: "Euljiro Retro Bar Crawl", desc: "Head to Hipjiro nearby for custom beer flights at Art Monster or check out Ranch Brewing behind the vending machine door." }
                ],
                food: "Bindoetteok & Mayak Kimbap at Gwangjang Market",
                tip: "Euljiro's hidden bars are a short walk from Myeongdong. Look for the neon lights of Art Monster!"
            },
            {
                day: 5,
                title: "Brooklyn of Seoul: Seongsu-dong Exploration",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Seongsu-dong Showrooms & Streetwear", desc: "Wander through repurposed industrial warehouses and check out the 4-story Kith Seoul flagship store." },
                    { name: "Seoul Forest Park", desc: "Take a quiet stroll under tall trees, visiting the deer corral and lake." },
                    { name: "Seongsu Vinyl Lounge", desc: "In the evening, grab a cocktail at Kompakt Record Bar or listen to records at Vinyl Seongsu." }
                ],
                food: "Gamjatang (Spicy Pork Bone Soup) & Kompakt Cocktails",
                tip: "Visit Dior Seongsu and Kith early to beat the crowd. Kompakt Record Bar is perfect for vinyl and drinks."
            },
            {
                day: 6,
                title: "Historic Excursions & Sindang-dong Alleys",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "DMZ Half-Day Tour", desc: "Take a morning tour to the Demilitarized Zone, peer into North Korea, and walk the Third Invasion Tunnel." },
                    { name: "Sindang-dong (Hip-dang-dong) Alleys", desc: "Spend the evening walking through winding alleys. Open the secret post office box wall at Mailroom Cafe and visit Zoo Sindang for zodiac cocktails." }
                ],
                food: "Korean BBQ (Samgyeopsal) & Sindang Zodiac Cocktails",
                tip: "DMZ tours must be booked at least 2 weeks in advance. In the evening, explore the trendy shaman-themed bars of Sindang-dong."
            },
            {
                day: 7,
                title: "Seoul Departure & Flight to Tokyo (YP735)",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "AREX to Incheon Airport", desc: "Board the airport express train from Seoul Station." },
                    { name: "Air Premia YP735 Flight", desc: "Depart ICN at 13:50 and land in Tokyo Narita (NRT) at 16:30." },
                    { name: "Skyliner Train to Tokyo", desc: "Board the Keisei Skyliner to central Tokyo and check into your hotel." }
                ],
                food: "Airport Bibimbap & Tokyo Ramen",
                tip: "Make sure you fill out your Visit Japan Web forms before departing Seoul for faster Japanese immigration."
            },
            {
                day: 8,
                title: "Welcome to Tokyo: Shibuya Crossing & Cafes",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏨 Check-in at sequence MIYASHITA Park", desc: "Check into sequence MIYASHITA Park in Shibuya. Grab coffee at Fuglen Tokyo or Coffee Supreme nearby." },
                    { name: "📍 Shibuya & Oku-Shibuya Walk", desc: "Cross the famous Shibuya Crossing, see the Hachiko statue, and stroll to Oku-Shibuya's quieter back alleys." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Enjoy custom espresso at Fuglen Tokyo (Norwegian vintage vibe) or Coffee Supreme Tokyo." },
                    { name: "🛍️ Shibuya Vintage & Resale", desc: "Browse premium designer secondhand apparel at Ragtag Shibuya or vintage streetwear at 2nd Street." },
                    { name: "📍 Shinjuku Omoide Yokocho", desc: "Take a short subway ride to Shinjuku and wander the historic lantern-lit yakitori alleys of Omoide Yokocho." }
                ],
                food: "Yakitori & Oku-Shibuya Specialty Coffee",
                tip: "sequence MIYASHITA Park features gorgeous views of Shibuya and direct park access."
            },
            {
                day: 9,
                title: "Historic Asakusa & Akihabara Geek Culture",
                location: "East Tokyo (Asakusa)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Asakusa Senso-ji Temple", desc: "Tokyo's oldest Buddhist temple, enter through the massive Kaminarimon Gate." },
                    { name: "🛍️ Nakamise Street Traditional Shopping", desc: "Browse craft shops and sample local snacks like hot senbei (rice crackers) and sweet dango." },
                    { name: "☕ Asakusa/Kuramae Specialty Coffee", desc: "Grab a pour-over at Leaves Coffee Apartment near the Sumida River or enjoy a quiet brew at Sol's Coffee." },
                    { name: "📍 Akihabara Electric Town", desc: "Browse multi-story manga shops, retro arcade gaming, and electronic hobby centers." }
                ],
                food: "Tempura & Katsudon & Kuramae Coffee",
                tip: "Try visiting Akihabara in the afternoon when neon lights start turning on."
            },
            {
                day: 10,
                title: "Shinto Forests & Harajuku Trends",
                location: "West Tokyo (Shibuya)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Meiji Jingu Shrine forest", desc: "Walk through giant wood torii gates into a peaceful, quiet forest temple." },
                    { name: "🛍️ Harajuku Vintage & Thrifting", desc: "Explore Takeshita Street and back alleys for vintage clothing giants like Kinji, Flamingo Harajuku, and Chicago." },
                    { name: "☕ Omotesando Specialty Coffee & Design", desc: "Stroll Tokyo's tree-lined avenue, view designer architecture, and experience a bespoke coffee consultation at Koffee Mameya." }
                ],
                food: "Harajuku Crepes & Tonkatsu Maisen",
                tip: "Omotesando Hills features beautiful indoor shopping spaces, with independent designer boutiques tucked in nearby alleys."
            },
            {
                day: 11,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 12,
                title: "Day Trip: Historic Temples of Kamakura",
                location: "Kamakura",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Kamakura Great Buddha", desc: "See the famous 11-meter open-air bronze Buddha statue at Kotoku-in." },
                    { name: "📍 Hase-dera Temple & Gardens", desc: "Appreciate beautiful gardens and views of the Sagami Bay coast." },
                    { name: "🛍️ Komachi-dori Street Walk", desc: "Eat street foods, sample local matcha treats, and shop for local woodcarvings." }
                ],
                food: "Shirasu (Whitebait) Donburi",
                tip: "Take the Enoden retro train line along the coast for a highly scenic journey."
            },
            {
                day: 13,
                title: "Souvenir Hunts & Farewell Tokyo (YP736)",
                location: "East Tokyo (Asakusa)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Ginza High-End District", desc: "Explore luxury architecture, Dover Street Market, and the stationery haven of Itoya Ginza." },
                    { name: "🛍️ Ginza Vintage & Luxury Secondhand", desc: "Browse vintage cameras at Lemon Sha or search for pristine secondhand designer goods at Komehyo Ginza." },
                    { name: "☕ Ginza Coffee Exploration", desc: "Enjoy premium pour-over coffee at Glitch Coffee Ginza or step back in time at Cafe de L'Ambre." },
                    { name: "🛫 Farewell Departure via Narita Express", desc: "Board the Narita Express train from central Tokyo, checking in for your Air Premia YP736 flight back to Seoul." }
                ],
                food: "Premium Wagyu Sukiyaki & Specialty Coffee",
                tip: "Pick up Tokyo Banana and custom KitKats at Narita's duty-free shops before departure."
            }
        ]
    },
    "classic-seoul": {
        title: "Seoul Highlights (Leg 1)",
        durationLabel: "7 Days",
        description: "A focused 1-week exploration of Seoul, from the historic palaces and Hanok architecture to the energetic modern hubs of Hongdae and Gangnam.",
        days: [
            {
                day: 1,
                title: "Welcome to Seoul (Arrival via YP112)",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Arrival at Incheon (ICN)", desc: "Land at 21:40 on Air Premia YP112 from SFO. Complete immigration and board the AREX Express train." },
                    { name: "Check-in at Crown Park Hotel Myeongdong", desc: "Check into your stylish hotel located in the heart of the Myeongdong shopping district." },
                    { name: "Late-Night Garlic Chicken", desc: "Wander over to nearby Euljiro Nogari Alley to grab warm garlic-crusted honey chicken and draft beer at Manseon Hof." }
                ],
                food: "Chimaek (Garlic Chicken at Manseon Hof & Beer)",
                tip: "Euljiro (Hipjiro) is right next to Myeongdong and stays lively very late."
            },
            {
                day: 2,
                title: "Joseon Dynasty Heritage & Hanok Village",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Gyeongbokgung Palace", desc: "Rent a traditional Hanbok dress to gain free entry and wander the majestic palace grounds." },
                    { name: "Bukchon Hanok Village", desc: "Stroll through a preserved neighborhood of traditional wooden courtyard homes dating back to the Joseon Dynasty." },
                    { name: "Insadong Antique Street", desc: "Explore traditional art galleries, paper shops, and a wooden tea house." }
                ],
                food: "Samgyetang (Ginseng Chicken Soup)",
                tip: "The palace guard changing ceremony happens daily at 10:00 AM and 2:00 PM."
            },
            {
                day: 3,
                title: "Futuristic Seoul & Streetwear Shopping",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Starfield Library (Gangnam)", desc: "See the towering, 13-meter high bookshelves in the center of the COEX mall." },
                    { name: "Apgujeong Rodeo Streetwear Crawl", desc: "Browse high-end streetwear flagships including Stüssy Seoul Chapter, Palace Skateboards, and BAPE Store Dosan." },
                    { name: "Bongeunsa Temple", desc: "Visit a peaceful Buddhist temple in the middle of Gangnam." },
                    { name: "Yeouido Hangang Park", desc: "Rent a bicycle along the Han River for a sunset picnic, and check out BAPE Store at The Hyundai Seoul." }
                ],
                food: "Hangang Han-River Instant Ramen",
                tip: "Apgujeong Rodeo is the main hub for streetwear in Gangnam. Use the automated ramen cookers at Han River!"
            },
            {
                day: 4,
                title: "Panoramic Vistas & Historic Street Food",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Namsan Seoul Tower", desc: "Ride the cable car up to the peak of Namsan Mountain for 360-degree skyline views." },
                    { name: "Myeongdong Shopping Street", desc: "Browse endless Korean cosmetics shops and try street foods." },
                    { name: "Gwangjang Market", desc: "Sit at a lively stall and eat traditional market food." },
                    { name: "Euljiro Retro Bar Crawl", desc: "Head to Hipjiro nearby for custom beer flights at Art Monster or check out Ranch Brewing behind the vending machine door." }
                ],
                food: "Bindoetteok & Mayak Kimbap at Gwangjang Market",
                tip: "Euljiro's hidden bars are a short walk from Myeongdong. Look for the neon lights of Art Monster!"
            },
            {
                day: 5,
                title: "Brooklyn of Seoul: Seongsu-dong Exploration",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Seongsu-dong Showrooms & Streetwear", desc: "Wander through repurposed industrial warehouses and check out the 4-story Kith Seoul flagship store." },
                    { name: "Seoul Forest Park", desc: "Take a quiet stroll under tall trees, visiting the deer corral and lake." },
                    { name: "Seongsu Vinyl Lounge", desc: "In the evening, grab a cocktail at Kompakt Record Bar or listen to records at Vinyl Seongsu." }
                ],
                food: "Gamjatang (Spicy Pork Bone Soup) & Kompakt Cocktails",
                tip: "Visit Dior Seongsu and Kith early to beat the crowd. Kompakt Record Bar is perfect for vinyl and drinks."
            },
            {
                day: 6,
                title: "Historic Excursions & Sindang-dong Alleys",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "DMZ Half-Day Tour", desc: "Take a morning tour to the Demilitarized Zone, peer into North Korea, and walk the Third Invasion Tunnel." },
                    { name: "Sindang-dong (Hip-dang-dong) Alleys", desc: "Spend the evening walking through winding alleys. Open the secret post office box wall at Mailroom Cafe and visit Zoo Sindang for zodiac cocktails." }
                ],
                food: "Korean BBQ (Samgyeopsal) & Sindang Zodiac Cocktails",
                tip: "DMZ tours must be booked at least 2 weeks in advance. In the evening, explore the trendy shaman-themed bars of Sindang-dong."
            },
            {
                day: 7,
                title: "Seoul Departure & Flight to Tokyo (YP735)",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "AREX to Incheon Airport", desc: "Board the airport express train from Seoul Station." },
                    { name: "Air Premia YP735 Flight", desc: "Depart ICN at 13:50 and land in Tokyo Narita (NRT) at 16:30." }
                ],
                food: "Airport Bibimbap & Tokyo Ramen",
                tip: "Make sure you fill out your Visit Japan Web forms before departing Seoul for faster Japanese immigration."
            }
        ]
    },
    "classic-tokyo": {
        title: "Tokyo Highlights (Leg 2)",
        durationLabel: "6 Days",
        description: "An immersive week exploring the neon streets, historic alleys, anime hubs, and local culinary scenes of the Japanese metropolis, arriving from Seoul.",
        days: [
            {
                day: 1,
                title: "Welcome to Tokyo (Arrival from Seoul)",
                location: "West Tokyo (Shibuya)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🛫 Arrival in Tokyo", desc: "Arrive in Tokyo from Seoul (ICN ➔ NRT via YP735). Board the Keisei Skyliner to central Tokyo." },
                    { name: "🏨 Check-in at sequence MIYASHITA Park", desc: "Check into sequence MIYASHITA Park in Shibuya. Grab coffee at Fuglen Tokyo or Coffee Supreme nearby." },
                    { name: "📍 Shibuya & Oku-Shibuya Walk", desc: "Cross the famous Shibuya Crossing, see the Hachiko statue, and stroll to Oku-Shibuya's quieter back alleys." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Enjoy custom espresso at Fuglen Tokyo (Norwegian vintage vibe) or Coffee Supreme Tokyo." },
                    { name: "🛍️ Shibuya Vintage & Resale", desc: "Browse premium designer secondhand apparel at Ragtag Shibuya or vintage streetwear at 2nd Street." },
                    { name: "📍 Shinjuku Omoide Yokocho", desc: "Take a short subway ride to Shinjuku and wander the historic lantern-lit yakitori alleys of Omoide Yokocho." }
                ],
                food: "Yakitori & Shibuya Specialty Coffee",
                tip: "sequence MIYASHITA Park features gorgeous views of Shibuya and direct park access."
            },
            {
                day: 2,
                title: "Historic Asakusa & Geek Culture",
                location: "East Tokyo (Asakusa)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Asakusa Senso-ji Temple", desc: "Tokyo's oldest temple, enter through the massive Kaminarimon Gate." },
                    { name: "🛍️ Nakamise Street Traditional Shopping", desc: "Pick up traditional crafts and snacks like fresh senbei (rice crackers)." },
                    { name: "☕ Asakusa/Kuramae Specialty Coffee", desc: "Grab a pour-over at Leaves Coffee Apartment near the Sumida River or enjoy a quiet brew at Sol's Coffee." },
                    { name: "📍 Akihabara Electric Town", desc: "Browse multi-story manga shops, retro arcade gaming, and electronics." }
                ],
                food: "Tempura & Katsudon & Kuramae Coffee",
                tip: "Try visiting Akihabara in the afternoon when neon lights start turning on."
            },
            {
                day: 3,
                title: "Shinto Forests & Harajuku Trends",
                location: "West Tokyo (Shibuya)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Meiji Jingu Shrine forest", desc: "Walk through giant wood torii gates into a peaceful, quiet forest." },
                    { name: "🛍️ Harajuku Vintage & Thrifting", desc: "Explore Takeshita Street and back alleys for vintage clothing giants like Kinji, Flamingo, and Chicago." },
                    { name: "☕ Omotesando Specialty Coffee & Design", desc: "Stroll Tokyo's tree-lined avenue, view designer architecture, and experience a bespoke coffee consultation at Koffee Mameya." }
                ],
                food: "Harajuku Crepes & Tonkatsu Maisen",
                tip: "Omotesando Hills features beautiful indoor shopping spaces, with independent designer boutiques tucked in nearby alleys."
            },
            {
                day: 4,
                title: "Digital Art & Tokyo Bay Waterfalls",
                location: "Tokyo Bay (Odaiba)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🎨 teamLab Planets digital exhibition", desc: "Wade through water and walk in endless mirrored rooms of digital flowers." },
                    { name: "☕ Toyosu/Tsukiji Specialty Coffee", desc: "Sip a matcha latte or single-origin pour-over at Coffee Sen or Turret Coffee near the historic fish market." },
                    { name: "📍 Odaiba Seaside Park", desc: "Enjoy views of the Rainbow Bridge and Tokyo's own Statue of Liberty." },
                    { name: "🤖 Gundam Base Tokyo", desc: "See the life-sized Unicorn Gundam statue in action." }
                ],
                food: "Sushi at Toyosu Market",
                tip: "Bring shorts or pants you can easily roll up, as teamLab Planets has knee-deep water exhibits!"
            },
            {
                day: 5,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 6,
                title: "Souvenir Hunts & Farewell Tokyo (YP736)",
                location: "East Tokyo (Asakusa)",
                image: "tokyo_neon.png",
                activities: [
                    { name: "📍 Ginza High-End District", desc: "Visit Ginza Six and check out Dover Street Market, or walk to the historic Cafe de L'Ambre for a kissaten experience." },
                    { name: "🛍️ Ginza Vintage & Luxury Secondhand", desc: "Browse vintage cameras at Lemon Sha or search for pristine secondhand designer goods at Komehyo Ginza." },
                    { name: "☕ Ginza Specialty Coffee", desc: "Grab a premium cup of single-origin coffee at Glitch Coffee Ginza or step back in time at Cafe de L'Ambre." },
                    { name: "🛫 Farewell Departure via Narita Express", desc: "Board the Narita Express train, checking in for your Air Premia YP736 flight back to Seoul." }
                ],
                food: "Premium Wagyu Sukiyaki & Specialty Coffee",
                tip: "Pick up Tokyo Banana and custom KitKats at the airport duty-free shops before departure."
            }
        ]
    },
    "culture-both": {
        title: "Seoul & Tokyo Cultural Odyssey (Full Trip)",
        durationLabel: "13 Days",
        description: "A deep dive into Zen gardens, royal dynasties, traditional food markets, tea ceremonies, and historical architectures of both capital cities.",
        days: [
            {
                day: 1,
                title: "Seoul Arrival & Welcome",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Incheon Arrival", desc: "Arrive via Air Premia YP112 at 21:40. Head directly to check into Crown Park Hotel Myeongdong." }
                ],
                food: "Warm Korean Broth",
                tip: "Crown Park Hotel is located centrally in Myeongdong, giving you immediate access to nearby dining and sights."
            },
            {
                day: 2,
                title: "Joseon Royal Dynasties",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Changdeokgung Palace", desc: "Explore the UNESCO World Heritage palace, specifically the Huwon (Secret Garden)." },
                    { name: "Jogyesa Temple", desc: "Visit the chief temple of Korean Buddhism's Jogye Order, decorated with colorful paper lanterns." }
                ],
                food: "Hanjeongsik (Traditional Korean Multi-Course Banquet)",
                tip: "Secret Garden tours require advance reservations and have limited daily slots."
            },
            {
                day: 3,
                title: "Insadong Tea Culture & Ancient Crafts",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Insadong tea ritual", desc: "Taste traditional omija or plum tea in a hundred-year-old Hanok teahouse." },
                    { name: "National Museum of Korea", desc: "Admire beautiful golden crowns, Buddhist sculptures, and celadon pottery." }
                ],
                food: "Sanchae Bibimbap (Mountain Herb Bibimbap)",
                tip: "Insadong's main street is pedestrian-only on weekends."
            },

            {
                day: 4,
                title: "National Traditions & Market Tasting",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Namdaemun Market Craft Alley", desc: "Discover Seoul's oldest and largest continuous market." },
                    { name: "Namsangol Hanok Village & Yesultong Art", desc: "See five restored traditional houses, and wander the adjacent streets of Pil-dong (Yesultong) to find unique sculptures, wall murals, and mini-museums peeked through windows." }
                ],
                food: "Kal-guksu (Hand-cut noodles) & Mandu",
                tip: "Yesultong art district is directly integrated into the streets of Pil-dong, right next to the Hanok village."
            },
            {
                day: 5,
                title: "Suwon Hwaseong Fortress Excursion",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Hwaseong Fortress Walls", desc: "Take a day trip to walk the massive, preserved stone walls built by King Jeongjo in the late 18th century." },
                    { name: "Fortress Archery & Pavilion", desc: "Try traditional Korean archery on the palace grounds." }
                ],
                food: "Suwon Galbi (Marinated Beef Ribs)",
                tip: "Take the subway Line 1 from Seoul Station to Suwon Station (approx. 45-60 mins)."
            },
            {
                day: 6,
                title: "Bukhansan Hermitages & Ikseon Hanok Alleys",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Bukhansan Golden Buddha Hike", desc: "Hike up to the scenic hermitages and see massive golden Buddhist reliefs carved into mountain rocks." },
                    { name: "Ikseon-dong Hanok Alleys", desc: "Sip traditional ginger tea or craft beer in restored hanok cafes." }
                ],
                food: "Pajeon (Scallion Pancake) & Makgeolli (Rice Wine)",
                tip: "Wear sturdy shoes; the granite trails of Bukhansan can be slippery."
            },
            {
                day: 7,
                title: "Flight to Tokyo & Shibuya Check-in",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "🛫 Flight YP735 to Tokyo Narita", desc: "Fly from ICN (13:50) to NRT (16:30) on Air Premia. Board the Keisei Skyliner train to central Tokyo." },
                    { name: "🏨 Check-in at sequence MIYASHITA Park", desc: "Check into sequence MIYASHITA Park in Shibuya. Stroll to nearby Oku-Shibuya." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Enjoy custom espresso at Fuglen Tokyo (Norwegian vintage vibe) or Coffee Supreme Tokyo." },
                    { name: "🛍️ Shibuya Vintage & Resale", desc: "Browse premium designer secondhand apparel at Ragtag Shibuya or vintage streetwear at 2nd Street." }
                ],
                food: "Soba Noodles & Matcha Tea",
                tip: "Submit your Visit Japan Web forms 24 hours prior to departure for speedy entry."
            },
            {
                day: 8,
                title: "Edo Foundations & Senso-ji Walk",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Asakusa Senso-ji Temple", desc: "Wander Tokyo's oldest temple, entry through Kaminarimon Gate. Explore Nakamise-dori for traditional green tea and fresh senbei (rice crackers)." },
                    { name: "🛍️ Kappabashi Kitchenware & Asakusa Antiques", desc: "Browse vintage Japanese ceramics, antique lacquerware, chef knives, and famous wax food models." },
                    { name: "☕ Kuramae Specialty Coffee", desc: "Explore nearby Kuramae, known as Tokyo's Brooklyn. Taste high-end specialty coffee at Leaves Coffee Roasters or Sol's Coffee." }
                ],
                food: "Traditional Chanko Nabe & Uji Matcha",
                tip: "Walk the temple grounds in the evening when the main hall is illuminated without crowds."
            },
            {
                day: 9,
                title: "Imperial Castle Grounds & Nezu Museum",
                location: "East Tokyo (Asakusa)",
                image: "osaka_castle.png",
                activities: [
                    { name: "📍 Imperial Palace East Gardens", desc: "Walk the beautiful palace grounds and inspect the massive stone foundations of the former Edo Castle." },
                    { name: "🎨 Nezu Museum & Garden", desc: "Admire pre-modern Japanese art collections and stroll through the stunning, moss-covered traditional garden with its floating tea house." },
                    { name: "🛍️ Aoyama Vintage & Antique Prints", desc: "Browse high-end vintage designer fashion flagships like Amore Vintage or look for retro woodblock prints at local art dealers." },
                    { name: "☕ Aoyama & Omotesando Specialty Coffee", desc: "Relax in nearby Aoyama at Koffee Mameya for a curated tasting or grab coffee at Cafe Kitsune." }
                ],
                food: "Kaiseki Dinner & Specialty Coffee",
                tip: "Nezu Museum is closed on Mondays; plan accordingly."
            },
            {
                day: 10,
                title: "Shogunate History & Ryogoku Sumo Alleys",
                location: "East Tokyo (Asakusa)",
                image: "osaka_castle.png",
                activities: [
                    { name: "📍 Ryogoku Sumo District Walk", desc: "Walk around the historic sumo heartland. Visit the Ryogoku Kokugikan sumo arena and wander nearby alleys where sumo stables are located." },
                    { name: "🌳 Kiyosumi Gardens & Canals", desc: "Appreciate a classical Japanese stroll garden featuring giant landscape stones set around a pond." },
                    { name: "🛍️ Kiyosumi Craft & Antique Shops", desc: "Explore local boutiques featuring vintage indigo-dyed fabrics, traditional glassware, and antique Japanese furniture." },
                    { name: "☕ Kiyosumi-Shirakawa Specialty Coffee", desc: "Visit independent roasters like Leaves Coffee Roasters or the minimalist Blue Bottle Japan flagship." }
                ],
                food: "Monjayaki & Kiyosumi Cold Brew",
                tip: "You might spot professional Sumo wrestlers walking around Ryogoku station in kimono."
            },
            {
                day: 11,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 12,
                title: "Day Trip: Zen Temples of Kamakura",
                location: "Kamakura",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Kencho-ji Zen Temple", desc: "Visit Japan's oldest Zen training monastery and climb up for views of the valley." },
                    { name: "📍 Tsurugaoka Hachimangu Shrine", desc: "Kamakura's most important Shinto shrine, dedicated to Hachiman." }
                ],
                food: "Shojin Ryori (Buddhist Vegetarian Cuisine)",
                tip: "Visit Kamakura's bamboo temple, Hokoku-ji, for matcha in the bamboo grove."
            },
            {
                day: 13,
                title: "Ginza Art Galleries & Farewell Flight (YP736)",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Ginza Six Contemporary Art", desc: "Wander Ginza's premium shopping center, admiring the hanging art installations." },
                    { name: "🛍️ Ginza Fine Art & Vintage Prints", desc: "Browse antique woodblock prints at Watanabe Color Print Co. or inspect historic vintage watches in Ginza's specialty salons." },
                    { name: "☕ Ginza Specialty Coffee & Tea", desc: "Enjoy single-origin coffee tasting flights at Glitch Coffee Ginza or step back in time at Cafe de L'Ambre." },
                    { name: "🛫 Farewell Departure via Narita Express", desc: "Board the Narita Express train from Tokyo Station to Narita Airport (NRT), checking in for Air Premia YP736 departing at 17:40." }
                ],
                food: "Tempura, Glitch Coffee, & Airport Bento Box",
                tip: "Be sure to pack any liquids (like skin serums from Seoul or sake from Tokyo) in your checked luggage."
            }
        ]
    },
    "culture-seoul": {
        title: "Seoul Cultural Odyssey (Leg 1)",
        durationLabel: "7 Days",
        description: "A deep dive into Zen gardens, royal dynasties, traditional food markets, tea ceremonies, and historical architectures of South Korea.",
        days: [
            {
                day: 1,
                title: "Seoul Arrival & Welcome",
                location: "Seoul",
                image: "seoul_night.png",
                activities: [
                    { name: "Incheon Arrival", desc: "Arrive via Air Premia YP112 at 21:40. Head directly to check into Crown Park Hotel Myeongdong." }
                ],
                food: "Warm Korean Broth",
                tip: "Crown Park Hotel is located centrally in Myeongdong, giving you immediate access to nearby dining and sights."
            },
            {
                day: 2,
                title: "Joseon Royal Dynasties",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Changdeokgung Palace", desc: "Explore the UNESCO World Heritage palace, specifically the Huwon (Secret Garden)." },
                    { name: "Jogyesa Temple", desc: "Visit the chief temple of Korean Buddhism's Jogye Order, decorated with colorful paper lanterns." }
                ],
                food: "Hanjeongsik (Traditional Korean Multi-Course Banquet)",
                tip: "Secret Garden tours require advance reservations and have limited daily slots."
            },
            {
                day: 3,
                title: "Insadong Tea Culture & Ancient Crafts",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Insadong tea ritual", desc: "Taste traditional omija or plum tea in a hundred-year-old Hanok teahouse." },
                    { name: "National Museum of Korea", desc: "Admire beautiful golden crowns, Buddhist sculptures, and celadon pottery." }
                ],
                food: "Sanchae Bibimbap (Mountain Herb Bibimbap)",
                tip: "Insadong's main street is pedestrian-only on weekends."
            },
            {
                day: 4,
                title: "National Traditions & Market Tasting",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Namdaemun Market Craft Alley", desc: "Discover Seoul's oldest and largest continuous market." },
                    { name: "Namsangol Hanok Village & Yesultong Art", desc: "See five restored traditional houses, and wander the adjacent streets of Pil-dong (Yesultong) to find unique sculptures, wall murals, and mini-museums peeked through windows." }
                ],
                food: "Kal-guksu (Hand-cut noodles) & Mandu",
                tip: "Yesultong art district is directly integrated into the streets of Pil-dong, right next to the Hanok village."
            },
            {
                day: 5,
                title: "Suwon Hwaseong Fortress Excursion",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Hwaseong Fortress Walls", desc: "Take a day trip to walk the massive, preserved stone walls built by King Jeongjo in the late 18th century." },
                    { name: "Fortress Archery & Pavilion", desc: "Try traditional Korean archery on the palace grounds." }
                ],
                food: "Suwon Galbi (Marinated Beef Ribs)",
                tip: "Take the subway Line 1 from Seoul Station to Suwon Station (approx. 45-60 mins)."
            },
            {
                day: 6,
                title: "Bukhansan Hermitages & Ikseon Hanok Alleys",
                location: "Seoul",
                image: "seoul_palace.png",
                activities: [
                    { name: "Bukhansan Golden Buddha Hike", desc: "Hike up to the scenic hermitages and see massive golden Buddhist reliefs carved into mountain rocks." },
                    { name: "Ikseon-dong Hanok Alleys", desc: "Sip traditional ginger tea or craft beer in restored hanok cafes." }
                ],
                food: "Pajeon (Scallion Pancake) & Makgeolli (Rice Wine)",
                tip: "Wear sturdy shoes; the granite trails of Bukhansan can be slippery."
            },
            {
                day: 7,
                title: "Seoul Departure & Flight to Tokyo (YP735)",
                location: "Seoul / Tokyo",
                image: "seoul_night.png",
                activities: [
                    { name: "Flight YP735 to Tokyo Narita", desc: "Fly from ICN (13:50) to NRT (16:30) on Air Premia." }
                ],
                food: "Soba Noodles & Matcha Tea",
                tip: "Submit your Visit Japan Web forms 24 hours prior to departure for speedy entry."
            }
        ]
    },
    "culture-tokyo": {
        title: "Tokyo Cultural Highlights (Leg 2)",
        durationLabel: "6 Days",
        description: "A deep dive into Edo-period architecture, Zen gardens, traditional crafts, and religious shrines of the Japanese metropolis, arriving from Seoul.",
        days: [
            {
                day: 1,
                title: "Arrival from Seoul & Shibuya Check-in",
                location: "West Tokyo (Shibuya)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "🛫 Arrival in Tokyo", desc: "Arrive in Tokyo from Seoul (ICN ➔ NRT via YP735). Board the Keisei Skyliner to central Tokyo." },
                    { name: "🏨 Check-in at sequence MIYASHITA Park", desc: "Check into sequence MIYASHITA Park in Shibuya. Stroll to nearby Oku-Shibuya." },
                    { name: "☕ Oku-Shibuya Specialty Coffee", desc: "Enjoy custom espresso at Fuglen Tokyo (Norwegian vintage vibe) or Coffee Supreme Tokyo." },
                    { name: "🛍️ Shibuya Vintage & Resale", desc: "Browse premium designer secondhand apparel at Ragtag Shibuya or vintage streetwear at 2nd Street." }
                ],
                food: "Matcha Tea, Soba, & Specialty Coffee",
                tip: "sequence MIYASHITA Park features gorgeous views of Shibuya and direct park access."
            },
            {
                day: 2,
                title: "Edo Foundations & Senso-ji Walk",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Asakusa Senso-ji Temple", desc: "Wander Tokyo's oldest temple. Stop at Nakamise-dori for traditional green tea and fresh senbei (rice crackers)." },
                    { name: "🛍️ Kappabashi Kitchenware & Asakusa Antiques", desc: "Browse vintage Japanese ceramics, antique lacquerware, chef knives, and famous wax food models." },
                    { name: "☕ Kuramae Specialty Coffee", desc: "Try specialty coffee at Leaves Coffee Roasters or Sol's Coffee in nearby Kuramae." }
                ],
                food: "Traditional Chanko Nabe & Uji Matcha",
                tip: "Kappabashi is closed on Sundays; plan to visit on weekdays."
            },
            {
                day: 3,
                title: "Imperial Castle Grounds & Nezu Museum",
                location: "East Tokyo (Asakusa)",
                image: "osaka_castle.png",
                activities: [
                    { name: "📍 Imperial Palace East Gardens", desc: "Walk the grounds of the former Edo Castle stone foundations." },
                    { name: "🎨 Nezu Museum & Zen Garden", desc: "Explore pre-modern Japanese art, walk the moss-covered stone path garden, and visit nearby Aoyama cafes like Koffee Mameya." },
                    { name: "🛍️ Aoyama Vintage & Antique Prints", desc: "Browse high-end vintage designer fashion flagships like Amore Vintage or look for retro woodblock prints at local art dealers." }
                ],
                food: "Kaiseki Dinner & Specialty Coffee",
                tip: "The Nezu Museum garden features traditional stone lanterns and mossy bridges."
            },
            {
                day: 4,
                title: "Shogunate History & Ryogoku Sumo Alleys",
                location: "East Tokyo (Asakusa)",
                image: "osaka_castle.png",
                activities: [
                    { name: "📍 Ryogoku Sumo Arena Walk", desc: "Walk around the historic district containing professional sumo stables." },
                    { name: "🌳 Kiyosumi Gardens & Canals", desc: "Appreciate landscape gardens and visit independent specialty roasters like Leaves Coffee Roasters in Kiyosumi-Shirakawa." },
                    { name: "🛍️ Kiyosumi Craft & Antique Shops", desc: "Explore local boutiques featuring vintage indigo-dyed fabrics, traditional glassware, and antique Japanese furniture." }
                ],
                food: "Monjayaki & Kiyosumi Cold Brew",
                tip: "Walk around Ryogoku; you might spot professional Sumo wrestlers in traditional robes."
            },
            {
                day: 5,
                title: "Tokyo Disney Resort Park Hopper Day",
                location: "Tokyo Disney Resort",
                image: "tokyo_neon.png",
                activities: [
                    { name: "🏰 Tokyo DisneySea (Morning)", desc: "Use your Park Hopper ticket to enter DisneySea early. Visit the new Fantasy Springs area (Frozen, Tangled, Peter Pan) and ride Journey to the Center of the Earth." },
                    { name: "🚝 Disney Resort Line Monorail", desc: "Hop on the themed monorail to transfer between the parks mid-day." },
                    { name: "🏰 Tokyo Disneyland (Afternoon/Evening)", desc: "Head into Disneyland to experience the Enchanted Tale of Beauty and the Beast, Space Mountain, and the night parade." }
                ],
                food: "Gyoza Dog (DisneySea) & Green Alien Mochi (Disneyland)",
                tip: "Use your Park Hopper tickets on Tuesday, July 21st! Download the Tokyo Disney Resort App beforehand to purchase Premier Access and Standby Passes."
            },
            {
                day: 6,
                title: "Tsukiji Outer Market & Farewell Tokyo (YP736)",
                location: "East Tokyo (Asakusa)",
                image: "kyoto_temple.png",
                activities: [
                    { name: "📍 Tsukiji Outer Market breakfast", desc: "Sample fresh seafood, tamagoyaki (sweet omelet), and green tea." },
                    { name: "🌳 Hama-rikyu Gardens & Tea", desc: "Drink matcha in a floating tea house on a tidal pond." },
                    { name: "🛍️ Ginza Fine Art & Vintage Prints", desc: "Browse antique woodblock prints at Watanabe Color Print Co. or inspect historic vintage watches in Ginza's specialty salons." },
                    { name: "☕ Ginza Specialty Coffee & Tea", desc: "Enjoy single-origin coffee tasting flights at Glitch Coffee Ginza or step back in time at Cafe de L'Ambre." },
                    { name: "🛫 Farewell Departure via Narita Express", desc: "Board the Narita Express train from Tokyo Station to Narita Airport (NRT), checking in for Air Premia YP736 departing at 17:40." }
                ],
                food: "Fresh Sushi Breakfast & Pour-Over Coffee",
                tip: "Hama-rikyu was historically a shogun's hunting ground."
            }
        ]
    }
};

// Seasonal customizations
const seasonalData = {
    "spring": {
        tagLine: "🌸 Sakura Season (Spring Cherry Blossoms)",
        tipText: "🌸 <strong>Sakura Tip:</strong> Cherry blossoms are in full bloom. Visit Ueno Park or Shinjuku Gyoen for gorgeous Hanami picnics. Temples like Kiyomizu-dera hold special evening illuminations. Book hotels 6 months early!",
        heroBg: "linear-gradient(135deg, rgba(7, 8, 10, 0.9) 30%, rgba(232, 48, 21, 0.25) 100%), url('kyoto_temple.png')"
    },
    "summer": {
        tagLine: "🏮 Matsuri Season (Summer Festivals & Fireworks)",
        tipText: "🏮 <strong>Summer Tip:</strong> Hot and humid, but packed with summer festivals (Matsuri) and spectacular fireworks (Hanabi). Pack light clothing, buy a cooling fan, and enjoy shaved ice (Kakigori) at street stalls.",
        heroBg: "linear-gradient(135deg, rgba(7, 8, 10, 0.9) 30%, rgba(232, 48, 21, 0.2) 100%), url('tokyo_neon.png')"
    },
    "autumn": {
        tagLine: "🍁 Koyo Season (Autumn Foliage)",
        tipText: "🍁 <strong>Autumn Tip:</strong> The maple leaves (Momiji) turn brilliant shades of red and gold. Weather is cool, dry, and perfect for sightseeing. Don't miss the illuminated night gardens in Kyoto temples.",
        heroBg: "linear-gradient(135deg, rgba(7, 8, 10, 0.9) 30%, rgba(232, 48, 21, 0.2) 100%), url('mount_fuji.png')"
    },
    "winter": {
        tagLine: "❄️ Snow & Illuminations (Winter Wonder)",
        tipText: "❄️ <strong>Winter Tip:</strong> Crisp clear skies, beautiful light displays, and steaming outdoor hot springs (Onsen) surrounded by snow. Try hot sake, visit ski resorts in Nagano/Hokkaido, and warm up with Nabe hotpots.",
        heroBg: "linear-gradient(135deg, rgba(7, 8, 10, 0.9) 30%, rgba(232, 48, 21, 0.15) 100%), url('osaka_castle.png')"
    }
};

// Map City Coordinates for SVG Mockup (Based on percentages of 100% width/height of container)
const mapCoordinates = {
    "Seoul": { x: "15%", y: "45%", label: "Seoul (ICN)" },
    "Seoul / Tokyo": { x: "46%", y: "46%", label: "Flight YP735" },
    "Tokyo": { x: "78%", y: "48%", label: "Tokyo" },
    "West Tokyo (Shibuya)": { x: "74%", y: "47%", label: "Shibuya/Shinjuku" },
    "East Tokyo (Asakusa)": { x: "81%", y: "44%", label: "Asakusa/Akiba" },
    "Tokyo Bay (Odaiba)": { x: "79%", y: "50%", label: "Odaiba/Bay" },
    "Tokyo Disney Resort": { x: "82%", y: "52%", label: "Tokyo Disney" },
    "Hakone / Mt. Fuji": { x: "72%", y: "54%", label: "Hakone" },
    "Hakone": { x: "72%", y: "54%", label: "Hakone" },
    "Kyoto": { x: "55%", y: "58%", label: "Kyoto" },
    "Nara / Osaka": { x: "53%", y: "63%", label: "Osaka" },
    "Osaka": { x: "53%", y: "63%", label: "Osaka" },
    "Osaka / Tokyo": { x: "53%", y: "63%", label: "Osaka" },
    "Kamakura": { x: "76%", y: "56%", label: "Kamakura" },
    "Takayama": { x: "65%", y: "45%", label: "Takayama" },
    "Shirakawa-go / Kanazawa": { x: "62%", y: "42%", label: "Kanazawa" },
    "Kanazawa": { x: "61%", y: "40%", label: "Kanazawa" },
    "Kyoto / Nara": { x: "55%", y: "58%", label: "Kyoto" },
    "Hiroshima": { x: "32%", y: "68%", label: "Hiroshima" },
    "Himeji / Osaka": { x: "47%", y: "62%", label: "Himeji" }
};

// DOM Elements
let legSelect, styleSelect;
let itineraryContainer, tripTitleEl, tripDescEl, dayCountBadge, seasonTipTextEl, heroBgEl, heroTagEl;
let budgetHotelSlider, budgetFoodSlider, budgetTransportSlider, budgetActSlider, budgetFlightInput;
let budgetHotelVal, budgetFoodVal, budgetTransportVal, budgetActVal, budgetFlightVal;
let budgetTotalAmount, chartSegmentHotel, chartSegmentFood, chartSegmentTransport, chartSegmentAct;
let checklistItems, checklistProgressFill;
let mapMockupEl;

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    cacheElements();
    setupEventListeners();
    loadSavedChecklist();
    loadSavedFoodChecklist();
    generateItinerary(); // Initial render
});

function cacheElements() {
    legSelect = document.getElementById("trip-leg");
    styleSelect = document.getElementById("trip-style");

    itineraryContainer = document.getElementById("itinerary-container");
    tripTitleEl = document.getElementById("trip-title");
    tripDescEl = document.getElementById("trip-desc");
    dayCountBadge = document.getElementById("day-count-badge");
    seasonTipTextEl = document.getElementById("season-tip-text");
    heroBgEl = document.getElementById("hero-bg");
    heroTagEl = document.getElementById("hero-tag");

    budgetHotelSlider = document.getElementById("budget-hotel");
    budgetFoodSlider = document.getElementById("budget-food");
    budgetTransportSlider = document.getElementById("budget-transport");
    budgetActSlider = document.getElementById("budget-activities");
    budgetFlightInput = document.getElementById("budget-flights");

    budgetHotelVal = document.getElementById("val-hotel");
    budgetFoodVal = document.getElementById("val-food");
    budgetTransportVal = document.getElementById("val-transport");
    budgetActVal = document.getElementById("val-activities");
    budgetFlightVal = document.getElementById("val-flights");

    budgetTotalAmount = document.getElementById("budget-total-amount");
    
    chartSegmentHotel = document.getElementById("segment-hotel");
    chartSegmentFood = document.getElementById("segment-food");
    chartSegmentTransport = document.getElementById("segment-transport");
    chartSegmentAct = document.getElementById("segment-activities");

    checklistItems = document.querySelectorAll(".checklist-item input[type='checkbox']");
    checklistProgressFill = document.getElementById("checklist-progress-fill");
    
    mapMockupEl = document.getElementById("map-mockup");
}

function setupEventListeners() {
    // Re-generate itinerary on settings change
    legSelect.addEventListener("change", generateItinerary);
    styleSelect.addEventListener("change", generateItinerary);

    // Budget Sliders Listeners
    const sliders = [
        { el: budgetHotelSlider, display: budgetHotelVal },
        { el: budgetFoodSlider, display: budgetFoodVal },
        { el: budgetTransportSlider, display: budgetTransportVal },
        { el: budgetActSlider, display: budgetActVal }
    ];

    sliders.forEach(slider => {
        slider.el.addEventListener("input", (e) => {
            slider.display.innerText = `$${e.target.value}`;
            updateBudgetCalculations();
        });
    });

    budgetFlightInput.addEventListener("input", (e) => {
        budgetFlightVal.innerText = `$${e.target.value}`;
        updateBudgetCalculations();
    });

    // Checklist toggles
    checklistItems.forEach(item => {
        item.addEventListener("change", (e) => {
            const parent = e.target.closest(".checklist-item");
            if (e.target.checked) {
                parent.classList.add("checked");
            } else {
                parent.classList.remove("checked");
            }
            updateChecklistProgress();
            saveChecklistState();
        });
    });

    // Food Checklist toggles
    const foodCheckboxes = document.querySelectorAll(".food-checklist-container input[type='checkbox']");
    foodCheckboxes.forEach(item => {
        item.addEventListener("change", (e) => {
            const parent = e.target.closest(".checklist-item");
            if (e.target.checked) {
                parent.classList.add("checked");
            } else {
                parent.classList.remove("checked");
            }
            saveFoodChecklist();
        });
    });
}

// Generate the selected travel itinerary
function generateItinerary() {
    const leg = legSelect.value; // "both", "seoul", "tokyo"
    const style = styleSelect.value; // "classic", "culture"
    
    // Choose appropriate template
    let templateKey = `${style}-${leg}`;
    
    // Fallbacks if style combinations aren't explicitly declared
    if (!itineraryTemplates[templateKey]) {
        // Fallback to classic of same leg
        templateKey = `classic-${leg}`;
        if (!itineraryTemplates[templateKey]) {
            templateKey = "classic-both"; // Ultimate fallback
        }
    }

    const template = itineraryTemplates[templateKey];
    
    // Update labels
    tripTitleEl.innerText = template.title;
    tripDescEl.innerText = template.description;
    dayCountBadge.innerText = template.durationLabel;

    // Render cards
    itineraryContainer.innerHTML = "";
    
    template.days.forEach(day => {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card glass-panel";
        
        // Build activities markup
        let activitiesHTML = "";
        day.activities.forEach(act => {
            activitiesHTML += `
                <li class="activity-item">
                    <div class="activity-bullet"></div>
                    <div class="activity-detail">
                        <h4>${act.name}</h4>
                        <p>${act.desc}</p>
                    </div>
                </li>
            `;
        });

        dayCard.innerHTML = `
            <div class="day-header">
                <div class="day-title">
                    <span class="day-number">Day ${day.day}</span>: ${day.title}
                </div>
                <div class="day-destination">${day.location}</div>
            </div>
            
            <div class="day-visual" style="background-image: url('${day.image}');"></div>
            
            <ul class="day-activities">
                ${activitiesHTML}
            </ul>
            
            <div class="day-tips">
                <div class="tips-icon">💡</div>
                <div class="tips-text">
                    <strong>Local Cuisine Highlight:</strong> ${day.food} | 
                    <strong>Smart Tip:</strong> ${day.tip}
                </div>
            </div>
        `;
        
        itineraryContainer.appendChild(dayCard);
    });

    updateSeasonThemes();
    updateBudgetCalculations();
    renderInteractiveMap(template.days);
}

// Update Seasonal recommendations and colors
function updateSeasonThemes() {
    const season = "summer";
    const data = seasonalData[season];
    
    heroTagEl.innerText = data.tagLine;
    seasonTipTextEl.innerHTML = data.tipText;
    heroBgEl.style.background = data.heroBg;
    heroBgEl.style.backgroundSize = "cover";
    heroBgEl.style.backgroundPosition = "center";
}

// Update budget visual chart & sums
function updateBudgetCalculations() {
    let duration = 13;
    if (legSelect.value === "seoul") {
        duration = 7;
    } else if (legSelect.value === "tokyo") {
        duration = 6;
    }
    
    const hotelRate = parseInt(budgetHotelSlider.value);
    const foodRate = parseInt(budgetFoodSlider.value);
    const transportRate = parseInt(budgetTransportSlider.value);
    const actRate = parseInt(budgetActSlider.value);
    const flights = parseInt(budgetFlightInput.value);

    // Summing daily costs
    const dailySum = hotelRate + foodRate + transportRate + actRate;
    const totalCost = (dailySum * duration) + flights;

    budgetTotalAmount.innerText = `$${totalCost.toLocaleString()}`;

    // Update percentages for visual chart bar
    const totalDaily = dailySum || 1; // avoid divide by zero
    const pctHotel = (hotelRate / totalDaily) * 100;
    const pctFood = (foodRate / totalDaily) * 100;
    const pctTransport = (transportRate / totalDaily) * 100;
    const pctAct = (actRate / totalDaily) * 100;

    chartSegmentHotel.style.width = `${pctHotel}%`;
    chartSegmentFood.style.width = `${pctFood}%`;
    chartSegmentTransport.style.width = `${pctTransport}%`;
    chartSegmentAct.style.width = `${pctAct}%`;
}

// Checklist progress & local storage
function updateChecklistProgress() {
    const total = checklistItems.length;
    let checkedCount = 0;
    
    checklistItems.forEach(item => {
        if (item.checked) {
            checkedCount++;
        }
    });

    const percent = total > 0 ? (checkedCount / total) * 100 : 0;
    checklistProgressFill.style.width = `${percent}%`;
}

function saveChecklistState() {
    const state = {};
    checklistItems.forEach((item, idx) => {
        state[`item_${idx}`] = item.checked;
    });
    localStorage.setItem("japan_checklist_state", JSON.stringify(state));
}

function loadSavedChecklist() {
    const saved = localStorage.getItem("japan_checklist_state");
    if (saved) {
        try {
            const state = JSON.parse(saved);
            checklistItems.forEach((item, idx) => {
                const checked = state[`item_${idx}`];
                if (checked !== undefined) {
                    item.checked = checked;
                    const parent = item.closest(".checklist-item");
                    if (checked) {
                        parent.classList.add("checked");
                    } else {
                        parent.classList.remove("checked");
                    }
                }
            });
        } catch (e) {
            console.error("Error loading checklist state", e);
        }
    }
    updateChecklistProgress();
}

// Render dynamic interactive map based on cities visited in active itinerary
function renderInteractiveMap(days) {
    // Extract unique locations visited
    const uniqueLocations = [...new Set(days.map(d => d.location))];
    
    // Clear mockup
    mapMockupEl.innerHTML = "";
    
    // Append SVG lines connecting cities in chronological order
    let svgContent = `<svg class="route-svg" width="100%" height="100%">`;
    
    const points = [];
    days.forEach(day => {
        const coords = mapCoordinates[day.location];
        if (coords) {
            points.push(coords);
        }
    });
    
    // Draw connection lines
    if (points.length > 1) {
        svgContent += `<path d="M `;
        points.forEach((pt, idx) => {
            if (idx === 0) {
                svgContent += `${pt.x} ${pt.y}`;
            } else {
                svgContent += ` L ${pt.x} ${pt.y}`;
            }
        });
        svgContent += `" fill="none" stroke="var(--gold-leaf)" stroke-width="2" stroke-dasharray="5,5" />`;
    }
    
    svgContent += `</svg>`;
    mapMockupEl.innerHTML = svgContent;

    // Append unique city dots and labels
    uniqueLocations.forEach(loc => {
        const coords = mapCoordinates[loc];
        if (coords) {
            const dot = document.createElement("div");
            dot.className = "city-dot";
            dot.style.left = coords.x;
            dot.style.top = coords.y;
            
            const label = document.createElement("div");
            label.className = "city-label";
            label.innerText = coords.label;
            label.style.left = coords.x;
            label.style.top = coords.y;
            
            mapMockupEl.appendChild(dot);
            mapMockupEl.appendChild(label);
        }
    });
}

// Food & Cafe City Toggle & State Persistence
window.toggleFoodCity = function(city) {
    const btnSeoul = document.getElementById("btn-food-seoul");
    const btnTokyo = document.getElementById("btn-food-tokyo");
    const listSeoul = document.getElementById("food-list-seoul");
    const listTokyo = document.getElementById("food-list-tokyo");

    if (city === 'seoul') {
        btnSeoul.classList.add("active");
        btnTokyo.classList.remove("active");
        listSeoul.classList.add("active");
        listTokyo.classList.remove("active");
    } else {
        btnSeoul.classList.remove("active");
        btnTokyo.classList.add("active");
        listSeoul.classList.remove("active");
        listTokyo.classList.add("active");
    }
}

function saveFoodChecklist() {
    const foodCheckboxes = document.querySelectorAll(".food-checklist-container input[type='checkbox']");
    const state = {};
    foodCheckboxes.forEach(item => {
        state[`food_${item.dataset.city}_${item.dataset.index}`] = item.checked;
    });
    localStorage.setItem("seoul_tokyo_food_checklist", JSON.stringify(state));
}

function loadSavedFoodChecklist() {
    const saved = localStorage.getItem("seoul_tokyo_food_checklist");
    const foodCheckboxes = document.querySelectorAll(".food-checklist-container input[type='checkbox']");
    if (saved) {
        try {
            const state = JSON.parse(saved);
            foodCheckboxes.forEach(item => {
                const key = `food_${item.dataset.city}_${item.dataset.index}`;
                const checked = state[key];
                if (checked !== undefined) {
                    item.checked = checked;
                    const parent = item.closest(".checklist-item");
                    if (checked) {
                        parent.classList.add("checked");
                    } else {
                        parent.classList.remove("checked");
                    }
                }
            });
        } catch (e) {
            console.error("Error loading food checklist state", e);
        }
    }
}
