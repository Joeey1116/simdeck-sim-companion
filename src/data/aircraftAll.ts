/**
 * Every ICAO Doc 8643 aircraft type/model variant (Joey Dec 18, 2026:
 * "show every single aircraft that exists like SimBrief").
 * Source: aircraft-list dataset (ICAO Doc 8643-derived), 10363 variants /
 * 2711 unique designators. Compact pipe-delimited rows: CODE|Name|cat
 * (a=airliner b=bizjet/regional-jet t=turboprop g=GA h=helicopter).
 */
export const AIRCRAFT_ALL_RAW = `J328|328 Support Services Dornier 328JET|b
UL45|3Xtrim 3X-47 Ultra|g
TR55|3Xtrim 3X-55 Trener|g
TR55|3Xtrim 3X-LS Navigator 600|g
UL45|3Xtrim 450 Ultra|g
TR55|3Xtrim 550 Trener|g
TR55|3Xtrim Navigator 600|g
TR55|3Xtrim Trener|g
UL45|3Xtrim Ultra|g
CE22|A-41 VNS-41|g
ELSP|A2 Cz Ellipse Spirit|g
PETR|Aac SeaStar|g
BMAN|Aak Bushman|g
FMGO|Aak Flamingo|g
HRNT|Aak Hornet|g
WSP|Aak Wasp|g
A9|Aamsa A-9 Quail|g
A9|Aamsa Quail|g
JCRU|Aasi Jetcruzer|t
GAZL|Abhco Gazelle|h
GAZL|Abhco SA-342 Gazelle|h
XNON|Abs Aerolight Xenon|h
RF9|Abs RF-9|g
MIDR|Acba Midour 2|g
MIDR|ACBA-8 Midour 2|g
JACE|Ace Junior Ace|g
SACE|Ace Super Ace|g
ARKS|Aceair A-200 Aeriks 200|g
ARKS|Aceair A-200 Aeris 200|g
ARKS|Aceair Aeriks 200|g
ARKS|Aceair Aeris 200|g
CUB2|Aces High Cuby 2|g
COUG|Acro Sport Cougar|g
JACE|Acro Sport Junior Ace|g
SACE|Acro Sport Super Ace|g
ACRO|Acro Sport Super Acro-Sport|g
ACRO|Acro-Sport 1|g
ACR2|Acro-Sport 2|g
SORA|Acs (1) Sora|g
J600|Acs (2) JA-600 Skyleader 600|g
J600|Acs (2) Skyleader 600|g
SORA|ACS-100 Sora|g
T211|Ad Aerospace T-211|g
LCA|Ada LCA Tejas|b
LCA|Ada Tejas|b
RA14|Adam (1) Loisirs|g
RA14|Adam (1) RA-14 Loisirs|g
RA17|Adam (1) RA-17|g
A500|Adam (2) A-500|g
A500|Adam (2) A-500 CarbonAero|g
A700|Adam (2) A-700 AdamJet|b
A500|Adam (2) CarbonAero|g
A700|AdamJet|b
T211|Adams T-211|g
BUCA|Advanced Aeromarine Mallard|g
C21T|Advanced Aircraft Regent 1500|t
C10T|Advanced Aircraft Spirit 750|t
C10T|Advanced Aircraft Turbine P210|t
BUCA|Advanced Aviation Buccaneer|g
ADVN|Adventurer|g
EX5T|Aea Explorer 500T|t
MAVR|Aea Maverick|g
AM3|Aerfer-Aermacchi AM-3|g
AMX|Aeritalia AMX Ghibli|b
G222|Aeritalia G-222|t
AMX|Aeritalia Ghibli|b
TOR|Aeritalia Tornado|b
AM3|Aeritalia-Aermacchi AM-3|g
LA60|Aermacchi AL-60|g
LA60|Aermacchi AL-60 Conestoga|g
LA60|Aermacchi AL-60 Loadmaster|g
LA60|Aermacchi AL-60 Trojan|g
LA6T|Aermacchi AL-60 Turbine Grizzly|t
AMX|Aermacchi AMX Ghibli|b
LA60|Aermacchi Conestoga|g
F260|Aermacchi F-260E|g
F260|Aermacchi F-260F|g
AMX|Aermacchi Ghibli|b
LA60|Aermacchi Loadmaster|g
L90|Aermacchi M-290TP Redigo|t
M346|Aermacchi M-346 Master|b
M346|Aermacchi Master|b
M326|Aermacchi MB-326|b
M339|Aermacchi MB-339|b
L90|Aermacchi Redigo|t
F260|Aermacchi SF-260E|g
F260|Aermacchi SF-260F|g
F26T|Aermacchi SF-260T|t
F260|Aermacchi T-260|g
M346|Aermacchi T-346 Master|b
LA60|Aermacchi Trojan|g
LA6T|Aermacchi Turbine Grizzly|t
AC72|Aero (1) Alti Cruiser|g
AC50|Aero (1) Commander 500|g
AC52|Aero (1) Commander 520|g
AC56|Aero (1) Commander 560|g
AC68|Aero (1) Commander 680 Super|g
AC68|Aero (1) Commander 680E|g
AC68|Aero (1) Commander 680F|g
AC72|Aero (1) Commander 720 Alti Cruiser|g
AC56|Aero (1) L-26B Commander 560|g
AC68|Aero (1) L-26C Commander 680 Super|g
AC56|Aero (1) U-4A Commander 560|g
AC68|Aero (1) U-4B Commander 680 Super|g
AC68|Aero (1) U-9 Commander 680 Super|g
AE45|Aero (2) 45|g
A270|Aero (2) Ae-270 Propjet|t
L39|Aero (2) Albatros|b
L159|Aero (2) Albatros 2|b
L60|Aero (2) Brigadyr|g
BU31|Aero (2) C-104|g
MG15|Aero (2) CS-102|b
L29|Aero (2) Delfin|b
L39|Aero (2) L-139 Albatros|b
L159|Aero (2) L-159|b
L159|Aero (2) L-159 Albatros 2|b
L29|Aero (2) L-29 Delfin|b
L39|Aero (2) L-39 Albatros|b
L59|Aero (2) L-59|b
L60|Aero (2) L-60 Brigadyr|g
A270|Aero (2) Propjet|t
MG15|Aero (2) S-102|b
MG15|Aero (2) S-103|b
BU31|Aero (2) Z-131|g
AAT3|Aero (3) AT-3|g
AAT4|Aero (3) AT-4|g
P220|Aero (3) P-220-AT1|g
P220|Aero (3) P-220-AT2|g
AVTR|Aero Adventure Aventura 2|g
ZEP2|Aero Adventure Toucan|g
AB11|Aero Boero AB-115|g
AB15|Aero Boero AB-150|g
AB18|Aero Boero AB-180|g
AB95|Aero Boero AB-95|g
VO10|Aero Commander 100 Commander 100|g
JCOM|Aero Commander 1121 Jet Commander|b
M200|Aero Commander 200 Commander 200|g
AC50|Aero Commander 500 Commander 500|g
AC56|Aero Commander 560 Commander 560|g
AC68|Aero Commander 680F Commander 680F|g
AC6L|Aero Commander 680FL Grand Commander|g
AC68|Aero Commander 680FP Commander 680FP|g
AC80|Aero Commander 680T Turbo Commander|t
AC80|Aero Commander 680V Turbo Commander|t
A9|Aero Commander A-9 Ag Commander|g
A9|Aero Commander Ag Commander (A-9)|g
CLB1|Aero Commander Ag Commander (B-1)|g
SS2P|Aero Commander Ag Commander (S-2)|g
CLB1|Aero Commander B-1 Ag Commander|g
VO10|Aero Commander Commander 100|g
M200|Aero Commander Commander 200|g
AC50|Aero Commander Commander 500|g
AC56|Aero Commander Commander 560|g
AC68|Aero Commander Commander 680F|g
AC68|Aero Commander Commander 680FP|g
AC6L|Aero Commander Grand Commander|g
JCOM|Aero Commander Jet Commander|b
SS2P|Aero Commander S-2 Ag Commander|g
AC80|Aero Commander Turbo Commander (680)|t
PULS|Aero Designs Pulsar|g
R22|Aero Eli Yo-Yo|h
AGSH|Aero Gare Sea Hawker|g
PETL|Aero Itba Petrel|g
RF5|Aero Jaen RF-5 Serrania|g
RF5|Aero Jaen Serrania|g
SCUB|Aero Kuhlmann Scub|g
GAVI|Aero Mercantil 358 Gavilan|g
GAVI|Aero Mercantil Gavilan|g
TC2|Aero Mirage TC-2|g
G164|Aero Mod G-164 Super Ag Max|g
G164|Aero Mod Super Ag Max|g
GUEP|Aero Services Guepard|g
GUEP|Aero Services Guepy|g
GEPE|Aero Services Guêpe|g
GUEP|Aero Services Super Guepard|g
SGUP|Aero Spacelines 377SGT Super Guppy|t
SGUP|Aero Spacelines Super Guppy|t
OKHO|Aero-Astra Okhotnik|h
AGSH|Aero-Composites Sea Hawker|g
D11|Aero-Difusion Compostela|g
D11|Aero-Difusion D-112 Popuplane|g
D11|Aero-Difusion D-119 Popuplane|g
D11|Aero-Difusion D-1190S Compostela|g
D11|Aero-Difusion Popuplane|g
MX58|Aero-East-Europe Embera|g
MX58|Aero-East-Europe MPX-158 Embera|g
MX1T|Aero-East-Europe MXP-155 Tayrona|g
S450|Aero-East-Europe SILA-450|g
MX1T|Aero-East-Europe Tayrona|g
D11|Aero-Jodel D-11|g
MP02|Aero-Kros Czajka|g
MP02|Aero-Kros MP-02 Czajka|g
QUAS|Aeroalcool Quasar Lite|g
MX58|Aeroandina Embera|g
MX80|Aeroandina Fantasy|g
MX1T|Aeroandina Kimbaya|g
MX1T|Aeroandina MXP-1000 Tayrona|g
MX1T|Aeroandina MXP-150 Kimbaya|g
MX58|Aeroandina MXP-158 Embera|g
MX80|Aeroandina MXP-800 Fantasy|g
MX1T|Aeroandina Tayrona|g
CH70|Aerobravo Bravo|g
COZY|Aerocad AeroCanard|g
CAR|Aerocar|g
COOT|Aerocar Coot|g
MIMP|Aerocar Mini-Imp|g
COOT|Aerocar Super Coot|g
CA1P|Aerocomp CA-10 Comp Air 10|g
CA1T|Aerocomp CA-10T Comp Air 10T|t
CA1T|Aerocomp CA-10XLT Comp Air 10XLT|t
CA3|Aerocomp CA-3 Comp Air 3|g
CA4|Aerocomp CA-4 Comp Air 4|g
CA4|Aerocomp CA-4 Comp Monster|g
CA6|Aerocomp CA-6 Comp Air 6|g
CA7P|Aerocomp CA-7P Comp Air 7P|g
CA7P|Aerocomp CA-7SL Comp Air 7SL|g
CA7T|Aerocomp CA-7SLX Comp Air 7SLX|t
CA7T|Aerocomp CA-7T Comp Air 7T|t
CA8|Aerocomp CA-8 Comp Air 8|t
CA1P|Aerocomp Comp Air 10|g
CA1T|Aerocomp Comp Air 10T|t
CA1T|Aerocomp Comp Air 10XLT|t
CA3|Aerocomp Comp Air 3|g
CA4|Aerocomp Comp Air 4|g
CA6|Aerocomp Comp Air 6|g
CA7P|Aerocomp Comp Air 7P|g
CA7P|Aerocomp Comp Air 7SL|g
CA7T|Aerocomp Comp Air 7SLX|t
CA7T|Aerocomp Comp Air 7T|t
CA8|Aerocomp Comp Air 8|t
CA4|Aerocomp Comp Monster|g
EZFL|Aerocomp E-Z Flyer|g
MAME|Aerocomp Merlin|g
G800|Aerodis G-802 Orion|g
G800|Aerodis Orion|g
J177|Aerodynos Evolution|g
J177|Aerodynos JA-177 Evolution|g
J177|Aerodynos JA-177 Pingouin|g
J177|Aerodynos Pingouin|g
ISAT|Aerojames 01 Isatis|g
ISAT|Aerojames Isatis|g
ZA6|Aerokopter AK-1|h
ZA6|Aerokopter Sanka|h
ZA6|Aerokopter ZA-6 Sanka|h
LOCA|Aerolab LoCamp|g
SKIF|Aerolites AeroSkiff|g
F8L|Aeromere F-8L Falco|g
F8L|Aeromere Falco|g
RF10|Aeromot AMT-100 Ximango|g
RF10|Aeromot AMT-200 Super Ximango|g
RF10|Aeromot AMT-300 Turbo Ximango Shark|g
GURI|Aeromot AMT-600 Guri|g
GURI|Aeromot Guri|g
RF10|Aeromot Super Ximango|g
RF10|Aeromot TG-14 Super Ximango|g
RF10|Aeromot Turbo Ximango Shark|g
RF10|Aeromot Ximango|g
AR11|Aeronca 11 Chief|g
AR15|Aeronca 15 Sedan|g
AR50|Aeronca 50 Chief|g
AR5T|Aeronca 50 Tandem|g
AR6T|Aeronca 60 Tandem|g
AR6T|Aeronca 65 Defender|g
AR65|Aeronca 65 Super Chief|g
AR6T|Aeronca 65 Tandem|g
CH7A|Aeronca 7AC Champion|g
CH7A|Aeronca 7BCM|g
CH7A|Aeronca 7CC Champion|g
CH7A|Aeronca 7CCM|g
CH7A|Aeronca 7DC Champion|g
CH7A|Aeronca 7EC Traveler|g
AERK|Aeronca CF Scout|g
CH7A|Aeronca Champion|g
AR11|Aeronca Chief (11)|g
AR50|Aeronca Chief (50)|g
AR6T|Aeronca Defender|g
AR6T|Aeronca Grasshopper|g
AERK|Aeronca K Scout|g
AERK|Aeronca K Sea Scout|g
CH7A|Aeronca L-16|g
AR6T|Aeronca L-3 Grasshopper|g
AR6T|Aeronca O-58 Grasshopper|g
AERK|Aeronca Scout|g
AERK|Aeronca Sea Scout|g
AR15|Aeronca Sedan|g
AR65|Aeronca Super Chief|g
AR5T|Aeronca Tandem (50)|g
AR6T|Aeronca Tandem (60)|g
AR6T|Aeronca Tandem (65)|g
CH7A|Aeronca Traveler|g
AR6T|Aeronca YO-58 Grasshopper|g
AIRL|Aeronix Airelle|g
LGND|Aeropilot Legend|g
LAKX|Aeroplastika LAK-X|g
A19|Aeropract A-19|g
A21|Aeropract A-21 Solo|g
A23|Aeropract A-23 Dragon|g
A25|Aeropract A-25 Breeze|g
A27|Aeropract A-27|g
A33|Aeropract A-33|g
AA37|Aeropract A-37|g
A25|Aeropract Breeze|g
A23|Aeropract Dragon|g
A21|Aeropract Solo|g
AP20|Aeroprakt A-20|g
AP20|Aeroprakt A-20 Sky Cruiser|g
AP20|Aeroprakt A-20 Super Cruiser|g
AP20|Aeroprakt A-20 Varlet|g
AP20|Aeroprakt A-20 Vista|g
AP22|Aeroprakt A-22|g
AP22|Aeroprakt A-22 Foxbat|g
AP22|Aeroprakt A-22 Kelpie|g
AP22|Aeroprakt A-22 Sharik|g
AP22|Aeroprakt A-22 Valor|g
AP22|Aeroprakt A-22 Vision|g
AP24|Aeroprakt A-24 Viking|g
AP26|Aeroprakt A-26 Twin Vista|g
AP28|Aeroprakt A-28 Victor|g
AP32|Aeroprakt A-32 Vixxen|g
AP36|Aeroprakt A-36 Vulcan|g
AP22|Aeroprakt Foxbat|g
AP22|Aeroprakt Kelpie|g
AP20|Aeroprakt SA-20 Vista|g
AP26|Aeroprakt SA-26 Twin Vista|g
AP28|Aeroprakt SA-28 Victor|g
AP22|Aeroprakt Sharik|g
AP20|Aeroprakt Sky Cruiser|g
AP20|Aeroprakt Super Cruiser|g
AP26|Aeroprakt Twin Vista|g
AP22|Aeroprakt Valor|g
AP20|Aeroprakt Varlet|g
AP28|Aeroprakt Victor|g
AP24|Aeroprakt Viking|g
AP22|Aeroprakt Vision|g
AP20|Aeroprakt Vista|g
AP32|Aeroprakt Vixxen|g
AP36|Aeroprakt Vulcan|g
EFOX|Aeropro Eurofox|g
T411|Aeroprogress Aist-2|g
T101|Aeroprogress Grach|t
T101|Aeroprogress T-101 Grach|t
T411|Aeroprogress T-411 Aist-2|g
APUP|Aeropup|g
DNGO|Aeroric Dingo|t
UL2F|Aeros Flamingo|g
UL2F|Aeros UL-2000 Flamingo|g
F41E|Aerosamara El'brus|g
F41E|Aerosamara F-41 El'brus|g
KATR|Aerosamara Katran|g
MH46|Aerosette Eclipse|g
MH46|Aerosette MH-46 Eclipse|g
ALO2|Aerospatiale Alouette 2|h
ALO3|Aerospatiale Alouette 3|h
AS32|Aerospatiale AS-332B Super Puma|h
AS32|Aerospatiale AS-332B1 Super Puma|h
AS32|Aerospatiale AS-332C Super Puma|h
AS32|Aerospatiale AS-332F1 Super Puma|h
AS32|Aerospatiale AS-332L Super Puma|h
AS32|Aerospatiale AS-332L Tiger|h
AS32|Aerospatiale AS-332L1 Super Puma|h
AS3B|Aerospatiale AS-332L2 Super Puma Mk2|h
AS32|Aerospatiale AS-332M Super Puma|h
AS32|Aerospatiale AS-332M1 Super Puma|h
AS50|Aerospatiale AS-350 AStar|h
AS50|Aerospatiale AS-350 Ecureuil|h
AS50|Aerospatiale AS-350 SuperStar|h
AS55|Aerospatiale AS-355 Ecureuil 2|h
AS55|Aerospatiale AS-355 TwinStar|h
AS65|Aerospatiale AS-365 Dauphin 2|h
AS65|Aerospatiale AS-366 Dolphin|h
AS3B|Aerospatiale AS-532A2 Cougar Mk2|h
AS32|Aerospatiale AS-532SC Cougar|h
AS3B|Aerospatiale AS-532U2 Cougar Mk2|h
AS32|Aerospatiale AS-532UC Cougar|h
AS32|Aerospatiale AS-532UL Cougar|h
AS50|Aerospatiale AS-550 Fennec|h
AS55|Aerospatiale AS-555 Fennec|h
AS65|Aerospatiale AS-565 Panther|h
AS50|Aerospatiale AStar|h
PUMA|Aerospatiale CH-33 Puma|h
FOUG|Aerospatiale CM-170R Magister|b
S601|Aerospatiale Corvette|b
AS32|Aerospatiale Cougar|h
AS3B|Aerospatiale Cougar Mk2|h
S360|Aerospatiale Dauphin|h
S65C|Aerospatiale Dauphin 2 (SA-365C)|h
AS65|Aerospatiale Dolphin|h
AS50|Aerospatiale Ecureuil|h
AS55|Aerospatiale Ecureuil 2|h
TB30|Aerospatiale Epsilon|g
AS50|Aerospatiale Fennec (AS-550)|h
AS55|Aerospatiale Fennec (AS-555)|h
N262|Aerospatiale Frégate|t
GAZL|Aerospatiale Gazelle|h
AS65|Aerospatiale HH-65 Dolphin|h
AS32|Aerospatiale Hkp10 Super Puma|h
LAMA|Aerospatiale Lama|h
FOUG|Aerospatiale Magister|b
N262|Aerospatiale Mohawk 298|t
N262|Aerospatiale N-262|t
N262|Aerospatiale N-262 Frégate|t
AS65|Aerospatiale Panther|h
PUMA|Aerospatiale Puma|h
LAMA|Aerospatiale SA-315 Lama|h
ALO3|Aerospatiale SA-316 Alouette 3|h
ALO2|Aerospatiale SA-318 Alouette 2|h
ALO3|Aerospatiale SA-319 Alouette 3|h
FREL|Aerospatiale SA-321 Super Frelon|h
PUMA|Aerospatiale SA-330 Puma|h
GAZL|Aerospatiale SA-341 Gazelle|h
GAZL|Aerospatiale SA-342 Gazelle|h
S360|Aerospatiale SA-360 Dauphin|h
S360|Aerospatiale SA-361 Dauphin|h
S65C|Aerospatiale SA-365C Dauphin 2|h
AS65|Aerospatiale SA-365F Dauphin 2|h
AS65|Aerospatiale SA-365K Panther|h
AS65|Aerospatiale SA-365M Panther|h
AS65|Aerospatiale SA-365N Dauphin 2|h
AS65|Aerospatiale SA-366 Dolphin|h
S601|Aerospatiale SN-601 Corvette|b
FREL|Aerospatiale Super Frelon|h
AS32|Aerospatiale Super Puma|h
AS3B|Aerospatiale Super Puma Mk2|h
AS50|Aerospatiale SuperStar|h
TB30|Aerospatiale TB-30 Epsilon|g
AS32|Aerospatiale Tiger|h
AS55|Aerospatiale TwinStar|h
WT10|Aerospool Advantic|g
WT9|Aerospool Dynamic|g
WT10|Aerospool WT-10 Advantic|g
WT9|Aerospool WT-9 Dynamic|g
QAIL|Aerosport Quail|g
RAIL|Aerosport Rail|g
SCAM|Aerosport Scamp|g
WOPU|Aerosport Woody Pusher|g
M20P|Aerostar (1) 200|g
M20P|Aerostar (1) 201|g
M20P|Aerostar (1) 202|g
M20P|Aerostar (1) 220|g
AEST|Aerostar (1) 600|g
AEST|Aerostar (1) 601|g
M10|Aerostar (1) 90|g
FJ10|Aerostar (1) FJ-100|b
FEST|Aerostar (2) 01 Festival|g
FEST|Aerostar (2) Festival|g
YK52|Aerostar (2) Iak-52|g
MG21|Aerostar (2) Lancer|b
MG21|Aerostar (2) MiG-21 Lancer|b
FEST|Aerostar (2) R40S Festival|g
WILT|Aerostar (2) Wild Thing|g
WILT|Aerostar (2) WT-01 Wild Thing|g
WILT|Aerostar (2) WT-02 Wild Thing|g
YK52|Aerostar (2) Yak-52|g
YK52|Aerostar (2) Yak-54|g
RF10|Aerostructure RF-10|g
BREZ|Aerostyle Breezer|g
A122|Aerotec (1) A-122 Uirapuru|g
A122|Aerotec (1) T-23 Uirapuru|g
A122|Aerotec (1) Uirapuru|g
MX65|Aerotec (2) Amigo|g
MX10|Aerotec (2) Aventura|g
MX80|Aerotec (2) Fantasy|g
MX10|Aerotec (2) MXP-100 Aventura|g
MX65|Aerotec (2) MXP-650 Amigo|g
SVNH|Aerotec (2) MXP-740 Savannah|g
MX80|Aerotec (2) MXP-800 Fantasy|g
SVNH|Aerotec (2) Savannah|g
F260|Aerotech F-260F|g
F260|Aerotech SF-260F|g
P220|Aerotechnik Koala|g
L13S|Aerotechnik L-13S Super Vivat|g
L13S|Aerotechnik L-13S Vivat|g
P220|Aerotechnik P-220 Koala|g
L13S|Aerotechnik Super Vivat|g
L13S|Aerotechnik Vivat|g
PTS1|Aerotek (1) Pitts S-1 Special|g
PTS2|Aerotek (1) Pitts S-2 Special|g
HUMM|Aerotek (2) Hummingbird|g
GRIZ|Aerotek (3) Turbo Grizzly|t
EFOX|Aerotrek A-220|g
EFOX|Aerotrek A-240|g
LA8|Aerovolga Flagman|g
L6|Aerovolga L-6|g
LA8|Aerovolga LA-8 Flagman|g
TOUR|Aesl Airtourer|g
CT4|Aesl Airtrainer|g
CT4|Aesl CT-4 Airtrainer|g
OSCR|Afic Falcon|g
OSCR|Afic RSA-200 Falcon|g
G64T|Ag-Cat G-164 Super Turbine|t
G64T|Ag-Cat Super Turbine|t
MX65|Agro-Copteros Amigo|g
MX10|Agro-Copteros Aventura|g
MX10|Agro-Copteros MXP-100 Aventura|g
MX65|Agro-Copteros MXP-650 Amigo|g
SVNH|Agro-Copteros MXP-740 Savannah|g
SVNH|Agro-Copteros Savannah|g
SCAM|Agro-Copteros Scamp|g
PZ26|Agrolot Mrówka|g
PZ26|Agrolot PZL-126 Mrówka|g
A109|Agusta A-109|h
A109|Agusta A-109 Grand|h
A109|Agusta A-109 Nexus|h
A109|Agusta A-109 Power|h
A119|Agusta A-119 Koala|h
A129|Agusta A-129 Mangusta|h
UH1|Agusta AB-204|h
UH1|Agusta AB-205|h
B06|Agusta AB-206 JetRanger|h
B06|Agusta AB-206 LongRanger|h
B212|Agusta AB-212|h
B412|Agusta AB-412|h
B412|Agusta AB-412 Griffon|h
B47G|Agusta AB-47G|h
B47J|Agusta AB-47J|h
S61|Agusta AS-61A|h
S61|Agusta AS-61N|h
S61R|Agusta AS-61R|h
S61|Agusta ASH-61|h
A109|Agusta AW-109|h
A109|Agusta AW-109 Da Vinci|h
A109|Agusta AW-109 Grand|h
A109|Agusta AW-109 GrandNew|h
A109|Agusta AW-109 Nexus|h
A109|Agusta AW-109 Power|h
A109|Agusta AW-109 Trekker|h
A119|Agusta AW-119 Koala|h
A129|Agusta AW-129|h
A139|Agusta AW-139|h
A149|Agusta AW-149|h
A109|Agusta Da Vinci|h
A109|Agusta ESC-2|h
A109|Agusta Grand|h
A109|Agusta GrandNew|h
B412|Agusta Griffon|h
S61R|Agusta HH-3|h
B412|Agusta Hkp11|h
A109|Agusta Hkp15|h
UH1|Agusta Hkp3|h
B06|Agusta Hkp6 JetRanger|h
B06|Agusta JetRanger|h
A119|Agusta Koala|h
B06|Agusta LongRanger|h
A129|Agusta Mangusta|h
A109|Agusta MH-68 Stingray|h
A109|Agusta Nexus|h
H500|Agusta NH-500|h
A109|Agusta Power|h
S61|Agusta SH-3|h
A109|Agusta Stingray|h
A129|Agusta T-129|h
A109|Agusta Trekker|h
A139|Agusta UH-139|h
EH10|Agustawestland AW-101|h
EH10|Agustawestland AW-101 Merlin Joint Supporter|h
A109|Agustawestland AW-109|h
A109|Agustawestland AW-109 Grand|h
A109|Agustawestland AW-109 GrandNew|h
A109|Agustawestland AW-109 Power|h
A119|Agustawestland AW-119 Koala|h
A129|Agustawestland AW-129|h
A139|Agustawestland AW-139|h
A149|Agustawestland AW-149|h
LYNX|Agustawestland AW-159 Lynx Wildcat|h
LYNX|Agustawestland AW-159 Wildcat|h
A169|Agustawestland AW-169|h
A189|Agustawestland AW-189|h
B609|Agustawestland AW-609|t
EH10|Agustawestland Caesar|h
H47|Agustawestland Chinook|h
EH10|Agustawestland EH-101|h
EH10|Agustawestland EH-101 Merlin|h
EH10|Agustawestland EH-101 Merlin Joint Supporter|h
A109|Agustawestland Grand|h
A109|Agustawestland GrandNew|h
EH10|Agustawestland HH-101 Caesar|h
A139|Agustawestland HH-139|h
H47|Agustawestland ICH-47 Chinook|h
A119|Agustawestland Koala|h
LYNX|Agustawestland Lynx Wildcat|h
EH10|Agustawestland MCH-101|h
EH10|Agustawestland Merlin|h
EH10|Agustawestland Merlin Joint Supporter|h
A109|Agustawestland Power|h
EH10|Agustawestland SH-101|h
LYNX|Agustawestland Super Lynx|h
EH10|Agustawestland UH-101|h
A139|Agustawestland UH-139|h
A139|Agustawestland VH-139|h
LYNX|Agustawestland WG-13 Super Lynx|h
LYNX|Agustawestland Wildcat|h
RJ1H|Ai(R) Avroliner (RJ-100)|b
RJ70|Ai(R) Avroliner (RJ-70)|b
RJ85|Ai(R) Avroliner (RJ-85)|b
JS41|Ai(R) BAe-4100 Jetstream 41|t
JS41|Ai(R) Jetstream 41|t
RJ1H|Ai(R) RJ-100 Avroliner|b
RJ70|Ai(R) RJ-70 Avroliner|b
RJ85|Ai(R) RJ-85 Avroliner|b
SV4|Aiaa SV-4|g
AEST|Aicsa Aerostar|g
AN2|Aicsa An-2|g
P28A|Aicsa Archer 2|g
P28A|Aicsa Cherokee (PA-28-140/180)|g
P28B|Aicsa Cherokee (PA-28-235)|g
P28A|Aicsa Cherokee Archer|g
P28A|Aicsa Cherokee Archer 2|g
P28R|Aicsa Cherokee Arrow|g
P28R|Aicsa Cherokee Arrow 2|g
P28B|Aicsa Cherokee Charger|g
P28A|Aicsa Cherokee Cruiser|g
P28B|Aicsa Cherokee Pathfinder|g
PA32|Aicsa Cherokee Six|g
P28A|Aicsa Cherokee Warrior 2|g
PAY2|Aicsa Cheyenne 2|t
PAY2|Aicsa Cheyenne 2XL|t
PAY3|Aicsa Cheyenne 3|t
PA31|Aicsa Chieftain|g
P28B|Aicsa Dakota|g
P32R|Aicsa Lance|g
PA31|Aicsa Navajo|g
PA31|Aicsa Navajo Chieftain|g
PA31|Aicsa Navajo CR|g
P28A|Aicsa PA-28-140 Cherokee|g
P28A|Aicsa PA-28-140 Cherokee Cruiser|g
P28A|Aicsa PA-28-161 Cherokee Warrior 2|g
P28A|Aicsa PA-28-161 Warrior 2|g
P28A|Aicsa PA-28-180 Cherokee|g
P28A|Aicsa PA-28-180 Cherokee Archer|g
P28A|Aicsa PA-28-181 Archer 2|g
P28A|Aicsa PA-28-181 Cherokee Archer 2|g
P28B|Aicsa PA-28-201T Turbo Dakota|g
P28B|Aicsa PA-28-235 Cherokee|g
P28B|Aicsa PA-28-235 Cherokee Charger|g
P28B|Aicsa PA-28-235 Cherokee Pathfinder|g
P28B|Aicsa PA-28-236 Dakota|g
P28R|Aicsa PA-28R-180 Cherokee Arrow|g
P28R|Aicsa PA-28R-200 Cherokee Arrow 2|g
P28S|Aicsa PA-28R-201T Turbo Arrow 3|g
P28S|Aicsa PA-28R-201T Turbo Cherokee Arrow 3|g
P28U|Aicsa PA-28RT-201T Turbo Arrow 4|g
PA30|Aicsa PA-30 Twin Comanche|g
PA31|Aicsa PA-31-310 Navajo|g
PA31|Aicsa PA-31-325 Navajo CR|g
PA31|Aicsa PA-31-350 Chieftain|g
PA31|Aicsa PA-31-350 Navajo Chieftain|g
PAY2|Aicsa PA-31T-620 Cheyenne 2|t
PAY2|Aicsa PA-31T2-620 Cheyenne 2XL|t
PA32|Aicsa PA-32 Cherokee Six|g
PA32|Aicsa PA-32 Saratoga|g
PA32|Aicsa PA-32 Six|g
PA32|Aicsa PA-32 Turbo Saratoga|g
P32R|Aicsa PA-32R-300 Lance|g
P32R|Aicsa PA-32R-301T Turbo Saratoga SP|g
P32T|Aicsa PA-32RT Turbo Lance 2|g
PA34|Aicsa PA-34 Seneca|g
PA36|Aicsa PA-36 Pawnee Brave|g
PA38|Aicsa PA-38 Tomahawk|g
PAY3|Aicsa PA-42-720 Cheyenne 3|t
PA44|Aicsa PA-44 Seminole|g
PA36|Aicsa Pawnee Brave|g
PA32|Aicsa Saratoga|g
PA44|Aicsa Seminole|g
PA34|Aicsa Seneca|g
PA32|Aicsa Six|g
PA38|Aicsa Tomahawk|g
P28S|Aicsa Turbo Arrow 3|g
P28U|Aicsa Turbo Arrow 4|g
P28S|Aicsa Turbo Cherokee Arrow 3|g
P28B|Aicsa Turbo Dakota|g
P32T|Aicsa Turbo Lance 2|g
PA32|Aicsa Turbo Saratoga|g
P32R|Aicsa Turbo Saratoga SP|g
PA30|Aicsa Twin Comanche|g
P28A|Aicsa Warrior 2|g
CH1|Aidc A-CH-1 Chung-Tsing|t
AT3|Aidc AT-3 Tzu-Chung|b
CKUO|Aidc Ching-Kuo|b
F5|Aidc Chung-Cheng|b
CH1|Aidc Chung-Tsing|t
F5|Aidc F-5 Chung-Cheng|b
CKUO|Aidc F-CK-1 Ching-Kuo|b
CH1|Aidc R-CH-1 Chung-Tsing|t
CH1|Aidc T-CH-1 Chung-Tsing|t
AT3|Aidc Tzu-Chung|b
UH1|Aidc UH-1|h
RV6|Aiep Air Beetle|g
RV6|Aii AVA-202|g
M18|Aii AVA-303|g
A748|Ail 748|t
UM18|Air & Space 18|h
TSTR|Air & Space Twinstar|h
CMD1|Air Command Commander 147|h
CMDE|Air Command Commander Elite Side-by-Side|h
CMDT|Air Command Commander Elite Tandem|h
EPIC|Air Epic Dynasty|t
ELIT|Air Epic Elite|b
ESCA|Air Epic Escape|t
EPIC|Air Epic LT|t
EVIC|Air Epic Victory|b
FU24|Air Parts Fletcher FU-24|g
ERCO|Air Products F-1 Aircoupe|g
AT2P|Air Tractor AT-250|g
AT3P|Air Tractor AT-300|g
AT3P|Air Tractor AT-301|g
AT3T|Air Tractor AT-302|t
AT3T|Air Tractor AT-400|t
AT3P|Air Tractor AT-401|g
AT3T|Air Tractor AT-402|t
AT5P|Air Tractor AT-501|g
AT5T|Air Tractor AT-502|t
AT5T|Air Tractor AT-503|t
AT5T|Air Tractor AT-504|t
AT6T|Air Tractor AT-602|t
AT8T|Air Tractor AT-802|t
AT8T|Air Tractor AT-802 Fire Boss|t
AT8T|Air Tractor Fire Boss|t
FOUG|Air-Fouga CM-170R Magister|b
FOUG|Air-Fouga Magister|b
WILT|Air-Light Wild Thing|g
WILT|Air-Light WT-01 Wild Thing|g
WILT|Air-Light WT-02 Wild Thing|g
BCS1|Airbus A-220-100|b
BCS1|Airbus A-220-100 ACJ TwoTwenty|b
BCS3|Airbus A-220-300|b
A30B|Airbus A-300B2|a
A30B|Airbus A-300B2-1|a
A30B|Airbus A-300B2-100|a
A30B|Airbus A-300B2-200|a
A30B|Airbus A-300B2K-3|a
A30B|Airbus A-300B4-100|a
A30B|Airbus A-300B4-2|a
A30B|Airbus A-300B4-200|a
A306|Airbus A-300B4-600|a
A30B|Airbus A-300C4-200|a
A306|Airbus A-300C4-600|a
A30B|Airbus A-300F4-200|a
A306|Airbus A-300F4-600|a
A3ST|Airbus A-300ST Beluga|a
A3ST|Airbus A-300ST Super Transporter|a
A310|Airbus A-310|a
A318|Airbus A-318|b
A318|Airbus A-318 Elite|b
A319|Airbus A-319|b
A319|Airbus A-319 ACJ|b
A19N|Airbus A-319neo|b
A320|Airbus A-320|b
A320|Airbus A-320 Prestige|b
A20N|Airbus A-320neo|b
A321|Airbus A-321|b
A21N|Airbus A-321neo|b
A332|Airbus A-330-200|a
A332|Airbus A-330-200 Prestige|a
A333|Airbus A-330-300|a
A337|Airbus A-330-700 Beluga XL|a
A338|Airbus A-330-800|a
A339|Airbus A-330-900|a
A332|Airbus A-330-MRTT|a
A332|Airbus A-330-MRTT Phenix|a
A332|Airbus A-330-MRTT Voyager|a
A342|Airbus A-340-200|a
A342|Airbus A-340-200 Prestige|a
A343|Airbus A-340-300|a
A343|Airbus A-340-300 Prestige|a
A345|Airbus A-340-500|a
A345|Airbus A-340-500 Prestige|a
A346|Airbus A-340-600|a
A346|Airbus A-340-600 Prestige|a
A35K|Airbus A-350-1000 XWB|a
A35K|Airbus A-350-1000 XWB Prestige|a
A359|Airbus A-350-900 XWB|a
A359|Airbus A-350-900 XWB Prestige|a
A388|Airbus A-380-800|b
A388|Airbus A-380-800 Prestige|b
A400|Airbus A-400M Atlas|t
A400|Airbus A-400M Grizzly|t
A319|Airbus ACJ (A-319)|b
BCS1|Airbus ACJ TwoTwenty|b
A19N|Airbus ACJ-319neo|b
A20N|Airbus ACJ-320neo|b
A338|Airbus ACJ-330-800|a
A339|Airbus ACJ-330-900|a
A35K|Airbus ACJ-350-1000|a
A359|Airbus ACJ-350-900|a
C295|Airbus Amazonas|t
A400|Airbus Atlas|t
A3ST|Airbus Beluga|a
A337|Airbus Beluga XL|a
C212|Airbus C-212|t
C295|Airbus C-295|t
C295|Airbus C-295 Persuader|t
A310|Airbus CC-150 Polaris|a
CN35|Airbus CN-235|t
CN35|Airbus CN-235 Persuader|t
A332|Airbus Cygnus|a
EFAN|Airbus E-Fan|g
A318|Airbus Elite|b
A400|Airbus Grizzly|t
CN35|Airbus HC-144 Ocean Sentry|t
AS32|Airbus Helicopters AS-332C Super Puma|h
AS32|Airbus Helicopters AS-332L1 Super Puma|h
AS50|Airbus Helicopters AS-350 Ecureuil|h
AS50|Airbus Helicopters AS-350 SuperStar|h
AS55|Airbus Helicopters AS-355 Ecureuil 2|h
AS65|Airbus Helicopters AS-365 Dauphin 2|h
AS32|Airbus Helicopters AS-532AL Cougar|h
AS50|Airbus Helicopters AS-550 Fennec|h
AS65|Airbus Helicopters AS-565 Panther|h
EC35|Airbus Helicopters Bluecopter|h
EC20|Airbus Helicopters Colibri|h
AS32|Airbus Helicopters Cougar|h
EC25|Airbus Helicopters Cougar Mk2+|h
AS65|Airbus Helicopters Dauphin 2|h
EC20|Airbus Helicopters EC-120 Colibri|h
EC30|Airbus Helicopters EC-130|h
EC35|Airbus Helicopters EC-135|h
EC35|Airbus Helicopters EC-135 Bluecopter|h
EC55|Airbus Helicopters EC-155|h
EC25|Airbus Helicopters EC-225 Super Puma Mk2+|h
EC35|Airbus Helicopters EC-635|h
TIGR|Airbus Helicopters EC-665 Tiger|h
TIGR|Airbus Helicopters EC-665 Tigre|h
EC25|Airbus Helicopters EC-725 Cougar Mk2+|h
AS50|Airbus Helicopters Ecureuil|h
AS55|Airbus Helicopters Ecureuil 2|h
AS50|Airbus Helicopters Fennec|h
EC20|Airbus Helicopters H-120 Colibri|h
AS50|Airbus Helicopters H-125 Ecureuil|h
AS50|Airbus Helicopters H-125 Fennec|h
AS50|Airbus Helicopters H-125 SuperStar|h
EC30|Airbus Helicopters H-130|h
EC35|Airbus Helicopters H-135|h
EC55|Airbus Helicopters H-155|h
H160|Airbus Helicopters H-160|h
AS32|Airbus Helicopters H-215|h
EC25|Airbus Helicopters H-225 Cougar Mk2+|h
EC25|Airbus Helicopters H-225 Super Puma Mk2+|h
AS65|Airbus Helicopters Panther|h
AS32|Airbus Helicopters Super Puma|h
EC25|Airbus Helicopters Super Puma Mk2+|h
AS50|Airbus Helicopters SuperStar|h
TIGR|Airbus Helicopters Tiger|h
TIGR|Airbus Helicopters Tigre|h
EC75|Airbus Helicopters-Harbin EC-175|h
EC75|Airbus Helicopters-Harbin H-175|h
EC75|Airbus Helicopters-Harbin Z-15|h
EC45|Airbus Helicopters-Kawasaki BK-117C-2|h
EC45|Airbus Helicopters-Kawasaki BK-117D|h
EC45|Airbus Helicopters-Kawasaki BK-117D Jupiter|h
EC45|Airbus Helicopters-Kawasaki EC-145|h
EC45|Airbus Helicopters-Kawasaki EC-645|h
EC45|Airbus Helicopters-Kawasaki H-145|h
EC45|Airbus Helicopters-Kawasaki H-145 Jupiter|h
EC45|Airbus Helicopters-Kawasaki Jupiter|h
EC45|Airbus Helicopters-Kawasaki Lakota|h
EC45|Airbus Helicopters-Kawasaki UH-72 Lakota|h
A332|Airbus KC-30|a
A332|Airbus KC-330 Cygnus|a
CN35|Airbus Ocean Sentry|t
C295|Airbus Persuader (C-295)|t
CN35|Airbus Persuader (CN-235)|t
A332|Airbus Phenix|a
A310|Airbus Polaris|a
A320|Airbus Prestige (A-320)|b
A332|Airbus Prestige (A-330-200)|a
A342|Airbus Prestige (A-340-200)|a
A343|Airbus Prestige (A-340-300)|a
A345|Airbus Prestige (A-340-500)|a
A346|Airbus Prestige (A-340-600)|a
A35K|Airbus Prestige (A-350-1000)|a
A359|Airbus Prestige (A-350-900)|a
A388|Airbus Prestige (A-380-800)|b
C295|Airbus SC-105 Amazonas|t
A3ST|Airbus Super Transporter|a
A319|Airbus VC-1 ACJ|b
A332|Airbus Voyager|a
VW10|Airconcept Airbuggy|g
VW10|Airconcept VoWi-10 Airbuggy|g
ERCO|Aircoupe|g
SPGY|Aircraft Designs Sportster Gyro|h
STAL|Aircraft Designs Stallion|g
STAL|Aircraft Designs Super Stallion|g
STAT|Aircraft Designs Turbine Stallion|t
BU20|Aircraft Hydro-Forming Bushmaster 2000|g
L410|Aircraft Industries L-410 Turbolet|t
L410|Aircraft Industries Turbolet|t
A9|Aircraft Parts A-9 Quail|g
A9|Aircraft Parts Quail|g
BLKS|Aircraft Spruce Baby Lakes|g
BLKS|Aircraft Spruce Buddy Baby Lakes|g
RODS|Aircraft Spruce DR-107 One Design|g
R109|Aircraft Spruce DR-109 Rhino|g
RODS|Aircraft Spruce One Design|g
R109|Aircraft Spruce Rhino|g
BLKS|Aircraft Spruce Super Baby Lakes|g
TAIL|Aircraft Spruce Tailwind|g
VWIT|Aircraft Spruce V-Witt|g
TAIL|Aircraft Spruce W-10 Tailwind|g
ATAC|Aircraft Technologies Acro 1|g
ATIS|Aircraft Technologies Atlantis|g
M360|Aircraft Technologies Meyer-360|g
AVID|Airdale Avid Flyer|g
SCOM|Airdale Comet|g
AVID|Airdale Flyer|g
MAGN|Airdale Magnum|g
SPUP|Airdrome Aeroplanes Sopwith Pup Replica|g
PA18|Airframes-Dakota Cub S-18 Super 18|g
PA18|Airframes-Dakota Cub Super 18|g
ALSL|Airlony Skylane|g
SMAX|Airmax M-22 SeaMax|g
SMAX|Airmax SeaMax|g
ONE|Airnet One|g
JFOX|Airo 1|g
UF10|Airo 5|g
SLG2|Airplane Factory Sling 2|g
SLG4|Airplane Factory Sling 4|g
SLG4|Airplane Factory Sling 4 TSi|g
SLG2|Airplane Factory Sling LSA|g
SNTA|Airsport Sonata|g
DHC2|Airtech (1) Beaver|g
DHC2|Airtech (1) DHC-2-PZL3S Beaver|g
DHC3|Airtech (1) DHC-3-1000 Otter|g
DHC3|Airtech (1) DHC-3-PZL3S Otter|g
DHC3|Airtech (1) Otter|g
CN35|Airtech (2) CN-235|t
CN35|Airtech (2) CN-235 Persuader|t
CN35|Airtech (2) Persuader|t
I115|Aisa I-115|g
I11B|Aisa I-11B Peque|g
I11B|Aisa Peque|g
TAIL|Ajep Tailwind|g
TAIL|Ajep W-8 Tailwind|g
C02T|Aji Turbo Star 402|t
C14T|Aji Turbo Star 414|t
B13|Akaflieg Berlin B-13|g
D39|Akaflieg Darmstadt D-39|g
AK1|Akaflieg Karlsruhe AK-1|g
MU23|Akaflieg Munchen Mü-23 Saurier|g
SCRO|Akaflieg Munchen Mü-30 Schlacro|g
MU23|Akaflieg Munchen Saurier|g
SCRO|Akaflieg Munchen Schlacro|g
FNKB|Akron Funk B|g
CP10|Akrotech Europe CAP-10|g
CP22|Akrotech Europe CAP-222|g
CP23|Akrotech Europe CAP-232|g
G200|Akrotech G-200|g
G202|Akrotech G-202|g
MLER|Alanne Moottori-Lerche|g
C27J|Alenia Aermacchi C-27J Spartan|t
F260|Alenia Aermacchi F-260E|g
F260|Alenia Aermacchi F-260F|g
C27J|Alenia Aermacchi HC-27J Spartan|t
M346|Alenia Aermacchi M-346 Master|b
M346|Alenia Aermacchi Master|b
M339|Alenia Aermacchi MB-339|b
C27J|Alenia Aermacchi MC-27J Praetorian|t
C27J|Alenia Aermacchi Praetorian|t
F260|Alenia Aermacchi SF-260E|g
F260|Alenia Aermacchi SF-260F|g
F26T|Alenia Aermacchi SF-260T|t
C27J|Alenia Aermacchi Spartan|t
M346|Alenia Aermacchi T-346 Master|b
AMX|Alenia AMX Ghibli|b
HAR|Alenia AV-8 Harrier|b
G222|Alenia C-27A Spartan|t
C27J|Alenia C-27J Spartan|t
EUFI|Alenia Eurofighter 2000|b
G222|Alenia G-222|t
AMX|Alenia Ghibli|b
HAR|Alenia Harrier|b
C27J|Alenia HC-27J Spartan|t
G222|Alenia Spartan (C-27A)|t
C27J|Alenia Spartan (C-27J)|t
EUFI|Alenia Typhoon|b
BL17|Alexandria 17 Super Viking|g
BL17|Alexandria Super Viking|g
A211|Alfa-M A-211|g
B36T|Allison 36 Turbine Bonanza|t
B36T|Allison Turbine Bonanza|t
PAGO|Alms ADV-01 Papango|g
SAVG|Alms Callao|g
J300|Alms J-300 Joker|g
J300|Alms Joker|g
PAGO|Alms Papango|g
ERCO|Alon A-2 Aircoupe|g
ERCO|Alon Aircoupe|g
CHCS|Alpaero Choucas|g
D11|Alpavia D-117|g
RF3|Alpavia RF-3|g
RF4|Alpavia RF-4|g
R200|Alpha 120|g
R200|Alpha 160|g
R200|Alpha Aviation R-2120 Alpha 120|g
R200|Alpha Aviation R-2160 Alpha 160|g
JAJ5|Alpha J-5 Marco|g
JAJ5|Alpha Marco|g
ES11|Alpi AH-130 Syton|h
PNR2|Alpi Pioneer 200|g
PNR2|Alpi Pioneer 230|g
PNR3|Alpi Pioneer 300|g
PNR3|Alpi Pioneer 330|g
PNR4|Alpi Pioneer 400|g
ES11|Alpi Syton|h
AV68|Alpla AVO-68 Samburo|g
AV68|Alpla Samburo|g
ALC1|Altair Coelho AC-11|g
BD5|Alturair BD-5B Micro|g
BD5|Alturair BD-5G Micro|g
BD5J|Alturair BD-5J Micro|b
BD5|Alturair Micro (BD-5B/G)|g
BD5J|Alturair Micro (BD-5J)|b
POLI|Alvarez Polliwagen|g
DEAG|Amax Double Eagle|h
KTOO|Amax J-6 Karatoo|g
KTOO|Amax Karatoo|g
SPOR|Amax Sport 1700|g
VIXN|Amax Vixen|g
ROND|Ambrosini F-4 Rondone|g
ROND|Ambrosini Rondone|g
TB05|Amc Texas Bullet 205|g
CH2T|Amd Alarus|g
CH2T|Amd CH-2000 Alarus|g
CH2T|Amd CH-2000 Zénith|g
CH60|Amd CH-601 Zodiac|g
CH65|Amd CH-650 Zodiac|g
CH75|Amd CH-750 Cruzer|g
CH75|Amd CH-750 Stol|g
CH75|Amd Cruzer|g
MX1T|Amd MXP-150 Patriot|g
MX1T|Amd Patriot|g
CH75|Amd Stol|g
CH60|Amd Zodiac (CH-601)|g
CH65|Amd Zodiac (CH-650)|g
CH2T|Amd Zénith|g
EAGT|Ameagle American Eaglet|g
AA1|American AA-1 Tr2|g
AA1|American AA-1 Trainer|g
AA1|American AA-1 Yankee|g
AA5|American AA-5 Traveler|g
VSON|American Affordable Vision|g
FALC|American Aircraft Falcon XP|g
SPHA|American Autogyro SparrowHawk|h
SPHA|American Autogyro Spinus|h
CH7A|American Champion 7EC Champ|g
CH7A|American Champion 7ECA Citabria Aurora|g
CH7B|American Champion 7GCAA Citabria Adventure|g
CH7B|American Champion 7GCAA Citabria Ultimate Adventure|g
CH7B|American Champion 7GCBC Citabria Explorer|g
CH7B|American Champion 7GCBC Citabria High Country Explorer|g
BL8|American Champion 8 Scout|g
BL8|American Champion 8 Super Decathlon|g
CH7A|American Champion Champ|g
CH7B|American Champion Citabria Adventure|g
CH7A|American Champion Citabria Aurora|g
CH7B|American Champion Citabria Explorer|g
CH7B|American Champion Citabria High Country Explorer|g
CH7B|American Champion Citabria Ultimate Adventure|g
BL8|American Champion Scout|g
BL8|American Champion Super Decathlon|g
AEA1|American Eagle A-1|g
AEA1|American Eagle A-101|g
AA5|American General AG-5 Tiger|g
AA5|American General Tiger|g
JDOE|American Homebuilts John Doe|g
PA11|American Legend AL-11C Legend Cub Special|g
PA18|American Legend AL-18 MOAC|g
PA18|American Legend AL-18 Super Legend|g
J3|American Legend AL-3C Legend Cub|g
J3|American Legend Legend Cub|g
PA11|American Legend Legend Cub Special|g
PA18|American Legend MOAC|g
PA18|American Legend Super Legend|g
ULTS|American Sportscopter Ultrasport 496|h
AA1|American Tr2|g
AA1|American Trainer|g
AA5|American Traveler|g
AA1|American Yankee|g
BLBU|Ameur Altania|g
BLBU|Ameur Balbuzard|g
BLBU|Ameur Baljims|g
TFK2|Ams-Flight Carat|g
AMX|AMX|b
AMX|Amx A-1|b
AMX|AMX Ghibli|b
TARO|Anahuac Tauro|g
KFIS|Anderson EA-1 Kingfisher|g
KFIS|Anderson Kingfisher|g
T250|Anderson-Greenwood 51|g
T250|Anderson-Greenwood Aries|g
T250|Anderson-Greenwood T-250 Aries|g
JUNR|Andreasson BA-7|g
JUNR|Andreasson MFI-9|g
ANGL|Angel|g
ANGL|Angel 44 Angel|g
KTOO|Anglin J-6 Karatoo|g
KTOO|Anglin Karatoo|g
SWAK|Anglin Space Walker 1|g
SWAK|Anglin Space Walker 2|g
TRIS|Anglo Normandy BN-2A Mk3 Trislander|g
TRIS|Anglo Normandy Trislander|g
P220|Antoniewski P-220S-AT1|g
P220|Antoniewski P-220S-AT2|g
P220|Antoniewski P-220S-AT3|g
AN12|Antonov An-12|t
A124|Antonov An-124 Ruslan|a
A140|Antonov An-140|t
A148|Antonov An-148|b
A158|Antonov An-158|b
A178|Antonov An-178|b
AN2|Antonov An-2|g
AN22|Antonov An-22 Antheus|t
A225|Antonov An-225 Mriya|a
AN24|Antonov An-24|t
AN26|Antonov An-26|t
AN28|Antonov An-28|t
AN3|Antonov An-3|t
AN30|Antonov An-30|t
AN32|Antonov An-32|t
AN32|Antonov An-32 Firekiller|t
AN32|Antonov An-32 Sutlej|t
AN38|Antonov An-38|t
AN70|Antonov An-70|t
AN72|Antonov An-72|b
AN72|Antonov An-74-100|b
AN72|Antonov An-74-200|b
A743|Antonov An-74-300|b
AN8|Antonov An-8|t
AN22|Antonov Antheus|t
AN32|Antonov Firekiller|t
A225|Antonov Mriya|a
A124|Antonov Ruslan|a
AN32|Antonov Sutlej|t
AJET|Aoi Alpha Jet|b
TUCA|Aoi EMB-312 Tucano|t
TUCA|Aoi Tucano|t
ZIA|Applebay Zia|g
DRTG|Applegate & Weyant Dart GC|g
A210|Aquila A-210|g
A210|Aquila A-211|g
A210|Aquila A-212|g
A210|Aquila AT-01|g
AR79|Arado Ar-79|g
RF47|Arc Atlantique RF-47|g
CE22|Arc-41 VNS-41|g
S4|Arctic Privateer|g
S1|Arctic S-1 Arctic Tern|g
S4|Arctic S-4 Privateer|g
S1|Arctic Tern|g
F26T|Ardc Layang|t
ALIG|Arion Lightning|g
ALIG|Arion LS-1 Lightning|g
METR|Armstrong Whitworth Meteor|b
SHAW|Armstrong Whitworth Sea Hawk|b
AVTR|Arnet Pereyra Aventura 2|g
BUCA|Arnet Pereyra Buccaneer|g
SAB2|Arnet Pereyra Sabre 2|g
ZEP2|Arnet Pereyra Toucan|g
ZEP2|Arnet Pereyra Zephyr 2|g
ARWF|Arrow (1) F Sport|g
ARWF|Arrow (1) Sport|g
YARR|Arrow (2) Yarrow Arrow|g
ARV1|Arv Super 2|g
ARV1|ARV-1 Super 2|g
BEVR|Asap Beaver|g
CHIN|Asap Chinook|g
ARV1|Asl ARV-1 Opus 280|g
ARV1|Asl Opus 280|g
ASO4|Asso 4 Whisky|g
L181|Associated Air Liberty 181|g
F18H|Asta AF-18 Hornet|b
F18H|Asta ATF-18 Hornet|b
F18H|Asta Hornet|b
H60|Asta S-70 Seahawk|h
H60|Asta Seahawk|h
PAT2|Atac Patriot 2|g
ZEPH|Atec 122 Zephyr|g
FAET|Atec 321 Faeta|g
FAET|Atec 322 Faeta|g
FAET|Atec Faeta|g
OMSD|Atec Omsider|g
ZEPH|Atec Zephyr|g
LA60|Atlas AL-60 Kudu|g
AM3|Atlas AM-3 Bosbok|g
PC7|Atlas Astra|t
AM3|Atlas Bosbok|g
MIRA|Atlas Cheetah|b
RVAL|Atlas CSH-2 Rooivalk|h
M326|Atlas Impala|b
LA60|Atlas Kudu|g
M326|Atlas MB-326 Impala|b
AS32|Atlas Oryx|h
PC7|Atlas PC-7 Astra|t
RVAL|Atlas Rooivalk|h
AS32|Atlas SA-330 Oryx|h
AT76|ATR P-72|t
AT44|Atr Surveyor (ATR-42-400)|t
AT45|Atr Surveyor (ATR-42-500)|t
AT43|ATR-42-300|t
AT43|ATR-42-320|t
AT44|ATR-42-400|t
AT44|ATR-42-400 Surveyor|t
AT45|ATR-42-500|t
AT45|ATR-42-500 Surveyor|t
AT46|ATR-42-600|t
AT72|ATR-72-201|t
AT72|ATR-72-202|t
AT73|ATR-72-211|t
AT73|ATR-72-212|t
AT75|ATR-72-212A (500)|t
AT76|ATR-72-212A (600)|t
AT75|ATR-72-500|t
AT76|ATR-72-600|t
AUS5|Auster 5|g
AUS5|Auster 5 Alpha|g
AUS6|Auster 6A|g
ADVE|Auster Adventurer|g
J1|Auster Aiglet|g
AIGT|Auster Aiglet Trainer|g
J1|Auster Alpha|g
ALPI|Auster Alpine|g
AUS6|Auster AOP6|g
AUS9|Auster AOP9|g
AUJ4|Auster Archer|g
AUJ2|Auster Arrow|g
ACAR|Auster Autocar|g
J1|Auster Autocrat|g
AUS9|Auster B5|g
D4|Auster D-4|g
D5|Auster D-5|g
D6|Auster D-6|g
AUS5|Auster J|g
J1|Auster J-1 Aiglet|g
J1|Auster J-1 Alpha|g
J1|Auster J-1 Autocrat|g
J1|Auster J-1 Kingsland|g
J1|Auster J-1 Workmaster|g
AUJ2|Auster J-2 Arrow|g
AUJ4|Auster J-4 Archer|g
ADVE|Auster J-5 Adventurer|g
ACAR|Auster J-5B Autocar|g
ACAR|Auster J-5E Autocar|g
AIGT|Auster J-5F Aiglet Trainer|g
ACAR|Auster J-5G Autocar|g
ACAR|Auster J-5H Autocar|g
AIGT|Auster J-5K Aiglet Trainer|g
AIGT|Auster J-5L Aiglet Trainer|g
ACAR|Auster J-5P Autocar|g
ALPI|Auster J-5Q Alpine|g
ALPI|Auster J-5R Alpine|g
ACAR|Auster J-5T Autocar|g
ACAR|Auster J-5V Autocar|g
AUS6|Auster K|g
J1|Auster Kingsland|g
AUS7|Auster Q|g
AUS7|Auster T7|g
J1|Auster Workmaster|g
DRIF|Austflight Drifter|g
TIGR|Australian Aerospace EC-665 Tiger|h
NH90|Australian Aerospace MRH-90|h
TIGR|Australian Aerospace Tiger|h
UBAT|Australite Ultrabat|g
CDUS|Autogyro Calidus|h
CLON|Autogyro Cavalon|h
MT|Autogyro MT-03|h
MT|Autogyro MTOSport|h
A27|Avantage A-27|g
A29|Avantage A-29|g
A31|Avantage A-31 Spectrum|g
A35|Avantage A-35 Scanner|g
A35|Avantage Scanner|g
A31|Avantage Spectrum|g
J328|Avcraft Dornier 328JET|b
VL3|Aveko Flamingo|g
VL3|Aveko Sprint|g
VL3|Aveko VL-3|g
VL3|Aveko VL-3 Flamingo|g
VL3|Aveko VL-3 Sprint|g
FL3|Avia (1) L-3 Aviastarlet|g
IL14|Avia (2) Av-14|g
ACRD|Avia (3) Accord|g
LAKX|Avia Baltika LAK-X|g
BL19|Aviabellanca 19 Skyrocket|g
BL19|Aviabellanca Skyrocket|g
A16|Aviadesign A-16 Sport Falcon|g
A16|Aviadesign Sport Falcon|g
YNHL|Aviaimpex KT-112 Yanhol|h
YNHL|Aviaimpex Yanhol|h
VG3T|Aviakit Vega 3000|g
NIBB|Aviamilano F-14 Nibbio|g
F8L|Aviamilano F-8L Falco|g
F8L|Aviamilano Falco|g
NIBB|Aviamilano Nibbio|g
P19|Aviamilano P-19 Scricciolo|g
P19|Aviamilano Scricciolo|g
FL3|Aviastarlet|g
AC5M|Aviastroitel AC-5M|g
M110|Aviat 110 Special|g
HUSK|Aviat A-1 Husky|g
HUSK|Aviat A-1 Husky Pup|g
EAGL|Aviat Eagle|g
HUSK|Aviat Husky|g
HUSK|Aviat Husky Pup|g
PTS1|Aviat Pitts S-1 Special|g
PTS2|Aviat Pitts S-2 Special|g
PTSS|Aviat S-1-11 Super Stinker|g
M110|Aviat Special|g
PTSS|Aviat Super Stinker|g
C185|Aviatech Super Cyclone|g
A251|Aviatik-Alyans Aleks-251|g
A900|Aviatika Acrobat|g
A890|Aviatika MAI-890|g
A900|Aviatika MAI-900 Acrobat|g
A910|Aviatika MAI-910|g
A910|Aviatika MAI-960|g
ALBU|Aviation Development Alaskan Bushmaster|g
MGNM|Aviation Enterprises Magnum|g
JAJ5|Aviation Farm J-5 Marco|g
JAJ5|Aviation Farm Marco|g
ARV1|Aviation Scotland ARV-1 Super 2|g
ARV1|Aviation Scotland Super 2|g
CARV|Aviation Traders ATL-98 Carvair|g
CARV|Aviation Traders Carvair|g
MERK|Aviaton Merkury|g
AS50|Avicopter AC-301|h
AC31|Avicopter AC-311|h
AC33|Avicopter AC-313|h
AVAM|Avid Amphibian|g
AVAM|Avid Catalina|g
AVID|Avid Commuter|g
AVID|Avid Flyer|g
MAGN|Avid Magnum|g
IR99|Avioane IAR-109 Swift|b
IR99|Avioane IAR-99 Soim|b
IR99|Avioane Soim|b
IR99|Avioane Swift|b
F1FV|Avion F-1 Favorit|g
F1FV|Avion Favorit|g
C150|Aviones Colombia 150|g
C152|Aviones Colombia 152|g
C172|Aviones Colombia 172|g
C72R|Aviones Colombia 172RG|g
C77R|Aviones Colombia 177RG|g
C182|Aviones Colombia 182|g
C185|Aviones Colombia 185|g
C188|Aviones Colombia 188|g
C206|Aviones Colombia 206|g
C210|Aviones Colombia 210|g
C310|Aviones Colombia 310|g
C337|Aviones Colombia 337|g
C340|Aviones Colombia 340|g
C402|Aviones Colombia 402|g
C414|Aviones Colombia 414|g
C188|Aviones Colombia AC-05 AgWagon|g
C188|Aviones Colombia AgTrainer|g
C188|Aviones Colombia AgWagon|g
P210|Aviones Colombia P210|g
C188|Aviones Colombia Pijao|g
C82R|Aviones Colombia R182|g
C303|Aviones Colombia T303|g
BN2P|Avions Fairey BN-2A Defender|g
BN2P|Avions Fairey BN-2A Islander|g
BN2P|Avions Fairey BN-2A Maritime Defender|g
TRIS|Avions Fairey BN-2A Mk3 Trislander|g
BN2P|Avions Fairey BN-2B Islander|g
BN2P|Avions Fairey Defender|g
BN2P|Avions Fairey Islander|g
BN2P|Avions Fairey Maritime Defender|g
NIPR|Avions Fairey Nipper|g
NIPR|Avions Fairey T-66 Nipper|g
TIPB|Avions Fairey Tipsy B|g
TIPB|Avions Fairey Tipsy BC|g
TIPB|Avions Fairey Tipsy Belfair|g
TIJU|Avions Fairey Tipsy Junior|g
TIPB|Avions Fairey Tipsy Trainer|g
TRIS|Avions Fairey Trislander|g
SL90|Aviotechnica Leshii|g
SL90|Aviotechnica SL-90 Leshii|g
ES11|Aviotecnica ES-101 Exec|h
ES11|Aviotecnica ES-101 Raven|h
ES11|Aviotecnica Exec|h
ES11|Aviotecnica Raven|h
BEAR|Avipro Bearhawk|g
BEAR|Avipro RB-4 Bearhawk|g
A504|Avro 504|g
A504|Avro 504 Replica|g
AVIN|Avro 594 Avian|g
AVIN|Avro 616 Avian|g
TUTR|Avro 621 Tutor|g
ANSN|Avro 652 Anson|g
LANC|Avro 683 Lancaster|g
SHAC|Avro 696 Shackleton|g
A748|Avro 748|t
ANSN|Avro Anson|g
AVIN|Avro Avian|g
A748|Avro C-91|t
LANC|Avro Lancaster|g
RJ1H|Avro RJ-100 Avroliner|b
RJ70|Avro RJ-70 Avroliner|b
RJ85|Avro RJ-85 Avroliner|b
SHAC|Avro Shackleton|g
TUTR|Avro Tutor|g
RJ1H|Avroliner (RJ-100)|b
RJ70|Avroliner (RJ-70)|b
RJ85|Avroliner (RJ-85)|b
SS2P|Ayres Bull Thrush|g
SS2P|Ayres S-2R-600 Thrush|g
SS2T|Ayres S-2R-G Turbo Thrush|t
SS2P|Ayres S-2R-R1340 Thrush|g
SS2P|Ayres S-2R-R1820 Bull Thrush|g
SS2P|Ayres S-2R-R3S Thrush|g
SS2T|Ayres S-2R-T11 Turbo Thrush|t
SS2T|Ayres S-2R-T15 Turbo Thrush|t
SS2T|Ayres S-2R-T34 Turbo Thrush|t
SS2T|Ayres S-2R-T41 Turbo Thrush|t
SS2T|Ayres S-2R-T45 Turbo Thrush|t
SS2T|Ayres S-2R-T65 Turbo Thrush|t
A660|Ayres S-2R-T660 Turbo Thrush|t
SS2T|Ayres S-2RHG-T34 Turbo Thrush|t
SS2T|Ayres S-2RHG-T65 Turbo Thrush|t
SS2P|Ayres Thrush|g
SS2T|Ayres Turbo Thrush (S-2R-G/T except T660)|t
A660|Ayres Turbo Thrush (S-2R-T660)|t
SS2T|Ayres V-1 Vigilante|t
SS2T|Ayres Vigilante|t
SABW|Azalea Saberwing|g
FK12|B & F Technik Comet|g
FK12|B & F Technik FK-12 Comet|g
FK14|B & F Technik FK-14 Polaris|g
FK9|B & F Technik FK-9|g
FK14|B & F Technik Polaris|g
BA11|Bac 111 One-Eleven|b
JPRO|Bac 145 Jet Provost|b
STRK|Bac 167 Strikemaster|b
CNBR|Bac Canberra|b
JPRO|Bac Jet Provost|b
LTNG|Bac Lightning|b
BA11|Bac One-Eleven|b
STRK|Bac Strikemaster|b
TOR|Bac Tornado|b
YK52|Bacau Yak-52|g
MSQ2|Backcountry Mackey SQ-2|g
PA12|Backcountry PA-12 Super Cruiser|g
PA18|Backcountry PA-18 Super Cub|g
PA12|Backcountry Super Cruiser|g
PA18|Backcountry Super Cub|g
HAWK|Bae Systems Australia Hawk|b
RJ1H|Bae Systems Avro RJ-100|b
RJ70|Bae Systems Avro RJ-70|b
RJ85|Bae Systems Avro RJ-85|b
HAWK|Bae Systems CT-155 Hawk|b
EUFI|Bae Systems Eurofighter 2000|b
HAWK|Bae Systems Goshawk|b
HAWK|Bae Systems Hawk|b
HAWK|Bae Systems T-45 Goshawk|b
EUFI|Bae Systems Typhoon|b
DUCE|Bakeng Duce|g
BR54|Barnett BRC-540|h
J4B2|Barnett J4B2|h
BAR6|BarrSix|g
DC3T|Basler BT-67 Turbo 67|t
DC3T|Basler Turbo 67|t
WH4|Bayles Lightning|t
BD5|Bd-Micro BD-5B Micro|g
BD5J|Bd-Micro BD-5J Micro|b
BD5T|Bd-Micro BD-5T Micro|t
BD5|Bd-Micro Micro (BD-5B)|g
BD5J|Bd-Micro Micro (BD-5J)|b
BD5T|Bd-Micro Micro (BD-5T)|t
AUS6|Beagle 6A|g
AIRD|Beagle A-109 Airedale|g
AUS6|Beagle A-61 Terrier|g
AUS6|Beagle A-61 Tugmaster|g
AIRD|Beagle Airedale|g
PUP|Beagle B-121 Pup|g
BDOG|Beagle B-125 Bulldog|g
BASS|Beagle B-206|g
BASS|Beagle B-206 Basset|g
BASS|Beagle Basset|g
BDOG|Beagle Bulldog|g
D5|Beagle D-5|g
D5|Beagle D-5 Husky|g
D5|Beagle Husky|g
PUP|Beagle Pup|g
AUS6|Beagle Terrier|g
AUS6|Beagle Tugmaster|g
AUS6|Beagle-Auster 6A|g
AIRD|Beagle-Auster A-109 Airedale|g
AUS6|Beagle-Auster A-61 Terrier|g
AUS6|Beagle-Auster A-61 Tugmaster|g
AIRD|Beagle-Auster Airedale|g
AU11|Beagle-Auster Auster AOP11|g
BASS|Beagle-Auster B-206|g
D4|Beagle-Auster D-4|g
D5|Beagle-Auster D-5|g
D6|Beagle-Auster D-6|g
AU11|Beagle-Auster E-3 Auster AOP11|g
AUS6|Beagle-Auster Terrier|g
AUS6|Beagle-Auster Tugmaster|g
BD10|Bede BD-10|b
BD17|Bede BD-17 Nuggett|g
BD4|Bede BD-4|g
BD5|Bede BD-5B Micro|g
BD5|Bede BD-5D Micro|g
BD5|Bede BD-5G Micro|g
BD5J|Bede BD-5J Micro|b
BD5T|Bede BD-5TP Micro|t
BD5|Bede Micro (BD-5B/D/G)|g
BD5J|Bede Micro (BD-5J)|b
BD5T|Bede Micro (BD-5TP)|t
BD17|Bede Nuggett|g
BE10|Beech 100 King Air|t
U22|Beech 1074|g
U22|Beech 1079|g
BE20|Beech 1300 Commuter|t
BE17|Beech 17 Staggerwing|g
BE18|Beech 18 (piston)|g
B18T|Beech 18 (turbine)|t
BE19|Beech 19 Musketeer Sport|g
BE19|Beech 19 Sport|g
B190|Beech 1900|t
BE20|Beech 200 Super King Air|t
STAR|Beech 2000 Starship|t
BE23|Beech 23 Musketeer|g
BE23|Beech 23 Sundowner|g
BE24|Beech 24 Musketeer Super|g
BE24|Beech 24 Sierra|g
B350|Beech 300 (B300) Super King Air 350|t
BE30|Beech 300 Super King Air|t
BE33|Beech 33 Bonanza|g
BE33|Beech 33 Debonair|g
BE35|Beech 35 Bonanza|g
B36T|Beech 36 Bonanza (turbine)|t
BE36|Beech 36 Bonanza 36|g
BE40|Beech 400 Beechjet|b
BE40|Beech 400A Beechjet|b
BE40|Beech 400T Jayhawk|b
BE40|Beech 400T TX|b
BE4W|Beech 400XPR Beechjet|b
BE4W|Beech 400XT Beechjet|b
T34P|Beech 45 Mentor|g
BE50|Beech 50 Twin Bonanza|g
BE55|Beech 55 Baron|g
BE56|Beech 56 Turbo Baron|g
BE58|Beech 58 Baron|g
B58T|Beech 58P Pressurized Baron|g
B58T|Beech 58TC Baron|g
BE60|Beech 60 Duke|g
B60T|Beech 60 Royal Turbine Duke|t
BE65|Beech 65 Queen Air|g
BE70|Beech 70 Queen Air|g
BE76|Beech 76 Duchess|g
BE77|Beech 77 Skipper|g
BE80|Beech 80 Queen Air|g
BE80|Beech 80 Zamir|g
BE88|Beech 88 Queen Air|g
BE9L|Beech 90 (A90) King Air|t
U21|Beech 90 (A90-1) Ute|t
U21|Beech 90 (A90-2) Ute|t
U21|Beech 90 (A90-3) Ute|t
U21|Beech 90 (A90-4) Ute|t
BE9L|Beech 90 (B90) King Air|t
BE9L|Beech 90 (C90) King Air|t
BE9L|Beech 90 (D90) King Air|t
BE9L|Beech 90 (E90) King Air|t
BE9T|Beech 90 (F90) King Air|t
BE9L|Beech 90 King Air|t
BE95|Beech 95 Travel Air|g
BE99|Beech 99 Airliner|t
BE36|Beech A36 Bonanza 36|g
BE36|Beech A36AT Bonanza 36|g
BT36|Beech A36TC Bonanza|g
BE99|Beech Airliner|t
BE18|Beech AT-11 Kansan|g
BE18|Beech AT-7 Navigator|g
BT36|Beech B36TC Bonanza|g
BE55|Beech Baron (55)|g
BE58|Beech Baron (58)|g
B58T|Beech Baron (58TC)|g
BE33|Beech Bonanza (33)|g
BE35|Beech Bonanza (35)|g
BT36|Beech Bonanza (A36TC/B36TC)|g
BE36|Beech Bonanza 36|g
BE20|Beech C-12A Huron|t
BE20|Beech C-12C Huron|t
BE20|Beech C-12D Huron|t
BE20|Beech C-12E Huron|t
BE20|Beech C-12F Huron|t
B190|Beech C-12J|t
BE20|Beech C-12L Huron|t
BE20|Beech C-12R Huron|t
BE18|Beech C-45 Expeditor|g
BE55|Beech C-55 Baron|g
BE55|Beech Cochise|g
BE20|Beech Commuter|t
BE33|Beech Debonair|g
BE76|Beech Duchess|g
BE60|Beech Duke|g
U21|Beech EU-21 Ute|t
BE18|Beech Expeditor|g
BE20|Beech FWC-12 Tzufit|t
BE20|Beech Huron|t
BE40|Beech Jayhawk|b
BE20|Beech JC-12 Huron|t
BE18|Beech JRB Expeditor|g
U21|Beech JU-21 Ute|t
BE18|Beech Kansan|g
BE10|Beech King Air (100)|t
BE9T|Beech King Air (F90)|t
T34P|Beech Mentor|g
BE23|Beech Musketeer|g
BE19|Beech Musketeer Sport|g
BE24|Beech Musketeer Super|g
BE18|Beech Navigator|g
BE20|Beech NC-12 Huron|t
BE9L|Beech Pegasus|t
B58T|Beech Pressurized Baron|g
U22|Beech QU-22|g
BE65|Beech Queen Air (65)|g
BE70|Beech Queen Air (70)|g
BE80|Beech Queen Air (80)|g
BE88|Beech Queen Air (88)|g
BE20|Beech RC-12 Huron|t
BE18|Beech RC-45 Expeditor|g
B60T|Beech Royal Turbine Duke|t
U21|Beech RU-21 Ute|t
BE50|Beech RU-8 Seminole|g
BE50|Beech Seminole (U-8D/E/G)|g
BE65|Beech Seminole (U-8F)|g
BE24|Beech Sierra|g
BE77|Beech Skipper|g
BE18|Beech SNB Expeditor|g
BE19|Beech Sport|g
BE17|Beech Staggerwing|g
STAR|Beech Starship|t
BE23|Beech Sundowner|g
BE20|Beech Super King Air (200)|t
BE30|Beech Super King Air (300)|t
B350|Beech Super King Air 350|t
BE40|Beech T-1 Jayhawk|b
T34P|Beech T-34A Mentor|g
T34P|Beech T-34B Mentor|g
T34T|Beech T-34C Turbo Mentor|t
BE40|Beech T-400|b
BE55|Beech T-42 Cochise|g
BE9L|Beech T-44 Pegasus|t
BE20|Beech TC-12 Huron|t
BE18|Beech TC-45 Expeditor|g
BE95|Beech Travel Air|g
BE17|Beech Traveler|g
BE56|Beech Turbo Baron|g
T34T|Beech Turbo Mentor|t
BE50|Beech Twin Bonanza|g
BE40|Beech TX|b
BE20|Beech Tzufit|t
U21|Beech U-21A Ute|t
BE10|Beech U-21F Ute|t
U21|Beech U-21G Ute|t
BE50|Beech U-8D Seminole|g
BE50|Beech U-8E Seminole|g
BE65|Beech U-8F Seminole|g
BE50|Beech U-8G Seminole|g
BE20|Beech UC-12 Huron|t
BE17|Beech UC-43 Traveler|g
BE18|Beech UC-45 Expeditor|g
U21|Beech Ute (U-21A/G)|t
BE10|Beech Ute (U-21F)|t
BE17|Beech YC-43 Traveler|g
BE80|Beech Zamir|g
BS60|Beech-Sferma 60 Marquis|t
BS60|Beech-Sferma Marquis|t
BE20|Beechcraft 200 King Air 250|t
BE22|Beechcraft 220 Denali|t
B350|Beechcraft 300 (B300) King Air 350|t
B350|Beechcraft 300 (B300) King Air 360|t
TEX2|Beechcraft 3000 Texan 2|t
BE58|Beechcraft 58 Baron|g
BE9L|Beechcraft 90 King Air 90|t
TEX2|Beechcraft AT-6 Texan 2|t
TEX2|Beechcraft AT-6 Wolverine|t
BE58|Beechcraft Baron|g
BE36|Beechcraft Bonanza (G36)|g
BE22|Beechcraft Denali|t
BE36|Beechcraft G36 Bonanza|g
BE20|Beechcraft King Air 250|t
B350|Beechcraft King Air 350|t
B350|Beechcraft King Air 360|t
BE9L|Beechcraft King Air 90|t
TEX2|Beechcraft T-6 Texan 2|t
TEX2|Beechcraft Texan 2|t
TEX2|Beechcraft Wolverine|t
BE40|Beechjet (400/400A)|b
BE4W|Beechjet (400XT/400XPR)|b
GBSP|Beets GB Special|g
GBSP|Beets Special|g
AD20|Beijing Keyuan AD-200|g
TVLB|Bel-Aire 2000|g
UH1|Bell 204|h
UH1|Bell 205|h
B06|Bell 206A JetRanger|h
B06|Bell 206B JetRanger|h
B06|Bell 206L LongRanger|h
B06T|Bell 206LT TwinRanger|h
HUCO|Bell 209 HueyCobra|h
SUCO|Bell 209 SuperCobra|h
UH1|Bell 210|h
B212|Bell 212|h
B212|Bell 212 Twin Two-Twelve|h
B214|Bell 214A Isfahan|h
B214|Bell 214B|h
B214|Bell 214C BigLifter|h
BSTP|Bell 214ST SuperTransport|h
B222|Bell 222|h
B230|Bell 230|h
B06|Bell 406|h
B06|Bell 406 Combat Scout|h
B407|Bell 407|h
B412|Bell 412|h
B412|Bell 412 Arapaho|h
B412|Bell 412 Griffin|h
B412|Bell 412 Sentinel|h
B427|Bell 427|h
B429|Bell 429 GlobalRanger|h
B430|Bell 430|h
SUCO|Bell 449 SuperCobra|h
B47G|Bell 47D|h
B47G|Bell 47G|h
B47G|Bell 47G Trooper|h
B47G|Bell 47H|h
B47J|Bell 47J Ranger|h
B505|Bell 505 Jet Ranger X|h
B525|Bell 525 Relentless|h
HUCO|Bell AH-1E HueyCobra|h
HUCO|Bell AH-1F HueyCobra|h
HUCO|Bell AH-1P HueyCobra|h
HUCO|Bell AH-1S HueyCobra|h
SUCO|Bell AH-1W SuperCobra|h
SUCO|Bell AH-1Z SuperCobra|h
P39|Bell Airacobra|g
B412|Bell Arapaho (412)|h
B407|Bell Arapaho (RH-70)|h
B407|Bell ARH-70 Arapaho|h
B214|Bell BigLifter|h
UH1|Bell CH-118|h
B06|Bell CH-136|h
B06|Bell CH-139|h
B412|Bell CH-146 Griffon|h
B06|Bell COH-58|h
B06|Bell Combat Scout|h
B06|Bell Creek|h
UH1|Bell CUH-1H|h
UH1|Bell EH-1 Iroquois|h
B429|Bell GlobalRanger|h
B412|Bell Griffin|h
B412|Bell Griffon|h
UH1|Bell HH-1 Iroquois|h
B47J|Bell HH-13|h
HUCO|Bell HueyCobra|h
UH1|Bell Iroquois|h
B214|Bell Isfahan|h
B505|Bell Jet Ranger X|h
B06|Bell JetRanger|h
P63|Bell Kingcobra|g
B06|Bell Kiowa|h
B06|Bell Kiowa Warrior|h
B06|Bell LongRanger|h
B47G|Bell OH-13 Sioux|h
B06|Bell OH-58 Kiowa|h
B06|Bell OH-58 Kiowa Warrior|h
P39|Bell P-39 Airacobra|g
P63|Bell P-63 Kingcobra|g
B47J|Bell Ranger|h
B525|Bell Relentless|h
B06|Bell SeaRanger|h
B412|Bell Sentinel|h
UH1|Bell SH-1 Iroquois|h
B47G|Bell Sioux|h
SUCO|Bell SuperCobra|h
BSTP|Bell SuperTransport|h
HUCO|Bell TAH-1 HueyCobra|h
B47J|Bell TH-13N|h
B47G|Bell TH-13T|h
UH1|Bell TH-1E Iroquois|h
UH1|Bell TH-1F Iroquois|h
UH1|Bell TH-1H Iroquois|h
UH1|Bell TH-1L Iroquois|h
HUCO|Bell TH-1S HueyCobra|h
B06|Bell TH-206|h
B06|Bell TH-57 SeaRanger|h
B06|Bell TH-67 Creek|h
B47G|Bell Trooper|h
B212|Bell Twin Two-Twelve|h
B06T|Bell TwinRanger|h
B47G|Bell UH-13H|h
B47J|Bell UH-13J|h
B47J|Bell UH-13P|h
B47J|Bell UH-13R|h
UH1|Bell UH-1A Iroquois|h
UH1|Bell UH-1B Iroquois|h
UH1|Bell UH-1C Iroquois|h
UH1|Bell UH-1D Iroquois|h
UH1|Bell UH-1E Iroquois|h
UH1|Bell UH-1F Iroquois|h
UH1|Bell UH-1H Iroquois|h
UH1|Bell UH-1L Iroquois|h
UH1|Bell UH-1M Iroquois|h
B212|Bell UH-1N|h
UH1|Bell UH-1V Iroquois|h
UH1Y|Bell UH-1Y|h
V280|Bell V-280 Valor|t
V280|Bell Valor|t
B212|Bell VH-1|h
B06|Bell VH-4 JetRanger|h
B407|Bell YRH-70 Arapaho|h
A139|Bell-Agusta AB-139|h
B609|Bell-Agusta BA-609|t
V22|Bell-Boeing 901 Osprey|t
V22|Bell-Boeing CV-22 Osprey|t
V22|Bell-Boeing MV-22 Osprey|t
V22|Bell-Boeing Osprey|t
V22|Bell-Boeing V-22 Osprey|t
B14C|Bellanca 14 Bellanca 260A|g
B14C|Bellanca 14 Bellanca 260B|g
B14C|Bellanca 14 Bellanca 260C|g
B14A|Bellanca 14 Cruisair|g
B14A|Bellanca 14 Cruisair Senior|g
B14A|Bellanca 14 Cruisemaster|g
B14A|Bellanca 14 Junior|g
BL17|Bellanca 17 Super Viking|g
BL17|Bellanca 17 Turbo Super Viking|g
BL17|Bellanca 17 Turbo Viking|g
BL17|Bellanca 17 Viking|g
BL19|Bellanca 19 Skyrocket|g
B14C|Bellanca 260A|g
B14C|Bellanca 260B|g
B14C|Bellanca 260C|g
PACE|Bellanca 31 Senior Skyrocket|g
T250|Bellanca 51|g
CH7A|Bellanca 7ACA Champ|g
CH7A|Bellanca 7ECA Citabria|g
CH7B|Bellanca 7GCBC Citabria|g
CH7B|Bellanca 7KCAB Citabria|g
BL8|Bellanca 8 Decathlon|g
BL8|Bellanca 8 Scout|g
T250|Bellanca Aries|g
PACE|Bellanca CH-300 Pacemaker|g
PACE|Bellanca CH-400 Skyrocket|g
CH7A|Bellanca Champ|g
CH7A|Bellanca Citabria (7ECA)|g
CH7B|Bellanca Citabria (7GCBC/7KCAB)|g
B14A|Bellanca Cruisair|g
B14A|Bellanca Cruisair Senior|g
B14A|Bellanca Cruisemaster|g
PACE|Bellanca D Skyrocket|g
BL8|Bellanca Decathlon|g
DW1|Bellanca DW-1 Eagle|g
DW1|Bellanca Eagle|g
B14A|Bellanca Junior|g
PACE|Bellanca Pacemaker|g
BL8|Bellanca Scout|g
PACE|Bellanca Senior Skyrocket|g
BL19|Bellanca Skyrocket (19)|g
PACE|Bellanca Skyrocket (CH-400)|g
PACE|Bellanca Skyrocket (D)|g
BL17|Bellanca Super Viking|g
T250|Bellanca T-250 Aries|g
BL17|Bellanca Turbo Super Viking|g
BL17|Bellanca Turbo Viking|g
BL17|Bellanca Viking|g
PA34|Bengis Flamingo 3|g
PA34|Bengis TM-20 Flamingo 3|g
BER4|Beriev A-40 Albatross|b
A50|Beriev A-50|a
BER4|Beriev Albatross|b
BER2|Beriev Altair|b
B103|Beriev Be-103 Bekas|g
BE12|Beriev Be-12 Tchaika|t
BER2|Beriev Be-200 Altair|b
BE32|Beriev Be-30|t
BE32|Beriev Be-32|t
A50|Beriev Be-976|a
B103|Beriev Bekas|g
SA20|Beriev SA-20|g
BE12|Beriev Tchaika|t
BKUT|Berkut|g
NNJA|Best Off Nynja|g
SKRA|Best Off Sky Ranger|g
SWAT|Bharat LT-1 Swati|g
SWAT|Bharat LT-2 Swati|g
SWAT|Bharat Swati|g
PETR|Billie Pétrel|g
BISC|Bilsam Sky Cruiser|g
CP30|Binder (1) CP-301 Smaragd|g
CP30|Binder (1) Smaragd|g
AS25|Binder (2) ASH-25EB|g
AS25|Binder (2) EB-28|g
EB29|Binder (2) EB-29|g
EB29|Binder (2) EB-29D|g
E29E|Binder (2) EB-29DE|g
ETA|Binder (2) Eta|g
BU33|Bitz Bü-133 Jungmeister|g
BU33|Bitz Jungmeister|g
SWOR|Blackburn Swordfish|g
PRIM|Blackshape Bk-100 Prime|g
GABR|Blackshape Bk-160 Gabriel|g
GABR|Blackshape BS-115 Gabriel|g
GABR|Blackshape Gabriel|g
PRIM|Blackshape Prime|g
BW60|Blackwing BW-600|g
BW6T|Blackwing BW-635|g
BL11|Bleriot 11|g
BL11|Bleriot 11 Replica|g
EZFL|Blue Yonder E-Z Flyer|g
EZHV|Blue Yonder E-Z Harvard|g
EZKC|Blue Yonder E-Z King Cobra|g
MAME|Blue Yonder Merlin|g
EZFT|Blue Yonder Twin E-Z Flyer|g
BO40|Boeing 40|g
YL15|Boeing 451 Scout|g
B701|Boeing 707-100|b
B703|Boeing 707-300|a
B712|Boeing 717-200|b
B712|Boeing 717-200 Business Express|b
B720|Boeing 720|b
B721|Boeing 727-100|b
R721|Boeing 727-100RE Super 27|b
B722|Boeing 727-200|b
R722|Boeing 727-200RE Super 27|b
B3XM|Boeing 737 MAX 10|b
B37M|Boeing 737 MAX 7|b
B37M|Boeing 737 MAX 7 BBJ|b
B38M|Boeing 737 MAX 8|b
B38M|Boeing 737 MAX 8 BBJ|b
B38M|Boeing 737 MAX 8200|b
B39M|Boeing 737 MAX 9|b
B39M|Boeing 737 MAX 9 BBJ|b
B3XM|Boeing 737-10|b
B732|Boeing 737-200|b
B732|Boeing 737-200 Surveiller|b
B733|Boeing 737-300|b
B734|Boeing 737-400|b
B735|Boeing 737-500|b
B736|Boeing 737-600|b
B37M|Boeing 737-7|b
B737|Boeing 737-700|b
E737|Boeing 737-700 AEWC|b
B737|Boeing 737-700 BBJ|b
E737|Boeing 737-700 Wedgetail|b
B38M|Boeing 737-8|b
B738|Boeing 737-800|b
B738|Boeing 737-800 BBJ2|b
P8|Boeing 737-800 Poseidon|b
B38M|Boeing 737-8200|b
B39M|Boeing 737-9|b
B739|Boeing 737-900|b
B739|Boeing 737-900 BBJ3|b
B741|Boeing 747-100|a
B742|Boeing 747-200|a
B743|Boeing 747-300|a
B744|Boeing 747-400|a
BLCF|Boeing 747-400LCF Dreamlifter|a
B748|Boeing 747-8|a
B748|Boeing 747-8 BBJ|a
B74S|Boeing 747SP|a
B74R|Boeing 747SR|a
ST75|Boeing 75 Kaydet|g
B752|Boeing 757-200|b
B753|Boeing 757-300|b
B762|Boeing 767-200|a
B763|Boeing 767-300|a
B764|Boeing 767-400|a
B772|Boeing 777-200|a
B772|Boeing 777-200ER|a
B77L|Boeing 777-200LR|a
B77L|Boeing 777-200LR BBJ|a
B773|Boeing 777-300|a
B77W|Boeing 777-300ER|a
B77W|Boeing 777-300ER BBJ|a
B778|Boeing 777-8|a
B779|Boeing 777-9|a
B77L|Boeing 777-F|a
B78X|Boeing 787-10 Dreamliner|a
B788|Boeing 787-8 BBJ|a
B788|Boeing 787-8 Dreamliner|a
B789|Boeing 787-9 BBJ|a
B789|Boeing 787-9 Dreamliner|a
E737|Boeing AEWC|b
H64|Boeing AH-64 Longbow Apache|h
H64|Boeing AH-64 Saraf|h
R135|Boeing Airseeker|a
HAR|Boeing AV-8 Harrier|b
B17|Boeing B-17 Flying Fortress|g
B29|Boeing B-29 Superfortress|g
B52|Boeing B-52 Stratofortress|a
B37M|Boeing BBJ (737 MAX 7)|b
B38M|Boeing BBJ (737 MAX 8)|b
B39M|Boeing BBJ (737 MAX 9)|b
B737|Boeing BBJ (737-700)|b
B748|Boeing BBJ (747-8)|a
B77L|Boeing BBJ (777-200LR)|a
B77W|Boeing BBJ (777-300ER)|a
B788|Boeing BBJ (787-8)|a
B789|Boeing BBJ (787-9)|a
B738|Boeing BBJ2|b
B739|Boeing BBJ3|b
BT7|Boeing BTX-1|b
B712|Boeing Business Express|b
K35R|Boeing C-135FR Stratotanker|a
B703|Boeing C-137|a
C17|Boeing C-17 Globemaster 3|a
B703|Boeing C-18|a
B721|Boeing C-22|b
B752|Boeing C-32|b
B737|Boeing C-40|b
B737|Boeing C-40 Clipper|b
C97|Boeing C-97 Stratofreighter|g
CAT|Boeing Canada Canso|g
CAT|Boeing Canada Catalina|g
CAT|Boeing Canada PBY Catalina|g
C17|Boeing CC-177 Globemaster 3|a
H47|Boeing CH-47 Chinook|h
H47|Boeing Chinook|h
B737|Boeing Clipper|b
B732|Boeing CT-43|b
H500|Boeing Defender|h
BLCF|Boeing Dreamlifter|a
B78X|Boeing Dreamliner (Srs.10)|a
B788|Boeing Dreamliner (Srs.8)|a
B789|Boeing Dreamliner (Srs.9)|a
E3CF|Boeing E-3A (CFM56) Sentry|a
E3TF|Boeing E-3A (TF33) Sentry|a
E3TF|Boeing E-3B Sentry|a
E3TF|Boeing E-3C Sentry|a
E3CF|Boeing E-3D Sentry|a
E3CF|Boeing E-3F Sentry|a
B742|Boeing E-4|a
E6|Boeing E-6 Mercury|a
E767|Boeing E-767|a
B703|Boeing E-8 J-Stars|a
F18S|Boeing EA-18 Growler|b
F15|Boeing Eagle|b
B703|Boeing EC-137|a
B703|Boeing EC-18|a
EXPL|Boeing Explorer|h
F15|Boeing F-15 Eagle|b
F15|Boeing F-15 Ra'am|b
F15|Boeing F-15 Slam Eagle|b
F18H|Boeing FA-18C Hornet|b
F18H|Boeing FA-18D Hornet|b
F18S|Boeing FA-18E Super Hornet|b
F18S|Boeing FA-18F Super Hornet|b
B17|Boeing Flying Fortress|g
C17|Boeing Globemaster 3|a
HAWK|Boeing Goshawk|b
F18S|Boeing Growler|b
HAR|Boeing Harrier|b
H47|Boeing HH-47|h
F18H|Boeing Hornet|b
B703|Boeing J-Stars|a
H47|Boeing JCH-47 Chinook|h
E3TF|Boeing JE-3 Sentry|a
ST75|Boeing Kaydet|g
K35E|Boeing KC-135E Stratotanker|a
K35R|Boeing KC-135R Stratotanker|a
K35R|Boeing KC-135T Stratotanker|a
B703|Boeing KC-137|a
B762|Boeing KC-46 Pegasus|a
B762|Boeing KC-767|a
KE3|Boeing KE-3|a
H500|Boeing Lifter|h
H64|Boeing Longbow Apache|h
DC10|Boeing MD-10|a
MD11|Boeing MD-11|a
H500|Boeing MD-500|h
H500|Boeing MD-500 Defender|h
H500|Boeing MD-500 Nightfox|h
MD52|Boeing MD-520N|h
H500|Boeing MD-530F Lifter|h
H500|Boeing MD-530MG Defender|h
H500|Boeing MD-530MG Nightfox|h
MD60|Boeing MD-600N|h
MD81|Boeing MD-81|b
MD82|Boeing MD-82|b
MD83|Boeing MD-83|b
MD87|Boeing MD-87|b
MD88|Boeing MD-88|b
MD90|Boeing MD-90|b
EXPL|Boeing MD-902 Explorer|h
E6|Boeing Mercury|a
H47|Boeing MH-47 Chinook|h
Q25|Boeing MQ-25 Stingray|b
ST75|Boeing N2S Kaydet|g
C135|Boeing NC-135|a
F18S|Boeing NEA-18 Growler|b
H500|Boeing Nightfox|h
P8|Boeing P-8 Poseidon|b
B762|Boeing Pegasus|a
P8|Boeing Poseidon|b
ST75|Boeing PT-13 Kaydet|g
ST75|Boeing PT-17 Kaydet|g
ST75|Boeing PT-18 Kaydet|g
ST75|Boeing PT-27 Kaydet|g
F15|Boeing Ra'am|b
R135|Boeing RC-135|a
R135|Boeing RC-135 Airseeker|a
BT7|Boeing Red Hawk|b
H64|Boeing Saraf|h
YL15|Boeing Scout|g
E3CF|Boeing Sentry (CFM56)|a
E3TF|Boeing Sentry (TF33)|a
F15|Boeing Slam Eagle|b
Q25|Boeing Stingray|b
B52|Boeing Stratofortress|a
C97|Boeing Stratofreighter|g
K35R|Boeing Stratotanker (CFM56 engines)|a
K35E|Boeing Stratotanker (TF33 engines)|a
R721|Boeing Super 27 (100)|b
R722|Boeing Super 27 (200)|b
F18S|Boeing Super Hornet|b
B29|Boeing Superfortress|g
B732|Boeing Surveiller|b
HAWK|Boeing T-45 Goshawk|b
BT7|Boeing T-7 Red Hawk|b
R135|Boeing TC-135|a
B742|Boeing VC-25|a
B732|Boeing VC-96|b
H46|Boeing Vertol 107|h
H47|Boeing Vertol 114|h
H47|Boeing Vertol 234|h
H47|Boeing Vertol 414|h
H46|Boeing Vertol CH-113 Labrador|h
H46|Boeing Vertol CH-46 Sea Knight|h
H47|Boeing Vertol CH-47 Chinook|h
H47|Boeing Vertol Chinook|h
H46|Boeing Vertol HH-46 Sea Knight|h
H46|Boeing Vertol Hkp4|h
H47|Boeing Vertol JCH-47 Chinook|h
H46|Boeing Vertol Labrador|h
H47|Boeing Vertol MH-47 Chinook|h
H46|Boeing Vertol Sea Knight|h
H46|Boeing Vertol UH-46 Sea Knight|h
W135|Boeing WC-135R|a
C135|Boeing WC-135W|a
E737|Boeing Wedgetail|b
YL15|Boeing YL-15 Scout|g
A139|Boeing-Leonardo Grey Wolf|h
A139|Boeing-Leonardo MH-139 Grey Wolf|h
MJ7|Boeve Mustang|g
MJ7|Boeve P-51 Mustang|g
B60|Boisavia B-60 Mercurey|g
B60|Boisavia B-601 Mercurey|g
B60|Boisavia B-602 Mercurey|g
B60|Boisavia B-603 Mercurey|g
B60|Boisavia B-604 Mercurey|g
B60|Boisavia B-605 Mercurey|g
B60|Boisavia B-606 Mercurey|g
B60|Boisavia Mercurey|g
B105|Bolkow BO-105|h
KL07|Bolkow BO-207|g
JUNR|Bolkow BO-208 Junior|g
B209|Bolkow BO-209 Monsun|g
KL07|Bolkow F-207|g
JUNR|Bolkow Junior|g
KL07|Bolkow Kl-107|g
B209|Bolkow Monsun|g
CL30|Bombardier BD-100 Challenger 300|b
CL35|Bombardier BD-100 Challenger 350|b
CL35|Bombardier BD-100 Challenger 3500|b
BCS1|Bombardier BD-500 CSeries CS100|b
BCS3|Bombardier BD-500 CSeries CS300|b
GL5T|Bombardier BD-700 Global 5000|b
GL5T|Bombardier BD-700 Global 5500|b
GLEX|Bombardier BD-700 Global 6000|b
GLEX|Bombardier BD-700 Global 6500|b
GL7T|Bombardier BD-700 Global 7000|b
GL7T|Bombardier BD-700 Global 7500|b
GLEX|Bombardier BD-700 Global Express|b
GLEX|Bombardier BD-700 Sentinel|b
CL30|Bombardier Challenger 300|b
CL35|Bombardier Challenger 350|b
CL35|Bombardier Challenger 3500|b
CL60|Bombardier Challenger 650|b
CL60|Bombardier CL-600 Challenger 650|b
CRJX|Bombardier CL-600 Regional Jet CRJ-1000|b
CRJ7|Bombardier CL-600 Regional Jet CRJ-550|b
BCS1|Bombardier CS100|b
BCS3|Bombardier CS300|b
BCS1|Bombardier CSeries CS100|b
BCS3|Bombardier CSeries CS300|b
DH8A|Bombardier Dash 8 (100)|t
DH8B|Bombardier Dash 8 (200)|t
DH8C|Bombardier Dash 8 (300)|t
DH8D|Bombardier Dash 8 (400)|t
DH8A|Bombardier DHC-8-100 Dash 8|t
DH8B|Bombardier DHC-8-200 Dash 8|t
DH8C|Bombardier DHC-8-300 Dash 8|t
DH8D|Bombardier DHC-8-400 Dash 8|t
GLEX|Bombardier E-11|b
GL5T|Bombardier Global 5000|b
GL5T|Bombardier Global 5500|b
GLEX|Bombardier Global 6000|b
GLEX|Bombardier Global 6500|b
GL7T|Bombardier Global 7000|b
GL7T|Bombardier Global 7500|b
GLEX|Bombardier Global Express|b
CRJX|Bombardier Regional Jet CRJ-1000|b
CRJ7|Bombardier Regional Jet CRJ-550|b
DH8C|Bombardier RO-6|t
GLEX|Bombardier Sentinel|b
XB1|Boom XB-1|b
BISC|Bot Aircraft SC-07 Speed Cruiser|g
BISC|Bot Aircraft Speed Cruiser|g
KITH|Bourdon Kitty Hawk|g
FB1A|Bowers Fly Baby 1A|g
FB1B|Bowers Fly Baby 1B|g
BBAT|Bradley Aerobat|g
BBAT|Bradley BA-100 Aerobat|g
BX2|Brandli BX-2 Cherry|g
BX2|Brandli Cherry|g
B305|Brantly 305|h
BRB2|Brantly B-2|h
BRB2|Brantly-Hynes B-2|h
HB21|Brditschka HB-21 Hobbylifter|g
HB21|Brditschka HB-21 Hobbyliner|g
HB23|Brditschka HB-23 Hobbyliner|g
HB23|Brditschka HB-23 Scanliner|g
HB3|Brditschka HB-3|g
HB21|Brditschka Hobbylifter|g
HB21|Brditschka Hobbyliner (HB-21)|g
HB23|Brditschka Hobbyliner (HB-23)|g
HB23|Brditschka Scanliner|g
H269|Bredanardi NH-300|h
H500|Bredanardi NH-500|h
BREZ|Breezer|g
ALIZ|Breguet 1050 Alizé|t
ATLA|Breguet 1150 Atlantic|t
BR14|Breguet 14 Replica|g
ALIZ|Breguet Alizé|t
ATLA|Breguet Atlantic|t
TIPB|Brian Allen Tipsy B|g
TIPB|Brian Allen Tipsy Trainer|g
BLEN|Bristol 149 Blenheim|g
BLEN|Bristol 149 Bolingbroke|g
SYCA|Bristol 171 Sycamore|h
BLEN|Bristol Blenheim|g
BLEN|Bristol Bolingbroke|g
BFIT|Bristol F-2B Fighter|g
BFIT|Bristol F-2B Fighter Replica|g
BFIT|Bristol Fighter|g
BFIT|Bristol Fighter Replica|g
SYCA|Bristol Sycamore|h
ATP|British Aerospace ATP|t
BA11|British Aerospace BAC-111 One-Eleven|b
STRK|British Aerospace BAC-167 Strikemaster|b
H25C|British Aerospace BAe-125-1000|b
H25B|British Aerospace BAe-125-700|b
H25B|British Aerospace BAe-125-800|b
B461|British Aerospace BAe-146-100|b
B461|British Aerospace BAe-146-100 Statesman|b
B462|British Aerospace BAe-146-200|b
B462|British Aerospace BAe-146-200 Quiet Trader|b
B462|British Aerospace BAe-146-200 Statesman|b
B463|British Aerospace BAe-146-300|b
JS31|British Aerospace BAe-3100 Jetstream 31|t
JS32|British Aerospace BAe-3200 Jetstream Super 31|t
JS41|British Aerospace BAe-4100 Jetstream 41|t
A748|British Aerospace BAe-748|t
BDOG|British Aerospace Bulldog|g
H25B|British Aerospace C-29|b
EUFI|British Aerospace Eurofighter 2000|b
HAWK|British Aerospace Goshawk|b
HAR|British Aerospace Harrier|b
HAWK|British Aerospace Hawk|b
JS31|British Aerospace Jetstream 31|t
JS41|British Aerospace Jetstream 41|t
JS32|British Aerospace Jetstream Super 31|t
BA11|British Aerospace One-Eleven|b
B462|British Aerospace Quiet Trader|b
RJ1H|British Aerospace RJ-100|b
RJ70|British Aerospace RJ-70|b
RJ85|British Aerospace RJ-85|b
BDOG|British Aerospace SA-3 Bulldog|g
HAR|British Aerospace Sea Harrier|b
B461|British Aerospace Statesman (100)|b
B462|British Aerospace Statesman (200)|b
STRK|British Aerospace Strikemaster|b
HAWK|British Aerospace T-45 Goshawk|b
TOR|British Aerospace Tornado|b
EUFI|British Aerospace Typhoon|b
H25B|British Aerospace U-125|b
BN2P|Britten-Norman BN-2 Islander|g
BN2P|Britten-Norman BN-2A Defender|g
BN2P|Britten-Norman BN-2A Islander|g
BN2P|Britten-Norman BN-2A Maritime Defender|g
TRIS|Britten-Norman BN-2A Mk3 Trislander|g
BN2P|Britten-Norman BN-2B Defender|g
BN2P|Britten-Norman BN-2B Islander|g
BN2T|Britten-Norman BN-2T Defender 4000|t
BN2T|Britten-Norman BN-2T Turbine Defender|t
BN2T|Britten-Norman BN-2T Turbine Islander|t
BN2P|Britten-Norman Defender|g
BN2T|Britten-Norman Defender 4000|t
BN2P|Britten-Norman Islander|g
BN2P|Britten-Norman Maritime Defender|g
TRIS|Britten-Norman Trislander|g
BN2T|Britten-Norman Turbine Defender|t
BN2T|Britten-Norman Turbine Islander|t
BR23|Brm Aero Bristell B23|g
B23E|Brm Aero Bristell B23 Energic|g
BR8|Brm Aero Bristell B8|g
NG5|Brm Aero Bristell E-LSA|g
NG5|Brm Aero Bristell HD|g
NG5|Brm Aero Bristell LSA|g
NG5|Brm Aero Bristell NG-5|g
NG5|Brm Aero Bristell RG|g
NG5|Brm Aero Bristell S-LSA|g
NG5|Brm Aero Bristell TDO|g
NG5|Brm Aero Bristell UL|g
NG5|Brm Aero Bristell XL8|g
NG4|Brm Aero NG-4|g
BULT|Brokaw BJ-520 Bullet|g
BULT|Brokaw Bullet|g
OPCA|Brooklands OA-7 Optica Scout|g
OPCA|Brooklands Optica Scout|g
BR60|Brumby|g
BR60|Brumby 600|g
BR61|Brumby 610 Evolution|g
BR61|Brumby Evolution|g
OZZI|Buchanan BAC-204 Ozzie Mozzie|g
OZZI|Buchanan Ozzie Mozzie|g
BU81|Bucker Bestmann|g
BU31|Bucker Bü-131 Jungmann|g
BU33|Bucker Bü-133 Jungmeister|g
BU81|Bucker Bü-181 Bestmann|g
BU31|Bucker Jungmann|g
BU33|Bucker Jungmeister|g
BU31|Bucker Prado Bü-131 Jungmann|g
BU33|Bucker Prado Bü-133 Jungmeister|g
BU31|Bucker Prado Jungmann|g
BU33|Bucker Prado Jungmeister|g
BN2P|Bucuresti BN-2B Islander|g
BN2T|Bucuresti BN-2T Turbine Islander|t
IR27|Bucuresti Dacic|g
IR27|Bucuresti IAR-827 Dacic|g
BN2P|Bucuresti Islander|g
BA11|Bucuresti One-Eleven|b
BA11|Bucuresti Rombac 1-11 One-Eleven|b
BN2T|Bucuresti Turbine Islander|t
BARC|Buethe Barracuda|g
BCA3|Buhl CA-3 Sport Airsedan|g
BCA3|Buhl Sport Airsedan|g
ZULU|Bul Zùlù|g
MUS2|Bushby M-2 Mustang 2|g
MIMU|Bushby Midget Mustang|g
MIMU|Bushby MM-1 Midget Mustang|g
MUS2|Bushby Mustang 2|g
GOBU|Butterfly Golden Butterfly|h
SSC|Butterfly Super Sky Cycle|h
EF2|Bye Aerospace eFlyer 2|g
ONE|C2P One|g
CP10|Caarp CAP-10|g
CP20|Caarp CAP-20|g
CP13|Caarp CP-1310 Super Emeraude|g
CP13|Caarp Super Emeraude|g
GY20|Cab GY-20 Minicab|g
GY30|Cab GY-30 Supercab|g
GY20|Cab Minicab|g
GY30|Cab Supercab|g
FU24|Cable-Price Fletcher FU-24|g
FREE|Cabrinha Free Spirit|g
FREE|Cabrinha RC-412 Free Spirit|g
CHAN|Cadcor Chanute|g
TOXO|Cag (1) Toxo|g
CRUZ|Cag (2) Cruiser|g
CRUZ|Cag (2) PS-28 Cruiser|g
CRUZ|Cag (2) SportCruiser|g
AG10|Caiga AG-100|g
AG60|Caiga AG-600 Kunlong|t
AG60|Caiga Kunlong|t
CLA|Callair A-2|g
CLA|Callair A-3|g
CLA|Callair A-4|g
S1|Callair S-1|g
SNAD|Calumet 636 Snobird Adventurer|h
SNAD|Calumet Snobird Adventurer|h
TNAV|Camair 480 Twin Navion|g
TNAV|Camair Twin Navion|g
GR51|Cameron Grand 51|t
GR51|Cameron P-51G Grand 51|t
CAN4|Campana AN-4|g
GRIF|Canada Air Rv Griffin|g
CAT|Canadair A-10 Catalina|g
CL60|Canadair C-143 Challenger 604|b
CAT|Canadair Catalina|g
CVLT|Canadair CC-109 Cosmopolitan|t
CL60|Canadair CC-144 Challenger 600|b
CL60|Canadair CC-144B Challenger 601|b
CL60|Canadair CE-144A Challenger 600|b
F104|Canadair CF-104 Starfighter|b
F5|Canadair CF-116|b
F5|Canadair CF-5|b
CL60|Canadair Challenger 600|b
CL60|Canadair Challenger 601|b
CL60|Canadair Challenger 604|b
CL60|Canadair Challenger 605|b
CRJ2|Canadair Challenger 800|b
CRJ2|Canadair Challenger 850|b
CRJ7|Canadair Challenger 870|b
CRJ9|Canadair Challenger 890|b
CAT|Canadair CL-1 Catalina|g
F86|Canadair CL-13 Sabre|b
F104|Canadair CL-201 Starfighter|b
CL2P|Canadair CL-215|g
CL2T|Canadair CL-215T|t
F5|Canadair CL-219|b
F5|Canadair CL-226|b
T33|Canadair CL-30 Silver Star|b
CL41|Canadair CL-41 Tutor|b
CL2T|Canadair CL-415|t
CL2T|Canadair CL-415 SuperScooper|t
CL4G|Canadair CL-44-O Guppy|t
CL60|Canadair CL-600 Challenger 600|b
CL60|Canadair CL-600 Challenger 601|b
CL60|Canadair CL-600 Challenger 604|b
CL60|Canadair CL-600 Challenger 605|b
CRJ2|Canadair CL-600 Challenger 800|b
CRJ2|Canadair CL-600 Challenger 850|b
CRJ7|Canadair CL-600 Challenger 870|b
CRJ9|Canadair CL-600 Challenger 890|b
CRJ2|Canadair CL-600 Corporate Jetliner|b
CRJ1|Canadair CL-600 Regional Jet CRJ-100|b
CRJ2|Canadair CL-600 Regional Jet CRJ-200|b
CRJ2|Canadair CL-600 Regional Jet CRJ-440|b
CRJ7|Canadair CL-600 Regional Jet CRJ-700|b
CRJ7|Canadair CL-600 Regional Jet CRJ-701|b
CRJ9|Canadair CL-600 Regional Jet CRJ-705|b
CRJ9|Canadair CL-600 Regional Jet CRJ-900|b
CRJ1|Canadair CL-600 Regional Jet RJ-100|b
CRJ2|Canadair CL-600 Regional Jet RJ-200|b
CRJ2|Canadair CL-600 Special Edition|b
CVLT|Canadair CL-66|t
F104|Canadair CL-90 Starfighter|b
CRJ2|Canadair Corporate Jetliner|b
CVLT|Canadair Cosmopolitan|t
CL41|Canadair CT-114 Tutor|b
T33|Canadair CT-133 Silver Star|b
CVLT|Canadair CV-580|t
F104|Canadair F-104 Starfighter|b
CL4G|Canadair Guppy|t
F5|Canadair NF-5|b
CAT|Canadair OA-10 Catalina|g
CRJ1|Canadair Regional Jet CRJ-100|b
CRJ2|Canadair Regional Jet CRJ-200|b
CRJ2|Canadair Regional Jet CRJ-440|b
CRJ7|Canadair Regional Jet CRJ-700|b
CRJ7|Canadair Regional Jet CRJ-701|b
CRJ9|Canadair Regional Jet CRJ-705|b
CRJ9|Canadair Regional Jet CRJ-900|b
CRJ1|Canadair Regional Jet RJ-100|b
CRJ2|Canadair Regional Jet RJ-200|b
F86|Canadair Sabre|b
T33|Canadair Silver Star|b
CRJ2|Canadair Special Edition|b
F104|Canadair Starfighter|b
CL2T|Canadair SuperScooper|t
T33|Canadair T-33 Silver Star|b
CL41|Canadair Tutor|b
BABY|Canadian Home Rotors Baby Belle|h
BABY|Canadian Home Rotors Safari|h
CAT|Canadian Vickers A-10 Catalina|g
CAT|Canadian Vickers Canso|g
CAT|Canadian Vickers Catalina|g
CAT|Canadian Vickers OA-10 Catalina|g
CAT|Canadian Vickers PBV Catalina|g
CAT|Canadian Vickers PBY Catalina|g
CP10|CAP-10|g
CP22|CAP-222|g
CP23|CAP-232|g
CAPL|Capella|g
TRAP|Capella T-Raptor|g
C22J|Caproni Vizzola C-22J Ventura|b
C22J|Caproni Vizzola Ventura|b
CYCL|Carlson Skycycle|g
SPR2|Carlson Sparrow 2|g
SPR2|Carlson Sparrow-ette|g
PAV4|Carter PAV-4|h
BU31|Casa 1-131|g
BU33|Casa 1-133|g
H111|Casa 2-111|g
S223|Casa 223 Flamingo|g
JU52|Casa 352L|g
C101|Casa A-36 Halcón|b
F5|Casa A-9|b
C295|Casa Amazonas|t
F5|Casa AR-9|b
AS32|Casa AS-332 Super Puma|h
AS32|Casa AS-532 Cougar|h
C212|Casa Aviocar|t
C101|Casa Aviojet|b
BK17|Casa BK-117|h
B105|Casa BO-105|h
C101|Casa C-101 Aviojet|b
C101|Casa C-101 Mirlo|b
C295|Casa C-105 Amazonas|t
DO27|Casa C-127|g
C212|Casa C-212 Aviocar|t
C295|Casa C-295|t
C295|Casa C-295 Persuader|t
C212|Casa C-41 Aviocar|t
CN35|Casa CN-235|t
CN35|Casa CN-235 Persuader|t
AS32|Casa Cougar|h
HAR|Casa EAV-8 Matador|b
EUFI|Casa Eurofighter 2000|b
S223|Casa Flamingo|g
SATA|Casa HA-220 Super Saeta|b
C101|Casa Halcón|b
CN35|Casa HC-144 Ocean Sentry|t
B105|Casa HR-15|h
HAR|Casa Matador|b
C101|Casa Mirlo|b
CN35|Casa Ocean Sentry|t
C295|Casa Persuader (C-295)|t
CN35|Casa Persuader (CN-235)|t
PILL|Casa Pillán|g
C295|Casa SC-105 Amazonas|t
F5|Casa SF-5|b
F5|Casa SRF-5|b
AS32|Casa Super Puma|h
SATA|Casa Super Saeta|b
PILL|Casa T-35 Pillán|g
PILL|Casa T-35 Tamiz|g
C101|Casa T-36 Aviojet|b
PILL|Casa Tamiz|g
C212|Casa Tp89 Aviocar|t
EUFI|Casa Typhoon|b
CASS|Cassutt Special|g
LMK1|Cata LMK-1 Oryx|g
LMK1|Cata Oryx|g
C270|Caudron C-270 Luciole|g
C270|Caudron C-272 Luciole|g
C270|Caudron C-275 Luciole|g
JN76|Caudron CR-760 Cyclone Replica|g
JN76|Caudron Cyclone Replica|g
CG3|Caudron G-3|g
CG3|Caudron G-3 Replica|g
JN76|Caudron JN-760 Cyclone Replica|g
C270|Caudron Luciole|g
T6|Ccf Harvard|g
T34P|Ccf Mentor|g
NORS|Ccf Norseman|g
T34P|Ccf T-34 Mentor|g
T6|Ccf T-6 Harvard|g
C311|Cea-Ufmg Anequim|g
C306|Cea-Ufmg CB-10 Triathlon|g
C306|Cea-Ufmg CEA-306 CB-10 Triathlon|g
C309|Cea-Ufmg CEA-309 Mehari|g
C311|Cea-Ufmg CEA-311 Anequim|g
C309|Cea-Ufmg Mehari|g
C306|Cea-Ufmg Triathlon|g
FREE|Cei Free Spirit|g
FREE|Cei RC-412 Free Spirit|g
CEGL|Celair Eagle 300|g
XNON|Celier Xenon|h
DR22|Centre Est 2+2|g
DR10|Centre Est Ambassadeur|g
D250|Centre Est Capitaine|g
DR30|Centre Est Chevalier|g
DR22|Centre Est Dauphin|g
DR10|Centre Est DR-100 Ambassadeur|g
DR10|Centre Est DR-105 Ambassadeur|g
DR10|Centre Est DR-1050 Ambassadeur|g
DR10|Centre Est DR-1050 Sicile|g
DR10|Centre Est DR-1050 Sicile Record|g
DR10|Centre Est DR-1051 Ambassadeur|g
DR10|Centre Est DR-1051 Sicile|g
DR10|Centre Est DR-1051 Sicile Record|g
D250|Centre Est DR-200|g
DR22|Centre Est DR-220 2+2|g
DR22|Centre Est DR-221 Dauphin|g
D250|Centre Est DR-250 Capitaine|g
D253|Centre Est DR-253 Regent|g
DR30|Centre Est DR-315 Petit Prince|g
DR30|Centre Est DR-340 Major|g
DR30|Centre Est DR-360 Chevalier|g
DR30|Centre Est DR-380 Prince|g
DR30|Centre Est Major|g
DR30|Centre Est Petit Prince|g
DR30|Centre Est Prince|g
D253|Centre Est Regent|g
DR10|Centre Est Sicile|g
DR10|Centre Est Sicile Record|g
JS3|Century Jetstream 3|t
CE43|Cerva CE-43 Guepard|g
CE43|Cerva Guepard|g
C120|Cessna 120|g
C140|Cessna 140|g
C150|Cessna 150|g
C150|Cessna 150 Commuter|g
C152|Cessna 152|g
C162|Cessna 162 Skycatcher|g
C170|Cessna 170|g
C172|Cessna 172|g
C172|Cessna 172 Cutlass|g
C172|Cessna 172 Skyhawk|g
C72R|Cessna 172RG Cutlass RG|g
C175|Cessna 175|g
C175|Cessna 175 Skylark|g
C177|Cessna 177|g
C177|Cessna 177 Cardinal|g
C77R|Cessna 177RG Cardinal RG|g
C180|Cessna 180|g
C180|Cessna 180 Skywagon 180|g
C182|Cessna 182|g
C182|Cessna 182 Skylane|g
C185|Cessna 185 Skywagon|g
C188|Cessna 188 AgPickup|g
C188|Cessna 188 AgWagon|g
C190|Cessna 190|g
C195|Cessna 195|g
C205|Cessna 205|g
C06T|Cessna 206 (turbine)|t
C206|Cessna 206 Stationair|g
C206|Cessna 206 Super Skywagon|g
C07T|Cessna 207 (turbine)|t
C207|Cessna 207 Skywagon 207|g
C207|Cessna 207 Stationair 7|g
C207|Cessna 207 Stationair 8|g
C208|Cessna 208 Caravan 1|t
C208|Cessna 208 Caravan 675|t
C208|Cessna 208 Cargomaster|t
C208|Cessna 208 Grand Caravan|t
C208|Cessna 208 Super Cargomaster|t
C210|Cessna 210|g
C210|Cessna 210 Centurion|g
O1|Cessna 305 Bird Dog|g
C310|Cessna 310|g
T37|Cessna 318A|b
T37|Cessna 318B|b
T37|Cessna 318C|b
A37|Cessna 318D Dragonfly|b
A37|Cessna 318E Dragonfly|b
C320|Cessna 320 Executive Skyknight|g
C320|Cessna 320 Skyknight|g
O1|Cessna 321 Bird Dog|g
C335|Cessna 335|g
C336|Cessna 336 Skymaster|g
C337|Cessna 337 Super Skymaster|g
C340|Cessna 340|g
COL3|Cessna 350|g
COL3|Cessna 350 Corvalis|g
COL4|Cessna 400|g
COL4|Cessna 400 Corvalis TT|g
C402|Cessna 401|g
C402|Cessna 402|g
C02T|Cessna 402 (turbine)|t
C402|Cessna 402 Businessliner|g
C402|Cessna 402 Utililiner|g
C04T|Cessna 404 (turbine)|t
C404|Cessna 404 Titan|g
C408|Cessna 408 SkyCourier|t
C411|Cessna 411|g
C414|Cessna 414|g
C14T|Cessna 414 (turbine)|t
C414|Cessna 414 Chancellor|g
C421|Cessna 421|g
C21T|Cessna 421 (turbine)|t
C421|Cessna 421 Executive Commuter|g
C421|Cessna 421 Golden Eagle|g
C425|Cessna 425 Conquest 1|t
C425|Cessna 425 Corsair|t
C441|Cessna 441 Conquest|t
C441|Cessna 441 Conquest 2|t
C500|Cessna 500 Citation|b
C500|Cessna 500 Citation 1|b
C501|Cessna 501 Citation 1SP|b
C510|Cessna 510 Citation Mustang|b
C525|Cessna 525 Citation CJ1|b
C25M|Cessna 525 Citation M2|b
C525|Cessna 525 CitationJet|b
C25A|Cessna 525A Citation CJ2|b
C25B|Cessna 525B Citation CJ3|b
C25C|Cessna 525C Citation CJ4|b
C550|Cessna 550 Citation 2|b
C55B|Cessna 550B Citation Bravo|b
C551|Cessna 551 Citation 2SP|b
C560|Cessna 560 Citation 5|b
C560|Cessna 560 Citation Encore|b
C560|Cessna 560 Citation Ultra|b
C56X|Cessna 560XL Citation Excel|b
C56X|Cessna 560XL Citation XLS|b
C650|Cessna 650 Citation 3|b
C650|Cessna 650 Citation 6|b
C650|Cessna 650 Citation 7|b
C680|Cessna 680 Citation Sovereign|b
C68A|Cessna 680A Citation Latitude|b
C700|Cessna 700 Citation Longitude|b
C750|Cessna 750 Citation 10|b
A37|Cessna A-37 Dragonfly|b
C150|Cessna A150 Aerobat|g
C152|Cessna A152 Aerobat|g
C185|Cessna A185 AgCarryall|g
C185|Cessna A185 Skywagon 185|g
C188|Cessna A188 AgTruck|g
C188|Cessna A188 AgWagon|g
C208|Cessna AC-208 Combat Caravan|t
C150|Cessna Aerobat (A150)|g
C152|Cessna Aerobat (A152)|g
C185|Cessna AgCarryall|g
C188|Cessna AgHusky|g
C188|Cessna AgPickup|g
C188|Cessna AgTruck|g
C188|Cessna AgWagon|g
CMAS|Cessna Airmaster|g
T50|Cessna AT-17 Bobcat|g
T50|Cessna AT-8 Bobcat|g
CAW|Cessna AW|g
O1|Cessna Bird Dog|g
T50|Cessna Bobcat|g
C402|Cessna Businessliner|g
CMAS|Cessna C-145 Airmaster|g
CMAS|Cessna C-165 Airmaster|g
CMAS|Cessna C-34|g
CMAS|Cessna C-37|g
CMAS|Cessna C-38 Airmaster|g
C208|Cessna C-98|t
C208|Cessna Caravan 1|t
F406|Cessna Caravan 2|t
C208|Cessna Caravan 675|t
C177|Cessna Cardinal|g
C77R|Cessna Cardinal RG|g
C208|Cessna Cargomaster|t
C210|Cessna Centurion|g
C414|Cessna Chancellor|g
C500|Cessna Citation|b
C500|Cessna Citation 1|b
C750|Cessna Citation 10|b
C501|Cessna Citation 1SP|b
C550|Cessna Citation 2|b
C551|Cessna Citation 2SP|b
C650|Cessna Citation 3|b
C560|Cessna Citation 5|b
C650|Cessna Citation 6|b
C650|Cessna Citation 7|b
C55B|Cessna Citation Bravo|b
C525|Cessna Citation CJ1|b
C25A|Cessna Citation CJ2|b
C25B|Cessna Citation CJ3|b
C25C|Cessna Citation CJ4|b
C560|Cessna Citation Encore|b
C56X|Cessna Citation Excel|b
C68A|Cessna Citation Latitude|b
C700|Cessna Citation Longitude|b
C25M|Cessna Citation M2|b
C510|Cessna Citation Mustang|b
C550|Cessna Citation S2|b
C680|Cessna Citation Sovereign|b
C560|Cessna Citation Ultra|b
C56X|Cessna Citation XLS|b
C525|Cessna CitationJet (525)|b
C208|Cessna Combat Caravan|t
C150|Cessna Commuter|g
C441|Cessna Conquest|t
C425|Cessna Conquest 1|t
C441|Cessna Conquest 2|t
C425|Cessna Corsair|t
COL3|Cessna Corvalis|g
COL4|Cessna Corvalis TT|g
C240|Cessna Corvalis TTx|g
T50|Cessna Crane|g
C303|Cessna Crusader|g
C172|Cessna Cutlass|g
C72R|Cessna Cutlass RG|g
CDC6|Cessna DC-6|g
A37|Cessna Dragonfly|b
E350|Cessna E350|t
E530|Cessna E530 Scorpion|b
C421|Cessna Executive Commuter|g
C320|Cessna Executive Skyknight|g
F406|Cessna F406 Caravan 2|t
F406|Cessna F406 Vigilant|t
C421|Cessna Golden Eagle|g
C208|Cessna Grand Caravan|t
C172|Cessna Hawk XP|g
O1|Cessna L-19 Bird Dog|g
C310|Cessna L-27|g
C195|Cessna LC-126|g
COL4|Cessna LC-41|g
COL4|Cessna LC-41 Corvalis TT|g
COL3|Cessna LC-42|g
COL3|Cessna LC-42 Corvalis|g
C337|Cessna M337 Super Skymaster|g
C337|Cessna MC337 Super Skymaster|g
C172|Cessna Mescalero|g
CNGP|Cessna NGP|g
O1|Cessna O-1 Bird Dog|g
C337|Cessna O-2 Super Skymaster|g
A37|Cessna OA-37 Dragonfly|b
O1|Cessna OE Bird Dog|g
C560|Cessna OT-47 Citation Ultra|b
C172|Cessna P172 Skyhawk Powermatic|g
C206|Cessna P206 Super Skylane|g
C10T|Cessna P210 (turbine)|t
P210|Cessna P210 Pressurized Centurion|g
P337|Cessna P337 Pressurized Skymaster|g
P210|Cessna Pressurized Centurion|g
P337|Cessna Pressurized Skymaster|g
C172|Cessna R172|g
C172|Cessna R172 Hawk XP|g
C82R|Cessna R182 Skylane RG|g
C550|Cessna S550 Citation S2|b
E530|Cessna Scorpion|b
C162|Cessna Skycatcher|g
C408|Cessna SkyCourier|t
C172|Cessna Skyhawk|g
C172|Cessna Skyhawk Powermatic|g
C320|Cessna Skyknight|g
C182|Cessna Skylane|g
C82R|Cessna Skylane RG|g
C175|Cessna Skylark|g
C336|Cessna Skymaster|g
C185|Cessna Skywagon|g
C180|Cessna Skywagon 180|g
C185|Cessna Skywagon 185|g
C206|Cessna Skywagon 206|g
C207|Cessna Skywagon 207|g
C206|Cessna Stationair|g
C206|Cessna Stationair 6|g
C207|Cessna Stationair 7|g
C207|Cessna Stationair 8|g
T206|Cessna Stationair TC|g
C208|Cessna Super Cargomaster|t
C206|Cessna Super Skylane|g
C337|Cessna Super Skymaster|g
C206|Cessna Super Skywagon|g
T37|Cessna T-37|b
C172|Cessna T-41 Mescalero|g
T50|Cessna T-50 Bobcat|g
C150|Cessna T-51|g
C82S|Cessna T182 Turbo Skylane|g
C188|Cessna T188 AgHusky|g
T206|Cessna T206 Stationair TC|g
T206|Cessna T206 Turbo Stationair|g
C207|Cessna T207 Turbo Skywagon 207|g
C207|Cessna T207 Turbo Stationair 7|g
C207|Cessna T207 Turbo Stationair 8|g
T210|Cessna T210 Turbo Centurion|g
C240|Cessna T240 Corvalis TTx|g
C240|Cessna T240 TTx|g
C303|Cessna T303 Crusader|g
C310|Cessna T310|g
C337|Cessna T337B Turbo Super Skymaster|g
C337|Cessna T337C Turbo Super Skymaster|g
C337|Cessna T337D Turbo Super Skymaster|g
C337|Cessna T337E Turbo Super Skymaster|g
C337|Cessna T337F Turbo Super Skymaster|g
P337|Cessna T337G Pressurized Skymaster|g
C337|Cessna T337H Turbo Super Skymaster|g
C404|Cessna Titan|g
O1|Cessna TL-19 Bird Dog|g
O1|Cessna TO-1 Bird Dog|g
T206|Cessna TP206 Turbo Super Skylane|g
C82T|Cessna TR182 Turbo Skylane RG|g
C240|Cessna TTx|g
T206|Cessna TU206 Turbo Skywagon 206|g
T206|Cessna TU206 Turbo Stationair|g
T206|Cessna TU206 Turbo Stationair 6|g
T206|Cessna TU206 Turbo Super Skywagon|g
T210|Cessna Turbo Centurion|g
C82S|Cessna Turbo Skylane|g
C82T|Cessna Turbo Skylane RG|g
T206|Cessna Turbo Skywagon 206|g
C207|Cessna Turbo Skywagon 207|g
T206|Cessna Turbo Stationair|g
T206|Cessna Turbo Stationair 6|g
C207|Cessna Turbo Stationair 7|g
C207|Cessna Turbo Stationair 8|g
T206|Cessna Turbo Super Skylane|g
C337|Cessna Turbo Super Skymaster|g
T206|Cessna Turbo Super Skywagon|g
C185|Cessna U-17A|g
C185|Cessna U-17B|g
C180|Cessna U-17C|g
C208|Cessna U-27|t
C310|Cessna U-3|g
C206|Cessna U206 Skywagon 206|g
C206|Cessna U206 Stationair|g
C206|Cessna U206 Stationair 6|g
C206|Cessna U206 Super Skywagon|g
C560|Cessna UC-35 Citation Encore|b
C560|Cessna UC-35 Citation Ultra|b
T50|Cessna UC-78 Bobcat|g
C402|Cessna Utililiner|g
F406|Cessna Vigilant|t
DT45|Cetc TA-20|t
STST|Cfm SA-2 Star Streak|g
STST|Cfm Star Streak|g
L4|Chaika L-4|g
L4|Chaika L-42|g
L4|Chaika L-44|g
JRC1|Chalard JRC-01 Julcar|g
JRC1|Chalard Julcar|g
CH40|Champion 402 Lancer|g
CH7A|Champion 7EC Traveler|g
CH7A|Champion 7ECA Citabria|g
CH7A|Champion 7FC Tri-Traveler|g
CH7B|Champion 7GC Sky-Trac|g
CH7B|Champion 7GCA Sky-Trac|g
CH7B|Champion 7GCAA|g
CH7B|Champion 7GCB Challenger|g
CH7B|Champion 7GCBA Challenger|g
CH7B|Champion 7GCBC Citabria|g
CH7B|Champion 7HC DX'er|g
CH7A|Champion 7JC Tri-Con|g
CH7B|Champion 7KC Olympia|g
CH7B|Champion 7KCAB Citabria|g
BL8|Champion 8 Decathlon|g
CH7B|Champion Challenger|g
CH7A|Champion Citabria (7ECA)|g
CH7B|Champion Citabria (7GCBC/7KCAB)|g
BL8|Champion Decathlon|g
CH7B|Champion DX'er|g
CH40|Champion Lancer|g
CH7B|Champion Olympia|g
CH7B|Champion Sky-Trac|g
CH7A|Champion Traveler|g
CH7A|Champion Tri-Con|g
CH7A|Champion Tri-Traveler|g
CORS|Chance Vought AU Corsair|g
CORS|Chance Vought Corsair|g
F8|Chance Vought Crusader|b
CORS|Chance Vought F4U Corsair|g
F8|Chance Vought F8 Crusader|b
F8|Chance Vought F8U Crusader|b
F8|Chance Vought RF-8 Crusader|b
CORS|Chance Vought V-166 Corsair|g
WZ10|Changhe WZ-10|h
AS50|Changhe Z-11|h
FREL|Changhe Z-8|h
LMC1|Chasle LMC-1 Sprintair|g
LMC1|Chasle Sprintair|g
YC12|Chasle Tourbillon|g
YC12|Chasle YC-12 Tourbillon|g
YC12|Chasle YC-121 Tourbillon|g
YC12|Chasle YC-122 Tourbillon|g
YC12|Chasle YC-123 Tourbillon|g
CHSY|Chayair Sycamore|h
MG21|Chengdu Airguard|b
J10|Chengdu F-10|b
MG21|Chengdu F-7|b
MG21|Chengdu F-7 Airguard|b
MG21|Chengdu F-7 Skybolt|b
FC1|Chengdu FC-1 Super 7|b
FC1|Chengdu FC-1 Xiaolong|b
MG17|Chengdu FT-5|b
J10|Chengdu J-10|b
J20|Chengdu J-20|b
MG21|Chengdu J-7|b
FC1|Chengdu JF-17 Thunder|b
MG17|Chengdu JJ-5|b
MG21|Chengdu Skybolt|b
FC1|Chengdu Super 7|b
FC1|Chengdu Thunder|b
FC1|Chengdu Xiaolong|b
CE15|Chernov Che-15|g
CE22|Chernov Che-22 Corvette|g
CE23|Chernov Che-23|g
CE25|Chernov Che-25|g
CE27|Chernov Che-27|g
CE22|Chernov Corvette|g
CDW1|Chilton DW-1|g
P28A|Chincul Archer 2|g
P28R|Chincul Arrow 3|g
P28T|Chincul Arrow 4|g
PA27|Chincul Aztec|g
P28A|Chincul Cherokee Archer|g
P28A|Chincul Cherokee Archer 2|g
P28R|Chincul Cherokee Arrow 2|g
P28R|Chincul Cherokee Arrow 3|g
P28A|Chincul Cherokee Challenger|g
P28B|Chincul Cherokee Charger|g
P28A|Chincul Cherokee Cruiser|g
P32R|Chincul Cherokee Lance|g
P28B|Chincul Cherokee Pathfinder|g
PA32|Chincul Cherokee Six|g
PAY1|Chincul Cheyenne 1|t
PAY2|Chincul Cheyenne 2|t
PA31|Chincul Chieftain|g
P28B|Chincul Dakota|g
P32R|Chincul Lance|g
P32T|Chincul Lance 2|g
PA31|Chincul Navajo|g
PA31|Chincul Navajo Chieftain|g
PA31|Chincul Navajo CR|g
PA27|Chincul PA-A-23-250 Aztec|g
PA25|Chincul PA-A-25 Pawnee|g
P28A|Chincul PA-A-28-140 Cherokee Cruiser|g
P28A|Chincul PA-A-28-161 Warrior 2|g
P28A|Chincul PA-A-28-180 Cherokee Archer|g
P28A|Chincul PA-A-28-180 Cherokee Challenger|g
P28A|Chincul PA-A-28-181 Archer 2|g
P28A|Chincul PA-A-28-181 Cherokee Archer 2|g
P28B|Chincul PA-A-28-235 Cherokee Charger|g
P28B|Chincul PA-A-28-235 Cherokee Pathfinder|g
P28B|Chincul PA-A-28-236 Dakota|g
P28R|Chincul PA-A-28R-200 Cherokee Arrow 2|g
P28R|Chincul PA-A-28R-201 Arrow 3|g
P28R|Chincul PA-A-28R-201 Cherokee Arrow 3|g
P28S|Chincul PA-A-28R-201T Turbo Arrow 3|g
P28S|Chincul PA-A-28R-201T Turbo Cherokee Arrow 3|g
P28T|Chincul PA-A-28RT-201 Arrow 4|g
P28U|Chincul PA-A-28RT-201T Turbo Arrow 4|g
PA31|Chincul PA-A-31-310 Navajo|g
PA31|Chincul PA-A-31-325 Navajo CR|g
PA31|Chincul PA-A-31-350 Chieftain|g
PA31|Chincul PA-A-31-350 Navajo Chieftain|g
PA31|Chincul PA-A-31P-425 Pressurized Navajo|g
PAY2|Chincul PA-A-31T-620 Cheyenne 2|t
PAY1|Chincul PA-A-31T1-500 Cheyenne 1|t
PA32|Chincul PA-A-32 Cherokee Six|g
P32R|Chincul PA-A-32R-300 Cherokee Lance|g
P32R|Chincul PA-A-32R-300 Lance|g
P32T|Chincul PA-A-32RT-300 Lance 2|g
P32T|Chincul PA-A-32RT-300T Turbo Lance 2|g
PA34|Chincul PA-A-34 Seneca|g
PA36|Chincul PA-A-36 Pawnee Brave|g
PA38|Chincul PA-A-38 Tomahawk|g
PA25|Chincul Pawnee|g
PA36|Chincul Pawnee Brave|g
PA31|Chincul Pressurized Navajo|g
PA34|Chincul Seneca|g
PA38|Chincul Tomahawk|g
P28S|Chincul Turbo Arrow 3|g
P28U|Chincul Turbo Arrow 4|g
P28S|Chincul Turbo Cherokee Arrow 3|g
P32T|Chincul Turbo Lance 2|g
P28A|Chincul Warrior 2|g
MCOU|Chris Tena Mini Coupe|g
CH3|Chrislea CH-3 Skyjeep|g
CH3|Chrislea CH-3 Super Ace|g
CH3|Chrislea Skyjeep|g
CH3|Chrislea Super Ace|g
HUSK|Christen A-1 Husky|g
EAGL|Christen Eagle|g
HUSK|Christen Husky|g
PTS1|Christen Pitts S-1 Special|g
PTS2|Christen Pitts S-2 Special|g
SNGY|Ciac Calima|g
SNGY|Ciac Synergy|g
SNGY|Ciac T-90 Calima|g
CH14|Cicare Aguilucho|h
CH12|Cicare CH-12|h
CH14|Cicare CH-14 Aguilucho|h
CN12|Circa Nieuport 12-7/8|g
VK3P|Cirrus (piston)|g
VK3T|Cirrus (turbine)|t
SF50|Cirrus SF-50 Vision|b
SF50|Cirrus SJ-X Vision|b
SR20|Cirrus SR-20|g
SR20|Cirrus SR-20 SRV|g
SR22|Cirrus SR-22|g
S22T|Cirrus SR-22 Turbo|g
S22T|Cirrus SR-22T|g
SR20|Cirrus SRV|g
SR20|Cirrus T-53|g
SF50|Cirrus Vision|b
VK3P|Cirrus VK-30 Cirrus (piston)|g
VK3T|Cirrus VK-30 Cirrus (turbine)|t
O1|Claassen 305|g
CAD4|Class Bush Caddy L-160|g
CAD4|Class Bush Caddy L-162|g
CAD4|Class Bush Caddy L-164|g
CAD2|Class Bush Caddy R-120|g
CAD2|Class Bush Caddy R-80|g
T18|Classic Sport S-18|g
WACF|Classic Waco Classic|g
CD2|Claudius Dornier CD-2 Seastar|t
CD2|Claudius Dornier Seastar|t
ES13|Clifford Aeroworks Spad 13 80%|g
COZY|Co-Z Cozy|g
COZJ|Co-Z CozyJet|b
CO50|Cobalt Co-50 Valkyrie|g
CO50|Cobalt Valkyrie|g
NIPR|Cobelavia D-158 Nipper|g
NIPR|Cobelavia Nipper|g
COAR|Cobra Arrow|g
C310|Colemill Bearcat|g
C320|Colemill Century 600|g
C310|Colemill Executive 600|g
BE55|Colemill Foxstar Baron 55|g
BE58|Colemill Foxstar Baron 58|g
PA31|Colemill Panther 2|g
PA31|Colemill Panther 3|g
PA31|Colemill Panther Navajo|g
BE55|Colemill President 600|g
BE33|Colemill Starfire Bonanza 33|g
BE35|Colemill Starfire Bonanza 35|g
BE36|Colemill Starfire Bonanza 36|g
DIPR|Collins Dipper|g
MCR1|Colomban Ban-Bi|g
MC10|Colomban Cricri|g
MC10|Colomban MC-10 Cricri|g
MCR1|Colomban MC-100 Ban-Bi|g
MC10|Colomban MC-12 Cricri|g
MC10|Colomban MC-15 Cricri|g
SKIM|Colonial C-1 Skimmer|g
SKIM|Colonial C-2 Skimmer|g
SKIM|Colonial Skimmer|g
COL3|Columbia 350|g
COL4|Columbia 400|g
COL4|Columbia LC-41 Columbia 400|g
COL3|Columbia LC-42 Columbia 350|g
CFRE|Colyaer Freedom|g
CGAN|Colyaer Gannet|g
CMA3|Colyaer Martin 3|g
CFRE|Colyaer Mascato|g
AJ27|Comac ARJ-21-700|b
AJ27|Comac ARJ-21-700 Xiangfeng|b
C919|Comac C-919|b
AJ27|Comac Xiangfeng|b
AC11|Commander 114|g
AC11|Commander 115|g
B06|Commonwealth (1) BA-206 Kiowa|h
CA19|Commonwealth (1) Boomerang|g
CA19|Commonwealth (1) CA-13 Boomerang|g
WIRR|Commonwealth (1) CA-16 Wirraway|g
P51|Commonwealth (1) CA-18 Mustang|g
CA19|Commonwealth (1) CA-19 Boomerang|g
CA25|Commonwealth (1) CA-25 Winjeel|g
F86|Commonwealth (1) CA-27 Sabre|b
MIRA|Commonwealth (1) CA-29 Mirage 3|b
M326|Commonwealth (1) CA-30|b
B06|Commonwealth (1) CA-32 Kiowa|h
B06|Commonwealth (1) Kiowa|h
M326|Commonwealth (1) MB-326|b
MIRA|Commonwealth (1) Mirage 3|b
P51|Commonwealth (1) Mustang|g
F86|Commonwealth (1) Sabre|b
CA25|Commonwealth (1) Winjeel|g
WIRR|Commonwealth (1) Wirraway|g
SKYR|Commonwealth (2) 185 Skyranger|g
SKYR|Commonwealth (2) Skyranger|g
CA1T|Comp Air 10XLT|t
CA12|Comp Air 12|t
CA3|Comp Air 3|g
CA4|Comp Air 4|g
CA6|Comp Air 6|g
CA7P|Comp Air 7P|g
CA7T|Comp Air 7SLX|t
CA7T|Comp Air 7T|t
CA8|Comp Air 8|t
CA9|Comp Air 9|t
CA1T|Comp Air CA-10XLT Comp Air 10XLT|t
CA12|Comp Air CA-12 Comp Air 12|t
CA3|Comp Air CA-3 Comp Air 3|g
CA4|Comp Air CA-4 Comp Air 4|g
CA4|Comp Air CA-4 Comp Monster|g
CA6|Comp Air CA-6 Comp Air 6|g
CA7P|Comp Air CA-7P Comp Air 7P|g
CA7T|Comp Air CA-7SLX Comp Air 7SLX|t
CA7T|Comp Air CA-7T Comp Air 7T|t
CA8|Comp Air CA-8 Comp Air 8|t
CA9|Comp Air CA-9 Comp Air 9|t
CA4|Comp Monster|g
VIVA|Composit Airplanes Viva|g
F27|Conair F-27 Firefighter|t
S2P|Conair Firecat|g
F27|Conair Firefighter|t
S2T|Conair Turbo Firecat|t
CL4G|Conroy CL-44-O Guppy|t
CL4G|Conroy Guppy|t
CAT|Consolidated 28 Catalina|g
CAT|Consolidated A-10 Catalina|g
B24|Consolidated B-24 Liberator|g
B24|Consolidated C-87 Liberator Express|g
CAT|Consolidated Canso|g
CAT|Consolidated Catalina|g
B24|Consolidated LB-30 Liberator|g
B24|Consolidated Liberator|g
B24|Consolidated Liberator Express|g
CAT|Consolidated OA-10 Catalina|g
CAT|Consolidated PBY Catalina|g
ELTO|Continental Copters El Tomcat|h
CAT|Convair 28 Catalina|g
CAT|Convair A-10 Catalina|g
B24|Convair B-24 Liberator|g
VALI|Convair BT-13 Valiant|g
CVLP|Convair C-131|g
CVLP|Convair C-131 Samaritan|g
CVLT|Convair C-131H|t
B24|Convair C-87 Liberator Express|g
CAT|Convair Catalina|g
CVLP|Convair CV-240 Convairliner|g
CVLP|Convair CV-340 Convairliner|g
CVLP|Convair CV-440 Metropolitan|g
CVLT|Convair CV-580|t
CVLT|Convair CV-600|t
CVLT|Convair CV-640|t
F106|Convair Delta Dart|b
CVLP|Convair ET-29|g
CVLP|Convair HC-131|g
L13|Convair L-13|g
B24|Convair Liberator|g
B24|Convair Liberator Express|g
CVLP|Convair Metropolitan|g
CAT|Convair OA-10 Catalina|g
P4Y|Convair P4Y Privateer|g
P4Y|Convair PB4Y Privateer|g
CAT|Convair PBY Catalina|g
P4Y|Convair Privateer|g
F106|Convair QF-106 Delta Dart|b
CVLP|Convair Samaritan|g
CVLP|Convair T-29|g
VALI|Convair V-54 Valiant|g
VALI|Convair Valiant|g
CVLP|Convair VC-131G|g
CVLP|Convair VT-29|g
CVLP|Convairliner|g
CP30|Coopavia-Menavia CP-301 Emeraude|g
CP30|Coopavia-Menavia Emeraude|g
JACE|Corben Junior Ace|g
SACE|Corben Super Ace|g
CJ1|Corby CJ-1 Starlet|g
CJ1|Corby Starlet|g
CORO|Corvus CA-21 Phantom|g
CA41|Corvus CA-41 Racer|g
CORO|Corvus Corone|g
CORO|Corvus Crusader|g
FUSI|Corvus Fusion|g
CORO|Corvus Phantom|g
CA41|Corvus Racer|g
COZY|Cosy Classic|g
KTOO|Country Air J-6 Karatoo|g
KTOO|Country Air Karatoo|g
JC01|Coupe JC-01|g
JC02|Coupe JC-02|g
JC02|Coupe JC-200|g
DRAG|Crae Dragon Fly|h
IR99|Craiova IAR-99 Soim|b
IR99|Craiova Soim|b
CAT1|Creative Flight Aerocat SR|g
CAT2|Creative Flight Aerocat TR|g
CAT1|Creative Flight MPA Aerocat SR|g
CAT2|Creative Flight MPA Aerocat TR|g
EC6|Croses Criquet|g
EC6|Croses EC-6 Criquet|g
EC6|Croses EC-8 Tourisme|g
EC6|Croses Tourisme|g
CRUZ|Csa Cruiser|g
MRMD|Csa Mermaid|g
PROT|Csa Parrot|g
CRUZ|Csa PiperSport|g
CRUZ|Csa PS-28 Cruiser|g
CRUZ|Csa SportCruiser|g
PO2|CSS-13|g
EAGX|Ctrm Eagle 150|g
J3|Cub|g
PA11|Cub Crafters Carbon Cub|g
PA11|Cub Crafters CC-11 Carbon Cub|g
PA11|Cub Crafters CC-11 Sport Cub|g
PA18|Cub Crafters CC-18 Top Cub|g
CC19|Cub Crafters CC-19 NXCub|g
CC19|Cub Crafters CC-19 XCub|g
CC19|Cub Crafters NXCub|g
PA18|Cub Crafters PA-18 Top Cub|g
PA11|Cub Crafters Sport Cub|g
PA18|Cub Crafters Top Cub|g
CC19|Cub Crafters XCub|g
J3|Cub J-3 Cub|g
J3|Cub J-3 Prospector|g
J3|Cub Prospector|g
MOCU|Culp MonoCulp|g
CPUP|Culp Sopwith Pup|g
CULP|Culp Special|g
CUCA|Culver Cadet|g
DRTG|Culver Dart G|g
DRTG|Culver Dart GK|g
DRTG|Culver Dart GW|g
CUCA|Culver LAR Cadet|g
CUCA|Culver LCA Cadet|g
CUCA|Culver LFA Cadet|g
CUCA|Culver PQ-14 Cadet|g
CUCA|Culver PQ-8 Cadet|g
CULV|Culver V|g
ZEFR|Curti Zefhir|h
CRBN|Curtiss 50 Robin|g
C46|Curtiss C-46 Commando|g
C46|Curtiss Commando|g
C46|Curtiss CW-20 Commando|g
P40|Curtiss Kittyhawk|g
P40|Curtiss P-40 Kittyhawk|g
P40|Curtiss P-40 Tomahawk|g
P40|Curtiss P-40 Warhawk|g
CRBN|Curtiss Robin|g
P40|Curtiss Tomahawk|g
P40|Curtiss TP-40 Warhawk|g
P40|Curtiss Warhawk|g
CRBN|Curtiss-Robertson 50 Robin|g
CRBN|Curtiss-Robertson Robin|g
BSTR|Custom Flight Bright Star|g
LSTR|Custom Flight Lite Star|g
NSTR|Custom Flight North Star|g
CA61|Cvjetkovic CA-61 Mini Ace|g
CA65|Cvjetkovic CA-65 Skyfly|g
CA61|Cvjetkovic Mini Ace|g
CA65|Cvjetkovic Skyfly|g
UL39|Cvut Albi|g
UL39|Cvut UL-39 Albi|g
CH60|Czaw CH-601 Zodiac|g
CH70|Czaw CH-701 Stol|g
CH80|Czaw CH-801 Stol|g
MRMD|Czaw Mermaid|g
PROT|Czaw Parrot|g
CRUZ|Czaw SportCruiser|g
CH70|Czaw Stol (CH-701)|g
CH80|Czaw Stol (CH-801)|g
CH60|Czaw Zodiac|g
D201|D'Apuzzo D-201 Sportwing|g
SRAS|D'Apuzzo D-260 Senior Aero Sport|g
SRAS|D'Apuzzo D-295 Senior Aero Sport|g
SRAS|D'Apuzzo PJ-260 Senior Aero Sport|g
SRAS|D'Apuzzo Senior Aero Sport|g
D201|D'Apuzzo Sportwing|g
RNGR|Dac RangeR|g
KT1|Daewoo KT-1 Woong-Bee|t
KT1|Daewoo KTX-1 Woong-Bee|t
KT1|Daewoo Woong-Bee|t
K100|Daher Kodiak 100|t
K900|Daher Kodiak 200|t
K900|Daher Kodiak 900|t
TBM9|Daher TBM-700N (TBM-910)|t
TBM9|Daher TBM-700N (TBM-930)|t
TBM9|Daher TBM-700N (TBM-940)|t
TBM9|Daher TBM-700N (TBM-960)|t
TBM9|Daher TBM-910|t
TBM9|Daher TBM-930|t
TBM9|Daher TBM-940|t
TBM9|Daher TBM-960|t
DAL4|Dallach D-4 Fascination|g
DAL5|Dallach D-5 Evolution|g
DAL5|Dallach Evolution|g
DAL4|Dallach Fascination|g
SNAP|Dallair FR-01 Snap|g
SNAP|Dallair FR-100 Snap|g
SNAP|Dallair Snap|g
DFL6|Damoure-Fabre DFL-6 Saphir|g
DFL6|Damoure-Fabre Saphir|g
DRTG|Dart G|g
DRTG|Dart GK|g
DRTG|Dart GW|g
EUFI|Dasa Eurofighter 2000|b
EUFI|Dasa Typhoon|b
ATLA|Dassault 1150 Atlantic|t
ATLA|Dassault Atlantic|t
ATLA|Dassault Atlantique 2|t
ETAR|Dassault Etendard 4|b
MIRA|Dassault F-103 Mirage 3|b
FA10|Dassault Falcon 10|b
FA10|Dassault Falcon 100|b
FA20|Dassault Falcon 20|b
FA20|Dassault Falcon 200|b
F2TH|Dassault Falcon 2000|b
FA50|Dassault Falcon 50|b
FA6X|Dassault Falcon 6X|b
FA7X|Dassault Falcon 7X|b
FA8X|Dassault Falcon 8X|b
F900|Dassault Falcon 900|b
FLAM|Dassault Flamant|g
FA20|Dassault Gardian|b
FA20|Dassault Guardian|b
FA20|Dassault HU-25 Guardian|b
FLAM|Dassault MD-311 Flamant|g
FLAM|Dassault MD-312 Flamant|g
MYS4|Dassault MD-454A Mystère 4A|b
MIR2|Dassault Mirage 2000|b
MIRA|Dassault Mirage 3|b
MIRA|Dassault Mirage 5|b
MIRA|Dassault Mirage 50|b
MRF1|Dassault Mirage F1|b
FA10|Dassault Mystère 10|b
FA10|Dassault Mystère 100|b
FA20|Dassault Mystère 20|b
FA20|Dassault Mystère 200|b
MYS4|Dassault Mystère 4A|b
FA50|Dassault Mystère 50|b
F900|Dassault Mystère 900|b
RFAL|Dassault Rafale|b
ETAR|Dassault Super Etendard|b
SMB2|Dassault Super Mystère B2|b
MIR2|Dassault Vajra|b
AJET|Dassault-Dornier Alpha Jet|b
MD3|Datwyler MD-3 Swiss Trainer|g
MD3|Datwyler Swiss Trainer|g
DA2|Davis DA-2|g
DA5|Davis DA-5|g
DH60|De Havilland Australia DH-60 Moth|g
DH82|De Havilland Australia DH-82 Tiger Moth|g
DH84|De Havilland Australia DH-84 Dragon|g
DHA3|De Havilland Australia DHA-3 Drover|g
DH84|De Havilland Australia Dragon|g
DHA3|De Havilland Australia Drover|g
DH60|De Havilland Australia Moth|g
DH82|De Havilland Australia Tiger Moth|g
DHC2|De Havilland Canada Beaver|g
DHC5|De Havilland Canada Buffalo|t
DHC5|De Havilland Canada C-115 Buffalo|t
DH8C|De Havilland Canada C-147|t
DHC4|De Havilland Canada C-7 Caribou|g
DHC5|De Havilland Canada C-8 Buffalo|t
DHC4|De Havilland Canada Caribou|g
DHC5|De Havilland Canada CC-115 Buffalo|t
DHC6|De Havilland Canada CC-138 Twin Otter|t
DHC1|De Havilland Canada Chipmunk|g
S2P|De Havilland Canada CS2F Tracker|g
DH8A|De Havilland Canada CT-142 Dash 8|t
DHC4|De Havilland Canada CV-2 Caribou|g
DHC5|De Havilland Canada CV-7 Buffalo|t
DHC7|De Havilland Canada Dash 7|t
DH8A|De Havilland Canada Dash 8 (100)|t
DH8B|De Havilland Canada Dash 8 (200)|t
DH8C|De Havilland Canada Dash 8 (300)|t
DH8D|De Havilland Canada Dash 8 (400)|t
DH82|De Havilland Canada DH-82 Tiger Moth|g
DHC1|De Havilland Canada DHC-1 Chipmunk|g
DHC2|De Havilland Canada DHC-2 Mk1 Beaver|g
DH2T|De Havilland Canada DHC-2 Mk3 Turbo Beaver|t
DHC3|De Havilland Canada DHC-3 Otter|g
DH3T|De Havilland Canada DHC-3 Turbo Otter|t
DHC4|De Havilland Canada DHC-4 Caribou|g
DH4T|De Havilland Canada DHC-4 Turbo Caribou|t
DHC5|De Havilland Canada DHC-5 Buffalo|t
DHC6|De Havilland Canada DHC-6 Twin Otter|t
DHC7|De Havilland Canada DHC-7 Dash 7|t
DH8A|De Havilland Canada DHC-8-100 Dash 8|t
DH8B|De Havilland Canada DHC-8-200 Dash 8|t
DH8C|De Havilland Canada DHC-8-300 Dash 8|t
DH8D|De Havilland Canada DHC-8-400 Dash 8|t
DH8A|De Havilland Canada E-9 Dash 8|t
DHC7|De Havilland Canada EO-5 Dash 7|t
DHC2|De Havilland Canada L-20 Beaver|g
DHC3|De Havilland Canada NU-1 Otter|g
DHC7|De Havilland Canada O-5 Dash 7|t
DHC3|De Havilland Canada Otter|g
DH8B|De Havilland Canada P-9|t
DHC7|De Havilland Canada RC-7 Dash 7|t
DH8C|De Havilland Canada RO-6|t
S2P|De Havilland Canada S-2 Tracker|g
DH82|De Havilland Canada Tiger Moth|g
S2P|De Havilland Canada Tracker|g
DH2T|De Havilland Canada Turbo Beaver|t
DH4T|De Havilland Canada Turbo Caribou|t
DH3T|De Havilland Canada Turbo Otter|t
DHC6|De Havilland Canada Twin Otter|t
DHC3|De Havilland Canada U-1 Otter|g
DHC2|De Havilland Canada U-6 Beaver|g
DHC3|De Havilland Canada UC Otter|g
DHC6|De Havilland Canada UV-18 Twin Otter|t
DHC1|De Havilland Chipmunk|g
DH88|De Havilland Comet Replica|g
VAMP|De Havilland DH-100 Vampire|b
DOVE|De Havilland DH-104 Devon|g
DOVE|De Havilland DH-104 Dove|g
DOVE|De Havilland DH-104 Sea Devon|g
VNOM|De Havilland DH-112 Venom|b
HERN|De Havilland DH-114 Heron|g
VAMP|De Havilland DH-115 Vampire|b
DH60|De Havilland DH-60 Moth|g
DH60|De Havilland DH-60 Moth Major|g
DH80|De Havilland DH-80 Puss Moth|g
DH82|De Havilland DH-82 Queen Bee|g
DH82|De Havilland DH-82 Tiger Moth|g
DH83|De Havilland DH-83 Fox Moth|g
DH84|De Havilland DH-84 Dragon|g
DH85|De Havilland DH-85 Leopard Moth|g
DH87|De Havilland DH-87 Hornet Moth|g
DH88|De Havilland DH-88 Comet Replica|g
DH89|De Havilland DH-89 Dragon Rapide|g
DH90|De Havilland DH-90 Dragonfly|g
DH94|De Havilland DH-94 Moth Minor|g
MOSQ|De Havilland DH-98 Mosquito|g
DHC1|De Havilland DHC-1 Chipmunk|g
DOVE|De Havilland Dove|g
DH84|De Havilland Dragon|g
DH89|De Havilland Dragon Rapide|g
DH90|De Havilland Dragonfly|g
DH83|De Havilland Fox Moth|g
HERN|De Havilland Heron|g
DH87|De Havilland Hornet Moth|g
DH85|De Havilland Leopard Moth|g
MOSQ|De Havilland Mosquito|g
DH60|De Havilland Moth|g
DH60|De Havilland Moth Major|g
DH94|De Havilland Moth Minor|g
DH80|De Havilland Puss Moth|g
DH82|De Havilland Queen Bee|g
DOVE|De Havilland Sea Devon|g
DH82|De Havilland Tiger Moth|g
VAMP|De Havilland Vampire|b
VNOM|De Havilland Venom|b
SB91|De Schelde 91 Safir|g
SB91|De Schelde Safir|g
SB91|De Schelde Sk50 Safir|g
WBOO|Dean-Wilson DW-200 Whitney Boomerang|g
WBOO|Dean-Wilson Whitney Boomerang|g
COBR|Deborde-Rolland Cobra|g
CAD2|Delisle Cadi|g
A109|Denel A-109|h
A119|Denel A-119 Koala|h
RVAL|Denel AH-2 Rooivalk|h
PC7|Denel Astra|t
RVAL|Denel CSH-2 Rooivalk|h
HAWK|Denel Hawk|b
A119|Denel Koala|h
PC7|Denel PC-7 Astra|t
RVAL|Denel Rooivalk|h
D11|Denize D-112|g
RD20|Denize Raid Driver|g
RD20|Denize RD-20 Raid Driver|g
RD20|Denize RD-205 Raid Driver|g
FOX|Denney Kitfox|g
CH60|Derazona CH-601 Zodiac|g
CH60|Derazona Zodiac|g
D1|Derringer New Derringer|g
D11|Desjardins D-01 Ibis|g
D11|Desjardins Ibis|g
DOVE|Devon|g
DWD2|Dewoitine D-26|g
DWD2|Dewoitine D-27|g
DRAG|Df Helicopters Dragon|h
LS10|Dg Flugzeugbau LS-10ST|g
LS8|Dg Flugzeugbau LS-8ST|g
DG1T|DG-1000M|g
DG1T|DG-1000T|g
DG1T|DG-1001M|g
DG1T|DG-1001T|g
DG80|DG-800|g
DA40|Diamond Club Star|g
DJET|Diamond D-Jet|b
DV20|Diamond DA-20 Eclipse|g
DV20|Diamond DA-20 Evolution|g
DV20|Diamond DA-20 Falcon|g
DV20|Diamond DA-20 Katana|g
DV20|Diamond DA-22 Speed Katana|g
DA36|Diamond DA-36 E-Star|g
DA40|Diamond DA-40 Club Star|g
DA40|Diamond DA-40 Diamond Star|g
DA40|Diamond DA-40 Katana|g
DA40|Diamond DA-40 Tundra Star|g
DA42|Diamond DA-42 Guardian|g
DA42|Diamond DA-42 Twin Star|g
DA42|Diamond DA-42 Twin Turbo|g
DA50|Diamond DA-50 Magnum|g
DA50|Diamond DA-50 SuperStar|g
DA62|Diamond DA-62|g
DT45|Diamond DART-450|t
DT45|Diamond DART-550|t
DJET|Diamond DJ-1 D-Jet|b
DV20|Diamond DV-20 Katana|g
DA36|Diamond E-Star|g
DV20|Diamond Eclipse|g
DIMO|Diamond Eco Dimona|g
DV20|Diamond Evolution|g
DV20|Diamond Falcon|g
DA42|Diamond Guardian|g
DIMO|Diamond HK-36 Eco Dimona|g
DIMO|Diamond HK-36 Katana Xtreme|g
DIMO|Diamond HK-36 MPX|g
DIMO|Diamond HK-36 Super Dimona|g
DIMO|Diamond HK-36 Turbo Xtreme|g
DIMO|Diamond HK-36 Xtreme|g
DV20|Diamond Katana (DA-20/DV-20)|g
DA40|Diamond Katana (DA-40)|g
DIMO|Diamond Katana Xtreme|g
DA50|Diamond Magnum|g
DIMO|Diamond MPX|g
DV20|Diamond Speed Katana|g
DA40|Diamond Star|g
DIMO|Diamond Super Dimona|g
DA50|Diamond SuperStar|g
DA40|Diamond Tundra Star|g
DIMO|Diamond Turbo Xtreme|g
DA42|Diamond Twin Star|g
DA42|Diamond Twin Turbo|g
DIMO|Diamond Xtreme|g
ERAC|Dickey E-Racer|g
DIJ3|Dijkman-Dulkes Dijkhastar 3|g
DIJ4|Dijkman-Dulkes Dijkhastar 4|g
C182|Dinfia A-182|g
IA46|Dinfia IA-46 Ranquel|g
IA46|Dinfia IA-46 Super Ranquel|g
IA51|Dinfia IA-51 Tehuelche|g
T34P|Dinfia Mentor|g
MS76|Dinfia MS-760 Paris|b
MS76|Dinfia Paris|b
IA46|Dinfia Ranquel|g
IA46|Dinfia Super Ranquel|g
T34P|Dinfia T-34 Mentor|g
IA51|Dinfia Tehuelche|g
ALTO|Direct Fly Alto|g
C212|Dirgantara Aviocar|t
CN35|Dirgantara CN-235|t
AS32|Dirgantara NAS-332 Super Puma|h
B412|Dirgantara NBell-412|h
B105|Dirgantara NBO-105|h
C212|Dirgantara NC-212 Aviocar|t
AS32|Dirgantara Super Puma|h
XL2|Discovery XL-2|g
UF13|Distar D-13 SunDancer|g
UF13|Distar DF-13 SunDancer|g
UF13|Distar Lambada|g
UF10|Distar Samba|g
UF13|Distar SunDancer|g
UF10|Distar UFM-10 Samba|g
UF13|Distar UFM-13 Lambada|g
T211|Dm Aerospace T-211|g
D139|Dorna Blue Bird|g
D139|Dorna D-139 Blue Bird|g
D139|Dorna D-139 Free Bird|g
D139|Dorna D-139 Parandeh Abi|g
D139|Dorna D-139 Parandeh Sefid|g
D139|Dorna Free Bird|g
D139|Dorna Parandeh Abi|g
D139|Dorna Parandeh Sefid|g
D28D|Dornier 128-2 Skyservant|g
D28T|Dornier 128-6 Turbo Skyservant|t
D228|Dornier 228|t
D328|Dornier 328|t
DO28|Dornier Agur|g
D328|Dornier C-146 Wolfhound|t
DO27|Dornier Do-27|g
DO28|Dornier Do-28A|g
DO28|Dornier Do-28B|g
DO28|Dornier Do-28B Agur|g
D28D|Dornier Do-28D Skyservant|g
D28D|Dornier Do-28D-1 Skyservant|g
D28D|Dornier Do-28D-2 Skyservant|g
D28T|Dornier Do-28D-6 Turbo Skyservant|t
BU31|Dornier DoBü-131 Jungmann|g
BU31|Dornier DoBü-131 Lerche|g
BU33|Dornier DoBü-133 Jungmeister|g
BU31|Dornier DoBü-R170 Jungmann|g
BU31|Dornier DoBüAPM-131 Jungmann|g
DO27|Dornier Fpl53|g
BU31|Dornier Jungmann|g
BU33|Dornier Jungmeister|g
BU31|Dornier Lerche|g
SRAY|Dornier S-Ray 007|g
D28D|Dornier Skyservant|g
D28T|Dornier Turbo Skyservant|t
UH1|Dornier UH-1|h
D328|Dornier Wolfhound|t
A1|Douglas A-1 Skyraider|g
A20|Douglas A-20 Havoc|g
SBD|Douglas A-24 Dauntless|g
B26|Douglas A-26 Invader|g
A3|Douglas A-3 Skywarrior|b
A4|Douglas A-4 Skyhawk|b
DC3|Douglas AC-47 Skytrain|g
A1|Douglas AD Skyraider|g
B23|Douglas B-23 Dragon|g
B26|Douglas B-26 Invader|g
DC3|Douglas C-117A Skytrooper|g
DC3|Douglas C-117B Skytrooper|g
DC3|Douglas C-117C Skytrooper|g
DC3S|Douglas C-117D|g
DC6|Douglas C-118 Liftmaster|g
DC3|Douglas C-41|g
DC3|Douglas C-47 Dakota|g
DC3|Douglas C-47 Skytrain|g
DC3|Douglas C-53 Skytrooper|g
DC4|Douglas C-54 Skymaster|g
B26|Douglas CB-26 Invader|g
DC3|Douglas Dakota|g
SBD|Douglas Dauntless|g
DC2|Douglas DC-2|g
DC3|Douglas DC-3|g
DC3T|Douglas DC-3 (turbine)|t
DC4|Douglas DC-4|g
DC6|Douglas DC-6|g
DC7|Douglas DC-7|g
DC7|Douglas DC-7 Seven Seas|g
DC85|Douglas DC-8-50|a
DC85|Douglas DC-8-50 Jet Trader|a
DC86|Douglas DC-8-60|a
DC87|Douglas DC-8-70|a
DC91|Douglas DC-9-10|b
DC92|Douglas DC-9-20|b
DC93|Douglas DC-9-30|b
DC94|Douglas DC-9-40|b
DC95|Douglas DC-9-50|b
B23|Douglas Dragon|g
DC3|Douglas DST|g
A1|Douglas EA-1 Skyraider|g
DC3|Douglas EC-47 Skytrain|g
DC4|Douglas EC-54 Skymaster|g
A3|Douglas ERA-3 Skywarrior|b
A20|Douglas Havoc|g
DC3|Douglas HC-47 Skytrain|g
DC4|Douglas HC-54 Skymaster|g
B26|Douglas Invader|g
DC85|Douglas Jet Trader|a
DC3S|Douglas LC-117|g
DC3|Douglas LC-47 Skytrain|g
DC6|Douglas Liftmaster|g
A3|Douglas NRA-3 Skywarrior|b
DC3|Douglas R4D-1 Skytrain|g
DC3|Douglas R4D-3 Skytrooper|g
DC3|Douglas R4D-5 Skytrain|g
DC3|Douglas R4D-6 Skytrain|g
DC3|Douglas R4D-7 Skytrain|g
DC3S|Douglas R4D-8|g
DC4|Douglas R5D Skymaster|g
DC6|Douglas R6D Liftmaster|g
B26|Douglas RB-26 Invader|g
DC3|Douglas RC-47 Skytrain|g
SBD|Douglas SBD Dauntless|g
DC7|Douglas Seven Seas|g
A4|Douglas Skyhawk|b
DC4|Douglas Skymaster|g
A1|Douglas Skyraider|g
DC3|Douglas Skytrain|g
DC3|Douglas Skytrooper|g
A3|Douglas Skywarrior|b
DC3S|Douglas Super DC-3|g
A3|Douglas TA-3 Skywarrior|b
A4|Douglas TA-4 Skyhawk|b
B26|Douglas TB-26 Invader|g
DC3S|Douglas TC-117|g
DC3|Douglas TC-47 Skytrain|g
DC4|Douglas TC-54 Skymaster|g
B26|Douglas UB-26 Invader|g
B23|Douglas UC-67 Dragon|g
B26|Douglas VB-26 Invader|g
DC3S|Douglas VC-117|g
DC6|Douglas VC-118 Liftmaster|g
DC3|Douglas VC-47 Skytrain|g
DC4|Douglas VC-54 Skymaster|g
DV1|Dova DV-1 Skylark|g
DV2|Dova DV-2 Infinity|g
DV2|Dova Infinity|g
DV1|Dova Skylark|g
B14B|Downer 14 Bellanca 260|g
B14C|Downer 14 Bellanca 260A|g
B14A|Downer 14 Cruisemaster|g
B14B|Downer Bellanca 260|g
B14C|Downer Bellanca 260A|g
B14A|Downer Cruisemaster|g
DRAG|Dragon Fly|h
TNDR|Dream Tundra|g
DSLK|Driggs Skylark|g
D6CR|Druine Condor|g
D31|Druine D-31 Turbulent|g
D5TU|Druine D-5 Turbi|g
D6CR|Druine D-60 Condor|g
D6CR|Druine D-61 Condor|g
D6CR|Druine D-62 Condor|g
D5TU|Druine Turbi|g
D31|Druine Turbulent|g
JRO|Dta J-RO|h
DUB2|Dubna 2 Osa|g
DUB2|Dubna Osa|g
DUR5|Durand Mk5|g
RD03|Duruble Edelweiss|g
RD03|Duruble RD-03 Edelweiss|g
JD2|Dyke Delta|g
JD2|Dyke JD-2 Delta|g
CR10|Dyn'Aero CR-100|g
CR10|Dyn'Aero CR-110|g
CR10|Dyn'Aero CR-120|g
MCR1|Dyn'Aero Lafayette 1 Sportster|g
MCR1|Dyn'Aero Lafayette 2 Touring|g
MCR4|Dyn'Aero Lafayette 4 Revolution|g
MCR1|Dyn'Aero MCR-01|g
MCR4|Dyn'Aero MCR-2|g
MCR4|Dyn'Aero MCR-4|g
MCRR|Dyn'Aero MCR-R180|g
TWIR|Dyn'Aero Twin-R|g
DYH2|Dynali H-2|h
SBM3|E & K Kos|g
SBM3|E & K SBM-03 Kos|g
E7BH|E-7 Bush Hog|g
E7BH|E-7 Group Bush Hog|g
ACRO|Eaa Acro-Sport 1|g
ACR2|Eaa Acro-Sport 2|g
BIPL|Eaa Biplane|g
COUG|Eaa Cougar|g
ACRO|Eaa Super Acro-Sport|g
D11|Eac D-127|g
D11|Eac D-128|g
DW1|Eagle|g
EAGX|Eagle 100|g
EAGX|Eagle 150|g
MAGC|Eagle Aviation EA-100|g
DW1|Eagle DW-1 Eagle|g
EAGX|Eagle X-TS|g
ES13|Early Bird Spad 13 80%|g
EA40|Eclipse 400|b
EA50|Eclipse 500|b
EA50|Eclipse 550|b
O1|Ector L-19 Mountaineer|g
O1|Ector L-19 Super Mountaineer|g
O1|Ector Mountaineer|g
O1|Ector Super Mountaineer|g
EP9|Edgar Percival EP-9|g
OPCA|Edgley EA-7 Optica|g
OPCA|Edgley Optica|g
PETR|Edra Paturi|g
PETR|Edra SeaStar|g
PETR|Edra Super Petrel|g
VR20|Egvoyager VR-202|g
VR20|Egvoyager VR-203|g
EH10|Ehi CH-149 Cormorant|h
EH10|Ehi Cormorant|h
EH10|Ehi EH-101|h
EH10|Ehi EH-101 Merlin|h
EH10|Ehi Merlin|h
EH10|Ehi SH-101|h
EH10|Ehi UH-101|h
JE2|Eich Gyroplane|h
JE2|Eich JE-2 Gyroplane|h
PK20|Eiri PIK-20E|g
RF9|Eis RF-9|g
JK05|Ekolot Beetle|g
JK05|Ekolot JK-05 Beetle|g
JK05|Ekolot JK-05 Junior|g
JK05|Ekolot JK-05 Pathmaker|g
JK05|Ekolot Junior|g
KR30|Ekolot KR-030 Topaz|g
JK05|Ekolot Pathmaker|g
KR30|Ekolot Topaz|g
C365|Ekw C-3605|t
DWD2|Ekw D-26|g
DWD2|Ekw D-27|g
ELA7|Ela Aviacion Agro|h
ELA7|Ela Aviacion Cougar|h
ELA7|Ela Aviacion Cruser|h
EL10|Ela Aviacion Eclipse|h
ELA7|Ela Aviacion Scorpion|h
ELA7|ELA-07|h
ELA7|ELA-07 Agro|h
ELA7|ELA-07 Cougar|h
ELA7|ELA-07 Scorpion|h
ELA7|ELA-08|h
EL10|ELA-10 Eclipse|h
ELA7|ELA-G8 Cruser|h
HRM9|Elbit Hermes 900|g
HRM9|Elbit Kochav|g
MG21|Elbit Lancer|b
MG21|Elbit MiG-21 Lancer|b
NXTE|Electroflight NXTE|g
ELTR|Elitar|g
ELTR|Elitar IE-101 Elitar|g
EL20|Elitar IE-202|g
SIGM|Elitar Sigma|g
LXR|Elixir|g
GDUK|Ellison-Mahon Gweduck|g
CHR1|Elmwood CA-05 Christavia Mk1|g
CHR4|Elmwood CH-8 Christavia Mk4|g
CHR1|Elmwood Christavia Mk1|g
CHR4|Elmwood Christavia Mk4|g
MA1|Emair MA-1 Paymaster|g
MA1|Emair Paymaster|g
E170|Embraer 170|b
E75L|Embraer 175 (long wing)|b
E75S|Embraer 175 (short wing)|b
E190|Embraer 190|b
E195|Embraer 195|b
AMX|Embraer A-1|b
TUCA|Embraer A-27 Tucano|t
E314|Embraer A-29|t
E314|Embraer ALX|t
AMX|Embraer AMX|b
M326|Embraer AT-26 Xavante|b
E314|Embraer AT-29|t
E110|Embraer Bandeirante|t
E110|Embraer Bandeirulha|t
E120|Embraer Brasilia|t
E390|Embraer C-390 Millennium|b
E110|Embraer C-95 Bandeirante|t
E145|Embraer C-99|b
P28B|Embraer Carioca|g
P28A|Embraer Carioquinha|g
P28R|Embraer Corisco|g
P28T|Embraer Corisco 2|g
P28U|Embraer Corisco 2 Turbo|g
E145|Embraer E-99|b
E275|Embraer E175-E2|b
E290|Embraer E190-E2|b
E295|Embraer E195-E2|b
E121|Embraer EC-9 Xingu|t
E110|Embraer EC-95 Bandeirante|t
E110|Embraer EMB-110 Bandeirante|t
E110|Embraer EMB-111 Bandeirulha|t
E120|Embraer EMB-120 Brasilia|t
E121|Embraer EMB-121 Xingu|t
E35L|Embraer EMB-135BJ Legacy|b
E35L|Embraer EMB-135BJ Legacy 600|b
E35L|Embraer EMB-135BJ Legacy 650|b
E135|Embraer EMB-135ER|b
E135|Embraer EMB-135KE|b
E135|Embraer EMB-135KL|b
E135|Embraer EMB-135LR|b
E145|Embraer EMB-145AEW&C|b
E145|Embraer EMB-145EP|b
E145|Embraer EMB-145ER|b
E145|Embraer EMB-145EU|b
E145|Embraer EMB-145LR|b
E145|Embraer EMB-145LU|b
E145|Embraer EMB-145MP|b
E145|Embraer EMB-145MP/ASW|b
E145|Embraer EMB-145RS|b
E145|Embraer EMB-145SA|b
E145|Embraer EMB-145SM|b
E45X|Embraer EMB-145XR|b
IPAN|Embraer EMB-200 Ipanema|g
IPAN|Embraer EMB-201 Ipanema|g
IPAN|Embraer EMB-202 Ipanema|g
IPAN|Embraer EMB-203 Ipanema|g
TUCA|Embraer EMB-312 Tucano|t
TUCA|Embraer EMB-312F Tucano|t
E314|Embraer EMB-312H Super Tucano|t
E314|Embraer EMB-314 ALX|t
E314|Embraer EMB-314 Super Tucano|t
M326|Embraer EMB-326 Xavante|b
E390|Embraer EMB-390|b
E50P|Embraer EMB-500 Phenom 100|b
E55P|Embraer EMB-505 Phenom 300|b
E545|Embraer EMB-545 Legacy 450|b
E545|Embraer EMB-545 Praetor 500|b
E550|Embraer EMB-550 Legacy 500|b
E550|Embraer EMB-550 Praetor 600|b
P28B|Embraer EMB-710 Carioca|g
P28R|Embraer EMB-711B Corisco|g
P28R|Embraer EMB-711C Corisco|g
P28U|Embraer EMB-711ST Corisco 2 Turbo|g
P28T|Embraer EMB-711T Corisco 2|g
P28A|Embraer EMB-712 Carioquinha|g
P28A|Embraer EMB-712 Tupi|g
PA32|Embraer EMB-720 Minuano|g
P32R|Embraer EMB-721 Sertanejo|g
PA34|Embraer EMB-810 Seneca|g
PA31|Embraer EMB-820 Navajo|g
E135|Embraer ERJ-135|b
E135|Embraer ERJ-140|b
E145|Embraer ERJ-145EP|b
E145|Embraer ERJ-145ER|b
E145|Embraer ERJ-145EU|b
E145|Embraer ERJ-145LR|b
E145|Embraer ERJ-145LU|b
E145|Embraer ERJ-145MP|b
E45X|Embraer ERJ-145XR|b
E170|Embraer ERJ-170-100|b
E75L|Embraer ERJ-170-200 (long wing)|b
E75S|Embraer ERJ-170-200 (short wing)|b
E190|Embraer ERJ-190 Lineage 1000|b
E190|Embraer ERJ-190-100|b
E195|Embraer ERJ-190-200|b
E290|Embraer ERJ-190-300|b
E295|Embraer ERJ-190-400|b
E275|Embraer ERJ-190-500|b
IPAN|Embraer Ipanema|g
E390|Embraer KC-390|b
P32T|Embraer Lance 2|g
E35L|Embraer Legacy (EMB-135BJ/VC-99B)|b
E545|Embraer Legacy 450|b
E550|Embraer Legacy 500|b
E35L|Embraer Legacy 600|b
E35L|Embraer Legacy 650|b
E190|Embraer Lineage 1000|b
E390|Embraer Millennium|b
PA32|Embraer Minuano|g
PA31|Embraer Navajo|g
E110|Embraer P-95 Bandeirulha|t
PA25|Embraer PA-25 Pawnee|g
P32T|Embraer PA-32RT-300 Lance 2|g
PA25|Embraer Pawnee|g
E50P|Embraer Phenom 100|b
E55P|Embraer Phenom 300|b
E545|Embraer Praetor 500|b
E550|Embraer Praetor 600|b
E110|Embraer R-95 Bandeirante|t
E145|Embraer R-99|b
M326|Embraer RT-26 Xavante|b
E110|Embraer SC-95 Bandeirante|t
PA34|Embraer Seneca|g
P32R|Embraer Sertanejo|g
E314|Embraer Super Tucano|t
TUCA|Embraer T-27 Tucano|t
TUCA|Embraer Tucano|t
P28A|Embraer Tupi|g
IPAN|Embraer U-19 Ipanema|g
PA34|Embraer U-7 Seneca|g
E120|Embraer VC-97 Brasilia|t
E145|Embraer VC-99A|b
E35L|Embraer VC-99B Legacy|b
E35L|Embraer VC-99B Legacy 600|b
E135|Embraer VC-99C|b
E121|Embraer VU-9 Xingu|t
M326|Embraer Xavante|b
E121|Embraer Xingu|t
E314|Embraer YA-29 Super Tucano|t
SJ30|Emivest SJ-30|b
MA1|Emroth Diablo|g
MA1|Emroth MA-1 Diablo|g
MIRA|Enaer 50 Pantera|b
C101|Enaer A-36 Halcón|b
TPIL|Enaer Aucán|t
C101|Enaer Aviojet|b
C101|Enaer C-101 Aviojet|b
NMCU|Enaer ECH-02 Namcu|g
PILL|Enaer ECH-51 Pillán|g
C101|Enaer Halcón|b
NMCU|Enaer Namcu|g
MIRA|Enaer Pantera|b
PILL|Enaer Pillán|g
PILL|Enaer T-35A Pillán|g
PILL|Enaer T-35B Pillán|g
PILL|Enaer T-35C Pillán|g
PILL|Enaer T-35D Pillán|g
TPIL|Enaer T-35DT Turbo Pillán|t
PILL|Enaer T-35S Pillán|g
TPIL|Enaer T-35TX Aucán|t
C101|Enaer T-36 Aviojet|b
TPIL|Enaer Turbo Pillán|t
CNBR|English Electric Canberra|b
LTNG|English Electric Lightning|b
EN28|Enstrom 280 Shark|h
EN48|Enstrom 480|h
EN28|Enstrom F-28|h
EN28|Enstrom F-28 Falcon|h
EN28|Enstrom F-28 Sentinel|h
EN28|Enstrom Falcon|h
EN28|Enstrom Sentinel|h
EN28|Enstrom Shark|h
EN48|Enstrom TH-28|h
EPER|Epervier|g
EPX1|Epervier (2) X-1|g
EPIC|Epic Aircraft E1000|t
ELIT|Epic Elite|b
ESCA|Epic Escape|t
EPIC|Epic LT|t
EVIC|Epic Victory|b
ERCO|Erco 415 Ercoupe|g
ERCO|Ercoupe|g
CP32|Erpals CP-320 Super Emeraude|g
CP32|Erpals CP-324 Super Emeraude|g
CP32|Erpals Super Emeraude|g
ETA|Eta|g
G64T|Ethiopian Airlines Eshet|t
G64T|Ethiopian Airlines G-164 Eshet|t
J177|Euro Pingouin JA-177 Pingouin 152|g
J177|Euro Pingouin Pingouin 152|g
NMCU|Euro-Enaer Eaglet|g
NMCU|Euro-Enaer EE-10 Eaglet|g
FB5|Euro-Fly FB-5 Star Light|g
FLSH|Euro-Fly Flash|g
FB5|Euro-Fly Star Light|g
JFOX|Euroala Jet Fox|g
AS32|Eurocopter AS-332C Super Puma|h
AS32|Eurocopter AS-332L1 Super Puma|h
AS3B|Eurocopter AS-332L2 Super Puma Mk2|h
AS32|Eurocopter AS-332M1 Super Puma|h
AS50|Eurocopter AS-350 AStar|h
AS50|Eurocopter AS-350 Ecureuil|h
AS50|Eurocopter AS-350 Squirrel|h
AS50|Eurocopter AS-350 Stylence|h
AS50|Eurocopter AS-350 SuperStar|h
AS55|Eurocopter AS-355 Ecureuil 2|h
AS55|Eurocopter AS-355 Stylence|h
AS55|Eurocopter AS-355 Twin Squirrel|h
AS55|Eurocopter AS-355 TwinStar|h
AS65|Eurocopter AS-365 Dauphin 2|h
AS3B|Eurocopter AS-532A2 Cougar Mk2|h
AS32|Eurocopter AS-532AL Cougar|h
AS32|Eurocopter AS-532SC Cougar|h
AS3B|Eurocopter AS-532U2 Cougar Mk2|h
AS32|Eurocopter AS-532UC Cougar|h
AS32|Eurocopter AS-532UL Cougar|h
AS50|Eurocopter AS-550 Fennec|h
AS55|Eurocopter AS-555 Fennec|h
AS65|Eurocopter AS-565 Atalef|h
AS65|Eurocopter AS-565 Panther|h
AS50|Eurocopter AStar|h
AS65|Eurocopter Atalef|h
B105|Eurocopter BO-105|h
B105|Eurocopter BO-105 Super Five|h
EC25|Eurocopter Caracal|h
EC20|Eurocopter Colibri|h
AS32|Eurocopter Cougar|h
AS3B|Eurocopter Cougar Mk2|h
EC25|Eurocopter Cougar Mk2+|h
AS65|Eurocopter Dauphin 2|h
EC20|Eurocopter EC-120 Colibri|h
EC20|Eurocopter EC-120 Stylence|h
EC30|Eurocopter EC-130|h
EC30|Eurocopter EC-130 Stylence|h
EC35|Eurocopter EC-135|h
EC55|Eurocopter EC-155|h
EC25|Eurocopter EC-225 Super Puma Mk2+|h
EC35|Eurocopter EC-635|h
TIGR|Eurocopter EC-665 Tiger|h
TIGR|Eurocopter EC-665 Tigre|h
EC25|Eurocopter EC-725 Caracal|h
EC25|Eurocopter EC-725 Cougar Mk2+|h
AS50|Eurocopter Ecureuil|h
AS55|Eurocopter Ecureuil 2|h
AS50|Eurocopter Fennec (AS-550)|h
AS55|Eurocopter Fennec (AS-555)|h
GAZL|Eurocopter Gazelle|h
AS32|Eurocopter Hkp10 Super Puma|h
AS65|Eurocopter HM-1 Panther|h
LAMA|Eurocopter Lama|h
AS65|Eurocopter Panther|h
LAMA|Eurocopter SA-315 Lama|h
GAZL|Eurocopter SA-342 Gazelle|h
AS50|Eurocopter Squirrel|h
AS50|Eurocopter Stylence (AS-350)|h
AS55|Eurocopter Stylence (AS-355)|h
EC20|Eurocopter Stylence (EC-120)|h
EC30|Eurocopter Stylence (EC-130)|h
B105|Eurocopter Super Five|h
AS32|Eurocopter Super Puma|h
AS3B|Eurocopter Super Puma Mk2|h
EC25|Eurocopter Super Puma Mk2+|h
AS50|Eurocopter SuperStar|h
TIGR|Eurocopter Tiger|h
TIGR|Eurocopter Tigre|h
AS55|Eurocopter Twin Squirrel|h
AS55|Eurocopter TwinStar|h
X3|Eurocopter X-3|h
EC75|Eurocopter-Harbin EC-175|h
EC75|Eurocopter-Harbin Z-15|h
BK17|Eurocopter-Kawasaki BK-117B|h
BK17|Eurocopter-Kawasaki BK-117C-1|h
EC45|Eurocopter-Kawasaki BK-117C-2|h
EC45|Eurocopter-Kawasaki EC-145|h
EC45|Eurocopter-Kawasaki EC-145 Stylence|h
EC45|Eurocopter-Kawasaki H-72 Lakota|h
EC45|Eurocopter-Kawasaki Lakota|h
EC45|Eurocopter-Kawasaki Stylence (EC-145)|h
EC45|Eurocopter-Kawasaki UH-145|h
EC45|Eurocopter-Kawasaki UH-72 Lakota|h
SR01|Eurodisplay Magic|g
SR01|Eurodisplay SR-01 Magic|g
EUFI|Eurofighter 2000|b
EUFI|Eurofighter Typhoon|b
ATTL|Euronef ATTL-1|g
EUPA|Europa|g
PICO|Eurospace Excalibur|g
PICO|Eurospace F-15 Excalibur|g
EVAN|Evangel|g
EVAN|Evangel 4500 Evangel|g
VP2|Evans Volksplane|g
VP2|Evans VP-2 Volksplane|g
VUT1|Evektor Cobra|g
EV97|Evektor EuroStar|g
EV55|Evektor EV-55 Outback|t
EV97|Evektor EV-97 EuroStar|g
EV97|Evektor EV-97 Harmony|g
EV97|Evektor Harmony|g
EV55|Evektor Outback|t
EVSS|Evektor SportStar|g
VUT1|Evektor VUT-100 Cobra|g
BE50|Excalibur|g
BE65|Excalibur Queenaire 800 (65)|g
BE80|Excalibur Queenaire 800 (80)|g
BE80|Excalibur Queenaire 8800|g
GR51|Exclusive Grand 51|t
GR51|Exclusive P-51G Grand 51|t
BKUT|Experimental Aviation Berkut|g
ELPS|Explorer (1) Ellipse|g
EX5T|Explorer 500T|t
EXPR|Express|g
EXPR|Express 2000|g
EXPR|Express 2000RG|g
EXPR|Express 90|g
EXPR|Express Loadmaster|g
E200|Extra EA-200|g
E230|Extra EA-230|g
E300|Extra EA-300|g
E300|Extra EA-330|g
E300|Extra EA-350|g
E400|Extra EA-400|g
E500|Extra EA-500|t
EXNG|Extra NG|g
ALO3|F+W Emmen Alouette 3|h
VAMP|F+W Emmen DH-100 Vampire|b
VNOM|F+W Emmen DH-112 Venom|b
VAMP|F+W Emmen DH-115 Vampire|b
F5|F+W Emmen F-5 Tiger 2|b
HAWK|F+W Emmen Hawk|b
MIRA|F+W Emmen Mirage 3|b
ALO3|F+W Emmen SE-3160 Alouette 3|h
F5|F+W Emmen Tiger 2|b
VAMP|F+W Emmen Vampire|b
VNOM|F+W Emmen Venom|b
A10|Fairchild (1) A-10 Thunderbolt 2|b
FA24|Fairchild (1) Argus|g
C119|Fairchild (1) C-119 Flying Boxcar|g
C123|Fairchild (1) C-123 Provider|g
SW4|Fairchild (1) C-26 Metro|t
C82|Fairchild (1) C-82 Packet|g
FA62|Fairchild (1) Cornell|g
SW4|Fairchild (1) Expediter|t
UM18|Fairchild (1) F-18 Flymobil|h
FA24|Fairchild (1) F-24 Argus|g
F27|Fairchild (1) F-27|t
C119|Fairchild (1) F-78 Flying Boxcar|g
C82|Fairchild (1) F-78 Packet|g
FH11|Fairchild (1) FH-1100|h
C119|Fairchild (1) Flying Boxcar|g
UM18|Fairchild (1) Flymobil|h
FA24|Fairchild (1) Forwarder|g
PC6T|Fairchild (1) Heli-Porter|t
KR21|Fairchild (1) KR-21|g
KR31|Fairchild (1) KR-31|g
KR34|Fairchild (1) KR-34|g
FA62|Fairchild (1) M-62 Cornell|g
SW3|Fairchild (1) Merlin 3|t
SW4|Fairchild (1) Merlin 4|t
SW4|Fairchild (1) Metro|t
A10|Fairchild (1) OA-10 Thunderbolt 2|b
C82|Fairchild (1) Packet|g
PC6T|Fairchild (1) PC-6 Heli-Porter|t
C123|Fairchild (1) Provider|g
FA62|Fairchild (1) PT-19 Cornell|g
FA62|Fairchild (1) PT-23 Cornell|g
FA62|Fairchild (1) PT-26 Cornell|g
C119|Fairchild (1) R4Q Flying Boxcar|g
SW4|Fairchild (1) RC-26 Metro|t
SW4|Fairchild (1) SA-227AC Metro|t
SW4|Fairchild (1) SA-227AT Expediter|t
SW4|Fairchild (1) SA-227AT Merlin 4|t
SW4|Fairchild (1) SA-227BC Metro|t
SW4|Fairchild (1) SA-227CC Metro|t
SW4|Fairchild (1) SA-227DC Expediter|t
SW4|Fairchild (1) SA-227DC Metro|t
SW4|Fairchild (1) SA-227PC Metro|t
SW3|Fairchild (1) SA-227TT Fairchild 300|t
SW3|Fairchild (1) SA-227TT Merlin 3|t
FA62|Fairchild (1) T-19 Cornell|g
A10|Fairchild (1) Thunderbolt 2|b
SW4|Fairchild (1) UC-26 Merlin 4|t
FA24|Fairchild (1) UC-61 Argus|g
FA24|Fairchild (1) UC-61 Forwarder|g
FA11|Fairchild (2) F-11 Husky|g
FA11|Fairchild (2) Husky|g
SW3|Fairchild 300|t
D228|Fairchild Dornier 228|t
D328|Fairchild Dornier 328|t
J328|Fairchild Dornier 328JET|b
J328|Fairchild Dornier 328JET Envoy 3|b
J328|Fairchild Dornier Envoy 3|b
SW4|Fairchild Dornier Metro|t
SW4|Fairchild Dornier SA-227DC Metro|t
PC6T|Fairchild Hiller AU-23 Peacemaker|t
UH12|Fairchild Hiller E4|h
F27|Fairchild Hiller F-27|t
FH11|Fairchild Hiller FH-1100|h
F27|Fairchild Hiller FH-227|t
PC6T|Fairchild Hiller Heli-Porter|t
UH12|Fairchild Hiller L3|h
UH12|Fairchild Hiller L4|h
UH12|Fairchild Hiller OH-23 Raven|h
PC6T|Fairchild Hiller PC-6 Heli-Porter|t
PC6T|Fairchild Hiller Peacemaker|t
UH12|Fairchild Hiller Raven|h
UH12|Fairchild Hiller SL3|h
UH12|Fairchild Hiller SL4|h
UH12|Fairchild Hiller UH-12E|h
SW4|Fairchild Swearingen Expediter|t
SW3|Fairchild Swearingen Merlin 3|t
SW4|Fairchild Swearingen Merlin 4|t
SW4|Fairchild Swearingen Metro|t
SW3|Fairchild Swearingen SA-226TB Merlin 3|t
SW4|Fairchild Swearingen SA-226TC Metro|t
SW4|Fairchild Swearingen SA-227AC Metro|t
SW4|Fairchild Swearingen SA-227AT Expediter|t
SW4|Fairchild Swearingen SA-227AT Merlin 4|t
SW4|Fairchild Swearingen SA-227PC Metro|t
SW3|Fairchild Swearingen SA-227TT Fairchild 300|t
SW3|Fairchild Swearingen SA-227TT Merlin 3|t
FFLY|Fairey Firefly|g
GANT|Fairey Gannet|t
SWOR|Fairey Swordfish|g
CP30|Fairtravel Linnet|g
FJR3|Fajr F-3|g
LN27|Falcomposite Furio|g
LN27|Falcomposite LN-27 Furio|g
F402|Falcon 402|t
F421|Falcon 421|t
RA14|Falconar AMF-S14 Maranda|g
D11|Falconar Cruiser|g
MAJR|Falconar Cubmajor|g
D11|Falconar F-11|g
D11|Falconar F-11 Sporty|g
D11|Falconar F-12 Cruiser|g
HM38|Falconar HM-380 Ladybug|g
HM38|Falconar Ladybug|g
RA14|Falconar Maranda|g
FS51|Falconar Mustang|g
FS51|Falconar SAL P-51D Mustang|g
D11|Falconar Sporty|g
K209|Fama K-209 KISS|h
K209|Fama KISS|h
ALGR|Fantasy Air Allegro|g
FG01|Farigoux FG-01 Origan|g
FG01|Farigoux Origan|g
KEST|Farnborough F-1 Kestrel|t
KEST|Farnborough Kestrel|t
TSTR|Farrington Twinstar|h
AC10|Fd-Composites ArrowCopter|h
TR26|Feugray Sirius|g
TR20|Feugray TR-200|g
TR26|Feugray TR-260 Sirius|g
AS02|Ffa AS-202-15 Bravo|g
AS02|Ffa AS-202-18 Bravo|g
AS02|Ffa AS-202-18 Wren|g
AS02|Ffa AS-202-26 Bravo|g
AS2T|Ffa AS-202-32TP Turbine Bravo|t
AS02|Ffa Bravo|g
AS2T|Ffa Turbine Bravo|t
AS02|Ffa Wren|g
EURT|Fft Eurotrainer 2000|g
SC01|Fft SC-01 Speed Canard|g
SC01|Fft Speed Canard|g
G46|Fiat G-46|g
G59|Fiat G-59|g
G91|Fiat G-91R|b
F156|Fieseler Fi-156 Storch|g
F156|Fieseler Storch|g
FE51|Fighter Escort Wings P-51|g
FIKD|Fike D|g
FIKE|Fike E|g
EH10|Finmeccanica AW-101|h
A109|Finmeccanica AW-109 GrandNew|h
A109|Finmeccanica AW-109 Power|h
A119|Finmeccanica AW-119 Koala|h
A139|Finmeccanica AW-139|h
LYNX|Finmeccanica AW-159 Lynx Wildcat|h
LYNX|Finmeccanica AW-159 Wildcat|h
A169|Finmeccanica AW-169|h
A189|Finmeccanica AW-189|h
EH10|Finmeccanica Caesar|h
H47|Finmeccanica Chinook|h
FLCO|Finmeccanica Falco|g
A109|Finmeccanica GrandNew|h
EH10|Finmeccanica HH-101 Caesar|h
H47|Finmeccanica ICH-47 Chinook|h
A119|Finmeccanica Koala|h
LYNX|Finmeccanica Lynx Wildcat|h
A109|Finmeccanica Power|h
LYNX|Finmeccanica Wildcat|h
CLBR|Fisher Aero Celebrity|g
CULX|Fisher Aero Culex|g
HORZ|Fisher Aero Horizon|g
CLBR|Fisher Celebrity|g
DAKH|Fisher Dakota Hawk|g
HORZ|Fisher Horizon|g
TMOT|Fisher R-80 Tiger Moth|g
TMOT|Fisher RS-80 Tiger Moth|g
TMOT|Fisher Tiger Moth|g
SCTR|Flaglor Scooter|g
FU24|Flair FU-24|g
LAR1|Flaris LAR-1|b
FINC|Fleet 10|g
FINC|Fleet 11|g
FINC|Fleet 16 Finch|g
FLE2|Fleet 2|g
FORT|Fleet 60 Fort|g
FLE7|Fleet 7|g
FLE7|Fleet 7 Fawn|g
CNUK|Fleet 80 Canuck|g
CNUK|Fleet Canuck|g
FA62|Fleet Cornell|g
FLE7|Fleet Fawn|g
FINC|Fleet Finch|g
FORT|Fleet Fort|g
FA62|Fleet PT-23 Cornell|g
FA62|Fleet PT-26 Cornell|g
FWSB|Fleetwings F-4 Sea Bird|g
FWSB|Fleetwings Sea Bird|g
FU24|Fletcher FU-24|g
FDCT|Flight Design CT|g
FDF2|Flight Design F-2|g
FD2E|Flight Design F-2e|g
FDMC|Flight Design MC|g
KL10|Flight Design-Vessel KLA-100|g
PL12|Flight Engineers Airtruk|g
PL12|Flight Engineers PL-12 Airtruk|g
CAPL|Flightworks Capella|g
FLIZ|Flitzer|g
FLIZ|Flitzer Z-1 Flitzer|g
FLIZ|Flitzer Z-21 Flitzer|g
OPCA|Fls OA-7 Optica|g
OPCA|Fls Optica|g
SAH1|Fls Sprint|g
KRIC|Flsz Der Kricket|g
KRIC|Flsz DK-1 Der Kricket|g
FW90|Flug Werk Fw-190 Replica|g
CTLN|Fly Synthesis Catalina|g
STCH|Fly Synthesis Storch|g
SYNC|Fly Synthesis Syncro|g
TEXA|Fly Synthesis Texan|g
WLBY|Fly Synthesis Wallaby|g
FLSS|Flyer NG|g
PELI|Flyer Pelican|g
FLSS|Flyer SS|g
LN3|Flygfabriken LN-3 Seagull|g
LN3|Flygfabriken Seagull|g
TUCR|Flying Legend Tucano Replica|g
TUCT|Flying Legend Turbine Tucano Replica|t
FM25|Flying Machines FM-250 Vampire|g
FM25|Flying Machines Vampire|g
MD3R|Flyitalia MD-3 Rider|g
MD3R|Flyitalia Rider|g
FW02|Flywhale|g
FW02|Flywhale FW-02 Flywhale|g
FA01|Fläming Air FA-01 Saphir|g
FA01|Fläming Air FA-01 Smaragd|g
FA02|Fläming Air FA-02 Smaragd VLA|g
FA03|Fläming Air FA-03 Smaragd TMG|g
FA04|Fläming Air FA-04 Peregrine|g
FA04|Fläming Air Peregrine|g
FA01|Fläming Air Saphir|g
FA01|Fläming Air Smaragd|g
FA03|Fläming Air Smaragd TMG|g
FA02|Fläming Air Smaragd VLA|g
EBOY|Fma 20 El Boyero|g
C150|Fma A-150|g
C182|Fma A-182|g
C150|Fma A-A150 Aerobat|g
C188|Fma A-A188 AgTruck|g
C150|Fma Aerobat|g
C188|Fma AgTruck|g
IA63|Fma AT-63 Pampa|b
EBOY|Fma El Boyero|g
FW44|Fma Fw-44 Stieglitz|g
IA51|Fma IA-51 Tehuelche|g
IA58|Fma IA-58 Pucará|t
IA63|Fma IA-63 Pampa|b
C172|Fma P-172|g
IA63|Fma Pampa|b
IA58|Fma Pucará|t
FW44|Fma Stieglitz|g
IA51|Fma Tehuelche|g
QALT|Fmp Qualt|g
FW90|Focke-Wulf Fw-190 Replica|g
FW44|Focke-Wulf Fw-44 Stieglitz|g
P149|Focke-Wulf FWP-149|g
FW44|Focke-Wulf Stieglitz|g
F100|Fokker 100|b
F50|Fokker 50|t
F50|Fokker 50 Fokker50Freighter|t
F50|Fokker 50 Maritime Enforcer|t
F60|Fokker 60|t
F70|Fokker 70|b
F27|Fokker C-31 Friendship|t
D21|Fokker D-21 Replica|g
D7|Fokker D-7 Replica|g
D8|Fokker D-8 Replica|g
DR1|Fokker Dr-1 Replica|g
F16|Fokker F-16 Fighting Falcon|b
F27|Fokker F-27 Friendship|t
F27|Fokker F-27 Maritime|t
F27|Fokker F-27 Troopship|t
F28|Fokker F-28 Fellowship|b
F28|Fokker Fellowship|b
F16|Fokker Fighting Falcon|b
F27|Fokker Friendship|t
S11|Fokker Instructor|g
F27|Fokker Maritime|t
F50|Fokker Maritime Enforcer|t
S11|Fokker S-11 Instructor|g
SUNV|Fokker Super Universal|g
F27|Fokker Troopship|t
F50|Fokker50Freighter|t
GNAT|Folland Fo-144 Gnat|b
GNAT|Folland Gnat|b
TRIM|Ford 4-AT Tri-Motor|g
TRIM|Ford 5-AT Tri-Motor|g
TRIM|Ford Tri-Motor|g
ERCO|Fornaire Aircoupe|g
ERCO|Fornaire F-1 Aircoupe|g
ERCO|Forney Aircoupe|g
ERCO|Forney F-1 Aircoupe|g
FOUG|Fouga CM-170R Magister|b
FOUG|Fouga Magister|b
CENT|Found 100 Centennial|g
FBA2|Found Bush Hawk|g
CENT|Found Centennial|g
FBA2|Found Expedition E350|g
FBA2|Found FBA-2|g
FBA2|Found FBA-2 Bush Hawk|g
FBA2|Found FBA-2 Expedition E350|g
FW21|Four Winds FX-210|g
RF10|Fournier RF-10|g
RF3|Fournier RF-3|g
RF4|Fournier RF-4|g
RF47|Fournier RF-47|g
RF5|Fournier RF-5|g
RF6|Fournier RF-6|g
RF9|Fournier RF-9|g
RF5|Fournier TZ-5|g
TERR|Foxcon Terrier|g
G64T|Frakes G-164 Turbo Cat|t
G73T|Frakes G-73T Turbo Mallard|t
N262|Frakes Mohawk 298|t
G64T|Frakes Turbo Cat|t
G73T|Frakes Turbo Mallard|t
FREE|Free Spirit|g
FREE|Free Spirit RC-412 Free Spirit|g
SHAK|Freedom Master Air Shark|g
SHAK|Freedom Master FM-2 Air Shark|g
PHNX|Freedom Phoenix|g
FRON|Frontier MD-2|g
VF2|Fry Esprit|g
VF2|Fry VF-2 Esprit|g
UH1|Fuji 204|h
UH1|Fuji 205|h
O1|Fuji 305 Bird Dog|g
SUBA|Fuji Aero Subaru|g
HUCO|Fuji AH-1 HueyCobra|h
H64|Fuji AH-64 Longbow Apache|h
O1|Fuji Bird Dog|g
SUBA|Fuji FA-200 Aero Subaru|g
RC70|Fuji FA-300|g
HUCO|Fuji HueyCobra|h
KM2|Fuji KM-2|g
T34P|Fuji KM-2B Mentor|g
T5|Fuji KM-2D|t
T5|Fuji KM-2Kai|t
O1|Fuji L-19 Bird Dog|g
KM2|Fuji LM-1 Nikko|g
KM2|Fuji LM-2 Nikko|g
H64|Fuji Longbow Apache|h
T34P|Fuji Mentor|g
KM2|Fuji Nikko|g
T1|Fuji T-1|b
T34P|Fuji T-3 Mentor|g
T34P|Fuji T-34 Mentor|g
T34T|Fuji T-3Kai|t
T5|Fuji T-5|t
T7|Fuji T-7|t
T1|Fuji T1F|b
UH1|Fuji UH-1|h
FNKB|Funk B|g
G1|G1 Aviation G-1|g
G1|G1 Aviation G-1 Goéland|g
G1|G1 Aviation G-1 Grive|g
G1|G1 Aviation G-1 Gélinotte|g
G1|G1 Aviation G-1 Spyl|g
G1|G1 Aviation Goéland|g
G1|G1 Aviation Grive|g
G1|G1 Aviation Gélinotte|g
G1|G1 Aviation Spyl|g
F18H|Gaf AF-18 Hornet|b
F18H|Gaf ATF-18 Hornet|b
NOMA|Gaf Floatmaster|t
F18H|Gaf Hornet|b
NOMA|Gaf Missionmaster|t
NOMA|Gaf N-2 Nomad|t
NOMA|Gaf N-22 Floatmaster|t
NOMA|Gaf N-22 Missionmaster|t
NOMA|Gaf N-22 Nomad|t
NOMA|Gaf N-22 Searchmaster|t
NOMA|Gaf N-24 Nomad|t
NOMA|Gaf Nomad|t
NOMA|Gaf Searchmaster|t
FLCO|Galileo Falco|g
GB1|Game Composites GB-1 GameBird|g
GB1|GameBird|g
G44|Gannet G-44 Super Widgeon|g
G44|Gannet Super Widgeon|g
GY10|Gardan Bagheera|g
GY10|Gardan GY-100 Bagheera|g
GY80|Gardan GY-80 Horizon|g
GY80|Gardan Horizon|g
CP30|Garland Linnet|g
MEL2|Garrison Melmoth 2|g
AG02|Gatard AG-02 Poussin|g
AG02|Gatard Poussin|g
LJ24|Gates Learjet 24|b
LJ25|Gates Learjet 25|b
LJ28|Gates Learjet 28|b
LJ28|Gates Learjet 29|b
LJ31|Gates Learjet 31|b
LJ35|Gates Learjet 35|b
LJ35|Gates Learjet 36|b
LJ55|Gates Learjet 55|b
LJ35|Gates Learjet C-21|b
LJ35|Gates Learjet R-35|b
LJ35|Gates Learjet RC-35|b
LJ35|Gates Learjet RC-36|b
LJ35|Gates Learjet U-36|b
LJ35|Gates Learjet UC-35|b
LJ35|Gates Learjet UC-36|b
GAVI|Gavilan 358|g
GAVI|Gavilan EL-1 Gavilan 358|g
G180|General Aircraft G1-80 Skyfarer|g
G180|General Aircraft Skyfarer|g
Q1|General Atomics Grey Eagle|g
Q9|General Atomics Guardian|t
Q9|General Atomics Ikhana|t
Q1|General Atomics MQ-1 Gray Eagle|g
Q1|General Atomics MQ-1 Predator|g
Q1|General Atomics MQ-1 Warrior|g
Q9|General Atomics MQ-9 Guardian|t
Q9|General Atomics MQ-9 Ikhana|t
Q9|General Atomics MQ-9 Predator B|t
Q9|General Atomics MQ-9 Reaper|t
Q1|General Atomics Predator|g
Q9|General Atomics Predator B|t
Q9|General Atomics Reaper|t
Q1|General Atomics RQ-1 Predator|g
Q1|General Atomics Warrior|g
ARON|General Avia Airone|g
CNDR|General Avia Condor|t
PICO|General Avia Delfino|g
PICO|General Avia F-15 Delfino|g
PICO|General Avia F-15 Picchio|g
PEGA|General Avia F-20 Pegaso|g
CNDR|General Avia F-20TP Condor|t
PINO|General Avia F-22 Pinguino|g
PINO|General Avia F-22 Pinguino Sprint|g
ARON|General Avia F-220 Airone|g
PEGA|General Avia Pegaso|g
PICO|General Avia Picchio|g
PINO|General Avia Pinguino|g
PINO|General Avia Pinguino Sprint|g
F16|General Dynamics Barak|b
F16|General Dynamics Brakeet|b
F16|General Dynamics F-16 Barak|b
F16|General Dynamics F-16 Brakeet|b
F16|General Dynamics F-16 Fighting Falcon|b
F16|General Dynamics F-16 Netz|b
F16|General Dynamics Fighting Falcon|b
F16|General Dynamics Netz|b
F16|General Dynamics NF-16 Fighting Falcon|b
F16|General Dynamics TF-16 Fighting Falcon|b
TBM|General Motors Avenger|g
WCAT|General Motors FM Wildcat|g
TBM|General Motors TBM Avenger|g
WCAT|General Motors Wildcat|g
GPRO|Genevation GenPro|g
M308|German Bianco MB-308|g
G200|Giles G-200|g
G202|Giles G-202|g
CP22|Giles G-222|g
GA8|Gippsaero Airvan|g
GA10|Gippsaero GA-10|t
GA8|Gippsaero GA-8 Airvan|g
GA8|Gippsland Airvan|g
GA20|Gippsland Fatman|g
GA20|Gippsland GA-200 Fatman|g
GA8|Gippsland GA-8 Airvan|g
GLAS|Glasair|g
GLST|Glasair GlaStar|g
GLST|Glasair Sportsman 2+2|g
DG40|Glaser-Dirks DG-400|g
DG50|Glaser-Dirks DG-500M|g
DG60|Glaser-Dirks DG-600M|g
DG80|Glaser-Dirks DG-800|g
SG70|Glass SG-70 STOLGlass|g
SG70|Glass STOLGlass|g
SQ2T|Glassic SQ-2000|g
UH1|Global Huey 800|h
GC1|Globe GC-1 Swift|g
GC1|Globe Swift|g
TOUR|Glos-Airtourer|g
GAUN|Gloster Gauntlet|g
GLAD|Gloster Gladiator|g
METR|Gloster Meteor|b
PRET|Gm&T Pretty Flight|g
GOTR|Goair GT-1 Trainer|g
GOTR|Goair Trainer|g
AAT4|Gobosh G-700|g
VL3|Gobosh G-800|g
ONE|Gogetair G-600|g
ONE|Gogetair G-750T|g
F30|Golden Avio Brio|g
F30|Golden Avio F-30 Brio|g
F30|Golden Car Brio|g
F30|Golden Car F-30 Brio|g
TBR3|Golden Circle T-Bird 2 Cargo|g
TBR3|Golden Circle T-Bird 3|g
RF9|Gomolzig RF-9|g
CORS|Goodyear Corsair|g
CORS|Goodyear FG Corsair|g
G2T1|Great Lakes 2T-1 Sport|g
G2T1|Great Lakes 2T-1 Sport Trainer|g
G2T1|Great Lakes Sport|g
G2T1|Great Lakes Sport Trainer|g
SRAI|Great Plains Sonerai|g
CAMP|Grega Aircamper|g
CAMP|Grega GN-1 Aircamper|g
GRFN|Griffon|g
LION|Griffon Lionheart|g
G800|Grinvalds G-801 Orion|g
G800|Grinvalds G-802 Orion|g
G800|Grinvalds Orion|g
G15T|Grob Acro|g
G115|Grob Bavarian|g
EGRT|Grob D-500 Egrett 2|t
EGRT|Grob Egrett 2|t
G103|Grob G-103C Twin 3SL|g
G109|Grob G-109|g
G109|Grob G-109 Ranger|g
G109|Grob G-109 Vigilant|g
G115|Grob G-115|g
G115|Grob G-115A|g
G115|Grob G-115B|g
G115|Grob G-115C|g
G115|Grob G-115D|g
G115|Grob G-115D Bavarian|g
G115|Grob G-115D Heron|g
G115|Grob G-115E|g
G115|Grob G-115E Tutor|g
G15T|Grob G-115T Acro|g
G120|Grob G-120|g
G120|Grob G-120 Snunit|g
G12T|Grob G-120TP|t
G140|Grob G-140TP|t
G160|Grob G-160 Ranger|t
GSPN|Grob G-180 SPn Utility Jet|b
EGRT|Grob G-520 Strato 1|t
GF20|Grob GF-200|g
G115|Grob Heron|g
G109|Grob Ranger (G-109)|g
G160|Grob Ranger (G-160)|t
G120|Grob Snunit|g
GSPN|Grob SPn Utility Jet|b
EGRT|Grob Strato 1|t
G115|Grob Tutor|g
G103|Grob Twin 3SL|g
G109|Grob Vigilant|g
HAW3|Groen H2X Hawk 3|h
HAW3|Groen Hawk 3|h
HW4P|Groen Hawk 4|h
HW4T|Groen Jet Hawk 4T|h
REV6|Groen Revcon 6G|h
G70|Groppo G-70|g
TRAL|Groppo Trail|g
EAEA|Grosso Easy Eagle|g
WHIS|Grove GR-2 Whisper|g
WHIS|Grove Whisper|g
KTOO|Grover J-6 Karatoo|g
KTOO|Grover Karatoo|g
A6|Grumman A-6 Intruder|b
G159|Grumman Academe|t
G164|Grumman Ag-Cat|g
U16|Grumman Albatross|g
AA1|Grumman American AA-1 Lynx|g
AA1|Grumman American AA-1 T-Cat|g
AA1|Grumman American AA-1 Tr2|g
AA1|Grumman American AA-1 Trainer|g
AA5|Grumman American AA-5 Cheetah|g
AA5|Grumman American AA-5 Tiger|g
AA5|Grumman American AA-5 Traveler|g
G164|Grumman American Ag-Cat|g
AA5|Grumman American Cheetah|g
GA7|Grumman American Cougar|g
GLF2|Grumman American G-1159 Gulfstream 2|b
GLF2|Grumman American G-1159 Gulfstream 2SP|b
GLF2|Grumman American G-1159B Gulfstream 2B|b
GLF2|Grumman American G-1159TT Gulfstream 2TT|b
G164|Grumman American G-164 Ag-Cat|g
G164|Grumman American G-164 Super Ag-Cat|g
G64T|Grumman American G-164 Turbo Ag-Cat|t
GA7|Grumman American GA-7 Cougar|g
GLF2|Grumman American Gulfstream 2|b
GLF2|Grumman American Gulfstream 2B|b
GLF2|Grumman American Gulfstream 2SP|b
GLF2|Grumman American Gulfstream 2TT|b
AA1|Grumman American Lynx|g
G164|Grumman American Super Ag-Cat|g
AA1|Grumman American T-Cat|g
AA5|Grumman American Tiger|g
AA1|Grumman American Tr2|g
AA1|Grumman American Trainer|g
AA5|Grumman American Traveler|g
G64T|Grumman American Turbo Ag-Cat|t
V1|Grumman AO-1 Mohawk|t
TBM|Grumman Avenger|g
BCAT|Grumman Bearcat|g
G96|Grumman C-1 Trader|g
C2|Grumman C-2 Greyhound|t
GLF2|Grumman C-20J Gulfstream 2SP|b
E2|Grumman Daya|t
E2|Grumman E-2 Daya|t
E2|Grumman E-2 Hawkeye|t
B703|Grumman E-8 J-Stars|a
A6|Grumman EA-6 Prowler|b
F14|Grumman F-14 Tomcat|b
F3F|Grumman F3F Replica|g
WCAT|Grumman F4F Wildcat|g
HCAT|Grumman F6F Hellcat|g
TCAT|Grumman F7F Tigercat|g
BCAT|Grumman F8F Bearcat|g
F9F|Grumman F9F Panther|b
F3F|Grumman G-11 Replica|g
U16|Grumman G-111 Albatross|g
GLF2|Grumman G-1159 Gulfstream 2|b
GLF2|Grumman G-1159 Gulfstream 2SP|b
GLF2|Grumman G-1159B Gulfstream 2B|b
A6|Grumman G-128 Intruder|b
A6|Grumman G-128 Prowler|b
V1|Grumman G-134 Mohawk|t
G159|Grumman G-159 Gulfstream 1|t
G164|Grumman G-164 Ag-Cat|g
G164|Grumman G-164 Super Ag-Cat|g
G64T|Grumman G-164 Turbo Ag-Cat|t
G21|Grumman G-21A Goose|g
F3F|Grumman G-32 Replica|g
WCAT|Grumman G-36 Wildcat|g
G21|Grumman G-38 Goose|g
G21|Grumman G-39 Goose|g
TBM|Grumman G-40 Avenger|g
G44|Grumman G-44 Widgeon|g
HCAT|Grumman G-50 Hellcat|g
TCAT|Grumman G-51 Tigercat|g
BCAT|Grumman G-58 Bearcat|g
U16|Grumman G-64 Albatross|g
G73|Grumman G-73 Mallard|g
G73T|Grumman G-73T Turbo Mallard|t
F9F|Grumman G-79 Panther|b
S2P|Grumman G-89 Tracker|g
G96|Grumman G-96 Trader|g
G21|Grumman Goose|g
C2|Grumman Greyhound|t
G159|Grumman Gulfstream 1|t
GLF2|Grumman Gulfstream 2|b
GLF2|Grumman Gulfstream 2B|b
GLF2|Grumman Gulfstream 2SP|b
E2|Grumman Hawkeye|t
HCAT|Grumman Hellcat|g
U16|Grumman HU-16 Albatross|g
A6|Grumman Intruder|b
B703|Grumman J-Stars|a
G44|Grumman J4F Widgeon|g
G21|Grumman JRF Goose|g
A6|Grumman KA-6 Intruder|b
G73|Grumman Mallard|g
V1|Grumman Mohawk|t
V1|Grumman OV-1 Mohawk|t
S2P|Grumman P-16 Tracker|g
F9F|Grumman Panther|b
A6|Grumman Prowler|b
V1|Grumman RV-1 Mohawk|t
S2P|Grumman S-2 Tracker|g
S2T|Grumman S-2 Turbo Tracker|t
S2P|Grumman S2F Tracker|g
U16|Grumman SA-16 Albatross|g
G164|Grumman Super Ag-Cat|g
TBM|Grumman TBF Avenger|g
G159|Grumman TC-4 Academe|t
E2|Grumman TE-2 Hawkeye|t
G96|Grumman TF Trader|g
TCAT|Grumman Tigercat|g
F14|Grumman Tomcat|b
S2P|Grumman Tracker|g
G96|Grumman Trader|g
G64T|Grumman Turbo Ag-Cat|t
G73T|Grumman Turbo Mallard|t
S2T|Grumman Turbo Tracker|t
U16|Grumman UF Albatross|g
GLF2|Grumman VC-11 Gulfstream 2|b
G159|Grumman VC-4 Gulfstream 1|t
G44|Grumman Widgeon|g
WCAT|Grumman Wildcat|g
MD3R|Gryf MD-3 Rider|g
MD3R|Gryf MD-3 SportRider|g
P27|Gryf P-27 Skyster|g
MD3R|Gryf Rider|g
P27|Gryf Skyster|g
MD3R|Gryf SportRider|g
G1|Guerin G-1|g
G2CA|Guimbal Cabri|h
G2CA|Guimbal G-2 Cabri|h
MG19|Guizhou F-6|b
MG21|Guizhou FT-7|b
JL9|Guizhou FTC-2000 Shanying|b
MG19|Guizhou J-6|b
MG21|Guizhou JJ-7|b
JL9|Guizhou JL-9 Shanying|b
JL9|Guizhou Shanying|b
GLF2|Gulfstream 2|b
GLF2|Gulfstream 2B|b
GLF2|Gulfstream 2SP|b
GLF2|Gulfstream 2TT|b
GLF3|Gulfstream 3|b
GLF4|Gulfstream 4|b
GLF4|Gulfstream 4SP|b
GLF5|Gulfstream 5|b
GLF5|Gulfstream 5SP|b
AC90|Gulfstream Aerospace 690 Jetprop Commander 840|t
AC90|Gulfstream Aerospace 690 Jetprop Commander 900|t
AC95|Gulfstream Aerospace 695 Jetprop Commander 1000|t
AC95|Gulfstream Aerospace 695 Jetprop Commander 980|t
GLF3|Gulfstream Aerospace C-20A Gulfstream 3|b
GLF3|Gulfstream Aerospace C-20B Gulfstream 3|b
GLF3|Gulfstream Aerospace C-20C Gulfstream 3|b
GLF3|Gulfstream Aerospace C-20D Gulfstream 3|b
GLF3|Gulfstream Aerospace C-20E Gulfstream 3|b
GLF4|Gulfstream Aerospace C-20F Gulfstream 4|b
GLF4|Gulfstream Aerospace C-20G Gulfstream 4|b
GLF4|Gulfstream Aerospace C-20H Gulfstream 4|b
GLF5|Gulfstream Aerospace C-37 Gulfstream 5|b
GLF5|Gulfstream Aerospace Eitam|b
GLF3|Gulfstream Aerospace G-1159A Gulfstream 3|b
GLF3|Gulfstream Aerospace G-1159A Gulfstream SRA-1|b
GLF4|Gulfstream Aerospace G-4 Gulfstream 4|b
GLF4|Gulfstream Aerospace G-4 Gulfstream 4SP|b
GLF4|Gulfstream Aerospace G-4 Gulfstream G300|b
GLF4|Gulfstream Aerospace G-4 Gulfstream G350|b
GLF4|Gulfstream Aerospace G-4 Gulfstream G400|b
GLF4|Gulfstream Aerospace G-4 Gulfstream SRA-4|b
GLF4|Gulfstream Aerospace G-4X Gulfstream G450|b
GLF5|Gulfstream Aerospace G-5 Gulfstream 5|b
GLF5|Gulfstream Aerospace G-5 Shavit|b
GLF5|Gulfstream Aerospace G-5SP Eitam|b
GLF5|Gulfstream Aerospace G-5SP Gulfstream 5SP|b
GLF5|Gulfstream Aerospace G-5SP Gulfstream G500|b
GLF5|Gulfstream Aerospace G-5SP Gulfstream G550|b
GLF6|Gulfstream Aerospace G-6 Gulfstream G650|b
GA4C|Gulfstream Aerospace G-7 Gulfstream G400|b
GA5C|Gulfstream Aerospace G-7 Gulfstream G500|b
GA6C|Gulfstream Aerospace G-7 Gulfstream G600|b
GA7C|Gulfstream Aerospace G-8 Gulfstream G700|b
GA8C|Gulfstream Aerospace G-8 Gulfstream G800|b
AC95|Gulfstream Aerospace Jetprop Commander 1000|t
AC90|Gulfstream Aerospace Jetprop Commander 840|t
AC90|Gulfstream Aerospace Jetprop Commander 900|t
AC95|Gulfstream Aerospace Jetprop Commander 980|t
GLF4|Gulfstream Aerospace S102 Gulfstream 4|b
GLF5|Gulfstream Aerospace Shavit|b
GLF4|Gulfstream Aerospace Tp102 Gulfstream 4|b
GLF4|Gulfstream Aerospace U-4 Gulfstream 4|b
AC90|Gulfstream American 690 Jetprop Commander 840|t
AC90|Gulfstream American 690 Jetprop Commander 900|t
AC95|Gulfstream American 695 Jetprop Commander 1000|t
AC95|Gulfstream American 695 Jetprop Commander 980|t
AA1|Gulfstream American AA-1 Lynx|g
AA1|Gulfstream American AA-1 T-Cat|g
AA5|Gulfstream American AA-5 Cheetah|g
AA5|Gulfstream American AA-5 Tiger|g
G164|Gulfstream American Ag-Cat|g
AA5|Gulfstream American Cheetah|g
GA7|Gulfstream American Cougar|g
GLF2|Gulfstream American G-1159 Gulfstream 2|b
GLF2|Gulfstream American G-1159 Gulfstream 2SP|b
GLF3|Gulfstream American G-1159A Gulfstream 3|b
GLF3|Gulfstream American G-1159A Gulfstream SMA-3|b
GLF2|Gulfstream American G-1159B Gulfstream 2B|b
GLF2|Gulfstream American G-1159TT Gulfstream 2TT|b
G164|Gulfstream American G-164 Ag-Cat|g
G164|Gulfstream American G-164 Super Ag-Cat|g
G64T|Gulfstream American G-164 Turbo Ag-Cat|t
GA7|Gulfstream American GA-7 Cougar|g
AC95|Gulfstream American Jetprop Commander 1000|t
AC90|Gulfstream American Jetprop Commander 840|t
AC90|Gulfstream American Jetprop Commander 900|t
AC95|Gulfstream American Jetprop Commander 980|t
AA1|Gulfstream American Lynx|g
G164|Gulfstream American Super Ag-Cat|g
AA1|Gulfstream American T-Cat|g
AA5|Gulfstream American Tiger|g
G64T|Gulfstream American Turbo Ag-Cat|t
ASTR|Gulfstream G100|b
G150|Gulfstream G150|b
GALX|Gulfstream G200|b
G250|Gulfstream G250|b
G280|Gulfstream G280|b
GLF4|Gulfstream G300|b
GLF4|Gulfstream G350|b
GLF4|Gulfstream G400 (G-4)|b
GA4C|Gulfstream G400 (G-7)|b
GLF4|Gulfstream G450|b
GLF5|Gulfstream G500 (G-5SP)|b
GA5C|Gulfstream G500 (G-7)|b
GLF5|Gulfstream G550|b
GA6C|Gulfstream G600|b
GLF6|Gulfstream G650|b
GA7C|Gulfstream G700|b
GA8C|Gulfstream G800|b
GLF3|Gulfstream SMA-3|b
GLF3|Gulfstream SRA-1|b
GLF4|Gulfstream SRA-4|b
SC01|Gyroflug SC-01 Speed Canard|g
SC01|Gyroflug Speed Canard|g
SPST|Götaverken GV-38|g
BU81|Hagglund Bestmann|g
BU81|Hagglund Bü-181 Bestmann|g
CP30|Hainz CP-301 Emeraude|g
CP30|Hainz Emeraude|g
HLD4|Halberstadt D-4 Replica|g
WH4|Hall Harpoon|t
WH4|Hall WH-4 Harpoon|t
WH4|Hall WH-6 Harpoon|t
AFOX|Halley Apollo Fox|g
SAFF|Halsted Saffire|g
BE18|Hamilton Little Liner|g
T28|Hamilton Nomair|g
T28|Hamilton T-28 Nomair|g
B18T|Hamilton Westwind 2|t
B18T|Hamilton Westwind 3|t
SF2|Hapi Cygnet|g
SF2|Hapi SF-2 Cygnet|g
Y12F|Harbin Aircar|t
E35L|Harbin EMB-135BJ Legacy 650|b
E145|Harbin EMB-145LI|b
E145|Harbin ERJ-145LI|b
AS65|Harbin H-410 Haitun|h
AS65|Harbin H-425 Haitun|h
IL28|Harbin H-5|b
AS65|Harbin Haitun|h
EC20|Harbin HC-120|h
IL28|Harbin HJ-5|b
IL28|Harbin HZ-5|b
E35L|Harbin Legacy 650|b
SH5|Harbin PS-5|t
SH5|Harbin SH-5|t
AS65|Harbin WZ-9 Haitun|h
MI4|Harbin Xuanfeng|h
Y11|Harbin Y-11|g
Y12|Harbin Y-12-2|t
Y12|Harbin Y-12-4|t
Y12|Harbin Y-12C|t
Y12|Harbin Y-12E Harbinger|t
Y12F|Harbin Y-12F Aircar|t
MI4|Harbin Z-5|h
MI4|Harbin Z-5 Xuanfeng|h
AS65|Harbin Z-9 Haitun|h
Y12|Harbinger|t
MRAM|Harmon (1) 1-2 Mister America|g
MRAM|Harmon (1) Mister America|g
HROC|Harmon (2) Rocket|g
LS2|Hat LS-2|g
CB1|Hatz Biplane|g
CB1|Hatz CB-1 Biplane|g
PRM1|Hawker 200|b
HA4T|Hawker 4000|b
BE40|Hawker 400XP|b
BE4W|Hawker 400XPR|b
BE4W|Hawker 400XT|b
H25B|Hawker 750|b
H25B|Hawker 800|b
H25B|Hawker 850|b
H25B|Hawker 900|b
BE20|Hawker Beechcraft 200 King Air 200|t
B350|Hawker Beechcraft 300 (B300) King Air 350|t
B350|Hawker Beechcraft 300 (B300) Shadow|t
PRM1|Hawker Beechcraft 390 Hawker 200|b
PRM1|Hawker Beechcraft 390 Premier 1|b
HA4T|Hawker Beechcraft 4000 Hawker 4000|b
BE4W|Hawker Beechcraft 400XPR Beechjet|b
BE58|Hawker Beechcraft 58 Baron|g
BE9L|Hawker Beechcraft 90 King Air 90|t
TEX2|Hawker Beechcraft AT-6 Texan 2|t
BE58|Hawker Beechcraft Baron|g
BE4W|Hawker Beechcraft Beechjet (400XPR)|b
BE36|Hawker Beechcraft Bonanza (G36)|g
TEX2|Hawker Beechcraft Efroni|t
BE36|Hawker Beechcraft G36 Bonanza|g
BE20|Hawker Beechcraft King Air 200|t
B350|Hawker Beechcraft King Air 350|t
BE9L|Hawker Beechcraft King Air 90|t
B350|Hawker Beechcraft MC-12|t
PRM1|Hawker Beechcraft Premier 1|b
B350|Hawker Beechcraft Shadow|t
TEX2|Hawker Beechcraft T-6 Efroni|t
TEX2|Hawker Beechcraft T-6 Texan 2|t
TEX2|Hawker Beechcraft Texan 2|t
CYGT|Hawker Cygnet|g
CYGT|Hawker Cygnet Replica|g
H60|Hawker De Havilland Black Hawk|h
PC9|Hawker De Havilland PC-9|t
H60|Hawker De Havilland S-70 Black Hawk|h
FURY|Hawker Fury|g
HIND|Hawker Hind|g
HUNT|Hawker Hunter|b
HURI|Hawker Hurricane|g
FURY|Hawker Sea Fury|g
SHAW|Hawker Sea Hawk|b
HURI|Hawker Sea Hurricane|g
A748|Hawker Siddeley Andover|t
HAR|Hawker Siddeley AV-8 Harrier|b
BUC|Hawker Siddeley Buccaneer|b
A748|Hawker Siddeley C-91|t
DOVE|Hawker Siddeley DH-104 Dove|g
HERN|Hawker Siddeley DH-114 Heron|g
DOVE|Hawker Siddeley Dove|g
GNAT|Hawker Siddeley Gnat|b
HAR|Hawker Siddeley Harrier|b
HAWK|Hawker Siddeley Hawk|b
HERN|Hawker Siddeley Heron|g
H25A|Hawker Siddeley HS-125-1|b
H25A|Hawker Siddeley HS-125-3|b
H25A|Hawker Siddeley HS-125-400|b
H25A|Hawker Siddeley HS-125-600|b
H25B|Hawker Siddeley HS-125-700|b
A748|Hawker Siddeley HS-748|t
A748|Hawker Siddeley HS-748 Andover|t
A748|Hawker Siddeley HS-780 Andover|t
HAR|Hawker Siddeley TAV-8 Harrier|b
H202|Hb-Aircraft Fledger|g
H202|Hb-Aircraft HB-202 Fledger|g
HB23|Hb-Aircraft HB-23 Hobbyliner|g
HB23|Hb-Aircraft HB-23 Scanliner|g
HB23|Hb-Aircraft Hobbyliner|g
HB23|Hb-Aircraft Scanliner|g
H207|Hb-Flugtechnik Alfa|g
H204|Hb-Flugtechnik HB-204 Tornado|g
H207|Hb-Flugtechnik HB-207 Alfa|g
HB23|Hb-Flugtechnik HB-23 Hobbyliner|g
HB23|Hb-Flugtechnik HB-23 Scanliner|g
HB23|Hb-Flugtechnik Hobbyliner|g
HB23|Hb-Flugtechnik Scanliner|g
H204|Hb-Flugtechnik Tornado|g
H111|Heinkel He-111|g
CH20|Heintz CH-200 Zénith|g
CH20|Heintz Zénith|g
CH7|Heli-Sport CH-7 Kompress|h
CH7|Heli-Sport Kompress|h
AS65|Helibras AS-365 Dauphin 2|h
AS65|Helibras AS-565 Panther|h
AS55|Helibras CH-55 Esquilo|h
AS65|Helibras Dauphin 2|h
AS50|Helibras Esquilo (HB-350)|h
AS55|Helibras Esquilo (HB-355)|h
LAMA|Helibras Gaviao|h
AS50|Helibras H-50 Esquilo|h
AS50|Helibras HA-1 Esquilo|h
LAMA|Helibras HB-315 Gaviao|h
AS50|Helibras HB-350 Esquilo|h
AS55|Helibras HB-355 Esquilo|h
AS65|Helibras HM-1 Panther|h
AS65|Helibras Panther|h
AS50|Helibras UH-12 Esquilo|h
AS55|Helibras UH-13 Esquilo|h
AS55|Helibras VH-55 Esquilo|h
COMU|Helicom Commuter|h
COMU|Helicom H-1 Commuter|h
STLN|Helio AU-24 Stallion|t
COUR|Helio Courier|g
COUR|Helio Courier 2|g
COUR|Helio H-250 Courier 2|g
COUR|Helio H-295 Super Courier|g
COUR|Helio H-391 Courier|g
COUR|Helio H-392 Strato-Courier|g
COUR|Helio H-395 Courier|g
COUR|Helio H-395 Super Courier|g
TCOU|Helio H-500 Twin Courier|g
COUR|Helio H-700 Courier|g
COUR|Helio H-800 Courier|g
STLN|Helio HST-550 Stallion|t
COUR|Helio HT-295 Super Courier|g
STLN|Helio Stallion|t
COUR|Helio Strato-Courier|g
COUR|Helio Super Courier|g
TCOU|Helio Twin Courier|g
COUR|Helio U-10 Super Courier|g
TCOU|Helio U-5 Twin Courier|g
BU81|Heliopolis Gomhouria|g
S61|Helipro S-61 Shortsky|h
S61|Helipro Shortsky|h
A139|Helivert AW-139|h
HX2|Helowerks HX-2 Wasp|h
HX2|Helowerks Wasp|h
RF5|Helwan RF-5 Sperber|g
RF5|Helwan Sperber|g
J3|Henderson Little Bear|g
A140|Hesa Faraz|t
A140|Hesa IRAN-140 Faraz|t
BE33|Hesa Parastu|g
PC7|Hesa S-68|t
S278|Hesa Shahed 278|h
S285|Hesa Shahed 285|h
S285|Hesa Shahed AH-85|h
S278|Hesa Shahed OH-78|h
HF20|Hfb Hansa|b
HF20|HFB-320 Hansa|b
SHOR|Higher Class Super Hornet|g
ARV1|Highlander|g
RMOU|Hillberg EH1-01 Rotormouse|h
RMOU|Hillberg Rotormouse|h
FH11|Hiller FH-1100|h
UH12|Hiller H-23 Raven|h
UH12|Hiller HTE Raven|h
UH12|Hiller OH-23 Raven|h
UH12|Hiller Raven|h
UH12|Hiller UH-12B|h
UH12|Hiller UH-12C|h
UH12|Hiller UH-12E|h
UH12|Hiller UH-12E3|h
H12T|Hiller UH-12E3T|h
UH12|Hiller UH-12E4|h
H12T|Hiller UH-12E4T|h
UH12|Hiller UH-12E5|h
H12T|Hiller UH-12ET|h
UH12|Hiller UH-12L3|h
UH12|Hiller UH-12L4|h
UH12|Hiller UH-12SL3|h
UH12|Hiller UH-12SL4|h
D228|Hindustan 228|t
A748|Hindustan 748|t
ALH|Hindustan ALH Dhruv|h
MG23|Hindustan Bahadur|b
HA31|Hindustan Basant|g
LAMA|Hindustan Cheetah|h
LAMA|Hindustan Cheetal|h
ALO3|Hindustan Chetak|h
ALO3|Hindustan Chetan|h
HT32|Hindustan Deepak|g
ALH|Hindustan Dhruv|h
HA31|Hindustan HA-31 Basant|g
HAWK|Hindustan Hawk|b
HT16|Hindustan HJT-16 Kiran|b
HT36|Hindustan HJT-36 Sitara|b
HT32|Hindustan HPT-32 Deepak|g
HT2|Hindustan HT-2|g
HT34|Hindustan HTT-34|t
HT40|Hindustan HTT-40|t
AR11|Hindustan HUL-26 Pushpak|g
JAGR|Hindustan Jaguar|b
HT16|Hindustan Kiran|b
LAMA|Hindustan Lancer|h
LCA|Hindustan LCA Tejas|b
LCH|Hindustan LCH|h
MG21|Hindustan MiG-21|b
MG23|Hindustan MiG-27 Bahadur|b
AR11|Hindustan Pushpak|g
LAMA|Hindustan SA-315 Cheetah|h
LAMA|Hindustan SA-315 Cheetal|h
LAMA|Hindustan SA-315 Lancer|h
ALO3|Hindustan SA-316 Chetak|h
ALO3|Hindustan SA-316 Chetan|h
ALO3|Hindustan SE-3160 Chetak|h
JAGR|Hindustan Shamsher|b
HT36|Hindustan Sitara|b
SU27|Hindustan Su-30|b
LCA|Hindustan Tejas|b
HI27|Hirth Acrostar|g
HI27|Hirth Hi-27 Acrostar|g
S223|Hispano 223 Flamingo|g
ME09|Hispano Buchon|g
S223|Hispano Flamingo|g
ME09|Hispano HA-1112 Buchon|g
SATA|Hispano HA-200 Saeta|b
SATA|Hispano HA-220 Super Saeta|b
SATA|Hispano Saeta|b
SATA|Hispano Super Saeta|b
PULS|Hk Wega|g
DV20|Hoac DV-20 Katana|g
DIMO|Hoac HK-36 Super Dimona|g
DV20|Hoac Katana|g
DIMO|Hoac Super Dimona|g
DIMO|Hoffmann Dimona|g
DIMO|Hoffmann H-36 Dimona|g
H40|Hoffmann H-40|g
PGEE|Holcomb Perigee|g
HA2|Hollmann HA-2 Sportster|h
HA2|Hollmann Sportster|h
HDJT|Honda HA-420 HondaJet|b
HDJT|HondaJet|b
Q5|Hongdu A-5|b
CJ6|Hongdu BT-6|g
CJ6|Hongdu CJ-6|g
K8|Hongdu JL-8|b
K8|Hongdu K-8 Karakorum|b
K8|Hongdu Karakorum|b
L15|Hongdu L-15 Lieying|b
L15|Hongdu Lieying|b
MD60|Hongdu Md Helicopters MD-600N|h
N5|Hongdu N-5|g
Q5|Hongdu Q-5|b
BBIR|Hovey Beta Bird|g
DG15|Howard (1) DGA-15|g
DG15|Howard (1) GH Nightingale|g
DG15|Howard (1) NH|g
DG15|Howard (1) Nightingale|g
L18|Howard (2) 250|g
L18|Howard (2) 350|g
L37|Howard (2) 500|g
LWIN|Howard Hughes Austalian LightWing Sport 2000|g
LWIN|Howard Hughes Australian LightWing GA-912|g
LWIN|Howard Hughes Australian LightWing GR-582|g
LWIN|Howard Hughes Australian LightWing GR-912|g
LW20|Howard Hughes Australian LightWing Speed SP-2000|g
LW40|Howard Hughes Australian LightWing Speed SP-4000|g
PRPR|Howard Hughes Pocket Rocket PR-582|g
PRBP|Howard Hughes Pocket Rocket PR-Bipe|g
PRBR|Howard Hughes Pocket Rocket PR-Breeze|g
PRPR|Howard Hughes Pocket Rocket PR-XP|g
H269|Hughes 200|h
H269|Hughes 269|h
H269|Hughes 269 Sky Knight|h
H269|Hughes 280|h
H269|Hughes 300|h
H269|Hughes 300 Sky Knight|h
H500|Hughes 369|h
H500|Hughes 500|h
H500|Hughes 500 Defender|h
H500|Hughes 530F|h
H64|Hughes 77 Apache|h
H64|Hughes AH-64 Apache|h
H500|Hughes AH-6C|h
H500|Hughes AH-6G|h
H64|Hughes Apache|h
H500|Hughes Cayuse|h
H500|Hughes Defender|h
H269|Hughes Hkp5|h
H64|Hughes JAH-64 Apache|h
H500|Hughes MH-6B|h
H500|Hughes MH-6C|h
H500|Hughes MH-6E|h
H500|Hughes MH-6H|h
H500|Hughes OH-6 Cayuse|h
H269|Hughes Osage|h
H269|Hughes Sky Knight|h
H269|Hughes TH-300|h
H269|Hughes TH-55 Osage|h
MOTO|Humbert Moto Du Ciel|g
TTRS|Humbert Tetras|g
HUML|Hummel Bird|g
JPRO|Hunting Jet Provost|b
PPRO|Hunting P-56 Provost|g
PEMB|Hunting P-66 Pembroke|g
JPRO|Hunting P-84 Jet Provost|b
PEMB|Hunting Pembroke|g
JPRO|Hunting Percival Jet Provost|b
PPRO|Hunting Percival P-56 Provost|g
PEMB|Hunting Percival P-66 Pembroke|g
JPRO|Hunting Percival P-84 Jet Provost|b
PEMB|Hunting Percival Pembroke|g
PPRO|Hunting Percival Provost|g
PPRO|Hunting Provost|g
HD34|Hurel-Dubois HD-34|g
EXEC|Huzhou Taixiang Exec|h
CE22|Hydroplane Che-22 Corvette|g
CE22|Hydroplane Che-22 Pelican|g
CE25|Hydroplane Che-25|g
CICA|Hydroplane Cicada|g
CE22|Hydroplane Corvette|g
CE22|Hydroplane Pelican|g
CICA|Hydroplane SkyWind|g
BRB2|Hynes H-2|h
BK17|Hyundai BK-117|h
ARVA|Iai 101 Arava|t
ARVA|Iai 102 Arava|t
JCOM|Iai 1121 Commodore Jet|b
WW23|Iai 1123 Westwind|b
WW24|Iai 1124 Sea Scan|b
WW24|Iai 1124 Westwind|b
WW24|Iai 1124 Westwind 1|b
WW24|Iai 1124 Westwind 2|b
ASTR|Iai 1125 Astra|b
ASTR|Iai 1125 Gulfstream G100|b
GALX|Iai 1126 Galaxy|b
GALX|Iai 1126 Gulfstream G200|b
ARVA|Iai 201 Arava|t
ARVA|Iai 202 Arava|t
B703|Iai 707 Phalcon|a
ARVA|Iai Arava|t
ASTR|Iai Astra|b
ASTR|Iai C-38 Astra|b
FOUG|Iai CM-170R Magister|b
FOUG|Iai CM-170R Tzukit|b
JCOM|Iai Commodore Jet|b
MIRA|Iai Dagger|b
F4|Iai F-4 Kurnass 2000|b
F4|Iai F-4 Phantom 2000|b
GALX|Iai Galaxy|b
ASTR|Iai Gulfstream G100|b
G150|Iai Gulfstream G150|b
GALX|Iai Gulfstream G200|b
G250|Iai Gulfstream G250|b
G280|Iai Gulfstream G280|b
HRON|Iai Harfang|g
HRON|Iai Heron|g
KFIR|Iai Kfir|b
F4|Iai Kurnass 2000|b
FOUG|Iai Magister|b
B703|Iai Phalcon|a
F4|Iai Phantom 2000|b
S2T|Iai S-2UP Turbo Tracker|t
WW24|Iai Sea Scan|b
S2T|Iai Turbo Tracker|t
FOUG|Iai Tzukit|b
WW23|Iai Westwind (1123)|b
WW24|Iai Westwind (1124)|b
WW24|Iai Westwind 1|b
WW24|Iai Westwind 2|b
I66|Iannotta I-66 San Francisco|g
I66|Iannotta San Francisco|g
IS28|Iar IS-28M2|g
IR46|Iar Katty|g
PUMA|Iar Puma|h
PUMA|IAR-330 Puma|h
IR46|IAR-46 Katty|g
A270|Ibis (1) Ae-270 Propjet|t
A270|Ibis (1) Propjet|t
URRA|Ibis (2) Arrow|g
GMGC|Ibis (2) Grand Magic|g
MAGC|Ibis (2) Magic|g
URRA|Ibis (2) Urraco|g
ALO3|Ica Alouette 3|h
IR27|Ica Dacic|g
IR28|Ica IAR-28MA|g
ALO3|Ica IAR-316 Alouette 3|h
PUMA|Ica IAR-330 Puma|h
IR21|Ica IAR-821|g
IR22|Ica IAR-822|g
IR23|Ica IAR-823|g
IR24|Ica IAR-824|g
IR25|Ica IAR-825TP Triumf|t
IR22|Ica IAR-826|g
IR27|Ica IAR-827 Dacic|g
IR31|Ica IAR-831 Pelican|g
IS28|Ica IS-28M2|g
IR28|Ica IS-28MA|g
K126|Ica Ka-126|h
IR31|Ica Pelican|g
PUMA|Ica Puma|h
IR25|Ica Triumf|t
A5|Icon A-5|g
SVNH|Icp MXP-740 Savannah|g
SA2|Icp Rampage|g
SA2|Icp SA-2 Rampage|g
SA2|Icp SA-2 Vimana|g
SVNH|Icp Savannah|g
VNTR|Icp Ventura|g
SA2|Icp Vimana|g
HPTR|Idea Hydropteron|g
GENI|Ifb E-Genius|g
SKAR|Iii Sky Arrow|g
SPAR|Iii Speed Arrow|g
AI10|Ikar|g
AI10|Ikar Ai-10 Ikar|g
C42|Ikarus Bison|g
C42|Ikarus C-42|g
C42|Ikarus C-42 Bison|g
A50|Ilyushin A-50|a
A50|Ilyushin Be-976|a
IL18|Ilyushin Bizon|t
IL76|Ilyushin Gajaraj|a
I103|Ilyushin Il-103|g
I112|Ilyushin Il-112|t
I114|Ilyushin Il-114|t
IL14|Ilyushin Il-14|g
IL18|Ilyushin Il-18|t
IL18|Ilyushin Il-18 Bizon|t
IL18|Ilyushin Il-20|t
IL18|Ilyushin Il-22 Zebra|t
IL18|Ilyushin Il-24|t
IL28|Ilyushin Il-28|b
IL38|Ilyushin Il-38|t
IL62|Ilyushin Il-62|a
IL76|Ilyushin Il-76|a
IL76|Ilyushin Il-76 Gajaraj|a
IL76|Ilyushin Il-78|a
IL76|Ilyushin Il-82|a
IL86|Ilyushin Il-86|a
IL86|Ilyushin Il-87|a
IL96|Ilyushin Il-96|a
IL18|Ilyushin Zebra|t
A9|Imco Callair A-9|g
CLB1|Imco Callair B-1|g
S2T|Imp P-16 Turbo Tracker|t
S2T|Imp S-2 Turbo Tracker|t
S2T|Imp Turbo Tracker|t
IMPU|Impulse|g
IMPU|Impulse Xcite|g
IMPU|Impulse Xturn|g
C101|Indaer Chile A-36 Halcón|b
C101|Indaer Chile Aviojet|b
C101|Indaer Chile C-101 Aviojet|b
P28B|Indaer Chile Dakota|g
C101|Indaer Chile Halcón|b
P28B|Indaer Chile PA-28-236 Dakota|g
PILL|Indaer Chile Pillán|g
PILL|Indaer Chile T-35 Pillán|g
C101|Indaer Chile T-36 Aviojet|b
AVID|Indaer Peru Ag-Chuspi|g
AVID|Indaer Peru Chuspi|g
AVID|Indaer Peru IAP-001 Chuspi|g
AVID|Indaer Peru IAP-002 Ag-Chuspi|g
JB1|Independent SeaDragon|g
JB1|Independent X-JB-1 SeaDragon|g
T211|Indus Sky Skooter|g
T211|Indus Sport E|g
T211|Indus T-11 Sky Skooter|g
T211|Indus T-211 Sport E|g
T211|Indus T-211 Thorpedo|g
T211|Indus Thorpedo|g
GSIS|Innovation Genesis|g
GSIS|Innovation Genesis Revelation|g
SQES|Innovation SkyQuest|g
FX1|Innovaviation FX-1|g
INCQ|Inpaer Conquest|g
INEC|Inpaer Excel|g
INEX|Inpaer Explorer|g
I22|Instytut Lotnictwa I-22 Iryda|b
I23|Instytut Lotnictwa I-23 Manager|g
I22|Instytut Lotnictwa Iryda|b
IS2|Instytut Lotnictwa IS-2|h
I23|Instytut Lotnictwa Manager|g
B14C|Inter-Air 14 Bellanca 260A|g
B14C|Inter-Air 14 Bellanca 260B|g
B14C|Inter-Air 14 Bellanca 260C|g
B14C|Inter-Air Bellanca 260A|g
B14C|Inter-Air Bellanca 260B|g
B14C|Inter-Air Bellanca 260C|g
SL90|Interavia I-1|g
I3|Interavia I-3|g
COMU|International Helicopters Commuter|h
COMU|International Helicopters H-1 Commuter|h
SBOY|Interplane Skyboy|g
S1|Interstate Arctic Tern|g
S1|Interstate Cadet|g
S1|Interstate L-6 Cadet|g
S1|Interstate S-1|g
S1|Interstate S-1 Arctic Tern|g
S1|Interstate S-1 Cadet|g
GM17|Intracom GM-17 Viper|t
GM17|Intracom Viper|t
ION|Ion|g
IP26|Ipai Tuca|g
IP26|IPAI-26 Tuca|g
IP06|Ipe Curucaca|g
IP10|IPE-010|g
CP10|IPE-04|g
IP06|IPE-06 Curucaca|g
IP6A|IPE-06A|g
SURU|Ipt Surubim|g
SURU|IPT-16 Surubim|g
S274|Irgc Shahed 274|h
TZRV|Iriaf JT-2-2 Tazarve|b
F5SA|Iriaf S-100 Saeghe|b
F5SA|Iriaf Saeghe|b
TZRV|Iriaf Tazarve|b
A002|Irkut A-002|h
MC23|Irkut MC-21-300|b
BN2P|Irma BN-2A Islander|g
BN2P|Irma BN-2B Islander|g
BN2P|Irma Islander|g
IFUR|Isaacs Fury|g
ISPT|Isaacs Spitfire|g
OMGA|Isae Omega 2|g
ARV1|Island Aircraft ARV-1 Super 2|g
ARV1|Island Aircraft Super 2|g
APM2|Issoire APM-20 Lionceau|g
APM2|Issoire APM-21 Lion|g
APM3|Issoire APM-30 Lion|g
APM4|Issoire APM-40 Simba|g
APM4|Issoire APM-41 Simba|g
APM2|Issoire Lion (APM-21)|g
APM3|Issoire Lion (APM-30)|g
APM2|Issoire Lionceau|g
PK20|Issoire PIK-20E|g
PK20|Issoire PIK-30|g
APM4|Issoire Simba|g
EZIK|Istra Ezhik|g
JAJ6|J & As Fregata|g
JAJ6|J-6 Fregata|g
JABI|Jabiru J120|g
JAB2|Jabiru J160|g
JAB2|Jabiru J170|g
JAB4|Jabiru J200|g
JAB4|Jabiru J230|g
JAB4|Jabiru J250|g
JAB4|Jabiru J400|g
JAB4|Jabiru J430|g
JAB4|Jabiru J450|g
JABI|Jabiru LSA|g
JABI|Jabiru SK|g
JABI|Jabiru SP|g
JABI|Jabiru SP-4|g
JABI|Jabiru SP-6|g
JABI|Jabiru SP-T|g
JABI|Jabiru ST|g
JABI|Jabiru ST-3|g
JARO|Jackaroo Thruxton Jackaroo|g
JAG2|JAG|h
FU24|James Fletcher FU-24|g
JAJ5|Janowski J-5 Marco|g
JAJ5|Janowski Marco|g
WICH|Javelin Wichawk|g
BARC|Jeffair Barracuda|g
BE9L|Jetcrafters Taurus 90|t
P46T|Jetprop DLX|t
JS41|Jetstream 41|t
ATP|Jetstream 61|t
JS32|Jetstream BAe-3200 Jetstream Super 31|t
JS41|Jetstream BAe-4100 Jetstream 41|t
JS32|Jetstream Super 31|t
A109|Jiangxi Changhe-Agusta CA-109 Power|h
A109|Jiangxi Changhe-Agusta Power|h
J400|Jihlavan JA-400 Skyleader 400|g
J600|Jihlavan JA-600 Rapid 600|g
J600|Jihlavan JA-600 Skyleader 600|g
KP2|Jihlavan KP-2 Rapid 200|g
KP2|Jihlavan KP-2 Skyleader 150|g
KP2|Jihlavan KP-2 Skyleader 200|g
KP5|Jihlavan KP-5 Rapid 500|g
KP5|Jihlavan KP-5 Skyleader 500|g
KP2|Jihlavan Rapid 200|g
KP5|Jihlavan Rapid 500|g
J600|Jihlavan Rapid 600|g
KP2|Jihlavan Skyleader 150|g
KP2|Jihlavan Skyleader 200|g
J400|Jihlavan Skyleader 400|g
KP5|Jihlavan Skyleader 500|g
J600|Jihlavan Skyleader 600|g
GP1|Jihlavan Skyleader GP One|g
VL3|Jmb Aircraft Evolution|g
VL3|Jmb Aircraft VL-3 Evolution|g
D140|Jodel Abeille|g
D11|Jodel D-11|g
D11|Jodel D-111|g
D11|Jodel D-112|g
D11|Jodel D-113|g
D11|Jodel D-114|g
D11|Jodel D-115|g
D11|Jodel D-116|g
D11|Jodel D-117|g
D11|Jodel D-118|g
D11|Jodel D-119|g
D11|Jodel D-120|g
D11|Jodel D-121|g
D11|Jodel D-122|g
D11|Jodel D-123|g
D11|Jodel D-124|g
D11|Jodel D-125|g
D11|Jodel D-126|g
D11|Jodel D-127|g
D11|Jodel D-128|g
D140|Jodel D-140 Abeille|g
D140|Jodel D-140 Mousquetaire|g
D150|Jodel D-150 Mascaret|g
D18|Jodel D-18|g
D18|Jodel D-19|g
D18|Jodel D-20|g
D150|Jodel Mascaret|g
D140|Jodel Mousquetaire|g
R185|Johnson Rocket 185|g
PA36|Johnston Super Brave|g
JS1J|Jonker JS-1 Revelation (jet)|b
JS2J|Jonker JS-2 Revenant (jet)|b
JS2P|Jonker JS-2 Revenant (piston)|g
JS3E|Jonker JS-3 Rapture (electric)|g
JS3J|Jonker JS-3 Rapture (jet)|b
JS3E|Jonker Rapture (electric)|g
JS3J|Jonker Rapture (jet)|b
JS1J|Jonker Revelation (jet)|b
JS2J|Jonker Revenant (jet)|b
JS2P|Jonker Revenant (piston)|g
CH2T|Jordan Aerospace CH-2000 Sama|g
CH80|Jordan Aerospace CH-8000 Hawk 1|g
CH80|Jordan Aerospace CH-8000 Shark|g
CH80|Jordan Aerospace Hawk 1|g
CH2T|Jordan Aerospace Sama|g
CH80|Jordan Aerospace Shark|g
F13|Junkers F-13 Replica|g
JU52|Junkers Ju-52/3m|g
KAK3|Junkers Profly Junka|g
RJ03|Junqua Ibis|g
RJ03|Junqua RJ-03 Ibis|g
MJ8|Jurca 1-Nine-0|g
MJ53|Jurca Autan|g
MJ55|Jurca Biso|g
MJ3|Jurca Dart|g
MJ80|Jurca Focke-Wulf Fw-190 Replica|g
MJ7|Jurca Gnatsum (MJ-7)|g
MJ77|Jurca Gnatsum (MJ-77)|g
MJ90|Jurca Messerschmitt Bf-109 Replica|g
MJ10|Jurca MJ-10 Spit|g
MJ1H|Jurca MJ-100 Spitfire Replica|g
MJ12|Jurca MJ-12 P-40|g
MJ2|Jurca MJ-2 Tempête|g
MJ2|Jurca MJ-20 Tempête|g
MJ2|Jurca MJ-22 Tempête|g
MJ3|Jurca MJ-3 Dart|g
MJ4|Jurca MJ-4 Shadow|g
MJ5|Jurca MJ-5 Sirocco|g
MJ53|Jurca MJ-53 Autan|g
MJ55|Jurca MJ-55 Biso|g
MJ7|Jurca MJ-7 Gnatsum|g
MJ77|Jurca MJ-77 Gnatsum|g
MJ8|Jurca MJ-8 1-Nine-0|g
MJ80|Jurca MJ-80 Focke-Wulf Fw-190 Replica|g
MJ9|Jurca MJ-9|g
MJ90|Jurca MJ-90 Messerschmitt Bf-109 Replica|g
MJ12|Jurca P-40|g
MJ4|Jurca Shadow|g
MJ5|Jurca Sirocco|g
MJ10|Jurca Spit|g
MJ1H|Jurca Spitfire Replica|g
MJ2|Jurca Tempête|g
ESCP|Just Escapade|g
HIGH|Just Highlander|g
HIGH|Just JA20 Highlander|g
SSTL|Just JA30 SuperSTOL|g
SSTL|Just JA35 SuperSTOL XL|g
SSTL|Just SuperSTOL|g
SSTL|Just SuperSTOL XL|g
SA02|K & S Cavalier (SA-102.5)|g
SA03|K & S Cavalier (SA-103)|g
SA04|K & S Cavalier (SA-104)|g
SA02|K & S SA-102.5 Cavalier|g
SA03|K & S SA-103 Cavalier|g
SA04|K & S SA-104 Cavalier|g
SA05|K & S SA-105 Super Cavalier|g
SA05|K & S Super Cavalier|g
BU81|Kader Aeropony|g
BU81|Kader Bestmann|g
BU81|Kader G-10 Aeropony|g
BU81|Kader Gomhouria|g
MGIC|Kaiser Magic|g
RK5|Kalinauskas RK-5|g
H43A|Kaman H-43A|h
H43A|Kaman HH-43A|h
H43B|Kaman HH-43B Huskie|h
H43B|Kaman HH-43F Huskie|h
H43A|Kaman HOK|h
H43A|Kaman HUK|h
H43B|Kaman Huskie|h
KMAX|Kaman K-1200 K-Max|h
H2|Kaman K-20 Seasprite|h
H43A|Kaman K-600|h
H43B|Kaman K-600-3 Huskie|h
H43B|Kaman K-600-5 Huskie|h
H2|Kaman K-894 Super Seasprite|h
KMAX|Kaman K-Max|h
H43A|Kaman OH-43|h
H2|Kaman Seasprite|h
H2|Kaman SH-2 Seasprite|h
H2|Kaman SH-2 Super Seasprite|h
H2|Kaman Super Seasprite|h
H43A|Kaman UH-43|h
JUN1|Kaminskas Jungster 1|g
JUN2|Kaminskas Jungster 2|g
JUN1|Kaminskas RK-1 Jungster 1|g
JUN2|Kaminskas RK-2 Jungster 2|g
KA52|Kamov Alligator|h
KA50|Kamov Black Shark|h
KA50|Kamov Chernaya Akula|h
KA27|Kamov HH-32|h
K126|Kamov Ka-126|h
K226|Kamov Ka-226 Sergei|h
KA25|Kamov Ka-25|h
KA27|Kamov Ka-252|h
KA26|Kamov Ka-26|h
KA27|Kamov Ka-27|h
KA27|Kamov Ka-28|h
KA27|Kamov Ka-29|h
KA27|Kamov Ka-31|h
KA27|Kamov Ka-32|h
KA50|Kamov Ka-50 Black Shark|h
KA50|Kamov Ka-50 Chernaya Akula|h
KA50|Kamov Ka-50 Werewolf|h
KA52|Kamov Ka-52 Alligator|h
KA62|Kamov Ka-60 Kasatka|h
KA62|Kamov Ka-62|h
KA62|Kamov Kasatka|h
K226|Kamov Sergei|h
KA50|Kamov Werewolf|h
A748|Kanpur 748|t
KP2|Kappa KP-2 Sova|g
KP2|Kappa Sova|g
KAFI|Kari Firefly|g
KATB|Kari Twinbee|g
KK60|Kari-Keen 60 Coupe|g
KK60|Kari-Keen Coupe|g
H500|Kawasaki 369|h
B47G|Kawasaki 47G|h
H500|Kawasaki 500|h
C1|Kawasaki C-1|b
KC2|Kawasaki C-2|a
EH10|Kawasaki CH-101|h
H47|Kawasaki CH-47 Chinook|h
H47|Kawasaki Chinook|h
C1|Kawasaki EC-1|b
P3|Kawasaki EP-3 Orion|t
H46|Kawasaki Hkp4|h
KH4|Kawasaki KH-4|h
EH10|Kawasaki KHI-01|h
H46|Kawasaki KV-107|h
EH10|Kawasaki MCH-101|h
OH1|Kawasaki OH-1|h
H500|Kawasaki OH-6|h
P3|Kawasaki Orion|t
P1|Kawasaki P-1|b
P3|Kawasaki P-3 Orion|t
KC2|Kawasaki RC-2|a
T33|Kawasaki T-33|b
T4|Kawasaki T-4|b
H269|Kawasaki TH-55|h
P1|Kawasaki UP-1|b
P3|Kawasaki UP-3 Orion|t
KC2|Kawasaki XC-2|a
ANST|Kazan Ansat|h
A2RT|Kazan Ansat 2RT|h
KELA|Keleher Lark|g
KELD|Kelly D|g
CVLT|Kelowna CV-5800|t
K250|Kestrel (1) K-250|g
KEHA|Kestrel (2) Float Hawk|g
KEHA|Kestrel (2) Sport Hawk|g
BUCA|Keuthan Buccaneer|g
SAB2|Keuthan Sabre 2|g
ZEP2|Keuthan Zephyr 2|g
S76|Keystone S-76|h
T411|Khrunichev Aist|g
KAT3|Khrunichev AT-3|t
T419|Khrunichev AT-419 Strekoza|g
T415|Khrunichev Snegir|g
T419|Khrunichev Strekoza|g
T411|Khrunichev T-411 Aist|g
T411|Khrunichev T-411 Wolverine|g
T415|Khrunichev T-415 Snegir|g
T411|Khrunichev Wolverine|g
KAK1|Kieger AK-1|g
KAK3|Kieger AK-3|g
DSK|Killingsworth DSK-1 Hawk|g
DSK|Killingsworth DSK-2 Golden Hawk|g
DSK|Killingsworth Golden Hawk|g
DSK|Killingsworth Hawk|g
R109|Kimball DR-109 Rhino|g
PTMS|Kimball Macho Stinker|g
MCUL|Kimball McCullocoupe|g
PTMS|Kimball Python|g
R109|Kimball Rhino|g
PTMS|Kimball S-12 Macho Stinker|g
PTMS|Kimball S-12 Python|g
PTMS|Kimball S-12 Super Stinker|g
PTMS|Kimball Super Stinker|g
PTMS|Kimball Ti-12|g
BTUB|Kimbrel Dormoy Bathtub|g
MOGO|Kinetic Mountain Goat|g
ANGL|King'S 44 Angel|g
ANGL|King'S Angel|g
FOX|Kitfox|g
KFAB|Kitplanes For Africa Bushbaby|g
KFAB|Kitplanes For Africa Explorer|g
KFAS|Kitplanes For Africa Safari|g
KL07|Klemm Kl-107|g
KL35|Klemm Kl-35|g
KL25|Klemm L-25|g
VL3|Kln Flamingo|g
VL3|Kln VL-3|g
VL3|Kln VL-3 Flamingo|g
SQ2T|Kls Composites SQ-2000|g
FLSS|Kolb Flyer SS|g
KLBR|Kolb King Kolbra|g
KOLL|Kolb Laser|g
PELI|Kolb Pelican|g
SH09|Kopter SH-09|h
K50|Korea Aerospace A-50 Golden Eagle|b
B105|Korea Aerospace BO-105|h
KF21|Korea Aerospace Boramae|b
F16|Korea Aerospace F-16 Fighting Falcon|b
K50|Korea Aerospace F/A-50 Golden Eagle|b
F16|Korea Aerospace Fighting Falcon|b
K50|Korea Aerospace Golden Eagle|b
KT1|Korea Aerospace KA-1 Woong-Bee|t
NARN|Korea Aerospace KC-100 Naraon|g
KF21|Korea Aerospace KF-21 Boramae|b
KT1|Korea Aerospace KO-1 Woong-Bee|t
KT1|Korea Aerospace KT-1 Woong-Bee|t
NARN|Korea Aerospace KT-100 Naraon|g
KT1|Korea Aerospace KTX-1 Woong-Bee|t
SURN|Korea Aerospace KUH-1 Surion|h
EC55|Korea Aerospace LAH|h
EC55|Korea Aerospace LCH|h
SURN|Korea Aerospace Marineon|h
SURN|Korea Aerospace MUH-1 Marineon|h
NARN|Korea Aerospace Naraon|g
B427|Korea Aerospace SB-427|h
SURN|Korea Aerospace Surion|h
K50|Korea Aerospace T-50 Golden Eagle|b
K50|Korea Aerospace T/A-50 Golden Eagle|b
KT1|Korea Aerospace Woong-Bee|t
KT1|Korea Aerospace XKO-1 Woong-Bee|t
KT1|Korea Aerospace XKT-1 Woong-Bee|t
H500|Korean Air 369|h
H500|Korean Air 500|h
H500|Korean Air 500 Defender|h
H500|Korean Air 520MK Black Tiger|h
H60|Korean Air Black Hawk|h
H500|Korean Air Black Tiger|h
CHGO|Korean Air Chang-Gong 91|g
F5|Korean Air Chegoong-Ho|b
CHGO|Korean Air CHK-91 Chang-Gong 91|g
H500|Korean Air Defender|h
F5|Korean Air F-5 Chegoong-Ho|b
F5|Korean Air F-5 Tiger 2|b
F5|Korean Air Tiger 2|b
H60|Korean Air UH-60 Black Hawk|h
DOCX|Kovach-Elmendorf Doc's RX|g
DOCX|Kovach-Elmendorf ES-3 Doc's RX|g
K51|Kovacs K-51 Peregrino|g
K51|Kovacs Peregrino|g
KR31|Kreider-Reisner C-2 Challenger|g
KR34|Kreider-Reisner C-4 Challenger|g
KR21|Kreider-Reisner C-6 Challenger|g
KR31|Kreider-Reisner Challenger (C-2)|g
KR34|Kreider-Reisner Challenger (C-4)|g
KR21|Kreider-Reisner Challenger (C-6)|g
IRBS|Kubicek Irbis|g
M2|Kubicek M-2 Scout|g
IRBS|Kubicek M-4 Irbis|g
M2|Kubicek Scout|g
CUCA|La France Cadet STF|g
LCB|Laird Commercial|g
LCB|Laird LC-1B Commercial|g
LCB|Laird LC-B Commercial|g
LCR|Laird LC-R Speedwing|g
LCR|Laird Speedwing|g
LK17|LAK-17AT|g
LK19|LAK-19T|g
LK20|LAK-20M|g
LA4|Lake Buccaneer|g
LA4|Lake LA-200|g
LA25|Lake LA-250 Renegade|g
LA25|Lake LA-250 Seafury|g
LA25|Lake LA-250 Seawolf|g
LA25|Lake LA-250 Turbo Renegade|g
LA25|Lake LA-270 Turbo Renegade|g
LA25|Lake LA-270 Turbo Seafury|g
LA4|Lake LA-4|g
LA4|Lake LA-4 Buccaneer|g
LA25|Lake Renegade|g
LA25|Lake Seafury|g
LA25|Lake Seawolf|g
LA25|Lake Turbo Renegade|g
LA25|Lake Turbo Seafury|g
HL2|Lambach HL-2 Replica|g
M106|Lambert M-106 Mission|g
M108|Lambert M-108 Mission|g
M212|Lambert M-212 Mission|g
M106|Lambert Mission (M-106)|g
M108|Lambert Mission (M-108)|g
M212|Lambert Mission (M-212)|g
JUPI|Lammer Geyer Jupiter|g
LNC2|Lancair 200|g
LNC2|Lancair 235|g
LNC2|Lancair 320|g
LNC2|Lancair 360|g
LNC4|Lancair 4|g
SNGY|Lancair Calima|g
COL3|Lancair Columbia 300|g
COL3|Lancair Columbia 350|g
COL4|Lancair Columbia 400|g
LNCE|Lancair ES|g
LESP|Lancair ES-P|g
EVOP|Lancair Evolution Piston|g
EVOT|Lancair Evolution Turbine|t
COL3|Lancair LC-40 Columbia 300|g
COL4|Lancair LC-41 Columbia 400|g
COL3|Lancair LC-42 Columbia 350|g
LEG2|Lancair Legacy|g
MAKO|Lancair Mako|g
LNP4|Lancair PropJet 4|t
LNT4|Lancair Sentry 4T|t
LNCE|Lancair Super ES|g
SNGY|Lancair Synergy|g
SNGY|Lancair T-90 Calima|g
TGRS|Lancair Tigress|g
EP9|Lancashire EP-9 Prospector|g
EP9|Lancashire Prospector|g
LAE1|Lange Antares 20E|g
DLH2|Lange Antares DLR-H2|g
LAE1|Lange E-1 Antares 20E|g
DLH2|Lange E-1 Antares DLR-H2|g
LA25|Lanshe LA-250 Renegade 2|g
LA25|Lanshe LA-250 Seafury|g
LA25|Lanshe LA-250 Seawolf|g
LA25|Lanshe Renegade 2|g
LA25|Lanshe Seafury|g
LA25|Lanshe Seawolf|g
SP20|Lanshe SP-26|g
LAKR|Laser Akro Z|g
LACO|Laven LACO-125|g
LACO|Laven LACO-145|g
F8L|Laverda F-8L Falco|g
F8L|Laverda Falco|g
LV51|Laviasa LAV-51 Master|g
LV51|Laviasa LAV-51 Super Master|g
LV51|Laviasa Master|g
PA25|Laviasa PA-25 Puelche|g
PA25|Laviasa Puelche|g
LV51|Laviasa Super Master|g
LJ23|Lear Jet 23|b
LJ24|Lear Jet 24|b
LJ25|Lear Jet 25|b
LJ31|Learjet 31|b
LJ35|Learjet 35|b
LJ35|Learjet 36|b
LJ40|Learjet 40|b
LJ45|Learjet 45|b
LJ55|Learjet 55|b
LJ60|Learjet 60|b
LJ70|Learjet 70|b
LJ75|Learjet 75|b
LJ75|Learjet 75 Liberty|b
LJ35|Learjet C-21|b
LJ75|Learjet Liberty|b
LJ35|Learjet RC-35|b
LJ35|Learjet U-36|b
LJ35|Learjet UC-36|b
LJ35|Learjet VU-35|b
LJ55|Learjet VU-55|b
L18|Learstar|g
CNUK|Leavens 80 Canuck|g
CNUK|Leavens Canuck|g
L380|Lederlin 380 Ladybug|g
L380|Lederlin Ladybug|g
ME62|Legend Flyers Me-262|b
TLEG|Legend Turbine Legend|t
CHIP|Leger Super-Chipmunk|g
EH10|Leonardo AW-101|h
A109|Leonardo AW-109 GrandNew|h
A109|Leonardo AW-109 Trekker|h
A119|Leonardo AW-119 Koala|h
A139|Leonardo AW-139|h
A149|Leonardo AW-149|h
LYNX|Leonardo AW-159 Lynx Wildcat|h
LYNX|Leonardo AW-159 Wildcat|h
A169|Leonardo AW-169|h
A189|Leonardo AW-189|h
EH10|Leonardo Caesar|h
H47|Leonardo Chinook|h
FLCO|Leonardo Falco|g
A109|Leonardo GrandNew|h
A139|Leonardo Grey Wolf|h
EH10|Leonardo HH-101 Caesar|h
H47|Leonardo ICH-47 Chinook|h
A119|Leonardo Koala|h
LYNX|Leonardo Lynx Wildcat|h
M345|Leonardo M-345|b
A139|Leonardo MH-139 Grey Wolf|h
M345|Leonardo T-345|b
A109|Leonardo Trekker|h
LYNX|Leonardo Wildcat|h
FLCO|Leonardo-Finmeccanica Falco|g
AE45|Let Aero 45|g
L13M|Let Blanik (single-engine conversions)|g
YK11|Let C-11|g
Z37P|Let Cmelák|g
L13M|Let L-13 Blanik (single-engine conversions)|g
L200|Let L-200 Morava|g
L410|Let L-410 Turbolet|t
L410|Let L-420 Turbolet|t
L610|Let L-610|t
L200|Let Morava|g
Z37P|Let Sparka|g
AE45|Let Super Aero 145|g
L410|Let Turbolet|t
Z37P|Let Z-237 Cmelák|g
Z37P|Let Z-37 Cmelák|g
Z37P|Let Z-37 Sparka|g
Z37P|Let Z-37A Cmelák|g
Z37P|Let Z-37C Cmelák|g
ACAM|Leza Air Cam|g
ACAM|Leza-Lockwood Air Cam|g
LH10|Lh Aviation Ellipse|g
LH10|LH-10 Ellipse|g
LIBE|Liberty (1) Bellaire|g
XL2|Liberty (2) XL-2|g
ALO3|Lichtwerk Alouette 3|h
ALO3|Lichtwerk SE-3160 Alouette 3|h
AVAM|Light Aero Avid Amphibian|g
AVID|Light Aero Avid Flyer|g
LM5X|Light Miniature LM-5 Super Cub|g
LM5X|Light Miniature Super Cub|g
AC4|Light Wing AC-4|g
LBUG|Lightning Bug|g
LX32|Lilienthal 100|g
LX32|Lilienthal Bekas (X-32)|g
LX34|Lilienthal Bekas (X-34)|g
LX32|Lilienthal S-2 Sintal|g
LX32|Lilienthal Sintal|g
LX32|Lilienthal X-32 Bekas|g
LX34|Lilienthal X-34 Bekas|g
PZ01|Lipnur Gawron|g
PZ04|Lipnur Gelatik|g
PZ01|Lipnur PZL-101 Gawron|g
AKOY|Lisa Akoya|g
DC3|Lisunov Li-2|g
RPUP|Little Wing LW-4 Roto-Pup|h
RPUP|Little Wing LW-5 Roto-Pup|h
RPUP|Little Wing Roto-Pup|h
IA63|Lmaasa AT-63 Pampa|b
IA63|Lmaasa IA-63 Pampa|b
IA63|Lmaasa Pampa|b
LR2T|Load Ranger 2000|h
C130|Lockheed 182 Hercules|t
C130|Lockheed 282 Hercules|t
C130|Lockheed 382 Hercules|t
C130|Lockheed AC-130 Spectre|t
P3|Lockheed AP-3 Orion|t
P3|Lockheed Arcturus|t
T33|Lockheed AT-33|b
P3|Lockheed Aurora|t
C130|Lockheed Aya|t
L37|Lockheed B-34 Lexington|g
CONI|Lockheed C-121 Constellation|g
C130|Lockheed C-130 Karnaf|t
C130|Lockheed C-130A Hercules|t
C130|Lockheed C-130B Hercules|t
C130|Lockheed C-130E Hercules|t
C130|Lockheed C-130F Hercules|t
C130|Lockheed C-130H Hercules|t
C130|Lockheed C-130K Hercules|t
L12|Lockheed C-40 Electra Junior|g
C5M|Lockheed C-5 Super Galaxy|a
L18|Lockheed C-56 Lodestar|g
L18|Lockheed C-57 Lodestar|g
L18|Lockheed C-59 Lodestar|g
L18|Lockheed C-60 Lodestar|g
C130|Lockheed CC-130 Hercules|t
CONI|Lockheed Constellation|g
P3|Lockheed CP-140 Arcturus|t
P3|Lockheed CP-140 Aurora|t
C130|Lockheed DC-130 Hercules|t
C130|Lockheed EC-130 Aya|t
C130|Lockheed EC-130 Sapeer|t
C130|Lockheed EC-130E Hercules|t
C130|Lockheed EC-130G Hercules|t
C130|Lockheed EC-130H Hercules|t
C130|Lockheed EC-130Q Hercules|t
L10|Lockheed Electra (L-10)|g
L188|Lockheed Electra (L-188)|t
L12|Lockheed Electra Junior|g
P3|Lockheed EP-3 Orion|t
U2|Lockheed ER-2|b
F104|Lockheed F-104 Starfighter|b
F117|Lockheed F-117 Night Hawk|b
F16|Lockheed F-16 Fighting Falcon|b
P38|Lockheed F-5 Lightning|g
F16|Lockheed Fighting Falcon|b
L37|Lockheed Harpoon|g
C130|Lockheed HC-130 Hercules|t
C130|Lockheed Hercules (T-56 engines)|t
L14|Lockheed Hudson|g
C130|Lockheed JC-130 Hercules|t
L29B|Lockheed Jetstar 2|b
L29A|Lockheed Jetstar 6|b
L29B|Lockheed Jetstar 731|b
L29A|Lockheed Jetstar 8|b
L12|Lockheed JO Electra Junior|g
C130|Lockheed Karnaf|t
C130|Lockheed KC-130 Karnaf|t
C130|Lockheed KC-130B Hercules|t
C130|Lockheed KC-130F Hercules|t
C130|Lockheed KC-130H Hercules|t
C130|Lockheed KC-130R Hercules|t
C130|Lockheed KC-130T Hercules|t
L10|Lockheed L-10 Electra|g
C130|Lockheed L-100 Hercules|t
L101|Lockheed L-1011 TriStar|a
L12|Lockheed L-12 Electra Junior|g
L29B|Lockheed L-1329 Jetstar 2|b
L29A|Lockheed L-1329 Jetstar 6|b
L29B|Lockheed L-1329 Jetstar 731|b
L29A|Lockheed L-1329 Jetstar 8|b
L37|Lockheed L-137 Ventura|g
L14|Lockheed L-14 Hudson|g
L14|Lockheed L-14 Super Electra|g
L37|Lockheed L-15 Harpoon|g
L18|Lockheed L-18 Lodestar|g
P3|Lockheed L-185 Orion|t
L188|Lockheed L-188 Electra|t
P38|Lockheed L-222 Lightning|g
L37|Lockheed L-237 Ventura|g
P3|Lockheed L-285 Orion|t
P38|Lockheed L-322 Lightning|g
S3|Lockheed L-394 Viking|b
P38|Lockheed L-422 Lightning|g
P2|Lockheed L-426 Neptune|g
T33|Lockheed L-580 Shooting Star|b
T33|Lockheed L-580 T-Bird|b
F104|Lockheed L-583 Starfighter|b
F104|Lockheed L-683 Starfighter|b
P3|Lockheed L-685 Orion|t
P2|Lockheed L-726 Neptune|g
P3|Lockheed L-785 Orion|t
P2|Lockheed L-826 Neptune|g
LA60|Lockheed LASA-60|g
C130|Lockheed LC-130 Hercules|t
L37|Lockheed Lexington|g
P38|Lockheed Lightning|g
L18|Lockheed Lodestar|g
C130|Lockheed Martin 382C Hercules|t
C30J|Lockheed Martin 382J Super Hercules|t
C30J|Lockheed Martin 382U Super Hercules|t
C30J|Lockheed Martin 382V Super Hercules|t
C130|Lockheed Martin C-130H Hercules|t
C30J|Lockheed Martin C-130J Super Hercules|t
C30J|Lockheed Martin CC-130J Super Hercules|t
F16|Lockheed Martin Desert Falcon|b
C30J|Lockheed Martin EC-130J Super Hercules|t
F16|Lockheed Martin F-16 Desert Falcon|b
F16|Lockheed Martin F-16 Fighting Falcon|b
F16|Lockheed Martin F-16 Sufa|b
F22|Lockheed Martin F-22 Raptor|b
F35|Lockheed Martin F-35A Lightning 2|b
VF35|Lockheed Martin F-35B Lightning 2|b
F35|Lockheed Martin F-35C Lightning 2|b
F16|Lockheed Martin Fighting Falcon|b
C30J|Lockheed Martin HC-130J Super Hercules|t
C130|Lockheed Martin Hercules|t
C30J|Lockheed Martin KC-130J Super Hercules|t
P3|Lockheed Martin L-285 Orion|t
F22|Lockheed Martin L-645 Raptor|b
C130|Lockheed Martin LC-130 Hercules|t
F35|Lockheed Martin Lightning 2 (F-35A/C)|b
VF35|Lockheed Martin Lightning 2 (F-35B)|b
C30J|Lockheed Martin LM-100J Super Hercules|t
C30J|Lockheed Martin MC-130J Super Hercules|t
P3|Lockheed Martin Orion|t
P3|Lockheed Martin P-3 Orion|t
F22|Lockheed Martin Raptor|b
F16|Lockheed Martin Sufa|b
C30J|Lockheed Martin Super Hercules|t
C30J|Lockheed Martin WC-130J Super Hercules|t
C130|Lockheed MC-130 Hercules|t
C130|Lockheed NC-130 Hercules|t
P2|Lockheed Neptune|g
F117|Lockheed Night Hawk|b
P3|Lockheed NP-3 Orion|t
T33|Lockheed NT-33|b
P3|Lockheed Orion|t
P2|Lockheed P-2 Neptune|g
P3|Lockheed P-3 Orion|t
P38|Lockheed P-38 Lightning|g
P2|Lockheed P2V Neptune|g
L37|Lockheed PV-1 Ventura|g
L37|Lockheed PV-2 Harpoon|g
L18|Lockheed R5O Lodestar|g
C130|Lockheed RC-130 Hercules|t
F104|Lockheed RF-104 Starfighter|b
P3|Lockheed RP-3 Orion|t
T33|Lockheed RT-33|b
S3|Lockheed S-3 Viking|b
C130|Lockheed Sapeer|t
T33|Lockheed Shooting Star|b
P2|Lockheed SP-2 Neptune|g
C130|Lockheed Spectre|t
F104|Lockheed Starfighter|b
L14|Lockheed Super Electra|g
C5M|Lockheed Super Galaxy|a
T33|Lockheed T-33 Shooting Star|b
T33|Lockheed T-33 T-Bird|b
T33|Lockheed T-Bird|b
C130|Lockheed TC-130 Hercules|t
F104|Lockheed TF-104 Starfighter|b
P3|Lockheed TP-3 Orion|t
C130|Lockheed Tp84 Hercules|t
L101|Lockheed TriStar|a
U2|Lockheed U-2|b
P3|Lockheed UP-3 Orion|t
CONI|Lockheed VC-121 Constellation|g
C130|Lockheed VC-130 Hercules|t
L37|Lockheed Ventura|g
S3|Lockheed Viking|b
P3|Lockheed VP-3 Orion|t
CONI|Lockheed Warning Star|g
C130|Lockheed WC-130E Hercules|t
C130|Lockheed WC-130H Hercules|t
P3|Lockheed WP-3 Orion|t
CONI|Lockheed WV Warning Star|g
L10|Lockheed XR2O Electra|g
L18|Lockheed XR5O Lodestar|g
O3|Lockheed YO-3|g
LA60|Lockheed-Azcarate LASA-60 Santa Maria|g
LA60|Lockheed-Azcarate Santa Maria|g
ACAM|Lockwood Air Cam|g
SPEL|Loehle Spitfire Elite|g
LM5|Lombardi Aviastar|g
FL3|Lombardi Aviastarlet|g
ROND|Lombardi F-4 Rondone|g
FL3|Lombardi FL-3 Aviastarlet|g
LM5|Lombardi LM-5 Aviastar|g
LM7|Lombardi LM-7|g
ROND|Lombardi Rondone|g
MIMU|Long Midget Mustang|g
MIMU|Long MM-1 Midget Mustang|g
L13|Longren Centaur|g
L13|Longren L-13 Centaur|g
LP1|Lopresti Fury|g
LP1|Lopresti LP-1 Fury|g
SF25|Loravia Falke|g
SF25|Loravia SF-25 Falke|g
AS50|Lot AS-350 Ecureuil|h
AS50|Lot Ecureuil|h
LOVE|Loving-Wayne Love|g
LOVE|Loving-Wayne WR-1 Love|g
ALGR|Lsa America Allegro|g
F8|Ltv F-8 Crusader|b
LUL5|Lucas L-5|g
LUL6|Lucas L-6|g
LUL7|Lucas L-7|g
LUL8|Lucas L-8|g
W5BC|Luceair Buttercup Replica|g
W5BC|Luceair W-5 Buttercup Replica|g
SILH|Lunds Tekniske SA-60 Silhouette|g
SILH|Lunds Tekniske Silhouette|g
GRAF|Lundy Graflite|g
L11|Luscombe 11A Sedan|g
L11E|Luscombe 11E|g
L11E|Luscombe 11E Spartan 185|g
L8|Luscombe 50|g
L8|Luscombe 8|g
L8|Luscombe 8 Master|g
L8|Luscombe 8 Silvaire|g
L8|Luscombe 8 Trainer|g
L8|Luscombe Master|g
L8|Luscombe Observer|g
L11|Luscombe Sedan|g
L8|Luscombe Silvaire|g
L11E|Luscombe Spartan 185|g
L8|Luscombe T8 Observer|g
L8|Luscombe Trainer|g
L8|Luscombe-Silvaire LSA-8 Renai|g
L8|Luscombe-Silvaire Renai|g
MAJR|Luton LA-5 Major|g
MAJR|Luton Major|g
DELF|Lyavin Delfin|g
AV68|M&D Flugzeugbau AVO-68 Samburo|g
JS1J|M&D Flugzeugbau JS-MD-1 Single (jet)|b
JS2J|M&D Flugzeugbau JS-MD-2 Single (jet)|b
JS2P|M&D Flugzeugbau JS-MD-2 Single (piston)|g
JS3E|M&D Flugzeugbau JS-MD-3 Single (electric)|g
JS3J|M&D Flugzeugbau JS-MD-3 Single (jet)|b
AV68|M&D Flugzeugbau Samburo|g
JS1J|M&D Flugzeugbau Single (JS-MD-1) (jet)|b
JS2J|M&D Flugzeugbau Single (JS-MD-2) (jet)|b
JS2P|M&D Flugzeugbau Single (JS-MD-2) (piston)|g
JS3E|M&D Flugzeugbau Single (JS-MD-3) (electric)|g
JS3J|M&D Flugzeugbau Single (JS-MD-3) (jet)|b
MAME|Macair Merlin|g
LA60|Macchi AL-60|g
M308|Macchi MB-308|g
M326|Macchi MB-326|b
S21|Macdonald S-21|g
AEST|Machen Superstar|g
MSQ2|Mackey SQ-2|g
MMAX|Mad Max|h
MM14|Magni M-14 Scout|h
MM16|Magni M-16 Tandem Trainer|h
MM19|Magni M-19 Shark|h
MM21|Magni M-21|h
MM22|Magni M-22 Voyager|h
MM24|Magni M-24 Orion|h
MM24|Magni Orion|h
MM14|Magni Scout|h
MM19|Magni Shark|h
MM16|Magni Tandem Trainer|h
MM22|Magni Voyager|h
EFUS|Magnus eFusion|g
FUSI|Magnus Fusion|g
EFUS|Magnus MG-11 eFusion|g
FUSI|Magnus MG-11 Fusion|g
CB1|Makelan Hatz Classic|g
JUNR|Malmo Junior|g
MF10|Malmo MFI-10 Vipan|g
JUNR|Malmo MFI-9 Junior|g
MF10|Malmo Vipan|g
SL90|Mapo I-1|g
MG29|Mapo MiG-29|b
MG31|Mapo MiG-31|b
MG29|Mapo MiG-33|b
MGAT|Mapo MiG-AT|b
SL39|Mapo SL-39|g
MMUT|Mara Wing 1-L Malamut|g
MMUT|Mara Wing L-1 Malamut|g
MMUT|Mara Wing Malamut|g
RA14|Maranda BM-1 Loisirs|g
RA14|Maranda BM-1 Super Loisirs|g
RA17|Maranda BM-3|g
GY20|Maranda BM-4|g
BM6|Maranda BM-6 Lark|g
BM6|Maranda Lark|g
RA14|Maranda Loisirs|g
RA14|Maranda Super Loisirs|g
JAJ5|Marco|g
JAJ5|Marco J-5 Marco|g
EM10|Marganski Bielik|b
EM10|Marganski EM-10 Bielik|b
EM11|Marganski EM-11 Orka|g
EM11|Marganski Orka|g
JPM1|Marie JPM-01 Medoc|g
JPM1|Marie JPM-01 Tanagra|g
JPM1|Marie Medoc|g
JPM1|Marie Tanagra|g
MA5|Marquart Charger|g
MA5|Marquart MA-5 Charger|g
DV1|Marsden Skylark|g
G64T|Marsh G-164 Turbo Cat|t
S2T|Marsh TS-2F Turbo Tracker|t
G64T|Marsh Turbo Cat|t
SS2T|Marsh Turbo Thrush|t
S2T|Marsh Turbo Tracker|t
MARS|Martin 170 Mars|g
B26M|Martin 179 Marauder|g
WB57|Martin 272|b
M404|Martin 404|g
B26M|Martin B-26 Marauder|g
MARS|Martin JRM Mars|g
B26M|Martin Marauder|g
MARS|Martin Mars|g
WB57|Martin WB-57|b
M36J|Matra Jupiter|g
M36J|Matra M-360 Jupiter|g
M4|Maule Astro Rocket|g
M4|Maule Bee Dee|g
M7|Maule Comet|g
M4|Maule Jetasen|g
M5|Maule Lunar Rocket|g
M4|Maule M-4|g
M4|Maule M-4 Astro Rocket|g
M4|Maule M-4 Bee Dee|g
M4|Maule M-4 Jetasen|g
M4|Maule M-4 Rocket|g
M4|Maule M-4 Sport 100|g
M4|Maule M-4 Strata Rocket|g
M5|Maule M-5|g
M5|Maule M-5 Lunar Rocket|g
M5|Maule M-5 Patroller|g
M5|Maule M-5 Strata Rocket|g
M6|Maule M-6 Super Rocket|g
M7|Maule M-7-235 Orion|g
M7|Maule M-7-235 Super Rocket|g
M7|Maule M-7-260 Orion|g
M7|Maule M-7-260 Super Rocket|g
M7T|Maule M-7-420|t
M7T|Maule M-7-420 Star Craft|t
M8|Maule M-8|g
M9|Maule M-9|g
M7|Maule Millenium|g
M7|Maule MT-7-235 Super Rocket|g
M7|Maule MT-7-260 Super Rocket|g
M7T|Maule MT-7-420|t
M7|Maule MX-7-160 Sportplane|g
M7|Maule MX-7-180|g
M7|Maule MX-7-180 Millenium|g
M7|Maule MX-7-180 Sportplane|g
M7|Maule MX-7-180 Star Rocket|g
M7|Maule MX-7-235 Star Rocket|g
M7T|Maule MX-7-420 Star Craft|t
M7|Maule MXT-7-160 Comet|g
M7|Maule MXT-7-180 Comet|g
M7|Maule MXT-7-180 Star Craft|g
M7|Maule MXT-7-180 Star Rocket|g
M7T|Maule MXT-7-420|t
M7|Maule Orion|g
M5|Maule Patroller|g
M4|Maule Rocket|g
M4|Maule Sport 100|g
M7|Maule Sportplane|g
M7|Maule Star Craft (piston)|g
M7T|Maule Star Craft (turbine)|t
M7|Maule Star Rocket|g
M4|Maule Strata Rocket (M-4)|g
M5|Maule Strata Rocket (M-5)|g
M6|Maule Super Rocket (M-6)|g
M7|Maule Super Rocket (M-7/MT-7)|g
ROSE|Maupin Windrose|g
TJET|Maverick Leader|b
TJET|Maverick TJ-1500 Leader|b
TJET|Maverick TJ-1500 TwinJet|b
TJET|Maverick TwinJet|b
BROU|Max Holste Broussard|g
BROU|Max Holste MH-1521 Broussard|g
N260|Max Holste MH-260 Super Broussard|t
N260|Max Holste Super Broussard|t
S223|Mbb 223 Flamingo|g
B105|Mbb BO-105|h
B105|Mbb BO-105 Twin Jet|h
B209|Mbb BO-209 Monsun|g
S223|Mbb Flamingo|g
HF20|Mbb Hansa|b
HF20|Mbb HFB-320 Hansa|b
B105|Mbb Hkp9|h
B209|Mbb Monsun|g
TOR|Mbb Tornado|b
B105|Mbb Twin Jet|h
BK17|Mbb-Kawasaki BK-117|h
MMAC|Mccarley Mini-Mac|g
F4|Mcdonnell C-12 Phantom 2|b
F4|Mcdonnell CR-12 Phantom 2|b
A4|Mcdonnell Douglas A-4 Skyhawk|b
H64|Mcdonnell Douglas AH-64 Apache|h
H64|Mcdonnell Douglas AH-64 Longbow Apache|h
H64|Mcdonnell Douglas AH-64 Pethen|h
H500|Mcdonnell Douglas AH-6G|h
MD52|Mcdonnell Douglas AH-6J|h
F15|Mcdonnell Douglas Akef|b
H64|Mcdonnell Douglas Apache|h
F18H|Mcdonnell Douglas ATF-18 Hornet|b
HAR|Mcdonnell Douglas AV-8 Harrier|b
F15|Mcdonnell Douglas Baz|b
C17|Mcdonnell Douglas C-17 Globemaster 3|a
DC93|Mcdonnell Douglas C-9 Nightingale|b
DC93|Mcdonnell Douglas C-9 Skytrain 2|b
F18H|Mcdonnell Douglas CF-18 Hornet|b
F18H|Mcdonnell Douglas CF-188 Hornet|b
EXPL|Mcdonnell Douglas Combat Explorer|h
DC10|Mcdonnell Douglas DC-10|a
DC85|Mcdonnell Douglas DC-8-50|a
DC85|Mcdonnell Douglas DC-8-50 Jet Trader|a
DC86|Mcdonnell Douglas DC-8-60|a
DC87|Mcdonnell Douglas DC-8-70|a
DC91|Mcdonnell Douglas DC-9-10|b
DC92|Mcdonnell Douglas DC-9-20|b
DC93|Mcdonnell Douglas DC-9-30|b
DC94|Mcdonnell Douglas DC-9-40|b
DC95|Mcdonnell Douglas DC-9-50|b
H500|Mcdonnell Douglas Defender|h
F15|Mcdonnell Douglas Eagle|b
HAR|Mcdonnell Douglas EAV-8 Matador|b
F18H|Mcdonnell Douglas EF-18 Hornet|b
EXPL|Mcdonnell Douglas Enforcer|h
EXPL|Mcdonnell Douglas Explorer|h
DC10|Mcdonnell Douglas Extender|a
F15|Mcdonnell Douglas F-15 Akef|b
F15|Mcdonnell Douglas F-15 Baz|b
F15|Mcdonnell Douglas F-15 Eagle|b
F15|Mcdonnell Douglas F-15 Ra'am|b
F4|Mcdonnell Douglas F-4 Kurnass|b
F4|Mcdonnell Douglas F-4 Phantom 2|b
F18H|Mcdonnell Douglas FA-18A Hornet|b
F18H|Mcdonnell Douglas FA-18B Hornet|b
F18H|Mcdonnell Douglas FA-18C Hornet|b
F18H|Mcdonnell Douglas FA-18D Hornet|b
F18S|Mcdonnell Douglas FA-18E Super Hornet|b
F18S|Mcdonnell Douglas FA-18F Super Hornet|b
C17|Mcdonnell Douglas Globemaster 3|a
HAWK|Mcdonnell Douglas Goshawk|b
HAR|Mcdonnell Douglas Harrier|b
F18H|Mcdonnell Douglas Hornet|b
H64|Mcdonnell Douglas JAH-64 Apache|h
DC85|Mcdonnell Douglas Jet Trader|a
F18H|Mcdonnell Douglas KAF-18 Hornet|b
DC10|Mcdonnell Douglas KC-10 Extender|a
DC10|Mcdonnell Douglas KDC-10|a
F4|Mcdonnell Douglas Kurnass|b
H500|Mcdonnell Douglas Lifter|h
H64|Mcdonnell Douglas Longbow Apache|h
HAR|Mcdonnell Douglas Matador|b
DC10|Mcdonnell Douglas MD-10|a
MD11|Mcdonnell Douglas MD-11|a
H500|Mcdonnell Douglas MD-500|h
H500|Mcdonnell Douglas MD-500 Defender|h
H500|Mcdonnell Douglas MD-500 Nightfox|h
MD52|Mcdonnell Douglas MD-520N|h
H500|Mcdonnell Douglas MD-530F Lifter|h
H500|Mcdonnell Douglas MD-530MG Defender|h
H500|Mcdonnell Douglas MD-530MG Nightfox|h
MD52|Mcdonnell Douglas MD-530N|h
MD60|Mcdonnell Douglas MD-600N|h
MD81|Mcdonnell Douglas MD-81|b
MD82|Mcdonnell Douglas MD-82|b
MD83|Mcdonnell Douglas MD-83|b
MD87|Mcdonnell Douglas MD-87|b
MD88|Mcdonnell Douglas MD-88|b
MD90|Mcdonnell Douglas MD-90|b
EXPL|Mcdonnell Douglas MD-900 Combat Explorer|h
EXPL|Mcdonnell Douglas MD-900 Explorer|h
EXPL|Mcdonnell Douglas MD-902 Explorer|h
H500|Mcdonnell Douglas MH-6H|h
MD52|Mcdonnell Douglas MH-6J|h
EXPL|Mcdonnell Douglas MH-90 Enforcer|h
H500|Mcdonnell Douglas Nightfox|h
DC93|Mcdonnell Douglas Nightingale|b
A4|Mcdonnell Douglas OA-4 Skyhawk|b
H64|Mcdonnell Douglas Pethen|h
F4|Mcdonnell Douglas Phantom 2|b
F4|Mcdonnell Douglas QF-4 Phantom 2|b
F15|Mcdonnell Douglas Ra'am|b
F4|Mcdonnell Douglas RF-4 Kurnass|b
F4|Mcdonnell Douglas RF-4 Phantom 2|b
A4|Mcdonnell Douglas Skyhawk|b
DC93|Mcdonnell Douglas Skytrain 2|b
F18S|Mcdonnell Douglas Super Hornet|b
HAWK|Mcdonnell Douglas T-45 Goshawk|b
A4|Mcdonnell Douglas TA-4 Skyhawk|b
HAR|Mcdonnell Douglas TAV-8 Harrier|b
HAR|Mcdonnell Douglas TAV-8 Matador|b
DC93|Mcdonnell Douglas VC-9|b
C15|Mcdonnell Douglas YC-15|b
F4|Mcdonnell F-4 Phantom 2|b
F4|Mcdonnell Phantom 2|b
F4|Mcdonnell RF-4 Phantom 2|b
G21M|Mckinnon G-21C Goose|g
G21M|Mckinnon G-21D Goose|g
G21T|Mckinnon G-21E Turbo Goose|t
G21T|Mckinnon G-21G Turbo Goose|t
G44|Mckinnon G-44 Super Widgeon|g
G21M|Mckinnon Goose|g
G44|Mckinnon Super Widgeon|g
G21T|Mckinnon Turbo Goose|t
H500|Md Helicopters AH-6I|h
H500|Md Helicopters Defender|h
EXPL|Md Helicopters Explorer|h
H500|Md Helicopters Lifter|h
H500|Md Helicopters Nightfox|h
H500|MD-500|h
H500|MD-500 Defender|h
H500|MD-500 Nightfox|h
MD52|MD-520N|h
H500|MD-530F Lifter|h
H500|MD-530MG Defender|h
H500|MD-530MG Nightfox|h
MD60|MD-600N|h
EXPL|MD-902 Explorer|h
MD3|Mdb MD-3 Swiss Trainer|g
MD3|Mdb Swiss Trainer|g
MEAD|Mead Adventure|g
MAMB|Melbourne MA-2 Mamba|g
MAMB|Melbourne Mamba|g
M18T|Melex T-45 Turbine Dromader|t
M18T|Melex Turbine Dromader|t
SHOE|Mercury Shoestring|g
H47|Meridionali CH-47 Chinook|h
H47|Meridionali Chinook|h
MAME|Merlin|g
EZFL|Merlin E-Z Flyer|g
MEXP|Merlin Explorer|g
ME08|Messerschmitt Bf-108 Taifun|g
ME09|Messerschmitt Bf-109|g
ME62|Messerschmitt Me-262 Replica|b
ME08|Messerschmitt Taifun|g
S223|Messerschmitt-Bolkow 223 Flamingo|g
B105|Messerschmitt-Bolkow BO-105|h
B209|Messerschmitt-Bolkow BO-209 Monsun|g
S223|Messerschmitt-Bolkow Flamingo|g
B209|Messerschmitt-Bolkow Monsun|g
FL53|Meteor FL-53|g
FL54|Meteor FL-54|g
FL55|Meteor FL-55|g
TOOT|Meyer Little Toot|g
M200|Meyers 200|g
MC45|Meyers MAC-145|g
SP20|Micco SP-20|g
SP20|Micco SP-26|g
CRIO|Microleve Corsario|g
G164|Mid-Continent G-164 King Cat|g
G164|Mid-Continent King Cat|g
FGT|Midwest Aerosport Formula GT|g
HM38|Mignet HM-380|g
MG29|Mikoyan Baaz|b
MG23|Mikoyan Bahadur|b
MG44|Mikoyan MiG 1-44|b
MG15|Mikoyan MiG-15|b
MG17|Mikoyan MiG-17|b
MG19|Mikoyan MiG-19|b
MG21|Mikoyan MiG-21|b
MG23|Mikoyan MiG-23|b
MG25|Mikoyan MiG-25|b
MG23|Mikoyan MiG-27|b
MG23|Mikoyan MiG-27 Bahadur|b
MG29|Mikoyan MiG-29|b
MG29|Mikoyan MiG-29 Baaz|b
MG31|Mikoyan MiG-31|b
MG29|Mikoyan MiG-33|b
MG29|Mikoyan MiG-35|b
MGAT|Mikoyan MiG-AT|b
MI24|Mil AH-2 Sabre|h
MI24|Mil Caribe|h
MI10|Mil Mi-10|h
MI14|Mil Mi-14|h
MI8|Mil Mi-17|h
MI8|Mil Mi-171|h
MI8|Mil Mi-172|h
MI8|Mil Mi-19|h
MI2|Mil Mi-2|h
MI6|Mil Mi-22|h
MI24|Mil Mi-24|h
MI24|Mil Mi-25|h
MI26|Mil Mi-26|h
MI28|Mil Mi-28|h
MI34|Mil Mi-34|h
MI24|Mil Mi-35|h
MI24|Mil Mi-35 Caribe|h
MI38|Mil Mi-38|h
MI4|Mil Mi-4|h
MI6|Mil Mi-6|h
MI8|Mil Mi-8|h
MI8|Mil Mi-9|h
MI24|Mil Sabre|h
FALM|Miles Falcon Major|g
GEMI|Miles Gemini|g
M2HK|Miles Hawk Major|g
M2HK|Miles Hawk Speed Six|g
WHIT|Miles M-11 Whitney Straight|g
MAGI|Miles M-14 Magister|g
MONA|Miles M-17 Monarch|g
M2HK|Miles M-2 Hawk Major|g
M2HK|Miles M-2 Hawk Speed Six|g
FALM|Miles M-3 Falcon Major|g
MESS|Miles M-38 Messenger|g
GEMI|Miles M-65 Gemini|g
MAGI|Miles Magister|g
MESS|Miles Messenger|g
MONA|Miles Monarch|g
WHIT|Miles Whitney Straight|g
PA23|Miller (1) Jet Profile|g
PA30|Miller (1) Twin Comanche 200|g
WM2|Miller (2) WM-2|g
TOUR|Millicer AirTourer|g
TOUR|Millicer M-10 AirTourer|g
ANDR|Millioud Andromède|g
MIMP|Mini-Imp|g
CELR|Mirage Celerity|g
MRTN|Mirage Marathon|g
KITI|Mitchell-Procter Kittiwake|g
ZERO|Mitsubishi A6M Zero|g
MU30|Mitsubishi Diamond|b
F15|Mitsubishi Eagle|b
F1|Mitsubishi F-1|b
F15|Mitsubishi F-15 Eagle|b
F2|Mitsubishi F-2|b
F4|Mitsubishi F-4 Phantom 2|b
F86|Mitsubishi F-86 Sabre|b
S61|Mitsubishi HSS-2|h
MU2|Mitsubishi LR-1|t
MU2|Mitsubishi Marquise|t
MH20|Mitsubishi MH-2000|h
MRJ7|Mitsubishi MRJ-70|b
MRJ9|Mitsubishi MRJ-90|b
MU2|Mitsubishi MU-2|t
MU2|Mitsubishi MU-2 Marquise|t
MU2|Mitsubishi MU-2 Solitaire|t
MU30|Mitsubishi MU-300 Diamond|b
F4|Mitsubishi Phantom 2|b
F4|Mitsubishi RF-4 Phantom 2|b
RP1|Mitsubishi RP-1|h
S61|Mitsubishi S-61A|h
S61|Mitsubishi S-61B|h
H60|Mitsubishi S-70 Seahawk|h
F86|Mitsubishi Sabre|b
H60|Mitsubishi Seahawk|h
H60|Mitsubishi SH-60 Seahawk|h
MU2|Mitsubishi Solitaire|t
MT2|Mitsubishi T-2|b
H60|Mitsubishi UH-60|h
H60|Mitsubishi USH-60 Seahawk|h
YS11|Mitsubishi YS-11|t
ZERO|Mitsubishi Zero|g
MOL1|Molniya 1|g
MOSP|Mong Sport|g
APM2|Moniot APM-20 Lionceau|g
APM2|Moniot APM-21 Lion|g
APM2|Moniot Lion|g
APM2|Moniot Lionceau|g
MRAI|Monnett Monerai P|g
MONI|Monnett Moni|g
SRAI|Monnett Sonerai|g
M110|Monocoupe 110 Special|g
MC90|Monocoupe 90|g
M110|Monocoupe Special|g
MC01|Montaer MC-01|g
MOGO|Montagne Mountain Goat|g
MCOY|Montana Coyote|g
M20P|Mooney 201|g
M20P|Mooney 205|g
M20T|Mooney 231|g
M20T|Mooney 252TSE|g
ERCO|Mooney A-2 Aircoupe|g
M20T|Mooney Acclaim|g
M20T|Mooney Acclaim Type S|g
M20T|Mooney Acclaim Ultra|g
ERCO|Mooney Aircoupe|g
M20P|Mooney Allegro|g
M20P|Mooney ATS|g
M20T|Mooney Bravo|g
M10|Mooney Cadet|g
M20P|Mooney Chaparral|g
M20P|Mooney Eagle|g
M20T|Mooney Encore|g
M20P|Mooney Executive|g
M10|Mooney M-10 Cadet|g
M10R|Mooney M-10J|g
M10F|Mooney M-10T|g
MITE|Mooney M-18 Mite|g
MITE|Mooney M-18 Wee Scotsman|g
M20P|Mooney M-20|g
M20P|Mooney M-20A|g
M20P|Mooney M-20B Mark 21|g
M20P|Mooney M-20C Mark 21|g
M20P|Mooney M-20C Ranger|g
M20P|Mooney M-20D Master|g
M20P|Mooney M-20E Chaparral|g
M20P|Mooney M-20E Super 21|g
M20P|Mooney M-20F Executive|g
M20P|Mooney M-20G Statesman|g
M20P|Mooney M-20J 201|g
M20P|Mooney M-20J 205|g
M20P|Mooney M-20J Allegro|g
M20P|Mooney M-20J ATS|g
M20P|Mooney M-20J MSE|g
M20T|Mooney M-20K 231|g
M20T|Mooney M-20K 252TSE|g
M20T|Mooney M-20K Encore|g
M20P|Mooney M-20L PFM|g
M20T|Mooney M-20M Bravo|g
M20T|Mooney M-20M TLS|g
M20P|Mooney M-20R Ovation|g
M20P|Mooney M-20R Ovation 2|g
M20P|Mooney M-20R Ovation 3|g
M20P|Mooney M-20S Eagle|g
M20T|Mooney M-20TN Acclaim|g
M20T|Mooney M-20TN Acclaim Type S|g
M20P|Mooney M-20U Ovation Ultra|g
M20T|Mooney M-20V Acclaim Ultra|g
M22|Mooney M-22|g
M22|Mooney M-22 Mustang|g
M20P|Mooney Mark 21|g
M20P|Mooney Master|g
MITE|Mooney Mite|g
M20P|Mooney MSE|g
M22|Mooney Mustang|g
M20P|Mooney Ovation|g
M20P|Mooney Ovation 2|g
M20P|Mooney Ovation 3|g
M20P|Mooney Ovation Ultra|g
M20P|Mooney PFM|g
M20P|Mooney Ranger|g
M20P|Mooney Statesman|g
M20P|Mooney Super 21|g
M20T|Mooney TLS|g
MITE|Mooney Wee Scotsman|g
MSAI|Morane-Saulnier AI|g
MS73|Morane-Saulnier Alcyon|g
F156|Morane-Saulnier Criquet|g
MSAI|Morane-Saulnier MoS-27|g
MSAI|Morane-Saulnier MoS-29|g
MSAI|Morane-Saulnier MoS-30|g
MS23|Morane-Saulnier MS-230|g
MS31|Morane-Saulnier MS-315|g
MS31|Morane-Saulnier MS-317|g
F156|Morane-Saulnier MS-500 Criquet|g
F156|Morane-Saulnier MS-501 Criquet|g
F156|Morane-Saulnier MS-502 Criquet|g
F156|Morane-Saulnier MS-504 Criquet|g
F156|Morane-Saulnier MS-505 Criquet|g
F156|Morane-Saulnier MS-506 Criquet|g
MS73|Morane-Saulnier MS-733 Alcyon|g
MS76|Morane-Saulnier MS-760 Paris|b
RALL|Morane-Saulnier MS-880 Rallye Club|g
RALL|Morane-Saulnier MS-881 Rallye 105|g
RALL|Morane-Saulnier MS-882 Rallye Club|g
RALL|Morane-Saulnier MS-885 Super Rallye|g
RALL|Morane-Saulnier MS-886 Super Rallye|g
RALL|Morane-Saulnier MS-890 Rallye Commodore|g
RALL|Morane-Saulnier MS-892 Rallye Commodore|g
RALL|Morane-Saulnier MS-893 Rallye Commodore|g
MS76|Morane-Saulnier Paris|b
RALL|Morane-Saulnier Rallye 105|g
RALL|Morane-Saulnier Rallye Club|g
RALL|Morane-Saulnier Rallye Commodore|g
RALL|Morane-Saulnier Super Rallye|g
Z37T|Moravan Agro Turbo|t
Z26|Moravan Akrobat|g
Z26|Moravan Bohatyr|g
Z37P|Moravan Cmelák|g
Z26|Moravan Condor|g
Z42|Moravan Firnas 142|g
Z22|Moravan Junak|g
SM92|Moravan Rhino|g
Z43|Moravan Safir 43|g
Z26|Moravan Skydevil|g
Z37P|Moravan Sparka|g
Z26|Moravan Trener|g
Z26|Moravan Trener 2|g
Z26|Moravan Trener 6|g
Z26|Moravan Trener Master|g
Z26|Moravan Universal|g
Z37T|Moravan Z-137 Agro Turbo|t
Z37P|Moravan Z-237 Cmelák|g
Z37P|Moravan Z-37 Cmelák|g
Z37P|Moravan Z-37 Sparka|g
Z37P|Moravan Z-37A Cmelák|g
Z37P|Moravan Z-37C Cmelák|g
Z37T|Moravan Z-37T Agro Turbo|t
Z26|Moravan Zlin C-5 Trener|g
Z26|Moravan Zlin Z-126 Trener 2|g
Z42|Moravan Zlin Z-142|g
Z43|Moravan Zlin Z-143|g
Z22|Moravan Zlin Z-22 Junak|g
Z26|Moravan Zlin Z-226 Akrobat|g
Z26|Moravan Zlin Z-226 Bohatyr|g
Z26|Moravan Zlin Z-226 Trener 6|g
Z42|Moravan Zlin Z-242|g
Z26|Moravan Zlin Z-26 Trener|g
Z26|Moravan Zlin Z-326 Akrobat|g
Z26|Moravan Zlin Z-326 Trener Master|g
SM92|Moravan Zlin Z-400 Rhino|g
Z42|Moravan Zlin Z-42|g
Z43|Moravan Zlin Z-43|g
Z50|Moravan Zlin Z-50|g
Z26|Moravan Zlin Z-526 Akrobat|g
Z26|Moravan Zlin Z-526 Condor|g
Z26|Moravan Zlin Z-526 Skydevil|g
Z26|Moravan Zlin Z-526 Trener Master|g
Z26|Moravan Zlin Z-626|g
Z26|Moravan Zlin Z-726 Universal|g
MOR2|Morrisey 2150|g
OM1|Morrisey Bravo|g
OM1|Morrisey OM-1 Bravo|g
PROW|Morse 364 Prowler|g
PROW|Morse Prowler|g
ESQL|Moura Esqualo|g
F156|Mraz Cap|g
F156|Mraz K-65 Cap|g
SOKL|Mraz M-1 Sokol|g
SOKL|Mraz Sokol|g
V221|Msw Votec 221|g
V252|Msw Votec 252|g
V322|Msw Votec 322|g
V351|Msw Votec 351|g
V452|Msw Votec 452|t
CP10|Mudry CAP-10|g
CP20|Mudry CAP-20|g
CP21|Mudry CAP-21|g
CP23|Mudry CAP-230|g
CP23|Mudry CAP-231|g
CP23|Mudry CAP-232|g
D140|Mudry D-140 Mousquetaire|g
D140|Mudry Mousquetaire|g
RBEL|Murphy Elite|g
MR35|Murphy Moose|g
RCAL|Murphy Radical|g
RBEL|Murphy Rebel|g
RBEL|Murphy Rebel Elite|g
RENE|Murphy Renegade|g
MR25|Murphy SR-2500 Super Rebel|g
MR35|Murphy SR-3500 Moose|g
MR35|Murphy SR-3500 Super Rebel|g
MR3T|Murphy SR-3500 T-Moose|t
MR25|Murphy Super Rebel (SR-2500)|g
MR35|Murphy Super Rebel (SR-3500)|g
MR3T|Murphy T-Moose|t
YUKN|Murphy Yukon|g
MA1|Murrayair MA-1 Paymaster|g
MA1|Murrayair Paymaster|g
MUS2|Mustang 2|g
MUS2|Mustang M-2 Mustang 2|g
MIMU|Mustang Midget Mustang|g
MIMU|Mustang MM-1 Midget Mustang|g
MVN1|Mven 1 Fermer|g
MVN1|Mven 2 Fermer|g
MVN1|Mven Fermer|g
MVN1|Mven MV-500|g
MVN1|Mven T-500|g
MX2|MX-2|g
MX2|Mxr MX-2|g
MXS|Mxr MXS|g
MXS|MXS|g
MYA4|Myasishchev 3M|a
M203|Myasishchev Barsuk|g
M101|Myasishchev Expedition|t
M55|Myasishchev Geophysica|b
M101|Myasishchev Gzhel|t
M101|Myasishchev M-101 Expedition|t
M101|Myasishchev M-101 Gzhel|t
M101|Myasishchev M-101 Sokol|t
M17|Myasishchev M-17 Stratosfera|b
M203|Myasishchev M-203 Barsuk|g
MYA4|Myasishchev M-4|a
M55|Myasishchev M-55 Geophysica|b
M101|Myasishchev Sokol|t
M17|Myasishchev Stratosfera|b
MY13|Mylius Mistral|g
MY12|Mylius MY-102 Tornado|g
MY13|Mylius MY-103 Mistral|g
MY12|Mylius Tornado|g
MS1|Mysky MS-1|g
KL07|Nabern Kl-107|g
FT30|Nai FT-300|g
NAL2|Nal Hansa|g
NM5|Nal NM-5|g
NAL2|NALLA-2 Hansa|g
YS11|Namc YS-11|t
Q5|Nanchang A-5|b
YK18|Nanchang CJ-5|g
CJ6|Nanchang CJ-6|g
MG19|Nanchang F-6|b
MG19|Nanchang J-6|b
K8|Nanchang JL-8 Karakorum|b
K8|Nanchang K-8 Karakorum|b
K8|Nanchang Karakorum|b
N5|Nanchang N-5|g
CJ6|Nanchang PT-6|g
Q5|Nanchang Q-5|b
AN2|Nanchang Y-5|g
AC5A|Nanjing AC-500 Aircar|g
AC5A|Nanjing Aircar|g
AD20|Nanjing University AD-200|g
FT30|Nanjing University FT-300|g
FN33|Nardi FN-333 Riviera|g
H269|Nardi NH-300|h
FN33|Nardi Riviera|g
PTRL|Nash Petrel|g
CASS|National Aeronautics Cassutt 3M|g
LYSA|National Steel Lysander|g
N3N|Naval Aircraft Factory N3N|g
RANG|Navion Rangemaster|g
ND1T|Ndn Turbo Firecracker|t
ND1T|NDN-1T Turbo Firecracker|t
LNC2|Neico Lancair 200|g
LNC2|Neico Lancair 235|g
LNC2|Neico Lancair 320|g
LNC2|Neico Lancair 360|g
LNC4|Neico Lancair 4|g
PAUL|Neiva 56 Paulistinha|g
E120|Neiva Brasilia|t
RGNT|Neiva C-42 Regente|g
PAT4|Neiva Caraja|t
P28B|Neiva Carioca|g
P28A|Neiva Carioquinha|g
P28R|Neiva Corisco|g
P28T|Neiva Corisco 2|g
P28U|Neiva Corisco 2 Turbo|g
E120|Neiva EMB-120 Brasilia|t
IPAN|Neiva EMB-201 Ipanema|g
IPAN|Neiva EMB-202 Ipanema|g
P28B|Neiva EMB-710 Carioca|g
P28R|Neiva EMB-711B Corisco|g
P28R|Neiva EMB-711C Corisco|g
P28U|Neiva EMB-711ST Corisco 2 Turbo|g
P28T|Neiva EMB-711T Corisco 2|g
P28A|Neiva EMB-712 Carioquinha|g
P28A|Neiva EMB-712 Tupi|g
PA32|Neiva EMB-720 Minuano|g
P32R|Neiva EMB-721 Sertanejo|g
PA34|Neiva EMB-810 Seneca|g
PA31|Neiva EMB-820 Navajo|g
IPAN|Neiva G-19 Ipanema|g
IPAN|Neiva Ipanema|g
RGNT|Neiva L-42 Regente|g
PAUL|Neiva L-6 Paulistinha|g
PA32|Neiva Minuano|g
RGNT|Neiva N-591 Regente|g
RGNT|Neiva N-592 Regente|g
UNIV|Neiva N-621 Universal|g
UNIV|Neiva N-622 Universal|g
PA31|Neiva Navajo|g
PAT4|Neiva NE-821 Caraja|t
PAUL|Neiva Paulistinha|g
RGNT|Neiva Regente|g
PA34|Neiva Seneca|g
P32R|Neiva Sertanejo|g
UNIV|Neiva T-25 Universal|g
P28A|Neiva Tupi|g
UNIV|Neiva Universal|g
NXT|Nemesis NXT|g
COUG|Nesmith Cougar|g
RARO|New Century Radial Rocket|g
GLAS|New Glasair Glasair|g
GLST|New Glastar GlaStar|g
GLSP|New Glastar Sportsman 2+2|g
NHCO|New Horizons 01 Colibri|g
NHCO|New Horizons Colibri|g
SP20|New Meyers SP-20|g
D25|New Standard D-25|g
CRES|New Zealand Cresco|t
FU24|New Zealand Fletcher FU-24|g
MD3R|Next Aircraft MD-3 Rider|g
MD3R|Next Aircraft Rider|g
BE4W|Nextant 400XT Beechjet|b
BE4W|Nextant Beechjet (400XT)|b
BE4W|Nextant Hawker 400XT|b
NH90|Nhi Caïman|h
NH90|Nhi Hkp 14|h
NH90|Nhi MRH-90|h
NH90|Nhi NH-90|h
NH90|Nhi NH-90 Caïman|h
HN70|Nicollier HN-700 Menestrel 2|g
HN70|Nicollier Menestrel 2|g
NI28|Nieuport 28 Replica|g
NIPR|Nipper|g
NIPR|Nipper T-66 Nipper|g
AV68|Nitsche AVO-68 Samburo|g
AV68|Nitsche Samburo|g
CHCS|Noin Choucas|g
T6|Noorduyn AT-16 Harvard|g
NORS|Noorduyn C-64 Norseman|g
T6|Noorduyn Harvard|g
NORS|Noorduyn JA Norseman|g
NORS|Noorduyn Norseman|g
NORS|Noorduyn UC-64 Norseman|g
ME08|Nord 1000|g
ME08|Nord 1001 Pingouin 1|g
ME08|Nord 1002 Pingouin 2|g
N110|Nord 1100 Noralpha|g
N110|Nord 1101 Ramier 1|g
N110|Nord 1102 Ramier 2|g
N120|Nord 1200 Norecrin|g
N120|Nord 1201 Norecrin|g
N120|Nord 1202 Norecrin|g
N120|Nord 1203 Norecrin|g
N120|Nord 1204 Norecrin|g
NORA|Nord 2501 Noratlas|g
N260|Nord 260 Super Broussard|t
N262|Nord 262|t
N262|Nord 262 Frégate|t
N320|Nord 3202|g
N340|Nord 3400|g
N262|Nord Frégate|t
N262|Nord Mohawk 298|t
NC85|Nord NC-854|g
NC85|Nord NC-858|g
N110|Nord Noralpha|g
NORA|Nord Noratlas|g
N120|Nord Norecrin|g
ME08|Nord Pingouin|g
N110|Nord Ramier|g
N260|Nord Super Broussard|t
SV4|Nord SV-4|g
NORA|Nordflug 2501 Noratlas|g
NORA|Nordflug Noratlas|g
OMSD|Nordic Omsider|g
KTOO|Norman J-6 Karatoo|g
KTOO|Norman Karatoo|g
MNEX|Norman Mini Explorer|g
NDIC|Norman Nordic 2|g
NDIC|Norman Nordic 5|g
NDIC|Norman Nordic 6|g
NDIC|Norman Nordic 7|g
MNEX|Norman Nordic 8 Mini Explorer|g
NDAC|Normand Dube Aerocruiser|g
NDAT|Normand Dube Aerocruiser Turbo 450|g
P51|North American A-36 Mustang|g
T28|North American AT-28 Trojan|g
T6|North American AT-6 Texan|g
B25|North American B-25 Mitchell|g
T6|North American BC-1|g
V10|North American Bronco|t
YALE|North American BT-14 Yale|g
YALE|North American BT-9 Yale|g
T2|North American Buckeye|b
SBR1|North American CT-39 Sabreliner|b
SSAB|North American F-100 Super Sabre|b
P51|North American F-51 Mustang|g
P82|North American F-82 Twin Mustang|g
F86|North American F-86 Sabre|b
T6|North American Harvard|g
NAVI|North American L-17 Navion|g
B25|North American Mitchell|g
P51|North American Mustang|g
NAVI|North American NA-145 Navion|g
NAVI|North American NA-154 Navion|g
SBR1|North American NA-265 Sabreliner 40|b
SBR1|North American NA-265 Sabreliner 50|b
SBR1|North American NA-265 Sabreliner 60|b
NAVI|North American Navion|g
YALE|North American NJ Yale|g
SBR1|North American NT-39 Sabreliner|b
V10|North American OV-10 Bronco|t
P51|North American P-51 Mustang|g
P82|North American P-82 Twin Mustang|g
B25|North American PBJ Mitchell|g
VO10|North American Rockwell 100 Commander 100|g
VO10|North American Rockwell 100 Darter Commander|g
LARK|North American Rockwell 100 Lark Commander|g
AC11|North American Rockwell 112 Commander 112|g
M200|North American Rockwell 200 Commander 200|g
AC50|North American Rockwell 500 Commander 500|g
AC50|North American Rockwell 500 Shrike Commander|g
AC6L|North American Rockwell 680FL Courser Commander|g
AC6L|North American Rockwell 680FL Grand Commander|g
AC80|North American Rockwell 680V Turbo Commander|t
AC80|North American Rockwell 680W Turbo 2 Commander|t
AC80|North American Rockwell 681 Hawk Commander|t
AC6L|North American Rockwell 685 Commander 685|g
AC90|North American Rockwell 690 Turbo Commander 690|t
A9|North American Rockwell A-9 Quail Commander|g
A9|North American Rockwell A-9 Sparrow Commander|g
SS2P|North American Rockwell Ag Commander|g
CLB1|North American Rockwell B-1 Snipe Commander|g
V10|North American Rockwell Bronco|t
T2|North American Rockwell Buckeye|b
VO10|North American Rockwell Commander 100|g
AC11|North American Rockwell Commander 112|g
M200|North American Rockwell Commander 200|g
AC50|North American Rockwell Commander 500|g
AC6L|North American Rockwell Commander 685|g
AC6L|North American Rockwell Courser Commander|g
SBR1|North American Rockwell CT-39 Sabreliner|b
VO10|North American Rockwell Darter Commander|g
AC6L|North American Rockwell Grand Commander|g
AC80|North American Rockwell Hawk Commander|t
LARK|North American Rockwell Lark Commander|g
SBR2|North American Rockwell NA-265 Sabre 75|b
SBR1|North American Rockwell NA-265 Sabreliner 40|b
SBR1|North American Rockwell NA-265 Sabreliner 60|b
V10|North American Rockwell OV-10 Bronco|t
A9|North American Rockwell Quail Commander|g
SS2P|North American Rockwell S-2 Ag Commander|g
SS2P|North American Rockwell S-2 Thrush Commander|g
SBR1|North American Rockwell Sabre 40|b
SBR1|North American Rockwell Sabre 60|b
SBR2|North American Rockwell Sabre 75|b
SBR1|North American Rockwell Sabreliner|b
AC50|North American Rockwell Shrike Commander|g
CLB1|North American Rockwell Snipe Commander|g
A9|North American Rockwell Sparrow Commander|g
T2|North American Rockwell T-2 Buckeye|b
SBR1|North American Rockwell T-39 Sabreliner|b
SS2P|North American Rockwell Thrush Commander|g
SBR1|North American Rockwell Tp86 Sabreliner|b
AC80|North American Rockwell Turbo 2 Commander|t
AC80|North American Rockwell Turbo Commander (680)|t
AC90|North American Rockwell Turbo Commander 690|t
F86|North American Sabre|b
SBR1|North American Sabreliner|b
T6|North American SNJ Texan|g
SSAB|North American Super Sabre|b
T2|North American T-2 Buckeye|b
T28|North American T-28 Trojan|g
SBR1|North American T-39 Sabreliner|b
T6|North American T-6 Harvard|g
T6|North American T-6 Texan|g
B25|North American TB-25 Mitchell|g
T6|North American Texan|g
SBR1|North American Tp86 Sabreliner|b
T28|North American Trojan|g
P82|North American Twin Mustang|g
NAVI|North American U-18 Navion|g
YALE|North American Yale|g
B14A|Northern 14 Cruisemaster|g
B14A|Northern Cruisemaster|g
T38|Northrop AT-38 Talon|b
F5|Northrop Azarakhsh|b
B2|Northrop B-2 Spirit|a
P61|Northrop Black Widow|g
C125|Northrop C-125 Raider|g
F5|Northrop F-5 Azarakhsh|b
F5|Northrop F-5 Freedom Fighter|b
F5|Northrop F-5 Tiger 2|b
F5|Northrop Freedom Fighter|b
B2|Northrop Grumman B-2 Spirit|a
E2|Northrop Grumman E-2 Hawkeye|t
B703|Northrop Grumman E-8 J-Stars|a
Q4|Northrop Grumman EQ-4 Global Hawk|b
Q4|Northrop Grumman EuroHawk|b
FRBD|Northrop Grumman Firebird|g
Q4|Northrop Grumman Global Hawk|b
FRBD|Northrop Grumman H-03 Firebird|g
E2|Northrop Grumman Hawkeye|t
B703|Northrop Grumman J-Stars|a
Q4|Northrop Grumman MQ-4 Triton|b
FRBD|Northrop Grumman R-03 Firebird|g
Q4|Northrop Grumman RQ-4 EuroHawk|b
Q4|Northrop Grumman RQ-4 Global Hawk|b
B2|Northrop Grumman Spirit|a
E2|Northrop Grumman TE-2 Hawkeye|t
Q4|Northrop Grumman Triton|b
X47B|Northrop Grumman X-47B|b
F5|Northrop N-156C Freedom Fighter|b
F5|Northrop N-156F Freedom Fighter|b
T38|Northrop N-156T Talon|b
P61|Northrop P-61 Black Widow|g
C125|Northrop Raider|g
F5|Northrop RF-5 Freedom Fighter|b
F5|Northrop RF-5 Tigereye|b
B2|Northrop Spirit|a
T38|Northrop T-38 Talon|b
T38|Northrop Talon|b
F5|Northrop Tiger 2|b
F5|Northrop Tigereye|b
B60T|Northwest Turbine 60 Royal Turbine Duke|t
B60T|Northwest Turbine Royal Turbine Duke|t
N3|Nostalgair Citabriette|g
N3|Nostalgair N-3 Citabriette|g
N3|Nostalgair N-3 Super Pup|g
N3|Nostalgair Super Pup|g
C212|Nurtanio Aviocar|t
CN35|Nurtanio CN-235|t
AS32|Nurtanio NAS-332 Super Puma|h
B105|Nurtanio NBO-105|h
C212|Nurtanio NC-212 Aviocar|t
PUMA|Nurtanio NSA-330 Puma|h
PUMA|Nurtanio Puma|h
AS32|Nurtanio Super Puma|h
C212|Nusantara Aviocar|t
CN35|Nusantara CN-235|t
N250|Nusantara N-250|t
AS32|Nusantara NAS-332 Super Puma|h
B407|Nusantara NBell-407|h
B412|Nusantara NBell-412|h
BK17|Nusantara NBK-117|h
B105|Nusantara NBO-105|h
C212|Nusantara NC-212 Aviocar|t
AS32|Nusantara Super Puma|h
VTUR|Nuventure Venture|g
NT10|Nuwaco T-10|g
OMAG|O'Neill Magnum|g
L37|Oakland Centaurus|g
JB15|Oberlerchner JOB-15|g
PICO|Odessa Delfin|g
PICO|Odessa Y-1 Delfin|g
DHC1|Ogma Chipmunk|g
D5|Ogma D-5|g
DH82|Ogma DH-82 Tiger Moth|g
DHC1|Ogma DHC-1 Chipmunk|g
TB30|Ogma Epsilon|g
TB30|Ogma TB-30 Epsilon|g
DH82|Ogma Tiger Moth|g
BLKS|Oldfield Baby Lakes|g
BLKS|Oldfield Buddy Baby Lakes|g
BLKS|Oldfield Super Baby Lakes|g
OUDE|Olympic Ultralights Desert Eagle 2|g
SKYC|Oma Sud Skycar|g
OMLA|Omac Laser 300|t
SYMP|Omf Symphony|g
SYMP|OMF-100 Symphony|g
C04T|Omni 404 Turbo Titan|t
C04T|Omni Turbo Titan|t
QEST|Omni-Weld Questor|g
B26|On Mark Marketeer|g
B26|On Mark Marksman|g
ONE|One|g
OPCA|Optica|g
OPCA|Optica OA-7 Optica|g
ACPL|Option Air Acapella|g
OR10|Orion 10|g
OR12|Orion SK-12|g
L60|Orlican Brigadyr|g
L60|Orlican K-60 Brigadyr|g
L40|Orlican L-40 Meta Sokol|g
L60|Orlican L-60 Brigadyr|g
L40|Orlican Meta Sokol|g
A900|Oskbes-Mai Acrobat|g
A910|Oskbes-Mai Interfly|g
A223|Oskbes-Mai Kityonok|g
A205|Oskbes-Mai MAI-205|h
A223|Oskbes-Mai MAI-223 Kityonok|g
A411|Oskbes-Mai MAI-411|g
A890|Oskbes-Mai MAI-890|g
A900|Oskbes-Mai MAI-900 Acrobat|g
A910|Oskbes-Mai MAI-910 Interfly|g
A910|Oskbes-Mai MAI-960 Interfly|g
GP3|Osprey 2|g
GP3|Osprey GP-3 Osprey 2|g
GP4|Osprey GP-4|g
HYPR|P&M Aviation HypR|g
PULR|P&M Aviation PulsR|g
L18|Pacaero Learstar|g
T28|Pacaero Nomad|g
T28|Pacaero T-28 Nomad|g
FOX|Paci Skyfox|g
P750|Pacific Aerospace 750XL|t
CT4|Pacific Aerospace Airtrainer|g
CT4|Pacific Aerospace Akala|g
CRES|Pacific Aerospace Cresco|t
CT4|Pacific Aerospace CT-4 Airtrainer|g
CT4|Pacific Aerospace CT-4 Akala|g
FBA2|Pacific Aerospace Expedition E350|g
FBA2|Pacific Aerospace FBA-2 Expedition E350|g
FU24|Pacific Aerospace Fletcher FU-24|g
P750|Pacific Aerospace P-750 XStol|t
P750|Pacific Aerospace XStol|t
T28|Pacific Airmotive Nomad|g
T28|Pacific Airmotive T-28 Nomad|g
TRWN|Pacific Airmotive Tradewind|g
BN2P|Padc BN-2A Islander|g
BN2P|Padc BN-2B Islander|g
B105|Padc BO-105|h
BN2P|Padc Islander|g
LNC4|Padc Lancair 4|g
LNCE|Padc Lancair ES|g
S211|Padc S-211|b
F26T|Padc SF-260T|t
LNC2|Pai Lancair 320|g
LNC4|Pai Lancair 4|g
LNCE|Pai Lancair ES|g
FLCO|Pakistan Falco|g
FC1|Pakistan JF-17 Thunder|b
MF17|Pakistan Mushshak|g
MF17|Pakistan Shahbaz|g
MF17|Pakistan Super Mushshak|g
FC1|Pakistan Thunder|b
TOR|Panavia Tornado|b
B06|Panha 2061|h
SUCO|Panha 2091|h
UH1|Panha Shabaviz 2-75|h
ST30|Panzl S-330|g
TMUS|Papa 51 Thunder Mustang|g
PAR1|Paradise P-1|g
PAR1|Paradise P-2|g
PAR4|Paradise P-4|g
CABN|Paramount Cabinaire|g
SABA|Paravar Pars Saba|g
TTWO|Parker Teenie Two|g
ELF|Parnall Elf|g
DART|Parrish Dart|g
S45|Partenair Mystere|g
S45|Partenair S-45 Mystere|g
P68T|Partenavia AP-68TP-300 Spartacus|t
VTOR|Partenavia AP-68TP-600 Viator|t
OSCR|Partenavia Charlie|g
P57|Partenavia Fachiro 2|g
P68|Partenavia Observer|g
OSCR|Partenavia Oscar|g
P57|Partenavia P-57 Fachiro 2|g
OSCR|Partenavia P-64 Oscar|g
OSCR|Partenavia P-66 Charlie|g
OSCR|Partenavia P-66 Oscar|g
P68|Partenavia P-68|g
P68|Partenavia P-68 Observer|g
P68|Partenavia P-68 Victor|g
P68T|Partenavia Spartacus|t
VTOR|Partenavia Viator|t
P68|Partenavia Victor|g
ROND|Pasotti F-7 Rondone 2|g
ROND|Pasotti Rondone 2|g
F18H|Patria FA-18 Hornet|b
NH90|Patria Hkp 14|h
F18H|Patria Hornet|b
NH90|Patria NH-90|h
PAUL|Paulista CAP-4 Paulistinha|g
PAUL|Paulista Paulistinha|g
CHIF|Pawnee Chief|h
VIPR|Paxman'S Viper|g
KNTW|Payne Knight Twister|g
KNTW|Payne Sunday Knight Twister|g
PL1|Pazmany Laminar|g
PL1|Pazmany PL-1 Laminar|g
PL2|Pazmany PL-2|g
PL4|Pazmany PL-4|g
PL9|Pazmany PL-9 Stork|g
PL9|Pazmany Stork|g
ASO4|Pcv Asso 4 Whisky|g
PEGZ|Pegase Aero Pegazair|g
TARR|Pelegrin Tarragon|g
BILO|Pena Bilouis|g
CPNA|Pena Capena|g
DAHU|Pena Dahu|g
DIES|Pennec-Lucas Dieselis|g
VGUL|Percival K-1 Vega Gull|g
VGUL|Percival P-10 Vega Gull|g
PROC|Percival P-28 Proctor|g
PROC|Percival P-30 Proctor|g
PROC|Percival P-31 Proctor|g
PROC|Percival P-34 Proctor|g
PREN|Percival P-40 Prentice|g
PROC|Percival P-44 Proctor|g
PPRO|Percival P-56 Provost|g
PRCE|Percival P-57 Sea Prince|g
PEMB|Percival P-66 Pembroke|g
PEMB|Percival Pembroke|g
PREN|Percival Prentice|g
PROC|Percival Proctor|g
PPRO|Percival Provost|g
PRCE|Percival Sea Prince|g
VGUL|Percival Vega Gull|g
BD10|Peregrine Falcon|b
BD10|Peregrine PJ-2 Falcon|b
BD10|Peregrine PJ-3 Falcon|b
GP3|Pereira GP-3 Osprey 2|g
GP4|Pereira GP-4|g
GP3|Pereira Osprey 2|g
LEGD|Performance Legend|g
TLEG|Performance Turbine Legend|t
C182|Peterson 230|g
C182|Peterson 260|g
C182|Peterson 460|g
C182|Peterson Katmai|g
EBOY|Petrolini El Boyero|g
EBOY|Petrolini IAe-20 El Boyero|g
PHIX|Phenix|h
FALM|Phillips & Powis Falcon Major|g
M2HK|Phillips & Powis Hawk Major|g
M2HK|Phillips & Powis Hawk Speed Six|g
WHIT|Phillips & Powis M-11 Whitney Straight|g
MAGI|Phillips & Powis M-14 Magister|g
M2HK|Phillips & Powis M-2 Hawk Major|g
M2HK|Phillips & Powis M-2 Hawk Speed Six|g
FALM|Phillips & Powis M-3 Falcon Major|g
MAGI|Phillips & Powis Magister|g
WHIT|Phillips & Powis Whitney Straight|g
ST1|Phillips Speedtwin|g
ST1|Phillips ST-1 Speedtwin|g
U15|Phoenix|g
MAJR|Phoenix (1) LA-5 Major|g
MAJR|Phoenix (1) Major|g
MVRK|Phoenix (2) Maverick|g
U15|Phoenix Air U-15 Phoenix|g
KSTK|Phoenix-Aviacor Kasatik|g
KSTK|Phoenix-Aviacor M-12 Kasatik|g
P66P|Piaggio Albatross|g
P180|Piaggio Avanti|t
P1HH|Piaggio Hammerhead|t
P136|Piaggio P-136|g
P148|Piaggio P-148|g
P149|Piaggio P-149|g
P66P|Piaggio P-166|g
P66P|Piaggio P-166A|g
P66P|Piaggio P-166B Portofino|g
P66P|Piaggio P-166C|g
P66P|Piaggio P-166DL2|g
P66T|Piaggio P-166DL3|t
P66T|Piaggio P-166DP1|t
P66P|Piaggio P-166M|g
P66P|Piaggio P-166S Albatross|g
P180|Piaggio P-180 Avanti|t
P1HH|Piaggio P-1HH Hammerhead|t
P66P|Piaggio Portofino|g
X49|Piasecki SpeedHawk|h
X49|Piasecki X-49 SpeedHawk|h
CP75|Piel Béryl|g
CP13|Piel CP-1310 Super Emeraude|g
CP13|Piel CP-1315 Super Emeraude|g
SAPH|Piel CP-1320 Saphir|g
CP13|Piel CP-1330 Super Emeraude|g
CP30|Piel CP-30 Emeraude|g
CP30|Piel CP-301 Emeraude|g
CP30|Piel CP-302 Emeraude|g
CP30|Piel CP-304 Emeraude|g
CP30|Piel CP-305 Emeraude|g
CP30|Piel CP-309 Emeraude|g
CP30|Piel CP-311 Emeraude|g
CP30|Piel CP-315 Emeraude|g
CP30|Piel CP-316 Emeraude|g
CP30|Piel CP-319 Emeraude|g
CP32|Piel CP-320 Super Emeraude|g
CP32|Piel CP-325 Super Emeraude|g
CP32|Piel CP-328 Super Emeraude|g
CP60|Piel CP-60 Diamant|g
CP60|Piel CP-601 Diamant|g
CP60|Piel CP-604 Super Diamant|g
CP60|Piel CP-605 Super Diamant|g
CP60|Piel CP-607 Super Diamant|g
CP60|Piel CP-615 Super Diamant|g
CP75|Piel CP-70 Béryl|g
CP75|Piel CP-701 Béryl|g
CP75|Piel CP-750 Béryl|g
CP75|Piel CP-751 Béryl|g
CP75|Piel CP-760 Béryl|g
CP80|Piel CP-80 Zéphir|g
CP80|Piel CP-801 Zéphir|g
CP80|Piel CP-802 Zéphir|g
CP90|Piel CP-90 Pinocchio 2|g
CP60|Piel Diamant|g
CP30|Piel Emeraude|g
CP90|Piel Pinocchio 2|g
SAPH|Piel Saphir|g
CP60|Piel Super Diamant|g
CP13|Piel Super Emeraude (CP-1310/1315/1330)|g
CP32|Piel Super Emeraude (CP-320/325/328)|g
CP80|Piel Zéphir|g
PARL|Pietenpol Aerial|g
CAMP|Pietenpol Aircamper|g
CAMP|Pietenpol B-4 Aircamper|g
PK15|Pik Hinu|g
PK19|Pik Muhinu|g
PK23|Pik Suhinu|g
PK21|Pik Super Sytky|g
PK18|Pik Sytky|g
PK23|Pik Towmaster|g
PK11|Pik Tumppu|g
PK25|Pik Varttimarkka|g
PK11|PIK-11 Tumppu|g
PK15|PIK-15 Hinu|g
PK18|PIK-18 Sytky|g
PK19|PIK-19 Muhinu|g
PK20|PIK-20E|g
PK21|PIK-21 Super Sytky|g
PK23|PIK-23 Suhinu|g
PK23|PIK-23 Towmaster|g
PK25|PIK-25 Varttimarkka|g
PC7|Pilatus Astra|t
PC7|Pilatus AT-92 Turbo Trainer|t
BN2P|Pilatus Britten-Norman BN-2A Islander|g
TRIS|Pilatus Britten-Norman BN-2A Mk3 Trislander|g
BN2P|Pilatus Britten-Norman BN-2B Islander|g
BN2T|Pilatus Britten-Norman BN-2T Defender 4000|t
BN2T|Pilatus Britten-Norman BN-2T Turbine Islander|t
BN2T|Pilatus Britten-Norman Defender 4000|t
BN2P|Pilatus Britten-Norman Islander|g
TRIS|Pilatus Britten-Norman Trislander|g
BN2T|Pilatus Britten-Norman Turbine Islander|t
PC6T|Pilatus Chiricahua|t
PC12|Pilatus Eagle|t
PC9|Pilatus Hudournik|t
PP2|Pilatus P-2|g
PP3|Pilatus P-3|g
PC12|Pilatus PC-12|t
PC12|Pilatus PC-12 Eagle|t
PC12|Pilatus PC-12 Spectre|t
PC21|Pilatus PC-21|t
PC24|Pilatus PC-24|b
PC6P|Pilatus PC-6 Porter|g
PC6T|Pilatus PC-6A Turbo-Porter|t
PC6T|Pilatus PC-6B Turbo-Porter|t
PC6T|Pilatus PC-6C Turbo-Porter|t
PC7|Pilatus PC-7 Astra|t
PC7|Pilatus PC-7 Turbo Trainer|t
PC9|Pilatus PC-9|t
PC9|Pilatus PC-9 Hudournik|t
PC6P|Pilatus Porter|g
PC12|Pilatus Spectre|t
PC7|Pilatus Turbo Trainer|t
PC6T|Pilatus Turbo-Porter|t
PC12|Pilatus U-28|t
PC6T|Pilatus UV-20 Chiricahua|t
S108|Piper 108 Station Wagon|g
S108|Piper 108 Voyager|g
PA32|Piper 6X|g
PA32|Piper 6XT|g
J5|Piper AE Cub Cruiser|g
AEST|Piper Aerostar|g
PA23|Piper Apache|g
P28A|Piper Archer 2|g
P28A|Piper Archer 3|g
P28A|Piper Archer DLX|g
P28A|Piper Archer DX|g
P28A|Piper Archer LX|g
P28A|Piper Archer TX|g
P28R|Piper Arrow|g
P28R|Piper Arrow 3|g
P28T|Piper Arrow 4|g
PA27|Piper Aztec|g
P28A|Piper Cadet|g
PA22|Piper Caribbean|g
P28A|Piper Cherokee (PA-28-140/150/160/180)|g
P28B|Piper Cherokee (PA-28-235)|g
P28A|Piper Cherokee 140-4|g
P28A|Piper Cherokee Archer|g
P28A|Piper Cherokee Archer 2|g
P28R|Piper Cherokee Arrow|g
P28R|Piper Cherokee Arrow 2|g
P28R|Piper Cherokee Arrow 3|g
P28A|Piper Cherokee Challenger|g
P28B|Piper Cherokee Charger|g
P28A|Piper Cherokee Chief|g
P28A|Piper Cherokee Cruiser|g
P28A|Piper Cherokee Flite Liner|g
P32R|Piper Cherokee Lance|g
P28B|Piper Cherokee Pathfinder|g
PA32|Piper Cherokee Six|g
P28A|Piper Cherokee Warrior|g
P28A|Piper Cherokee Warrior 2|g
PAY2|Piper Cheyenne|t
PAY1|Piper Cheyenne 1|t
PAY2|Piper Cheyenne 2|t
PAY2|Piper Cheyenne 2XL|t
PAY3|Piper Cheyenne 3|t
PAY4|Piper Cheyenne 400|t
PA31|Piper Chieftain|g
PA16|Piper Clipper|g
PA22|Piper Colt|g
PA24|Piper Comanche|g
J2|Piper Cub (J-2)|g
J3|Piper Cub (J-3/L-4/NE)|g
J4|Piper Cub Coupe|g
J5|Piper Cub Cruiser|g
PA11|Piper Cub Special|g
P28B|Piper Dakota|g
PA14|Piper Family Cruiser|g
J2|Piper J-2 Cub|g
J3|Piper J-3 Cub|g
J4|Piper J-4 Cub Coupe|g
J5|Piper J-5 Cub Cruiser|g
J5|Piper L-14 Cub Cruiser|g
PA11|Piper L-18B Cub Special|g
PA18|Piper L-18C Super Cub|g
PA18|Piper L-21 Super Cub|g
J3|Piper L-4 Cub|g
P32R|Piper Lance|g
P32T|Piper Lance 2|g
PA46|Piper M350|g
P46T|Piper M500|t
M600|Piper M600|t
PA46|Piper Malibu|g
PA46|Piper Malibu Matrix|g
P46T|Piper Malibu Meridian|t
PA46|Piper Malibu Mirage|g
P46T|Piper Meridian M500|t
PA31|Piper Mojave|g
PA31|Piper Navajo|g
PA31|Piper Navajo Chieftain|g
PA31|Piper Navajo CR|g
J3|Piper NE Cub|g
PA11|Piper PA-11 Cub Special|g
PA12|Piper PA-12 Super Cruiser|g
PA14|Piper PA-14 Family Cruiser|g
PA15|Piper PA-15 Vagabond|g
PA16|Piper PA-16 Clipper|g
PA17|Piper PA-17 Vagabond|g
PA17|Piper PA-17 Vagabond Trainer|g
PA18|Piper PA-18 Super Cub|g
PA20|Piper PA-20 Pacer|g
PA22|Piper PA-22 Caribbean|g
PA22|Piper PA-22 Colt|g
PA22|Piper PA-22 Tri-Pacer|g
PA23|Piper PA-23-150 Apache|g
PA23|Piper PA-23-160 Apache|g
PA27|Piper PA-23-235 Aztec|g
PA27|Piper PA-23-250 Aztec|g
PA27|Piper PA-23-250 Turbo Aztec|g
PA24|Piper PA-24 Comanche|g
PA25|Piper PA-25 Pawnee|g
P28A|Piper PA-28-140 Cherokee|g
P28A|Piper PA-28-140 Cherokee 140-4|g
P28A|Piper PA-28-140 Cherokee Cruiser|g
P28A|Piper PA-28-140 Cherokee Flite Liner|g
P28A|Piper PA-28-150 Cherokee|g
P28A|Piper PA-28-151 Cherokee Warrior|g
P28A|Piper PA-28-160 Cherokee|g
P28A|Piper PA-28-161 Cadet|g
P28A|Piper PA-28-161 Cherokee Warrior 2|g
P28A|Piper PA-28-161 Warrior 2|g
P28A|Piper PA-28-161 Warrior 3|g
P28A|Piper PA-28-180 Cherokee|g
P28A|Piper PA-28-180 Cherokee Archer|g
P28A|Piper PA-28-180 Cherokee Challenger|g
P28A|Piper PA-28-180TG Cherokee Chief|g
P28A|Piper PA-28-181 Archer 2|g
P28A|Piper PA-28-181 Archer 3|g
P28A|Piper PA-28-181 Archer DLX|g
P28A|Piper PA-28-181 Archer DX|g
P28A|Piper PA-28-181 Archer LX|g
P28A|Piper PA-28-181 Archer TX|g
P28A|Piper PA-28-181 Cherokee Archer 2|g
P28A|Piper PA-28-181 Pilot|g
P28B|Piper PA-28-201T Turbo Dakota|g
P28B|Piper PA-28-235 Cherokee|g
P28B|Piper PA-28-235 Cherokee Charger|g
P28B|Piper PA-28-235 Cherokee Pathfinder|g
P28B|Piper PA-28-236 Dakota|g
P28R|Piper PA-28R-180 Cherokee Arrow|g
P28R|Piper PA-28R-200 Cherokee Arrow|g
P28R|Piper PA-28R-200 Cherokee Arrow 2|g
P28R|Piper PA-28R-201 Arrow|g
P28R|Piper PA-28R-201 Arrow 3|g
P28R|Piper PA-28R-201 Cherokee Arrow 3|g
P28S|Piper PA-28R-201T Turbo Arrow|g
P28S|Piper PA-28R-201T Turbo Arrow 3|g
P28S|Piper PA-28R-201T Turbo Cherokee Arrow 3|g
PILL|Piper PA-28R-300 Pillán|g
P28T|Piper PA-28RT-201 Arrow 4|g
P28U|Piper PA-28RT-201T Turbo Arrow 4|g
PA30|Piper PA-30 Turbo Twin Comanche|g
PA30|Piper PA-30 Twin Comanche|g
PA31|Piper PA-31-300 Navajo|g
PA31|Piper PA-31-310 Navajo|g
PA31|Piper PA-31-325 Navajo CR|g
PA31|Piper PA-31-350 Chieftain|g
PA31|Piper PA-31-350 Navajo Chieftain|g
PA31|Piper PA-31-350 T-1020|g
PA31|Piper PA-31P-350 Mojave|g
PA31|Piper PA-31P-425 Pressurized Navajo|g
PAY2|Piper PA-31T-620 Cheyenne|t
PAY2|Piper PA-31T-620 Cheyenne 2|t
PAY1|Piper PA-31T1-500 Cheyenne 1|t
PAY2|Piper PA-31T2-620 Cheyenne 2XL|t
PAT4|Piper PA-31T3-500 T-1040|t
PA32|Piper PA-32 6X|g
PA32|Piper PA-32 6XT|g
PA32|Piper PA-32 Cherokee Six|g
PA32|Piper PA-32 Saratoga|g
PA32|Piper PA-32 Six|g
PA32|Piper PA-32 Turbo Saratoga|g
P32R|Piper PA-32R-300 Cherokee Lance|g
P32R|Piper PA-32R-300 Lance|g
P32R|Piper PA-32R-301 Saratoga 2 HP|g
P32R|Piper PA-32R-301 Saratoga SP|g
P32R|Piper PA-32R-301T Saratoga 2 TC|g
P32R|Piper PA-32R-301T Turbo Saratoga SP|g
P32T|Piper PA-32RT-300 Lance 2|g
P32T|Piper PA-32RT-300T Turbo Lance 2|g
PA34|Piper PA-34 Seneca|g
PA36|Piper PA-36 Pawnee Brave|g
PA38|Piper PA-38 Tomahawk|g
PA30|Piper PA-39 Twin Comanche CR|g
PAY4|Piper PA-42-1000 Cheyenne 400|t
PAY3|Piper PA-42-720 Cheyenne 3|t
PA44|Piper PA-44 Seminole|g
PA44|Piper PA-44 Turbo Seminole|g
PA46|Piper PA-46-310P Malibu|g
PA46|Piper PA-46-350P M350|g
PA46|Piper PA-46-350P Malibu Mirage|g
P46T|Piper PA-46-500TP Malibu Meridian|t
P46T|Piper PA-46-500TP Meridian M500|t
M600|Piper PA-46-600TP M600|t
PA46|Piper PA-46R-350T Malibu Matrix|g
AEST|Piper PA-60 Aerostar|g
PA20|Piper Pacer|g
PA25|Piper Pawnee|g
PA36|Piper Pawnee Brave|g
PILL|Piper Pillán|g
P28A|Piper Pilot|g
PA31|Piper Pressurized Navajo|g
PA32|Piper Saratoga|g
P32R|Piper Saratoga 2 HP|g
P32R|Piper Saratoga 2 TC|g
P32R|Piper Saratoga SP|g
PA44|Piper Seminole|g
PA34|Piper Seneca|g
PA32|Piper Six|g
S108|Piper Station Wagon|g
PA12|Piper Super Cruiser|g
PA18|Piper Super Cub|g
PA31|Piper T-1020|g
PAT4|Piper T-1040|t
PA38|Piper Tomahawk|g
PA22|Piper Tri-Pacer|g
P28S|Piper Turbo Arrow|g
P28S|Piper Turbo Arrow 3|g
P28U|Piper Turbo Arrow 4|g
PA27|Piper Turbo Aztec|g
P28S|Piper Turbo Cherokee Arrow 3|g
P28B|Piper Turbo Dakota|g
P32T|Piper Turbo Lance 2|g
PA32|Piper Turbo Saratoga|g
P32R|Piper Turbo Saratoga SP|g
PA44|Piper Turbo Seminole|g
PA30|Piper Turbo Twin Comanche|g
PA30|Piper Twin Comanche|g
PA30|Piper Twin Comanche CR|g
PA27|Piper U-11 Aztec|g
PA18|Piper U-7 Super Cub|g
PA27|Piper UC-26 Aztec|g
PA15|Piper Vagabond (PA-15)|g
PA17|Piper Vagabond (PA-17)|g
PA17|Piper Vagabond Trainer|g
S108|Piper Voyager|g
P28A|Piper Warrior 2|g
P28A|Piper Warrior 3|g
CRUZ|PiperSport|g
PIAE|Pipistrel Alpha Electro|g
PIAT|Pipistrel Alpha Trainer|g
PIVI|Pipistrel Explorer|g
PIPA|Pipistrel Panthera|g
PISI|Pipistrel Sinus|g
PIVI|Pipistrel Surveyor|g
PITA|Pipistrel Taurus 503|g
PITE|Pipistrel Taurus Electro|g
PITE|Pipistrel Taurus Electro G2|g
PIT4|Pipistrel Taurus Electro G4|g
PIVI|Pipistrel Velis Club|g
PIVE|Pipistrel Velis Electro|g
PIVE|Pipistrel Virus (electric)|g
PIVI|Pipistrel Virus (piston)|g
PIAE|Pipistrel WattsUp|g
PCA2|Pitcairn-Cierva PCA-2|h
PTMS|Pitts Macho Stinker|g
PTS1|Pitts S-1 Special|g
PTSS|Pitts S-1-11 Super Stinker|g
PTMS|Pitts S-12 Macho Stinker|g
PTMS|Pitts S-12 Super Stinker|g
PTS2|Pitts S-2 Special|g
PTS1|Pitts Special (S-1)|g
PTS2|Pitts Special (S-2)|g
PTSS|Pitts Super Stinker (S-1-11)|g
PTMS|Pitts Super Stinker (S-12)|g
MP20|Plan Busard|g
MP20|Plan MP-205 Busard|g
MP20|Plan MP-207 Busard|g
CRAC|Plumb CJ-3 Cracker Jack|g
CRAC|Plumb Cracker Jack|g
JACE|Pober Junior Ace|g
SACE|Pober Super Ace|g
TUL3|Podesva Amigo|g
BF19|Podesva Bf-109G-2|g
CHIC|Podesva Chico|g
PSTM|Podesva Stearman|g
TRBA|Podesva Trener Baby|g
TUL3|Podesva TUL-03 Amigo|g
I153|Polikarpov I-153|g
I15B|Polikarpov I-15bis|g
I16|Polikarpov I-16|g
PO2|Polikarpov Po-2|g
PW4|Politechnika Warszawska PW-4|g
CP65|Porterfield Collegiate|g
CP65|Porterfield CP-65 Collegiate|g
RISN|Porto Risen|g
RISN|Porto Siren|g
PO60|Potez 60 Sauterelle|g
PO60|Potez 600 Sauterelle|g
FOUG|Potez Air-Fouga CM-170R Magister|b
FOUG|Potez Air-Fouga CM-175 Zéphyr|b
FOUG|Potez Air-Fouga Magister|b
FOUG|Potez Air-Fouga Zéphyr|b
FOUG|Potez CM-170R Magister|b
FOUG|Potez CM-175 Zéphyr|b
FOUG|Potez Magister|b
PO60|Potez Sauterelle|g
FOUG|Potez Zéphyr|b
P270|Pottier Amster|g
P130|Pottier Bleu Citron|g
P50|Pottier Bouvreuil|g
PT21|Pottier Coati|g
P220|Pottier Koala|g
P60|Pottier Minacro|g
P100|Pottier P-100|g
P130|Pottier P-130 Bleu Citron|g
PT70|Pottier P-170|g
PT80|Pottier P-180|g
PT21|Pottier P-210 Coati|g
P220|Pottier P-220 Koala|g
P230|Pottier P-230 Panda|g
P270|Pottier P-270 Amster|g
P50|Pottier P-50 Bouvreuil|g
P60|Pottier P-60 Minacro|g
P70|Pottier P-70|g
P80|Pottier P-80|g
P230|Pottier Panda|g
ACED|Powell Acey Deucy|g
ACED|Powell P-70 Acey Deucy|g
SPRT|Practavia Sprite|g
PUSH|Prescott Pusher|g
SGRA|Prestige Storm Rally|g
PREX|Private Explorer|g
PRXT|Private Explorer T-Explorer|t
PECR|Pro-Composites Personal Cruiser|g
VISI|Pro-Composites Vision|g
PICO|Procaer F-15 Picchio|g
PICO|Procaer Picchio|g
DC3T|Professional Aviation C-47TP Super Dakota|t
DC3T|Professional Aviation Jet Prop DC-3|t
DC3T|Professional Aviation Super Dakota|t
RYSA|Progress Rysachok|t
SREY|Progressive Aerodyne SeaRey|g
SASY|Protech ProStar|g
SASY|Protech PT-2 ProStar|g
SASY|Protech PT-2 Sassy|g
SASY|Protech Sassy|g
PROW|Prowler|g
PROW|Prowler Jaguar|g
PULS|Pulsar|g
KIS2|Pulsar Sport 150|g
KIS4|Pulsar Super Cruiser|g
PULS|Pulsar Super Pulsar 100|g
PUL6|Pulsar Super Pulsar 600|g
ELST|Putzer Elster|g
M26|Pzl-Mielec Air Wolf|g
AN2|Pzl-Mielec An-2 Antek|g
AN28|Pzl-Mielec An-28|t
AN28|Pzl-Mielec An-28 Bryza|t
AN2|Pzl-Mielec Antek|g
M15|Pzl-Mielec Belphegor|b
TS8|Pzl-Mielec Bies|g
M28|Pzl-Mielec Bryza (PT6A engines)|t
AN28|Pzl-Mielec Bryza (TWD-10 engines)|t
M28|Pzl-Mielec C-145|t
PO2|Pzl-Mielec CSS-13|g
M18|Pzl-Mielec Dromader|g
M21|Pzl-Mielec Dromader Mini|g
M24|Pzl-Mielec Dromader Super|g
PA34|Pzl-Mielec Gemini|g
I22|Pzl-Mielec I-22 Iryda|b
I22|Pzl-Mielec Iryda|b
M26|Pzl-Mielec Iskierka|g
TS11|Pzl-Mielec Iskra|b
MG15|Pzl-Mielec LiM-1|b
MG15|Pzl-Mielec LiM-2|b
MG17|Pzl-Mielec LiM-5|b
MG17|Pzl-Mielec LiM-6|b
M15|Pzl-Mielec M-15 Belphegor|b
M18|Pzl-Mielec M-18 Dromader|g
M18T|Pzl-Mielec M-18 Turbine Dromader|t
PA34|Pzl-Mielec M-20 Gemini|g
PA34|Pzl-Mielec M-20 Mewa|g
M21|Pzl-Mielec M-21 Dromader Mini|g
M24|Pzl-Mielec M-24 Dromader Super|g
M26|Pzl-Mielec M-26 Air Wolf|g
M26|Pzl-Mielec M-26 Iskierka|g
M28|Pzl-Mielec M-28 Bryza (PT6A engines)|t
AN28|Pzl-Mielec M-28 Bryza (TWD-10 engines)|t
M28|Pzl-Mielec M-28 Skytruck|t
I22|Pzl-Mielec M-93 Iryda|b
I22|Pzl-Mielec M-96 Iryda|b
PA34|Pzl-Mielec Mewa|g
MG15|Pzl-Mielec SBLiM-1|b
MG15|Pzl-Mielec SBLiM-2|b
M28|Pzl-Mielec Skytruck|t
TS11|Pzl-Mielec TS-11 Iskra|b
TS8|Pzl-Mielec TS-8 Bies|g
M18T|Pzl-Mielec Turbine Dromader|t
PO2|Pzl-Okecie CSS-13|g
PZ05|Pzl-Okecie Flaming|g
PZ01|Pzl-Okecie Gawron|g
PZ12|Pzl-Okecie Junior|g
RALL|Pzl-Okecie Koliber 150|g
RALL|Pzl-Okecie Koliber 160|g
RALL|Pzl-Okecie Koliber 235|g
PZ12|Pzl-Okecie Koliber Junior|g
RALL|Pzl-Okecie Koliber Senior|g
PZ02|Pzl-Okecie Kos|g
PZ06|Pzl-Okecie Kruk|g
PZ26|Pzl-Okecie Mrówka|g
PZ3T|Pzl-Okecie Orlik|t
PZ01|Pzl-Okecie PZL-101 Gawron|g
PZ02|Pzl-Okecie PZL-102 Kos|g
PZ04|Pzl-Okecie PZL-104 Wilga 35|g
PZ04|Pzl-Okecie PZL-104 Wilga 80|g
PZ4M|Pzl-Okecie PZL-104M Wilga 2000|g
PZ05|Pzl-Okecie PZL-105 Flaming|g
PZ06|Pzl-Okecie PZL-106A Kruk|g
PZ06|Pzl-Okecie PZL-106AR Kruk|g
PZ06|Pzl-Okecie PZL-106AS Kruk|g
PZ6T|Pzl-Okecie PZL-106AT Turbo Javelin|t
PZ6T|Pzl-Okecie PZL-106AT Turbo Kruk|t
PZ06|Pzl-Okecie PZL-106B Kruk|g
PZ06|Pzl-Okecie PZL-106BR Kruk|g
PZ06|Pzl-Okecie PZL-106BS Kruk|g
PZ6T|Pzl-Okecie PZL-106BT Turbo Javelin|t
PZ6T|Pzl-Okecie PZL-106BT Turbo Kruk|t
RALL|Pzl-Okecie PZL-110 Koliber|g
RALL|Pzl-Okecie PZL-110 Koliber 150|g
RALL|Pzl-Okecie PZL-110 Koliber 160|g
RALL|Pzl-Okecie PZL-111 Koliber 235|g
RALL|Pzl-Okecie PZL-111 Koliber Senior|g
PZ12|Pzl-Okecie PZL-112 Junior|g
PZ12|Pzl-Okecie PZL-112 Koliber Junior|g
PZ26|Pzl-Okecie PZL-126 Mrówka|g
PZ3T|Pzl-Okecie PZL-130 Orlik|t
PZ6T|Pzl-Okecie Turbo Javelin|t
PZ6T|Pzl-Okecie Turbo Kruk|t
PZ4M|Pzl-Okecie Wilga 2000|g
PZ04|Pzl-Okecie Wilga 35|g
PZ04|Pzl-Okecie Wilga 80|g
YK12|Pzl-Okecie Yak-12|g
W3|Pzl-Swidnik Anakonda|h
PSW4|Pzl-Swidnik AW-009|h
MI2|Pzl-Swidnik Bazant|h
W3|Pzl-Swidnik Erka|h
W3|Pzl-Swidnik Gipsowka|h
W3|Pzl-Swidnik Gluszec|h
W3|Pzl-Swidnik Huzar|h
I23|Pzl-Swidnik I-23 Manager|g
MI2|Pzl-Swidnik Kania|h
MI2|Pzl-Swidnik Kitty Hawk|h
PSW4|Pzl-Swidnik Maluch|h
I23|Pzl-Swidnik Manager|g
MI2|Pzl-Swidnik Mi-2|h
MI2|Pzl-Swidnik Mi-2 Bazant|h
MI2|Pzl-Swidnik Mi-2 Kania|h
MI2|Pzl-Swidnik Mi-2 Kitty Hawk|h
W3|Pzl-Swidnik Procjon|h
PSW4|Pzl-Swidnik Puszczyk|h
W3|Pzl-Swidnik S-1 Procjon|h
W3|Pzl-Swidnik Sokól|h
W3|Pzl-Swidnik SRR-10 Procjon|h
PSW4|Pzl-Swidnik SW-4|h
PSW4|Pzl-Swidnik SW-4 Maluch|h
PSW4|Pzl-Swidnik SW-4 Puszczyk|h
W3|Pzl-Swidnik W-3 Anakonda|h
W3|Pzl-Swidnik W-3 Erka|h
W3|Pzl-Swidnik W-3 Gipsowka|h
W3|Pzl-Swidnik W-3 Gluszec|h
W3|Pzl-Swidnik W-3 Huzar|h
W3|Pzl-Swidnik W-3 Sokól|h
BRB2|Qingdao B-2|h
L11E|Quartz Mountain 11E|g
QUAS|Quasar Lite|g
QR01|Quercy CQR-01|g
K100|Quest Kodiak 100|t
K900|Quest Kodiak 200|t
K900|Quest Kodiak 900|t
VTUR|Questair M-20 Venture|g
SPIR|Questair Spirit|g
VTUR|Questair Venture|g
QUIC|Quickie|g
QIC2|Quickie Q2|g
QIC2|Quickie Q200|g
GOOS|Quikkit Glass Goose|g
BEAR|R & B Bearhawk|g
BPAT|R & B Bearhawk Patrol|g
H500|Raca 500|h
WDEX|Radab Windex|g
SE5A|Raf SE-5A|g
SE5A|Raf SE-5A Replica|g
RW19|Ragwing RW-19 Stork|g
RW20|Ragwing RW-20 Stork|g
RW22|Ragwing RW-22 Tiger Moth|g
RW26|Ragwing RW-26 Special 2|g
RW26|Ragwing Special 2|g
RW19|Ragwing Stork (RW-19)|g
RW20|Ragwing Stork (RW-20)|g
RW22|Ragwing Tiger Moth|g
CTAH|Rainbow Cheetah|g
BUSH|Rainbow Skyreach BushCat|g
CTAH|Rainbow Skyreach Cheetah|g
XAIR|Raj Hamsa X-AIR F Gumnam|g
XAIR|Raj Hamsa X-AIR Falcon|g
XA85|Raj Hamsa X-AIR H Hanuman|g
XA85|Raj Hamsa X-AIR Hawk|g
XA85|Raj Hamsa X-Air LS|g
XAIR|Raj Hamsa X-AIR S|g
XA85|Raj Hamsa XA-85 X-Air LS|g
KR1|Rand KR-1|g
KR2|Rand KR-2|g
RS12|Rans Airaile|g
CRER|Rans Courier|g
COY2|Rans Coyote 2|g
RS21|Rans Outbound|g
PURS|Rans Pursuit|g
RS20|Rans Raven|g
SAKO|Rans S-10 Sakota|g
PURS|Rans S-11 Pursuit|g
RS12|Rans S-12 Airaile|g
RS12|Rans S-12 Super Airaile|g
SHEK|Rans S-16 Shekari|g
STG2|Rans S-18 Stinger 2|g
VTRA|Rans S-19 Venterra|g
RS20|Rans S-20 Raven|g
RS21|Rans S-21 Outbound|g
COY2|Rans S-6 Coyote 2|g
CRER|Rans S-7 Courier|g
SAKO|Rans Sakota|g
SHEK|Rans Shekari|g
STG2|Rans Stinger 2|g
RS12|Rans Super Airaile|g
VTRA|Rans Venterra|g
RAV3|Ravin 300|g
RAV5|Ravin 500|g
B190|Raytheon 1900|t
BE20|Raytheon 200 Super King Air|t
STAR|Raytheon 2000 Starship|t
B350|Raytheon 300 (B300) Super King Air 350|t
BE30|Raytheon 300 Super King Air|t
TEX2|Raytheon 3000 Harvard 2|t
TEX2|Raytheon 3000 Texan 2|t
BE33|Raytheon 33 Bonanza|g
B36T|Raytheon 36 Bonanza (turbine)|t
PRM1|Raytheon 390 Premier 1|b
HA4T|Raytheon 4000 Hawker 4000|b
HA4T|Raytheon 4000 Hawker Horizon|b
BE40|Raytheon 400A Beechjet|b
BE40|Raytheon 400T Jayhawk|b
BE40|Raytheon 400T TX|b
BE4W|Raytheon 400XPR Beechjet|b
BE4W|Raytheon 400XT Beechjet|b
BE58|Raytheon 58 Baron|g
BE9L|Raytheon 90 King Air|t
BE36|Raytheon A36 Bonanza 36|g
BE36|Raytheon A36 Chofit|g
BT36|Raytheon B36TC Bonanza|g
BE58|Raytheon Baron|g
BE40|Raytheon Beechjet (400A)|b
BE4W|Raytheon Beechjet (400XT/400XPR)|b
BE33|Raytheon Bonanza (33)|g
BT36|Raytheon Bonanza (B36TC)|g
BE36|Raytheon Bonanza (G36)|g
BE36|Raytheon Bonanza 36|g
BE20|Raytheon C-12 Huron|t
BE36|Raytheon Chofit|g
TEX2|Raytheon CT-156 Harvard 2|t
BE36|Raytheon G36 Bonanza|g
TEX2|Raytheon Harvard 2|t
H25C|Raytheon Hawker 1000|b
HA4T|Raytheon Hawker 4000|b
BE40|Raytheon Hawker 400XP|b
BE4W|Raytheon Hawker 400XPR|b
BE4W|Raytheon Hawker 400XT|b
H25B|Raytheon Hawker 800|b
H25B|Raytheon Hawker 850|b
HA4T|Raytheon Hawker Horizon|b
BE20|Raytheon Huron|t
H25B|Raytheon IU-93|b
BE40|Raytheon Jayhawk|b
BE9L|Raytheon King Air|t
B350|Raytheon LR-2 Super King Air 350|t
PRM1|Raytheon Premier 1|b
GLEX|Raytheon Sentinel|b
STAR|Raytheon Starship|t
BE20|Raytheon Super King Air (200)|t
BE30|Raytheon Super King Air (300)|t
B350|Raytheon Super King Air 350|t
BE40|Raytheon T-1 Jayhawk|b
BE40|Raytheon T-400|b
TEX2|Raytheon T-6 Texan 2|t
TEX2|Raytheon Texan 2|t
BE40|Raytheon TX|b
H25B|Raytheon U-125|b
BEAR|RB-4 Bearhawk|g
ESCP|Reality Escapade|g
SKYR|Rearwin 175 Skyranger|g
SKYR|Rearwin 180 Skyranger|g
SKYR|Rearwin 190 Skyranger|g
KERO|Rearwin 2000 Ken-Royce|g
SPDR|Rearwin 6000 Speedster|g
SPST|Rearwin 7000 Sportster|g
CLDS|Rearwin 8090 Cloudster|g
CLDS|Rearwin 8125 Cloudster|g
CLDS|Rearwin 8135 Cloudster|g
SPST|Rearwin 8500 Sportster|g
SPST|Rearwin 9000 Sportster|g
CLDS|Rearwin Cloudster|g
KERO|Rearwin Ken-Royce|g
SKYR|Rearwin Skyranger|g
SPDR|Rearwin Speedster|g
SPST|Rearwin Sportster|g
PONY|Reda Pony|g
RDH2|Redfern DH-2|g
DR1|Redfern Fokker Dr-1|g
NPOR|Redfern Nieuport 17|g
NPOR|Redfern Nieuport 24|g
LBUG|Reflex Lightning Bug|g
WHIL|Reflex White Lightning|g
WHIL|Reflex WLAC-1 White Lightning|g
C150|Reims Aerobat (FA150/FRA150)|g
C152|Reims Aerobat (FA152)|g
F406|Reims Caravan 2|t
C77R|Reims Cardinal RG|g
C150|Reims Commuter|g
C150|Reims F150|g
C150|Reims F150 Commuter|g
C152|Reims F152|g
C172|Reims F172|g
C172|Reims F172 Skyhawk|g
C77R|Reims F177RG Cardinal RG|g
C182|Reims F182 Skylane|g
C207|Reims F207|g
C337|Reims F337 Super Skymaster|g
F406|Reims F406 Caravan 2|t
F406|Reims F406 Vigilant|t
C150|Reims FA150 Aerobat|g
C152|Reims FA152 Aerobat|g
C172|Reims FP172|g
P337|Reims FP337 Pressurized Skymaster|g
C172|Reims FR172 Hawk XP|g
C172|Reims FR172 Reims Rocket|g
C82R|Reims FR182 Skylane RG|g
C150|Reims FRA150 Aerobat|g
C337|Reims FT337E Turbo Super Skymaster|g
C337|Reims FT337F Turbo Super Skymaster|g
P337|Reims FT337G Pressurized Skymaster|g
C337|Reims FTB337 Milirole|g
C172|Reims Hawk XP|g
C337|Reims Milirole|g
P337|Reims Pressurized Skymaster|g
C172|Reims Rocket|g
C172|Reims Skyhawk|g
C182|Reims Skylane|g
C82R|Reims Skylane RG|g
C337|Reims Super Skymaster|g
C337|Reims Turbo Super Skymaster|g
F406|Reims Vigilant|t
Q01|Reiner Stemme Q-01|g
XA42|Reinsdorf 325|g
G3|Remos G-3 Mirage|g
GX|Remos GX|g
G3|Remos Mirage|g
BKUT|Renaissance (1) Berkut|g
L8|Renaissance (2) 8|g
CP30|Renard CP-301 Emeraude|g
D11|Renard D-112|g
CP30|Renard Emeraude|g
SE5R|Replica Plans SE-5A Replica|g
ALO2|Republic Alouette 2|h
P47|Republic F-47 Thunderbolt|g
P47|Republic P-47 Thunderbolt|g
RC3|Republic RC-3 Seabee|g
ALO2|Republic SE-3130 Alouette 2|h
RC3|Republic Seabee|g
P47|Republic Thunderbolt|g
V500|Revolution Voyager-500|h
FANL|Rhein Fanliner|g
FANT|Rhein Fantrainer|t
FANL|Rhein FL-1 Fanliner|g
RW3|Rhein Multoplane|g
RW3|Rhein Passat|g
RW3|Rhein RW-3 Multoplane|g
RW3|Rhein RW-3 Passat|g
SIR2|Rhein Sirius 2|g
RW3|Rhein-West-Flug Multoplane|g
RW3|Rhein-West-Flug RW-3 Multoplane|g
RODS|Rihn DR-107 One Design|g
R109|Rihn DR-109 Rhino|g
RODS|Rihn One Design|g
R109|Rihn Rhino|g
TNAV|Riley 55 Twin Navion|g
C310|Riley 65|g
DOVE|Riley Dove 400|g
DOVE|Riley Executive 400|g
HERN|Riley Heron|g
C310|Riley Rocket|g
C340|Riley Rocket 340|g
P210|Riley Rocket P210|g
C414|Riley Rocket Power 414|g
C310|Riley Super 310|g
C340|Riley Super 340|g
P210|Riley Super P210|g
C21T|Riley Turbine Eagle 421|t
C21T|Riley Turbine Rocket 421|t
C310|Riley Turbo-Rocket|g
C310|Riley Turbostream|g
TNAV|Riley Twin Navion|g
F13|Rimowa F-13 Replica|g
RLU1|Rlu Breezy|g
RLU1|RLU-1 Breezy|g
DR30|Robin 2+2 (DR-300)|g
DR40|Robin 2+2 (DR-400)|g
HR20|Robin Acrobin|g
R100|Robin Aiglon|g
R200|Robin Alpha|g
R200|Robin Alpha Sport|g
ATL|Robin ATL|g
DR40|Robin Cadet|g
DR30|Robin Chevalier (DR-360)|g
DR40|Robin Chevalier (DR-400)|g
DR40|Robin Dauphin 2+2|g
DR40|Robin Dauphin 4|g
DR40|Robin Dauphin 80|g
DR30|Robin DR-300|g
DR30|Robin DR-300 2+2|g
DR30|Robin DR-315 Petit Prince|g
DR30|Robin DR-340 Major|g
DR30|Robin DR-360 Chevalier|g
DR30|Robin DR-380 Prince|g
DR40|Robin DR-400 2+2|g
DR40|Robin DR-400 Cadet|g
DR40|Robin DR-400 Chevalier|g
DR40|Robin DR-400 Dauphin 2+2|g
DR40|Robin DR-400 Dauphin 4|g
DR40|Robin DR-400 Dauphin 80|g
DR40|Robin DR-400 Earl|g
DR40|Robin DR-400 Ecoflyer|g
DR40|Robin DR-400 Major|g
DR40|Robin DR-400 Major 80|g
DR40|Robin DR-400 Petit Prince|g
DR40|Robin DR-400 Regent|g
DR40|Robin DR-400 Remo 180|g
DR40|Robin DR-400 Remo 200|g
DR40|Robin DR-400 Remo 212|g
DR40|Robin DR-400 Remorqueur|g
DR40|Robin DR-500 President|g
DR40|Robin Earl|g
DR40|Robin Ecoflyer|g
HR10|Robin HR-100 President|g
HR10|Robin HR-100 Royal|g
HR10|Robin HR-100 Safari|g
HR10|Robin HR-100 Tiara|g
HR20|Robin HR-200|g
HR20|Robin HR-200 Acrobin|g
DR30|Robin Major (DR-340)|g
DR40|Robin Major (DR-400)|g
DR40|Robin Major 80|g
DR30|Robin Petit Prince (DR-315)|g
DR40|Robin Petit Prince (DR-400)|g
DR40|Robin President (DR-500)|g
HR10|Robin President (HR-100)|g
DR30|Robin Prince|g
R100|Robin R-1180 Aiglon|g
HR20|Robin R-200|g
R200|Robin R-2100 Super Club|g
R200|Robin R-2112 Alpha|g
R200|Robin R-2120 Alpha|g
R200|Robin R-2160 Alpha Sport|g
R300|Robin R-300|g
R300|Robin R-3000|g
R300|Robin R-3100|g
R300|Robin R-3120|g
R300|Robin R-3140|g
DR40|Robin Regent|g
DR40|Robin Remo 180|g
DR40|Robin Remo 200|g
DR40|Robin Remo 212|g
DR40|Robin Remorqueur|g
HR10|Robin Royal|g
HR10|Robin Safari|g
R200|Robin Super Club|g
HR10|Robin Tiara|g
X4|Robin X-4|g
R44|Robinson Astro|h
R22|Robinson Beta|h
R44|Robinson Clipper|h
R22|Robinson Mariner|h
R22|Robinson R-22|h
R22|Robinson R-22 Beta|h
R22|Robinson R-22 Mariner|h
R44|Robinson R-44 Astro|h
R44|Robinson R-44 Clipper|h
R44|Robinson R-44 Raven|h
R66|Robinson R-66|h
R44|Robinson Raven|h
KRAH|Rock Krähe|g
R185|Rocket 185|g
AC11|Rockwell 112 Alpine Commander|g
AC11|Rockwell 112 Commander 112|g
AC11|Rockwell 114 Commander 114|g
AC11|Rockwell 114 Gran Turismo Commander|g
AC50|Rockwell 500 Shrike Commander|g
AC6L|Rockwell 685 Commander 685|g
AC90|Rockwell 690 Jetprop Commander 840|t
AC90|Rockwell 690 Turbo Commander 690|t
AC95|Rockwell 695 Jetprop Commander 1000|t
AC95|Rockwell 695 Jetprop Commander 980|t
RC70|Rockwell 700 Commander 700|g
RC70|Rockwell 710 Commander 710|g
C130|Rockwell AC-130 Spectre|t
AC11|Rockwell Alpine Commander|g
B1|Rockwell B-1 Lancer|a
V10|Rockwell Bronco|t
T2|Rockwell Buckeye|b
AC11|Rockwell Commander 112|g
AC11|Rockwell Commander 114|g
AC6L|Rockwell Commander 685|g
RC70|Rockwell Commander 700|g
RC70|Rockwell Commander 710|g
AC11|Rockwell Gran Turismo Commander|g
AC95|Rockwell Jetprop Commander 1000|t
AC90|Rockwell Jetprop Commander 840|t
AC95|Rockwell Jetprop Commander 980|t
B1|Rockwell Lancer|a
SBR1|Rockwell NA-265 Sabre 40|b
SBR1|Rockwell NA-265 Sabre 60|b
SBR1|Rockwell NA-265 Sabre 65|b
SBR2|Rockwell NA-265 Sabre 75|b
SBR2|Rockwell NA-265 Sabre 80|b
V10|Rockwell OV-10 Bronco|t
SS2P|Rockwell S-2 Thrush Commander|g
SBR1|Rockwell Sabre 40|b
SBR1|Rockwell Sabre 60|b
SBR1|Rockwell Sabre 65|b
SBR2|Rockwell Sabre 75|b
SBR2|Rockwell Sabre 80|b
AC50|Rockwell Shrike Commander|g
C130|Rockwell Spectre|t
T2|Rockwell T-2 Buckeye|b
SS2P|Rockwell Thrush Commander|g
AC90|Rockwell Turbo Commander 690|t
UH12|Rogerson Hiller Hauler|h
FH11|Rogerson Hiller Hornet|h
FH11|Rogerson Hiller Pegasus|h
FH11|Rogerson Hiller RH-1100 Hornet|h
FH11|Rogerson Hiller RH-1100 Pegasus|h
UH12|Rogerson Hiller UH-12E Hauler|h
NG4|Roko Aero NG-4|g
NG4|Roko Aero NG-4 Prodigy 4|g
NG4|Roko Aero Prodigy 4|g
CH60|Roland 601 Zodiac|g
CH70|Roland 701 Stol|g
CH60|Roland CH-602 Zodiac|g
CH70|Roland S-Stol|g
CH70|Roland Stol|g
CH60|Roland Z-602|g
CH60|Roland Z-602 Zodiac|g
CH60|Roland Zodiac|g
LS8|Rolladen-Schneider LS-8T|g
LS9|Rolladen-Schneider LS-9|g
BETA|Rollason Beta|g
D6CR|Rollason Condor|g
D31|Rollason D-31 Turbulent|g
D6CR|Rollason D-62 Condor|g
D31|Rollason Turbulent|g
BN2P|Romaero BN-2B Islander|g
BN2T|Romaero BN-2T Defender 4000|t
BN2T|Romaero BN-2T Turbine Islander|t
BN2T|Romaero Defender 4000|t
BN2P|Romaero Islander|g
BN2T|Romaero Turbine Islander|t
RAF2|Rotary Air Force RAF-2000|h
PANT|Rotec Panther 2|g
PANT|Rotec Panther Plus|g
PANT|Rotec Sea Panther|g
HSMT|Rotorsmart HeliSmart|h
CDUS|Rotorsport Calidus|h
CLON|Rotorsport Cavalon|h
MT|Rotorsport MT-03|h
MT|Rotorsport MTOSport|h
CLD2|Rotortec Cloud Dancer 2|h
A600|Rotorway A-600 Talon|h
EGL3|Rotorway Eagle 300T|h
EXEC|Rotorway Exec|h
EXEJ|Rotorway JetExec|h
SCOR|Rotorway Scorpion|h
A600|Rotorway Talon|h
CP30|Rouchaud CP-301 Emeraude|g
CP30|Rouchaud Emeraude|g
CP30|Rousseau CP-301 Emeraude|g
CP30|Rousseau Emeraude|g
RTA4|Rtaf Chandra|g
FANT|Rtaf Fantrainer|t
RTA4|RTAF-4 Chandra|g
AS32|Ruag AS-532 Cougar|h
AS32|Ruag Cougar|h
D228|Ruag Dornier 228|t
J328|Ruag Dornier 328JET Envoy|b
J328|Ruag Envoy|b
R11|Rupert R-11|g
R90R|Ruschmeyer MF-85|g
R90F|Ruschmeyer R-90-230FG|g
R90R|Ruschmeyer R-90-230RG|g
R90T|Ruschmeyer R-90-420AT|t
SAVG|Russo Savage|g
ARES|Rutan 151 Ares|b
BOOM|Rutan 202 Boomerang|g
VVIG|Rutan 27 VariViggen|g
PRTS|Rutan 281 Proteus|b
VVIG|Rutan 32 VariViggen|g
VEZE|Rutan 33 VariEze|g
SS2|Rutan 339 Space Ship Two|g
WHK2|Rutan 348 White Knight Two|b
DEFI|Rutan 40 Defiant|g
LGEZ|Rutan 61 Long-EZ|g
SOLI|Rutan 77 Solitaire|g
ARES|Rutan Ares|b
BOOM|Rutan Boomerang|g
COZY|Rutan Cozy|g
DEFI|Rutan Defiant|g
LGEZ|Rutan Long-EZ|g
PRTS|Rutan Proteus|b
SOLI|Rutan Solitaire|g
SS2|Rutan Space Ship Two|g
VEZE|Rutan VariEze|g
VVIG|Rutan VariViggen|g
WHK2|Rutan White Knight Two|b
NAVI|Ryan L-17 Navion|g
NAVI|Ryan Navion|g
RYST|Ryan PT-20|g
PT22|Ryan PT-22 Recruit|g
PT22|Ryan Recruit|g
PT22|Ryan ST-3KR Recruit|g
RYST|Ryan ST-A|g
RYST|Ryan ST-M|g
RYST|Ryan ST-R|g
NAVI|Ryan Super Navion|g
NAVI|Ryan U-18 Navion|g
RYST|Ryan YPT-16|g
SWIN|S-Wing|g
SB05|Saab 105|b
SB20|Saab 2000|t
SB29|Saab 29|b
SB32|Saab 32 Lansen|b
SF34|Saab 340|t
SB35|Saab 35 Draken|b
SB37|Saab 37 Viggen|b
SB39|Saab 39 Gripen|b
SB91|Saab 91 Safir|g
SB37|Saab AJ37 Viggen|b
SB37|Saab AJS37 Viggen|b
SF34|Saab Argus|t
SB35|Saab Draken|b
SB35|Saab F-35 Draken|b
SB39|Saab Gripen|b
SB29|Saab J29|b
SB32|Saab J32 Lansen|b
SB35|Saab J35 Draken|b
SB37|Saab JA37 Viggen|b
SB39|Saab JAS39 Gripen|b
SB32|Saab Lansen|b
MF17|Saab MFI-15 Safari|g
MF17|Saab MFI-17 Supporter|g
SF34|Saab OS100|t
SB35|Saab RF-35 Draken|b
SF34|Saab S100 Argus|t
MF17|Saab Safari|g
SB91|Saab Safir|g
SB37|Saab SF37 Viggen|b
SB37|Saab SH37 Viggen|b
SB35|Saab Sk35 Draken|b
SB37|Saab Sk37 Viggen|b
SB91|Saab Sk50 Safir|g
SB05|Saab Sk60|b
MF17|Saab Supporter|g
MF17|Saab T-17 Supporter|g
SB35|Saab TF-35 Draken|b
SF34|Saab Tp100|t
SB37|Saab Viggen|b
SF34|Saab-Fairchild SF-340|t
M4|Saasa Cuauhtemoc|g
M4|Saasa M-1 Cuauhtemoc|g
A109|Sabca A-109|h
AJET|Sabca Alpha Jet|b
F16|Sabca F-16 Fighting Falcon|b
F16|Sabca Fighting Falcon|b
A22|Sadler A-22 Piranha|g
A22|Sadler Piranha|g
SAVA|Sadler Vampire|g
PA18|Safat 01|g
ZA6|Safat 02|h
UT75|Safat 03|g
S15U|Safran Patroller|g
S15U|Safran S-15 Patroller|g
KZ2|Sai (1) Kupe|g
KZ2|Sai (1) KZ-2 Kupe|g
KZ2|Sai (1) KZ-2 Traener|g
KZ3|Sai (1) KZ-3|g
KZ4|Sai (1) KZ-4|g
KZ7|Sai (1) KZ-7 Laerke|g
KZ8|Sai (1) KZ-8|g
KZ7|Sai (1) Laerke|g
KZ2|Sai (1) Traener|g
G97|Sai (2) G-97 Spotter|g
G97|Sai (2) Spotter|g
RAZM|Saint Germain Raz-Mut|g
SHOP|Salvay-Stark Skyhopper|g
SAM|Sam|g
F16|Samsung F-16 Fighting Falcon|b
F16|Samsung Fighting Falcon|b
D140|San Abeille|g
DR10|San Ambassadeur|g
D11|San D-112|g
D11|San D-117|g
D140|San D-140 Abeille|g
D140|San D-140 Mousquetaire|g
D150|San D-150 Mascaret|g
DR10|San DR-100 Ambassadeur|g
DR10|San DR-105 Ambassadeur|g
DR10|San DR-1050 Ambassadeur|g
DR10|San DR-1050 Excellence|g
DR10|San DR-1051 Ambassadeur|g
DR10|San DR-1051 Excellence|g
DR10|San Excellence|g
D150|San Mascaret|g
D140|San Mousquetaire|g
DR1|Sands Fokker Dr-1|g
FU24|Sargent-Fletcher FU-24|g
A3ST|Satic A-300ST Beluga|a
A3ST|Satic A-300ST Super Transporter|a
A3ST|Satic Beluga|a
A3ST|Satic Super Transporter|a
J3|Saturn-Avia Cub|g
J3|Saturn-Avia J-3 Cub|g
R2|Sau R-02 Robert|g
R2|Sau Robert|g
PAGO|Sauper ADV-01 Papango|g
J300|Sauper J-300 Joker|g
J300|Sauper Joker|g
PAGO|Sauper Papango|g
SP6E|Sauser P-6E Replica|g
ARES|Scaled 151 Ares|b
PRTS|Scaled 281 Proteus|b
SS2|Scaled 339 Space Ship Two|g
WHK2|Scaled 348 White Knight Two|b
SLCH|Scaled 351 Stratolaunch|a
S355|Scaled 355 Firebird|g
SWFT|Scaled 400 Swift|b
S401|Scaled 401 Sierra|b
ARES|Scaled Ares|b
S355|Scaled Firebird|g
PRTS|Scaled Proteus|b
S401|Scaled Sierra|b
SS2|Scaled Space Ship Two|g
SLCH|Scaled Stratolaunch|a
SWFT|Scaled Swift|b
TAA1|Scaled TAA-1|g
WHK2|Scaled White Knight Two|b
G44|SCAN-30|g
CP30|Scanor CP-301 Emeraude|g
CP30|Scanor Emeraude|g
DHC6|Scenic DHC-6 Vistaliner|t
C02T|Scenic Turbo Star 402|t
C14T|Scenic Turbo Star 414|t
DHC6|Scenic Vistaliner|t
PAT4|Schafer Comanchero 500|t
PAY2|Schafer Comanchero 620|t
DC3T|Schafer DC-3-65TP|t
SF25|Scheibe Falke|g
SF24|Scheibe Motorspatz|g
SF25|Scheibe Rotax Falke|g
SF23|Scheibe SF-23 Sperling|g
SF24|Scheibe SF-24 Motorspatz|g
SF25|Scheibe SF-25 Falke|g
SF25|Scheibe SF-25 Rotax Falke|g
SF25|Scheibe SF-25 Super Falke|g
SF25|Scheibe SF-25 Superschlepper|g
SF25|Scheibe SF-25 Turbo Falke|g
SF27|Scheibe SF-27M|g
SF28|Scheibe SF-28 Tandem Falke|g
SF32|Scheibe SF-32|g
SF35|Scheibe SF-35|g
SF36|Scheibe SF-36|g
SF23|Scheibe Sperling|g
SF25|Scheibe Super Falke|g
SF25|Scheibe Superschlepper|g
SF28|Scheibe Tandem Falke|g
SF25|Scheibe Turbo Falke|g
ARCE|Schempp-Hirth Arcus E|g
ARCP|Schempp-Hirth Arcus M|g
ARCP|Schempp-Hirth Arcus T|g
DISC|Schempp-Hirth Discus 2CT|g
DISC|Schempp-Hirth Discus 2T|g
DISC|Schempp-Hirth Discus BM|g
DISC|Schempp-Hirth Discus BT|g
DUOD|Schempp-Hirth Duo Discus T|g
DUOD|Schempp-Hirth Duo Discus XLT|g
DUOD|Schempp-Hirth Duo Discus XT|g
JANU|Schempp-Hirth Janus BM|g
JANU|Schempp-Hirth Janus CM|g
JANU|Schempp-Hirth Janus CT|g
NIMB|Schempp-Hirth Nimbus 2M|g
NIMB|Schempp-Hirth Nimbus 3DM|g
NIMB|Schempp-Hirth Nimbus 3DT|g
NIMB|Schempp-Hirth Nimbus 3T|g
NIMB|Schempp-Hirth Nimbus 4DLM|g
NIMB|Schempp-Hirth Nimbus 4DLT|g
NIMB|Schempp-Hirth Nimbus 4DM|g
NIMB|Schempp-Hirth Nimbus 4DT|g
NIMB|Schempp-Hirth Nimbus 4M|g
NIMB|Schempp-Hirth Nimbus 4T|g
QINT|Schempp-Hirth Quintus|g
VENT|Schempp-Hirth Ventus 2cM|g
VENT|Schempp-Hirth Ventus 2cT|g
VENT|Schempp-Hirth Ventus 2cxM|g
VENT|Schempp-Hirth Ventus 2cxT|g
VNTE|Schempp-Hirth Ventus 3F|g
VENT|Schempp-Hirth Ventus 3M|g
VENT|Schempp-Hirth Ventus 3T|g
VENT|Schempp-Hirth Ventus bT|g
VENT|Schempp-Hirth Ventus cM|g
VENT|Schempp-Hirth Ventus cT|g
A33P|Schleicher AS-33Es|g
A33E|Schleicher AS-33Me|g
A34E|Schleicher AS-34Me|g
AS29|Schleicher ASG-29E|g
AS29|Schleicher ASG-29Es|g
A32E|Schleicher ASG-32EL|g
A32P|Schleicher ASG-32Mi|g
AS25|Schleicher ASH-25E|g
AS25|Schleicher ASH-25M|g
AS25|Schleicher ASH-25Mi|g
AS25|Schleicher ASH-25SL|g
AS26|Schleicher ASH-26E|g
AS30|Schleicher ASH-30Mi|g
AS31|Schleicher ASH-31Mi|g
AS14|Schleicher ASK-14|g
AS16|Schleicher ASK-16|g
AS21|Schleicher ASK-21Mi|g
A20J|Schleicher ASW-20J|b
AS20|Schleicher ASW-20TOP|g
AS22|Schleicher ASW-22BE|g
AS22|Schleicher ASW-22BLE|g
AS22|Schleicher ASW-22M|g
AS24|Schleicher ASW-24E|g
AS24|Schleicher ASW-24TOP|g
AS29|Schleicher ASW-27-18E|g
AS28|Schleicher ASW-28E|g
H269|Schweizer 269|h
H269|Schweizer 269A|h
H269|Schweizer 269B|h
H269|Schweizer 269C|h
H269|Schweizer 269C Sky Knight|h
S330|Schweizer 269D 330|h
S330|Schweizer 269D 333|h
H269|Schweizer 300|h
H269|Schweizer 300 Sky Knight|h
S330|Schweizer 330|h
S330|Schweizer 333|h
G164|Schweizer Ag-Cat|g
G64T|Schweizer Ag-Cat Turbine|t
SA37|Schweizer Condor|g
G164|Schweizer G-164 Ag-Cat|g
G64T|Schweizer G-164 Ag-Cat Turbine|t
G164|Schweizer G-164 Super Ag-Cat|g
G64T|Schweizer G-164 Turbo Ag-Cat|t
H269|Schweizer Hkp5|h
H269|Schweizer Osage|h
SA37|Schweizer RG-8 Condor|g
SA38|Schweizer RU-38A Twin Condor|g
SA8T|Schweizer RU-38B Twin Condor|t
SA37|Schweizer SA-2-37 Condor|g
SA38|Schweizer SA-2-38A Twin Condor|g
SA8T|Schweizer SA-2-38B Twin Condor|t
SG37|Schweizer SGM-2-37|g
H269|Schweizer Sky Knight|h
G164|Schweizer Super Ag-Cat|g
TEAL|Schweizer Teal|g
SG37|Schweizer TG-7|g
H269|Schweizer TH-300|h
H269|Schweizer TH-55 Osage|h
TEAL|Schweizer TSC-1 Teal|g
G64T|Schweizer Turbo Ag-Cat|t
SA38|Schweizer Twin Condor (piston)|g
SA8T|Schweizer Twin Condor (turbine)|t
CP13|Scintex CP-1310 Super Emeraude|g
CP13|Scintex CP-1315 Super Emeraude|g
CP13|Scintex CP-1330 Super Emeraude|g
CP30|Scintex CP-301 Emeraude|g
CP30|Scintex CP-315 Emeraude|g
CP30|Scintex Emeraude|g
RUBI|Scintex ML-250 Rubis|g
RUBI|Scintex Rubis|g
CP13|Scintex Super Emeraude|g
PETR|Scoda Super Petrel|g
BDOG|Scottish Aviation Bulldog|g
BDOG|Scottish Aviation Fpl61|g
BDOG|Scottish Aviation SA-3 Bulldog|g
BDOG|Scottish Aviation Sk61|g
TPIN|Scottish Aviation Twin Pioneer|g
SCW1|Scwal 101|g
SB7|Seabird SB-7 Seeker|g
SB7|Seabird Seeker|g
JAB4|Seabird Yamamah J430|g
SHEA|Seaflight Shearwater|g
SEAW|Seawind|g
SEAT|Seawind Turbine Seawind|t
PA23|Seguin Geronimo|g
PA34|Seguin Princess|g
FLCO|Selex Es Falco|g
FLCO|Selex Galileo Falco|g
JAGR|Sepecat Jaguar|b
JAGR|Sepecat Shamsher|b
F8L|Sequoia F-8L Falco|g
F8L|Sequoia Falco|g
G164|Serv-Aero Ag-Cat-Leo|g
G164|Serv-Aero G-164 Ag-Cat-Leo|g
SS2P|Serv-Aero S-2 Thrush (piston conversions)|g
SS2T|Serv-Aero S-2 Thrush (turboprop conversions)|t
SS2P|Serv-Aero Thrush (piston conversions)|g
SS2T|Serv-Aero Thrush (turboprop conversions)|t
SERA|Servoplant Aerocraft|g
AS32|Sf AS-532 Cougar|h
AS32|Sf Cougar|h
F18H|Sf FA-18 Hornet|b
F18H|Sf Hornet|b
SGRA|Sg Aviation Rally|g
SSTM|Sg Aviation Sea Storm|g
STRM|Sg Aviation Storm|g
S400|Sgau Kapitan|g
S202|Sgau S-202|g
S400|Sgau S-400 Kapitan|g
YAST|Sgau Yastreb|g
AN12|Shaanxi Y-8|t
BU81|Shadin Aeropony|g
BU81|Shadin S-10 Aeropony|g
MD82|Shanghai MD-82|b
MD83|Shanghai MD-83|b
MD90|Shanghai MD-90|b
H269|Shanghai Sikorsky Shen 2|h
H269|Shanghai Sikorsky Shen 3|h
S330|Shanghai Sikorsky Shen 4|h
SASH|Shark|g
SHRK|Shark|g
C162|Shenyang 162 Skycatcher|g
MG17|Shenyang F-5|b
MG19|Shenyang F-6|b
J8B|Shenyang F-8T|b
MG17|Shenyang FT-5|b
SU27|Shenyang J-11|b
SU27|Shenyang J-15|b
SU27|Shenyang J-16|b
MG17|Shenyang J-5|b
MG19|Shenyang J-6|b
J8A|Shenyang J-8A|b
J8B|Shenyang J-8B|b
J8B|Shenyang J-8D|b
J8A|Shenyang J-8E|b
J8B|Shenyang J-8F|b
J8B|Shenyang J-8H|b
J8B|Shenyang J-8T|b
MG17|Shenyang JJ-5|b
MG19|Shenyang JJ-6|b
MG19|Shenyang JZ-6|b
J8A|Shenyang JZ-8|b
J8B|Shenyang JZ-8F|b
HU1|Shenyang Sailplane HU-1 Seagull|g
HU2|Shenyang Sailplane HU-2 Petrel|g
HU2|Shenyang Sailplane Petrel|g
HU1|Shenyang Sailplane Seagull|g
C162|Shenyang Skycatcher|g
SHER|Sherpa|g
SHER|Sherpa C-400|g
SHRT|Sherpa K-650T|t
TB20|Shijiazhuang LE-500 Little Eagle|g
TB20|Shijiazhuang LE-500 Xiaoying|g
TB20|Shijiazhuang Little Eagle|g
TB20|Shijiazhuang Xiaoying|g
AN2|Shijiazhuang Y-5|g
US2|Shinmaywa US-2|t
MOR2|Shinn 2150|g
SH33|Short 330|t
SH36|Short 360|t
BELF|Short Belfast|t
SH33|Short C-23 Sherpa|t
CNBR|Short Canberra|b
SAND|Short S-25 Sandringham|g
TUCA|Short S-312 Tucano|t
SAND|Short Sandringham|g
BELF|Short SC-5 Belfast|t
SC7|Short SC-7 Skyliner|t
SC7|Short SC-7 Skyvan|t
SH33|Short SD3-30|t
SH36|Short SD3-60|t
SH33|Short Sherpa|t
SC7|Short Skyliner|t
SC7|Short Skyvan|t
TUCA|Short Tucano|t
YUNO|Shuya Yunona|g
F600|Siai-Marchetti Canguro|t
FN33|Siai-Marchetti FN-333 Riviera|g
M345|Siai-Marchetti M-345|b
FN33|Siai-Marchetti Riviera|g
S05F|Siai-Marchetti S-205-18F|g
S05R|Siai-Marchetti S-205-18R|g
S05F|Siai-Marchetti S-205-20F|g
S05R|Siai-Marchetti S-205-20R|g
S05R|Siai-Marchetti S-205-22R|g
S208|Siai-Marchetti S-208|g
S211|Siai-Marchetti S-211|b
F260|Siai-Marchetti SF-260|g
F260|Siai-Marchetti SF-260A|g
F260|Siai-Marchetti SF-260B|g
F260|Siai-Marchetti SF-260C|g
F260|Siai-Marchetti SF-260D|g
F260|Siai-Marchetti SF-260E|g
F260|Siai-Marchetti SF-260F|g
F260|Siai-Marchetti SF-260M|g
F26T|Siai-Marchetti SF-260T|t
F260|Siai-Marchetti SF-260W Warrior|g
F600|Siai-Marchetti SF-600 Canguro|t
SM19|Siai-Marchetti SM-1019|t
F260|Siai-Marchetti Warrior|g
S223|Siat 223 Flamingo|g
S223|Siat Flamingo|g
MI8|Sichuan Lantian Mi-17|h
MI8|Sichuan Lantian Mi-171|h
H60|Sikorsky AH-60 Black Hawk|h
S76|Sikorsky AUH-76|h
H60|Sikorsky Black Hawk|h
S61|Sikorsky CH-124 Sea King|h
S92|Sikorsky CH-148 Cyclone|h
S55P|Sikorsky CH-19|h
S61R|Sikorsky CH-3|h
S58P|Sikorsky CH-34 Chocktaw|h
H53|Sikorsky CH-53A Sea Stallion|h
H53|Sikorsky CH-53A Yasur|h
H53|Sikorsky CH-53C|h
H53|Sikorsky CH-53D Sea Stallion|h
H53S|Sikorsky CH-53E Super Stallion|h
H53|Sikorsky CH-53G|h
H53S|Sikorsky CH-53K King Stallion|h
S64|Sikorsky CH-54 Tarhe|h
S55P|Sikorsky Chickasaw|h
S58P|Sikorsky Chocktaw|h
S92|Sikorsky Cyclone|h
SB1|Sikorsky Defiant|h
H60|Sikorsky Desert Hawk|h
S76|Sikorsky Eagle|h
H60|Sikorsky EH-60 Black Hawk|h
H60|Sikorsky Firehawk|h
S55P|Sikorsky H-19|h
S55P|Sikorsky H-19 Chickasaw|h
R4|Sikorsky H-4 Hoverfly|h
S51|Sikorsky H-5|h
S76|Sikorsky H-76 Eagle|h
S92|Sikorsky H-92 Superhawk|h
S92|Sikorsky Helibus|h
S55P|Sikorsky HH-19|h
S61R|Sikorsky HH-3|h
S61R|Sikorsky HH-3 Pelican|h
S58P|Sikorsky HH-34 Seahorse|h
S62|Sikorsky HH-52 Seaguard|h
H53|Sikorsky HH-53|h
H60|Sikorsky HH-60 Black Hawk|h
H60|Sikorsky HH-60 Jayhawk|h
H60|Sikorsky HH-60 Pave Hawk|h
H60|Sikorsky HH-60 Rescue Hawk|h
H60|Sikorsky HM-2 Blackhawk|h
S51|Sikorsky HO3S|h
S55P|Sikorsky HO4S|h
S52|Sikorsky HO5S|h
R4|Sikorsky Hoverfly|h
S55P|Sikorsky HRS|h
S58P|Sikorsky HSS-1 Seabat|h
S61|Sikorsky HSS-2 Sea King|h
S58P|Sikorsky HUS Seahorse|h
H60|Sikorsky Jayhawk|h
H60|Sikorsky JUH-60 Black Hawk|h
H53S|Sikorsky King Stallion|h
H60|Sikorsky Knighthawk|h
H53S|Sikorsky MH-53E Sea Dragon|h
H53|Sikorsky MH-53H|h
H53|Sikorsky MH-53J|h
H60|Sikorsky MH-60 Black Hawk|h
H60|Sikorsky MH-60 Knighthawk|h
H60|Sikorsky MH-60 Strikehawk|h
H60|Sikorsky NSH-60 Seahawk|h
S61|Sikorsky Nuri|h
H60|Sikorsky Ocean Hawk|h
H60|Sikorsky Pave Hawk|h
S61R|Sikorsky Pelican|h
R4|Sikorsky R-4 Hoverfly|h
S51|Sikorsky R-5|h
S97|Sikorsky Raider|h
H60|Sikorsky Rescue Hawk|h
H53|Sikorsky RH-53 Sea Stallion|h
SB1|Sikorsky S-100 Defiant|h
H269|Sikorsky S-300|h
S330|Sikorsky S-333|h
S38|Sikorsky S-38 Replica|g
S39|Sikorsky S-39|g
S434|Sikorsky S-434|h
S51|Sikorsky S-51|h
S52|Sikorsky S-52|h
S55P|Sikorsky S-55|h
S55P|Sikorsky S-55A|h
S55P|Sikorsky S-55C|h
S55T|Sikorsky S-55T|h
S58P|Sikorsky S-58|h
S58P|Sikorsky S-58B|h
S58P|Sikorsky S-58C|h
S58P|Sikorsky S-58D|h
S58T|Sikorsky S-58DT|h
S58T|Sikorsky S-58ET|h
S58T|Sikorsky S-58T|h
S61|Sikorsky S-61A|h
S61|Sikorsky S-61A Nuri|h
S61|Sikorsky S-61B|h
S61|Sikorsky S-61D|h
S61|Sikorsky S-61L|h
S61|Sikorsky S-61N|h
S61R|Sikorsky S-61R|h
S62|Sikorsky S-62|h
S64|Sikorsky S-64 Skycrane|h
H53|Sikorsky S-65|h
H53|Sikorsky S-65 Yasur|h
H60|Sikorsky S-70|h
H60|Sikorsky S-70 Black Hawk|h
H60|Sikorsky S-70 Desert Hawk|h
H60|Sikorsky S-70 Firehawk|h
H60|Sikorsky S-70 Super Blue Hawk|h
H60|Sikorsky S-70 Thunderhawk|h
S76|Sikorsky S-76|h
S76|Sikorsky S-76 Spirit|h
H53S|Sikorsky S-80|h
S92|Sikorsky S-92 Helibus|h
S97|Sikorsky S-97 Raider|h
H53S|Sikorsky Sea Dragon|h
S61|Sikorsky Sea King|h
H53|Sikorsky Sea Stallion|h
S58P|Sikorsky Seabat|h
S62|Sikorsky Seaguard|h
H60|Sikorsky Seahawk|h
S58P|Sikorsky Seahorse|h
S61|Sikorsky SH-3 Sea King|h
S58P|Sikorsky SH-34 Seabat|h
H60|Sikorsky SH-60 Ocean Hawk|h
H60|Sikorsky SH-60 Seahawk|h
S64|Sikorsky Skycrane|h
X49|Sikorsky SpeedHawk|h
S76|Sikorsky Spirit|h
H60|Sikorsky Strikehawk|h
H60|Sikorsky Super Blue Hawk|h
H53S|Sikorsky Super Stallion|h
S92|Sikorsky Superhawk|h
S64|Sikorsky Tarhe|h
H53|Sikorsky TH-53|h
H60|Sikorsky Thunderhawk|h
S55P|Sikorsky UH-19|h
S55P|Sikorsky UH-19 Chickasaw|h
S61|Sikorsky UH-3 Sea King|h
S58P|Sikorsky UH-34 Seahorse|h
H60|Sikorsky UH-60 Black Hawk|h
H60|Sikorsky UH-60 Firehawk|h
H60|Sikorsky UH-60 Yanshuf|h
S61|Sikorsky VH-3 Sea King|h
H53|Sikorsky VH-53 Sea Stallion|h
H60|Sikorsky VH-60 White Hawk|h
H60|Sikorsky White Hawk|h
X2|Sikorsky X-2|h
X49|Sikorsky X-49 SpeedHawk|h
H60|Sikorsky Yanshuf|h
H53|Sikorsky Yasur|h
SB1|Sikorsky-Boeing Defiant|h
SB1|Sikorsky-Boeing SB-1 Defiant|h
TWST|Silence Twister|g
SILH|Silhouette|g
SILH|Silhouette SA-60 Silhouette|g
L8|Silvaire|g
L8|Silvaire 8 Silvaire|g
SH4|Silvercraft SH-4|h
AR1|Silverlight American Ranger 1|h
AR1|Silverlight AR-1 American Ranger 1|h
HAHU|Sindlinger Hawker Hurricane|g
HAHU|Sindlinger HH-1 Hawker Hurricane|g
A4|Singapore A-4 Super Skyhawk|b
AS32|Singapore AS-332 Super Puma|h
S211|Singapore S-211|b
AS32|Singapore Super Puma|h
A4|Singapore Super Skyhawk|b
A4|Singapore TA-4 Super Skyhawk|b
SJ30|Sino Swearingen SJ-30|b
S200|Sipa Minijet|b
S200|Sipa S-200 Minijet|b
S900|Sipa S-901|g
S900|Sipa S-902|g
S900|Sipa S-903|g
S900|Sipa S-904|g
MJ2|Siravia MJ-22 Tempête|g
MJ2|Siravia Tempête|g
SF2|Sisler Cygnet|g
SF2|Sisler SF-2 Cygnet|g
CORR|Sivel Corriedale|g
CORR|Sivel SD-27 Corriedale|g
FRNT|Sky Raider Frontier|g
RAID|Sky Raider Super Sky Raider|g
ARV1|Skycraft ARV Super 2|g
ARV1|Skycraft Super 2|g
SD26|Skydancer SD-260|g
SK10|Skyeton K-10 Swift|g
SK10|Skyeton Swift|g
FOX|Skyfox CA-25 Gazelle|g
FOX|Skyfox CA-25 Impala|g
FOX|Skyfox Gazelle|g
FOX|Skyfox Impala|g
SALB|Skygear Albatross|g
SCOM|Skygear Comet|g
S122|Skyline Pchelka|g
S122|Skyline SL-122 Pchelka|g
SKYO|Skyote|g
FOX|Skystar Kitfox|g
VIX|Skystar Kitfox Vixen|g
VIX|Skystar Kitfox Voyager|g
PULS|Skystar Pulsar|g
SW18|Skywood SW-18 Teddy|g
SW18|Skywood Teddy|g
STOR|Slepcev SS-4 Storch|g
STOR|Slepcev Storch|g
SLK3|Slick 360|g
SLK5|Slick 540|g
SLG2|Sling 2|g
SLG4|Sling 4|g
SLH4|Sling 4 High Wing|g
SLG4|Sling 4 TSi|g
SLG2|Sling LSA|g
RF6|Slingsby Firefly|g
NIPR|Slingsby Nipper|g
RF6|Slingsby T-3 Firefly|g
NIPR|Slingsby T-66 Nipper|g
RF6|Slingsby T-67 Firefly|g
DFLY|Slipstream Dragonfly|g
GSIS|Slipstream Genesis|g
GSIS|Slipstream Revelation|g
SCEP|Slipstream Scepter|g
SBLS|Slipstream SkyBlaster|g
SQES|Slipstream SkyQuest|g
GSIS|Slipstream Ultra Sport|g
PETR|Sman Pétrel|g
MD3|Sme AeroTiga|g
MD3|Sme MD-3 AeroTiga|g
MD3|Sme MD-3 Tiga|g
MD3|Sme Tiga|g
DSA1|Smith (1) DSA-1 Miniplane|g
DSA1|Smith (1) Miniplane|g
TERM|Smith (2) Termite|g
SACR|Smith (3) Acro Advanced|g
PA18|Smith Aviation PA-18 Super Cub|g
P18T|Smith Aviation PA-18T Super Cub|t
PA18|Smith Aviation Super Cub (PA-18)|g
P18T|Smith Aviation Super Cub (PA-18T)|t
SIDE|Smyth S Sidewinder|g
SIDE|Smyth Sidewinder|g
SNAD|Snobird 636 Snobird Adventurer|h
SNAD|Snobird Adventurer|h
SS2P|Snow S-2|g
CP30|Soca CP-301 Emeraude|g
CP30|Soca Emeraude|g
ST10|Socata Diplomate|g
TB30|Socata Epsilon|g
RALL|Socata Gabier|g
RALL|Socata Gaillard|g
RALL|Socata Galopin|g
RALL|Socata Galérien|g
RALL|Socata Garnement|g
RALL|Socata Gaucho|g
RALL|Socata Guerrier|g
GY80|Socata GY-80 Horizon|g
GY80|Socata Horizon|g
RALL|Socata Minerva|g
RALL|Socata MS-880 Rallye 100|g
RALL|Socata MS-880 Rallye Club|g
RALL|Socata MS-883 Rallye 115|g
RALL|Socata MS-884 Rallye Minerva|g
RALL|Socata MS-887 Rallye 125|g
RALL|Socata MS-892 Rallye 150|g
RALL|Socata MS-892 Rallye Commodore|g
RALL|Socata MS-893 Gaillard|g
RALL|Socata MS-893 Rallye Commodore|g
RALL|Socata MS-894 Minerva|g
TB31|Socata Omega|t
TB20|Socata Pashosh|g
ST10|Socata Provence|g
RALL|Socata Rallye 100|g
RALL|Socata Rallye 115|g
RALL|Socata Rallye 125|g
RALL|Socata Rallye 150|g
RALL|Socata Rallye 235|g
RALL|Socata Rallye Club|g
RALL|Socata Rallye Commodore|g
RALL|Socata Rallye Minerva|g
ST10|Socata ST-10 Diplomate|g
ST10|Socata ST-10 Provence|g
ST10|Socata ST-10 Super Horizon|g
ST10|Socata Super Horizon|g
TAMP|Socata Tampico|g
GA7|Socata Tangara|g
TOBA|Socata TB-10 Tobago|g
TB20|Socata TB-20 Pashosh|g
TB20|Socata TB-20 Trinidad|g
TOBA|Socata TB-200 Tobago|g
TB21|Socata TB-21 Trinidad TC|g
TB30|Socata TB-30 Epsilon|g
TB31|Socata TB-31 Omega|t
GA7|Socata TB-360 Tangara|g
TAMP|Socata TB-9 Tampico|g
TBM7|Socata TBM-700A|t
TBM7|Socata TBM-700B|t
TBM7|Socata TBM-700C|t
TBM8|Socata TBM-700N (TBM-850)|t
TBM9|Socata TBM-700N (TBM-900)|t
TBM9|Socata TBM-700N (TBM-910)|t
TBM9|Socata TBM-700N (TBM-930)|t
TBM8|Socata TBM-850|t
TBM9|Socata TBM-900|t
TBM9|Socata TBM-910|t
TBM9|Socata TBM-930|t
TOBA|Socata Tobago|g
TB20|Socata Trinidad|g
TB21|Socata Trinidad TC|g
SOK2|Soko 2|g
G2GL|Soko G-2 Galeb|b
G4SG|Soko G-4 Super Galeb|b
G2GL|Soko Galeb|b
GAZL|Soko H-45 Partizan|h
GAZL|Soko HN-42 Partizan|h
GAZL|Soko HN-45 Partizan|h
GAZL|Soko HO-42 Partizan|h
JAST|Soko IJ-21 Jastreb|b
JAST|Soko J-1 Jastreb|b
KRAG|Soko J-20 Kraguj|g
JAST|Soko J-21 Jastreb|b
JAST|Soko Jastreb|b
KRAG|Soko Kraguj|g
G2GL|Soko N-60 Galeb|b
G4SG|Soko N-62 Super Galeb|b
JAST|Soko NJ-21 Jastreb|b
KRAG|Soko P-2 Kraguj|g
GAZL|Soko Partizan|h
JAST|Soko RJ-1 Jastreb|b
GAZL|Soko SA-341 Partizan|h
GAZL|Soko SA-342 Partizan|h
G4SG|Soko Super Galeb|b
JAST|Soko TJ-1 Jastreb|b
JAST|Soko TJ-21 Jastreb|b
YURO|Soko-Cniar J-22 Orao|b
YURO|Soko-Cniar NJ-22 Orao|b
YURO|Soko-Cniar Orao|b
SOL1|Solar Impulse 1|g
SOL2|Solar Impulse 2|g
B47T|Soloy Bell 47|h
H12T|Soloy Hiller UH-12|h
C06T|Soloy Turbine 206|t
C07T|Soloy Turbine 207|t
SLG2|Sonaca S-2|g
SLG2|Sonaca S-200|g
SLG2|Sonaca S-201|g
SONX|Sonex|g
JSX|Sonex JSX SubSonex|b
ONEX|Sonex Onex|g
JSX|Sonex SubSonex|b
WAIX|Sonex Waiex|g
XNOS|Sonex Xenos|g
CAML|Sopwith Camel|g
CAML|Sopwith Camel Replica|g
SPUP|Sopwith Pup|g
SPUP|Sopwith Pup Replica|g
STRI|Sopwith Triplane Replica|g
SNS9|Sorrell EXP-2|g
SNS2|Sorrell Guppy|g
SNS7|Sorrell Hiperbipe|g
SNS2|Sorrell SNS-2 Guppy|g
SNS7|Sorrell SNS-7 Hiperbipe|g
SNS9|Sorrell SNS-9 EXP-2|g
SD2|Spacek SD-2 SportMaster|g
SD2|Spacek SportMaster|g
SP7|Spartan 7 Executive|g
SP7|Spartan Executive|g
SP7|Spartan UC-71 Executive|g
SPC2|Specter 2|g
SP33|Spectrum Independence|b
SP33|Spectrum S-33 Independence|b
ST1|Speedtwin|g
ST1|Speedtwin E2E Speedtwin|g
S12|Spencer Air Car|g
ACJR|Spencer Air Car Junior|g
S12|Spencer S-12 Air Car|g
DAL1|Spezio DAL-1 Tuholer|g
DAL1|Spezio Tuholer|g
PNTH|Sport Performance Panther|g
SRAC|Sport Racer|g
SF25|Sportavia-Putzer Falke|g
SF31|Sportavia-Putzer Milan|g
RF4|Sportavia-Putzer RF-4|g
RF5|Sportavia-Putzer RF-5|g
RF5|Sportavia-Putzer RF-5 Sperber|g
RS18|Sportavia-Putzer RS-180 Sportsman|g
SF25|Sportavia-Putzer SF-25 Falke|g
SF31|Sportavia-Putzer SFS-31 Milan|g
RF5|Sportavia-Putzer Sperber|g
RS18|Sportavia-Putzer Sportsman|g
SCII|SportCopter 2|h
LK17|Sportine Aviacija LAK-17AT|g
LK19|Sportine Aviacija LAK-19T|g
LK20|Sportine Aviacija LAK-20M|g
S107|Spratt 107|g
WS22|Spring Sprint|g
WS22|Spring WS-202 Sprint|g
SA6E|Sreya Envoy|t
SA6E|Sreya SA-6 Envoy|t
BU31|Ssh Jungmann|g
BU31|Ssh T-131 Jungmann|g
PARL|St. Croix Pietenpol Aerial|g
CAMP|St. Croix Pietenpol Aircamper|g
STRI|St. Croix Sopwith Triplane|g
C185|St. Just Super Cyclone|g
SV4|Stampe SV-4|g
SL1|Star-Lite|g
SL1|Star-Lite SL-1 Star-Lite|g
AS80|Starck AS-80 Holiday|g
AS80|Starck Holiday|g
FIBO|Starfire Firebolt Convertible|g
CP30|Stark CP-301 Emeraude|g
D31|Stark D-31 Turbulent|g
CP30|Stark Emeraude|g
D31|Stark Turbulent|g
SPA2|Stark-Trefethen Sport-Aire 2|g
SK70|Starkraft SK-700|g
T211|Starpac Phoenix Flyer|g
STFF|Statler Firefly|g
CE27|Status|g
CE27|Status Avia SA-1 Status|g
ST30|Staudacher S-300|g
ST60|Staudacher S-600|g
ST4|Stearman 4 Junior Speedmail|g
ST4|Stearman 4 Senior Speedmail|g
ST6|Stearman 6 Cloudboy|g
ST75|Stearman 75 Kaydet|g
ST3|Stearman C-3|g
ST6|Stearman Cloudboy|g
ST4|Stearman Junior Speedmail|g
ST75|Stearman Kaydet|g
ST75|Stearman PT-13 Kaydet|g
ST75|Stearman PT-17 Kaydet|g
ST4|Stearman Senior Speedmail|g
ST4|Stearman Speedmail|g
ST6|Stearman YPT-9|g
BOLT|Steen Skybolt|g
S10S|Stemme Chrysalis|g
GX|Stemme GX|g
S15U|Stemme Patroller|g
GX|Stemme Remos GX|g
S10S|Stemme S-10|g
S10S|Stemme S-10 Chrysalis|g
S12S|Stemme S-12 Twin Voyager|g
S15S|Stemme S-15|g
S15U|Stemme S-15 Patroller|g
S6|Stemme S-6|g
S12S|Stemme Twin Voyager|g
AKRO|Stephens Akro|g
ST87|Stern Europlane|g
ST87|Stern ST-87 Europlane|g
SM01|Stern-Mallick SM-01 Vega|g
SM01|Stern-Mallick Vega|g
S51D|Stewart (1) S-51D|g
FOOF|Stewart (2) Foo Fighter|g
HEAD|Stewart (2) Headwind|g
HEAD|Stewart (2) JD-1 Headwind|g
FOOF|Stewart (2) JD-2 Foo Fighter|g
HEAD|Stewart (2) SAC-1 Headwind|g
S10|Stinson 10 Voyager|g
S10|Stinson 105|g
S108|Stinson 108 Station Wagon|g
S108|Stinson 108 Voyager|g
TRMA|Stinson A Tri-Motor|g
RELI|Stinson AT-19 Reliant|g
S10|Stinson HW-75|g
S10|Stinson HW-80|g
L5|Stinson L-5 Sentinel|g
L5|Stinson OY Sentinel|g
RELI|Stinson Reliant|g
L5|Stinson Sentinel|g
SM60|Stinson SM-6000 Tri-Motor|g
RELI|Stinson SR Reliant|g
S108|Stinson Station Wagon|g
SM60|Stinson T Tri-Motor|g
TRMA|Stinson Tri-Motor (A)|g
SM60|Stinson Tri-Motor (SM-6000/T)|g
L5|Stinson U-19 Sentinel|g
L5|Stinson V-76 Sentinel|g
RELI|Stinson V-77 Reliant|g
S10|Stinson Voyager (10)|g
S108|Stinson Voyager (108)|g
SA6|Stits Flut-R-Bug|g
SA3|Stits Playboy|g
SA11|Stits Playmate|g
SA11|Stits SA-11 Playmate|g
SA3|Stits SA-3 Playboy|g
SA6|Stits SA-6 Flut-R-Bug|g
SA7|Stits SA-7 Sky-Coupe|g
SA7|Stits Sky-Coupe|g
GLAS|Stoddard-Hamilton Glasair|g
GLST|Stoddard-Hamilton GlaStar|g
GLST|Stoddard-Hamilton SH-4 GlaStar|g
GLTU|Stoddard-Hamilton Turbine Glasair|t
SA70|Stolp Acroduster|g
SA75|Stolp Acroduster Too|g
SA10|Stolp SA-100 Starduster|g
SA30|Stolp SA-300 Starduster Too|g
SA50|Stolp SA-500 Starlet|g
SA70|Stolp SA-700 Acroduster|g
SA75|Stolp SA-750 Acroduster Too|g
SA10|Stolp Starduster|g
SA30|Stolp Starduster Too|g
SA50|Stolp Starlet|g
SDUS|Stolp Super Starduster|g
STOR|Storch|g
STOR|Storch Aviation SS-4 Storch|g
STOR|Storch Aviation SS-4 Super Storch|g
STOR|Storch Aviation Super Storch|g
SGRA|Stormaircraft Rally|g
STRM|Stormaircraft Storm|g
UL10|Streamline Welding 10 Ultimate Competitor|g
UL10|Streamline Welding 10 Ultimate Winner|g
UL20|Streamline Welding 20 Ultimate Companion|g
UL20|Streamline Welding Ultimate Companion|g
UL10|Streamline Welding Ultimate Competitor|g
UL10|Streamline Welding Ultimate Winner|g
STRA|Striplin Lone Ranger|g
STRA|Striplin Sky Ranger|g
STR2|Strojnik S-2|g
ALO2|Sud Alouette 2|h
ALO3|Sud Alouette 3|h
FOUG|Sud CM-170R Magister|b
DJIN|Sud Djinn|h
T28|Sud Fennec|g
GAZL|Sud Gazelle|h
GY80|Sud GY-80 Horizon|g
GY80|Sud Horizon|g
LAMA|Sud Lama|h
FOUG|Sud Magister|b
PUMA|Sud Puma|h
S58P|Sud S-58|h
LAMA|Sud SA-315 Lama|h
ALO3|Sud SA-316 Alouette 3|h
ALO2|Sud SA-318 Alouette 2|h
ALO2|Sud SA-3180 Alouette 2|h
ALO3|Sud SA-319 Alouette 3|h
FREL|Sud SA-321 Super Frelon|h
PUMA|Sud SA-330 Puma|h
GAZL|Sud SA-341 Gazelle|h
GAZL|Sud SA-342 Gazelle|h
ALO2|Sud SE-313 Alouette 2|h
ALO2|Sud SE-3130 Alouette 2|h
ALO3|Sud SE-3160 Alouette 3|h
DJIN|Sud SO-1221 Djinn|h
VAUT|Sud SO-4050 Vautour|b
FREL|Sud Super Frelon|h
T28|Sud T-28 Fennec|g
VAUT|Sud Vautour|b
ALO2|Sud-Est Alouette 2|h
ALO2|Sud-Est SE-3130 Alouette 2|h
DJIN|Sud-Ouest Djinn|h
DJIN|Sud-Ouest SO-1221 Djinn|h
FOUG|Sudflug CM-170R Magister|b
FOUG|Sudflug Magister|b
S37|Sukhoi Berkut|b
SU27|Sukhoi J-11|b
SU27|Sukhoi JJ-11|b
S37|Sukhoi S-37 Berkut|b
SU25|Sukhoi Scorpion|b
SU17|Sukhoi Su-17|b
SU17|Sukhoi Su-20|b
SU17|Sukhoi Su-22|b
SU24|Sukhoi Su-24|b
SU25|Sukhoi Su-25|b
SU25|Sukhoi Su-25 Scorpion|b
SU26|Sukhoi Su-26|g
SU27|Sukhoi Su-27|b
SU25|Sukhoi Su-28|b
SU29|Sukhoi Su-29|g
SU27|Sukhoi Su-30|b
SU31|Sukhoi Su-31|g
SU27|Sukhoi Su-32|b
SU27|Sukhoi Su-33|b
SU27|Sukhoi Su-34|b
SU27|Sukhoi Su-35|b
SU27|Sukhoi Su-37|b
SU38|Sukhoi Su-38|g
SU25|Sukhoi Su-39|b
S37|Sukhoi Su-47 Berkut|b
SU57|Sukhoi Su-57|b
SU7|Sukhoi Su-7|b
SU80|Sukhoi Su-80|t
SU95|Sukhoi Superjet 100-95|b
SU57|Sukhoi T-50|b
C337|Summit O2-337 Sentry|g
C337|Summit Sentry|g
T18|Sunderland S-18|g
AURA|Sunward Aurora|g
S160|Sunward SA160|g
AURA|Sunward SA60 Aurora|g
AURA|Sunward SA70 Aurora|g
APUP|Supapup Aeropup|g
PA18|Super 18|g
PA18|Super 18 S-18 Super 18|g
CHIP|Super-Chipmunk|g
SASP|Supermarine Aircraft Spitfire Mk25|g
SASP|Supermarine Aircraft Spitfire Mk26|g
SPIT|Supermarine Seafire|g
SPIT|Supermarine Spitfire|g
BE65|Swearingen 800 (65)|g
BE80|Swearingen 800 (80)|g
BE50|Swearingen Excalibur|g
SW2|Swearingen Merlin 2|t
SW3|Swearingen Merlin 3|t
SW4|Swearingen Merlin 4|t
SW4|Swearingen Metro|t
SW4|Swearingen SA-226AT Merlin 4|t
SW3|Swearingen SA-226T Merlin 3|t
SW3|Swearingen SA-226TB Merlin 3|t
SW4|Swearingen SA-226TC Metro|t
SW2|Swearingen SA-26 Merlin 2|t
SJ30|Swearingen SJ-30|b
SX30|Swearingen SX-300|g
BE9L|Swearingen Taurus 90|t
TAYB|Swick-T|g
RISN|Swiss Excellence Risen|g
SYMP|Symphony|g
SYMP|Symphony SA-160 Symphony|g
SKRA|Synairgie Sky Ranger|g
SZ9M|Szd Bocian M-2000|g
SZ45|Szd Ogar|g
SZ45|SZD-45 Ogar|g
SZ9M|SZD-9bis Bocian M-2000|g
CORO|T & T Aviation Falcon|g
ANKA|Tai Anka|g
AS32|Tai AS-532 Cougar|h
CN35|Tai CN-235|t
CN35|Tai CN-235 Persuader|t
AS32|Tai Cougar|h
F16|Tai F-16 Fighting Falcon|b
F16|Tai Fighting Falcon|b
HURK|Tai Hürkuş|t
KT1|Tai KT-1|t
CN35|Tai Persuader|t
F260|Tai SF-260|g
A129|Tai T-129|h
HURK|Tai TT-32 Hürkuş|t
ZIU|Tai ZIU|g
DUB2|Taifun DMZ-2 Osa|g
DUB2|Taifun Osa|g
TD3|Taiwan Dancer Alluvion Legend|g
TD1|Taiwan Dancer TD-1|g
TD3|Taiwan Dancer TD-3 Alluvion Legend|g
TJET|TAM-Jet|b
COMU|Tamarind Commuter|h
COMU|Tamarind H-1 Commuter|h
VTOR|Taneja AP-68TP-600 Viator|t
NAL2|Taneja Hansa|g
NAL2|Taneja NALLA-2 Hansa|g
P68|Taneja Observer|g
P68|Taneja P-68|g
P68|Taneja P-68 Observer|g
T211|Taneja T-211|g
VTOR|Taneja Viator|t
LEVI|Tapanee Levitation 4|g
PEGZ|Tapanee Pegazair|g
E2CB|Taylor (1) Cub (E-2)|g
J2|Taylor (1) Cub (J-2)|g
E2CB|Taylor (1) E-2 Cub|g
J2|Taylor (1) J-2 Cub|g
COOT|Taylor (2) Coot|g
MIMP|Taylor (2) Mini-Imp|g
COOT|Taylor (2) Super Coot|g
BIRD|Taylor (3) Bird|g
BIRD|Taylor (3) TA-2 Bird|g
BIRD|Taylor (3) TA-3 Bird|g
JT2|Taylor (4) JT-2 Titch|g
JT2|Taylor (4) Titch|g
TF21|Taylor Kits T-Kraft|g
TAYA|Taylor-Young A|g
TAYB|Taylor-Young BC|g
TAYB|Taylor-Young BF|g
TAYB|Taylor-Young BL|g
TA15|Taylorcraft (1) 15 Foursome|g
TA15|Taylorcraft (1) 15 Tourist|g
TF19|Taylorcraft (1) 19 Sportsman|g
TA20|Taylorcraft (1) 20 Ranchwagon|g
TA20|Taylorcraft (1) 20 Seabird|g
TA20|Taylorcraft (1) 20 Topper|g
TA20|Taylorcraft (1) 20 Zephyr 400|g
TAYA|Taylorcraft (1) A|g
TAYB|Taylorcraft (1) Ace|g
TAYB|Taylorcraft (1) BC|g
TAYB|Taylorcraft (1) BC Ace|g
TAYB|Taylorcraft (1) BC Sportsman|g
TAYB|Taylorcraft (1) BC Traveller|g
TAYB|Taylorcraft (1) BC Twosome|g
TAYB|Taylorcraft (1) BF|g
TAYB|Taylorcraft (1) BL|g
TF22|Taylorcraft (1) Classic|g
TAYD|Taylorcraft (1) DC|g
TAYD|Taylorcraft (1) DCO|g
TAYD|Taylorcraft (1) DF|g
TAYD|Taylorcraft (1) DL|g
TF19|Taylorcraft (1) F-19 Sportsman|g
TF21|Taylorcraft (1) F-21|g
TF22|Taylorcraft (1) F-22 Classic|g
TF22|Taylorcraft (1) F-22 Ranger|g
TF22|Taylorcraft (1) F-22 Tracker|g
TF22|Taylorcraft (1) F-22 Tri-Classic|g
TF22|Taylorcraft (1) F-22 Trooper|g
TA15|Taylorcraft (1) Foursome|g
TAYD|Taylorcraft (1) L-2|g
TAYD|Taylorcraft (1) O-57|g
TA20|Taylorcraft (1) Ranchwagon|g
TF22|Taylorcraft (1) Ranger|g
TA20|Taylorcraft (1) Seabird|g
TAYB|Taylorcraft (1) Sportsman (BC)|g
TF19|Taylorcraft (1) Sportsman (F-19)|g
TA20|Taylorcraft (1) Topper|g
TA15|Taylorcraft (1) Tourist|g
TF22|Taylorcraft (1) Tracker|g
TAYB|Taylorcraft (1) Traveller|g
TF22|Taylorcraft (1) Tri-Classic|g
TF22|Taylorcraft (1) Trooper|g
TAYB|Taylorcraft (1) Twosome|g
TA20|Taylorcraft (1) Zephyr 400|g
PLUS|Taylorcraft (2) Auster 1|g
AUS3|Taylorcraft (2) Auster 3|g
AUS4|Taylorcraft (2) Auster 4|g
AUS5|Taylorcraft (2) Auster 5|g
AUS5|Taylorcraft (2) Auster 5 Alpha|g
AUS6|Taylorcraft (2) Auster AOP6|g
J1|Taylorcraft (2) Autocrat|g
AUS3|Taylorcraft (2) E|g
AUS4|Taylorcraft (2) G|g
AUS5|Taylorcraft (2) J|g
J1|Taylorcraft (2) J-1 Autocrat|g
AUS6|Taylorcraft (2) K|g
PLUS|Taylorcraft (2) Plus C|g
PLUS|Taylorcraft (2) Plus D|g
TBM7|TBM-700|t
TBM7|TBM-700A|t
TEAL|Teal|g
TEAL|Teal TSC-1 Teal|g
TRF1|Team Rocket F-1|g
FOXT|Team Tango Foxtrot-4|g
TAGO|Team Tango Tango-2|g
TR20|Tech'Aero TR-200|g
SM92|Technoavia Finist|g
RYSA|Technoavia Rysachok|t
SP91|Technoavia Slava|g
SM20|Technoavia SM-2000|t
Y18T|Technoavia SM-2000P|g
SM92|Technoavia SM-92 Finist|g
SG92|Technoavia SM-92T Turbo Finist|t
Y18T|Technoavia SM-94|g
SG92|Technoavia SMG-92 Turbo Finist|t
SP55|Technoavia SP-55|g
SP91|Technoavia SP-91 Slava|g
SP95|Technoavia SP-95|g
SG92|Technoavia Turbo Finist|t
TFK2|Technoflug Carat|g
TFK2|Technoflug TFK-2 Carat|g
ASTO|Tecnam Astore|g
BRAV|Tecnam Bravo|g
ECHO|Tecnam Eaglet|g
ECHO|Tecnam Echo|g
SNAP|Tecnam FR-01 Snap|g
SNAP|Tecnam FR-100 Snap|g
GOLF|Tecnam Golf|g
TWEN|Tecnam Gran Lusso|g
SIRA|Tecnam P-2002|g
SIRA|Tecnam P-2002 Sierra|g
BRAV|Tecnam P-2004 Bravo|g
P06T|Tecnam P-2006T|g
P208|Tecnam P-2008|g
TWEN|Tecnam P-2010 Gran Lusso|g
TWEN|Tecnam P-2010 Twenty-Ten|g
P212|Tecnam P-2012 Traveller|g
ECHO|Tecnam P-92 Eaglet|g
ECHO|Tecnam P-92 Echo|g
ECHO|Tecnam P-92 SeaSky|g
GOLF|Tecnam P-96 Golf|g
SIRA|Tecnam P-Mentor|g
ECHO|Tecnam SeaSky|g
SIRA|Tecnam Sierra|g
SNAP|Tecnam Snap|g
P212|Tecnam Traveller|g
TWEN|Tecnam Twenty-Ten|g
AEST|Ted Smith Aerostar|g
L11|Temco 11A Sedan|g
L8|Temco 8 Silvaire|g
T35|Temco Buckaroo|g
TNAV|Temco D-16 Twin Navion|g
GC1|Temco GC-1 Swift|g
L11|Temco Sedan|g
L8|Temco Silvaire|g
GC1|Temco Swift|g
T35|Temco T-35 Buckaroo|g
T35|Temco TE-1 Buckaroo|g
TNAV|Temco Twin Navion|g
BD4|Tennessee Valley BD-4|g
SS2T|Terr-Mar Turbo Sea Thrush|t
TSTN|Terrafugia Transition|g
T30|Terzi Katana|g
STIL|Terzi Stiletto|g
T30|Terzi T-30 Katana|g
STIL|Terzi T-9 Stiletto|g
TS14|Test Bonus|g
TS14|Test TST-14 Bonus|g
COLT|Texas Aircraft Colt|g
COLT|Texas Aircraft TA-01|g
F3F|Texas Airplane F3F Replica|g
F3F|Texas Airplane G-11 Replica|g
F3F|Texas Airplane G-32 Replica|g
M74|Texas Helicopter M-74 Wasp|h
M74|Texas Helicopter Wasp|h
PA11|Texas Sport (TX-11)|g
J3|Texas Sport (TX-3)|g
PA11|Texas Sport TX-11 Texas Sport|g
J3|Texas Sport TX-3 Texas Sport|g
BE22|Textron 220 Denali|t
E530|Textron Airland E530 Scorpion|b
E530|Textron Airland Scorpion|b
BE22|Textron Denali|t
CX5|Thatcher CX-5|g
T19|Thk Speedfire|g
T19|Thk T-19 Speedfire|g
T19|Thk T-19 Türkkuşu|g
T19|Thk Türkkuşu|g
T18|Thorp T-18 Tiger|g
T211|Thorp T-211|g
T18|Thorp Tiger|g
SS2P|Thrush 400|g
A660|Thrush S-2R-660 Turbo Thrush 660|t
SS2P|Thrush S-2R-R1340 Trush 400|g
SS2T|Thrush S-2R-T34 Turbo Thrush|t
SS2T|Thrush S-2R-T65 Turbo Thrush 550|t
SS2T|Thrush S-2RHG-T34 Turbo Thrush 510|t
SS2T|Thrush S-2RHG-T65 Turbo Thrush 550|t
SS2T|Thrush Turbo Thrush (S-2R-T34)|t
SS2T|Thrush Turbo Thrush 510|t
SS2T|Thrush Turbo Thrush 550|t
A660|Thrush Turbo Thrush 660|t
TP40|Thunder Wings Curtiss P-40|g
TFOC|Thunder Wings Focke-Wulf Fw-190|g
TSPT|Thunder Wings Supermarine Spitfire|g
TA16|Thurston Seafire|g
TA16|Thurston TA-16 Seafire|g
TA16|Thurston TA-16 Trojan|g
TEAL|Thurston Teal|g
TA16|Thurston Trojan|g
TEAL|Thurston TSC-1 Teal|g
AA5|Tiger|g
AA5|Tiger AG-5 Tiger|g
TWSP|Time Warp Spitfire|g
TIPB|Tipsy B|g
TIPB|Tipsy BC|g
TIPB|Tipsy Belfair|g
TIJU|Tipsy Junior|g
NIPR|Tipsy Nipper|g
NIPR|Tipsy T-66 Nipper|g
TIPB|Tipsy Trainer|g
T51|Titan Mustang|g
T51|Titan T-51 Mustang|g
TRDO|Titan Tornado S|g
TRDO|Titan Tornado SS|g
TL30|Tl Ultralight Sirius|g
TL20|Tl Ultralight Star|g
TL20|Tl Ultralight StarSport|g
TL20|Tl Ultralight Sting|g
TL20|Tl Ultralight StingSport|g
STRE|Tl Ultralight Stream|g
TL20|TL-2000 Sting|g
TL20|TL-2000 StingSport|g
TL30|TL-3000 Sirius|g
TL20|TL-96 Star|g
TL20|TL-96 StarSport|g
TL20|TL-96 Sting|g
TM5|TM-5|g
T10|Tmm-Avia Avia-Tor|g
T10|Tmm-Avia T-10 Avia-Tor|g
SD4|Tomark SD-4 Viper|g
SD4|Tomark Viper|g
TAA1|Toyota TAA-1|g
B36T|Tradewind Turbines 36 Prop-Jet Bonanza|t
B36T|Tradewind Turbines Prop-Jet Bonanza|t
SAH1|Trago Mills SAH-1|g
C160|Transall C-160|t
PL12|Transavia Airtruk|g
PL12|Transavia PL-12 Airtruk|g
PL12|Transavia PL-12 Skyfarmer|g
PL12|Transavia Skyfarmer|g
TVLB|Travel Air 2000|g
TVL4|Travel Air 4|g
TVL4|Travel Air 4000|g
TVLB|Travel Air B|g
P66P|Trecker 166|g
P136|Trecker Gull|g
KIS4|Tri-R Cruiser|g
KIS2|Tri-R KIS TD|g
KIS2|Tri-R KIS TR-1|g
KIS4|Tri-R KIS TR-4 Cruiser|g
B06T|Tridair 206L-ST Gemini ST|h
B06T|Tridair Gemini ST|h
TR1|Trident TR-1 Trigull|g
TR1|Trident Trigull|g
TIAD|Trike Icaros Adventure|g
T134|Tupolev Tu-134|b
TU95|Tupolev Tu-142|t
T154|Tupolev Tu-154|b
TU16|Tupolev Tu-16|b
T160|Tupolev Tu-160|a
TU95|Tupolev Tu-20|t
T204|Tupolev Tu-204|b
T204|Tupolev Tu-214|b
TU22|Tupolev Tu-22|b
T204|Tupolev Tu-224|b
T22M|Tupolev Tu-22M|b
T204|Tupolev Tu-234|b
T334|Tupolev Tu-334|b
TU95|Tupolev Tu-95|t
PA18|Turbine Cubs PA-18 Super Cub|g
PA18|Turbine Cubs Super Cub|g
TD2|Turbine Design TD-2 Tempest|t
TD2|Turbine Design Tempest|t
T40|Turner T-40|g
NAVI|Tusco Navion|g
KIWI|Twi Kiwi|g
TFUN|Twi Taifun|g
UU12|Udet Flamingo Replica|g
UU12|Udet U-12 Flamingo Replica|g
PKAN|Uetz Pelikan|g
D11|Uetz U-2V|g
PKAN|Uetz U-3M Pelikan|g
PKAN|Uetz U-4M Pelikan|g
UFHT|Ufo HeliThruster|h
DAL5|Ul-Jih Evolution|g
DAL4|Ul-Jih Fascination|g
ULPA|Ullmann Panther|g
UL10|Ultimate 10 Albertan|g
UL20|Ultimate 20|g
UL10|Ultimate Albertan|g
WILT|Ultraleichtbau Wild Thing|g
WILT|Ultraleichtbau WT-01 Wild Thing|g
WILT|Ultraleichtbau WT-02 Wild Thing|g
PELI|Ultravia Pelican|g
UM18|Umbaugh 18|h
SF25|Umbra Falke|g
SF25|Umbra SF-25 Falke|g
UH1|Unc Ultra Huey|h
DON|Unikomtranso Don|g
NA40|Unis Bongo|h
NA40|Unis NA-40 Bongo|h
S61|United Canada CH-124 Sea King|h
S61|United Canada Sea King|h
TBEE|United Consultant Twin Bee|g
TBEE|United Consultant UC-1 Twin Bee|g
CABI|Universal Composite Carbon Bird|t
UF13|Urban Lambada|g
UF10|Urban Samba|g
UF10|Urban UFM-10 Samba|g
UF13|Urban UFM-11 Lambada|g
UF13|Urban UFM-13 Lambada|g
ADEL|Ustinov Adel|h
UT60|Utva 60|g
UT65|Utva 65 Privrednik|g
UT66|Utva 66|g
UT75|Utva 75|g
LAST|Utva Lasta|g
LAST|Utva N-63 Lasta|g
UT65|Utva Privrednik|g
UT75|Utva V-53|g
KIWI|Valentin Kiwi|g
TFUN|Valentin Taifun|g
D11|Valladeau D-112|g
D11|Valladeau D-119|g
SB35|Valmet 35 Draken|b
FOUG|Valmet CM-170R Magister|b
SB35|Valmet Draken|b
F18H|Valmet FA-18 Hornet|b
HAWK|Valmet Hawk|b
F18H|Valmet Hornet|b
L70|Valmet L-70 Miltrainer|g
L70|Valmet L-70 Vinka|g
L90|Valmet L-90TP Redigo|t
FOUG|Valmet Magister|b
L70|Valmet Miltrainer|g
PK23|Valmet PIK-23 Suhinu|g
PK23|Valmet PIK-23 Towmaster|g
L90|Valmet Redigo|t
PK23|Valmet Suhinu|g
PK23|Valmet Towmaster|g
L70|Valmet Vinka|g
VIMA|Valtion Viima|g
RV10|Van'S RV-10|g
RV12|Van'S RV-12|g
RV14|Van'S RV-14|g
RV15|Van'S RV-15|g
RV3|Van'S RV-3|g
RV4|Van'S RV-4|g
RV4T|Van'S RV-4T|t
RV6|Van'S RV-6|g
RV7|Van'S RV-7|g
RV8|Van'S RV-8|g
RV9|Van'S RV-9|g
VL3|Vanessa Air Flamingo|g
VL3|Vanessa Air VL-3|g
VL3|Vanessa Air VL-3 Flamingo|g
DH3T|Vardax Vazar Dash 3|t
MOR2|Varga 2150 Kachina|g
MOR2|Varga 2180 Kachina|g
MOR2|Varga Kachina|g
VR7|Vashon Ranger R7|g
S55T|Vat Elite|h
S52|Vat Hummingbird|h
IL14|Veb Il-14|g
VELO|Velocity 173|g
VELO|Velocity LW|g
ROAR|Velocity Rocket Racer|g
VELO|Velocity SE|g
VELO|Velocity TXL|g
VELT|Velocity V-Twin|g
VLTT|Velocity V-Twin (turbine)|t
VELO|Velocity XL|g
VLOT|Velocity XL (turbine)|t
T211|Venture T-211|g
DTA1|Verhees D-1 Delta|g
DTA2|Verhees D-2 Delta|g
DTA1|Verhees Delta (D-1)|g
DTA2|Verhees Delta (D-2)|g
SUNB|Verilite 100 Sunbird|g
SUNB|Verilite Sunbird|g
H46|Vertol 107|h
H21|Vertol 42 Work Horse|h
H21|Vertol CH-21 Work horse|h
H21|Vertol Work Horse|h
H53|Vfw CH-53G|h
SF25|Vickers-Slingsby T-61 Venture|g
SF25|Vickers-Slingsby Venture|g
ACSR|Victa Aircruiser|g
TOUR|Victa Airtourer|g
ASO4|Vidor Asso 4 Whisky|g
SF2|Viking (1) Cygnet|g
DFLY|Viking (1) Dragonfly|g
SF2|Viking (1) SF-2 Cygnet|g
DHC6|Viking (2) DHC-6 Twin Otter|t
DHC6|Viking (2) Twin Otter|t
KITH|Viking (3) Kitty Hawk|g
VIPJ|ViperJet|b
VANT|Visionaire VA-10 Vantage|b
VANT|Visionaire Vantage|b
OVOD|Vitek Ovod|g
VM1|Vol Mediterrani Esqual|g
VM1|Vol Mediterrani VM-1 Esqual|g
VO10|Volaircraft Volaire 10|g
VO10|Volaircraft Volaire 1035|g
VO10|Volaircraft Volaire 1050|g
VOL2|Volante Two|g
VJ22|Volmer Sportsman|g
VJ22|Volmer VJ-22 Sportsman|g
BE18|Volpar 18|g
JS3|Volpar Century Jetstream 3|t
B18T|Volpar Turbo 18|t
B18T|Volpar Turboliner|t
AS65|Vought Panther 800|h
AS65|Vought SA-366 Panther 800|h
CORS|Vought-Sikorsky Corsair|g
CORS|Vought-Sikorsky F4U Corsair|g
CORS|Vought-Sikorsky V-166 Corsair|g
SNOS|Vsr Snoshoo|g
SNOS|Vsr SR-1 Snoshoo|g
PDIG|Vstol Pairadigm|g
SUSO|Vstol SS-2000 Super Solution|g
PDIG|Vstol SST-2000 Pairadigm|g
SUSO|Vstol Super Solution|g
PHIL|Vtol Aircraft Phillicopter|h
VTOR|Vulcanair A-Viator|t
VTOR|Vulcanair AP-68TP-600 A-Viator|t
VTOR|Vulcanair AP-68TP-600 Viator|t
VTOR|Vulcanair AP-68TP-601 Marlin|t
F600|Vulcanair Canguro|t
VTOR|Vulcanair Marlin|t
VF60|Vulcanair Mission|t
P68|Vulcanair Observer|g
P68|Vulcanair P-68|g
P68|Vulcanair P-68 Observer|g
P68|Vulcanair P-68 VR|g
F600|Vulcanair SF-600 Canguro|t
OSCR|Vulcanair V-1|g
VF60|Vulcanair VF-600 Mission|t
VTOR|Vulcanair Viator|t
P68|Vulcanair VR|g
VALI|Vultee BT-13 Valiant|g
VALI|Vultee BT-15 Valiant|g
VALI|Vultee SNV Valiant|g
VALI|Vultee V-54 Valiant|g
VALI|Vultee V-74 Valiant|g
VALI|Vultee Valiant|g
WACO|Waco 10|g
WACO|Waco 125|g
WAC9|Waco 9|g
WACC|Waco AGC|g
WACC|Waco AQC|g
WACE|Waco ARE Aristocrat|g
WACE|Waco Aristocrat|g
WACO|Waco ASO|g
WACO|Waco ATO|g
WACN|Waco AVN|g
WACO|Waco BSO|g
WACC|Waco C|g
WACC|Waco CJC|g
G2T1|Waco Classic 2T-1|g
WACF|Waco Classic YMF|g
WACF|Waco CPF|g
WACG|Waco CRG|g
WACO|Waco CSO|g
WACO|Waco CTO|g
WACC|Waco CUC|g
WACD|Waco D|g
WACC|Waco DJC|g
WACC|Waco DQC|g
WACO|Waco DSO|g
WACE|Waco E (ARE/HRE/SRE) Aristocrat|g
WACO|Waco E (GXE)|g
WACC|Waco EGC|g
WACF|Waco ENF|g
WACC|Waco EQC|g
WACF|Waco F|g
WACG|Waco G|g
WACO|Waco GXE|g
WACE|Waco HRE Aristocrat|g
WACA|Waco IBA|g
WACF|Waco INF|g
WACM|Waco JWM|g
WACM|Waco JYM|g
WACF|Waco KNF|g
WACO|Waco O|g
WACF|Waco Ohio UMF|g
WACF|Waco Ohio YMF|g
WACA|Waco PBA|g
WACF|Waco PBF|g
WACF|Waco PCF|g
WACA|Waco PLA|g
WACO|Waco PSO|g
WACF|Waco QCF|g
WACC|Waco QDC|g
WACO|Waco QSO|g
WACA|Waco RBA|g
WACF|Waco RNF|g
WACT|Waco RPT|g
WACC|Waco S|g
WACD|Waco S3HD|g
WACE|Waco SRE Aristocrat|g
WACA|Waco UBA|g
WACF|Waco UBF|g
WACC|Waco UEC|g
WACC|Waco UIC|g
WACC|Waco UKC|g
WACC|Waco UKS|g
WACA|Waco ULA|g
WACF|Waco UMF|g
WACF|Waco UPF|g
WACC|Waco VKS|g
WACF|Waco VPF|g
WACC|Waco YKC|g
WACC|Waco YKS|g
WACF|Waco YMF|g
WACC|Waco YOC|g
WACF|Waco YPF|g
WACC|Waco YQC|g
WACC|Waco ZGC|g
WACC|Waco ZKS|g
WACF|Waco ZPF|g
WACC|Waco ZQC|g
WACN|Waco ZVN|g
PA14|Wagaero 2+2 Sportsman|g
J3|Wagaero Cuby Acro Trainer|g
J3|Wagaero Cuby Observer|g
J3|Wagaero Cuby Sport Trainer|g
PA18|Wagaero Super Cuby|g
PA18|Wagaero Super Sport|g
PA15|Wagaero Wag-a-Bond|g
HORN|Wallerkowski Hornisse|g
WP40|War Curtiss P-40 Kittyhawk|g
WFOC|War Focke-Wulf 190|g
WFUR|War Hawker Sea Fury|g
WZER|War Mitsubishi Zero|g
WP47|War Republic P-47 Thunderbolt|g
WF4U|War Vought F4U Corsair|g
KFIS|Warner (1) Super Kingfisher|g
KFIS|Warner (1) W-1 Super Kingfisher|g
SWAK|Warner (2) Revolution 1|g
SWAK|Warner (2) Revolution 2|g
SWAK|Warner (2) Sportster|g
WA50|Wassmer Atlantic|g
WA41|Wassmer Baladou|g
D11|Wassmer D-112|g
D11|Wassmer D-120 Paris-Nice|g
WA50|Wassmer Europa|g
WA50|Wassmer Pacific|g
D11|Wassmer Paris-Nice|g
WA80|Wassmer Piranha|g
WA42|Wassmer Prestige|g
WA40|Wassmer Super 4|g
WA40|Wassmer WA-40 Super 4|g
WA41|Wassmer WA-41 Baladou|g
WA42|Wassmer WA-421 Prestige|g
WA50|Wassmer WA-51 Pacific|g
WA50|Wassmer WA-52 Europa|g
WA50|Wassmer WA-54 Atlantic|g
WA80|Wassmer WA-80 Piranha|g
WA80|Wassmer WA-81 Piranha|g
WIND|Watson GW-1 Windwagon|g
WIND|Watson Windwagon|g
W201|Weatherly 201|g
W201|Weatherly 620|g
W201|Weatherly 620B|g
W62T|Weatherly 620BTG|t
W62T|Weatherly 620TP|t
WH1|Wendt Traveler|g
WH1|Wendt WH-1 Traveler|g
PGK1|Western Hirondelle|g
PGK1|Western PGK-1 Hirondelle|g
LYNX|Westland AH-11 Super Lynx|h
H64|Westland Apache|h
LYNX|Westland AW-159 Lynx Wildcat|h
LYNX|Westland Battlefield Lynx|h
S61|Westland Commando|h
GAZL|Westland Gazelle|h
LYNX|Westland Lynx|h
LYNX|Westland Lynx Wildcat|h
LYSA|Westland Lysander|g
PUMA|Westland Puma|h
SCOU|Westland Scout|h
S61|Westland Sea King|h
B47G|Westland Sioux|h
LYNX|Westland Super Lynx|h
H64|Westland WAH-64 Apache|h
WASP|Westland Wasp|h
WESX|Westland Wessex|h
LYNX|Westland WG-13 Battlefield Lynx|h
LYNX|Westland WG-13 Lynx|h
LYNX|Westland WG-13 Super Lynx|h
S55T|Westland Whirlwind 3|h
S55T|Westland WS-55 Whirlwind 3|h
WESX|Westland WS-58 Wessex|h
S61|Westland WS-61 Commando|h
S61|Westland WS-61 Sea King|h
H60|Westland WS-70|h
MRMD|Wet Aero M-6|g
WHAT|Whatley Special|g
EXPR|Wheeler Express|g
WISP|Whisper|g
WW1|White Der Jäger D-9|g
WHIL|White Lightning|g
WHIL|White Lightning WLAC-1 White Lightning|g
WW1|White WW-1 Der Jäger D-9|g
VW10|Wilden VoWi-10|g
WINE|Windecker Eagle|g
WDEX|Windexair Windex|g
D1|Wing D-1 Derringer|g
D1|Wing Derringer|g
ST30|Wingtip To Wingtip S-330|g
B150|Winner B-150|h
W5BC|Wittman Buttercup|g
W5BC|Wittman Buttercup Replica|g
TAIL|Wittman Tailwind|g
VWIT|Wittman V-Witt|g
TAIL|Wittman W-10 Tailwind|g
W5BC|Wittman W-5 Buttercup|g
W5BC|Wittman W-5 Buttercup Replica|g
TAIL|Wittman W-8 Tailwind|g
TAIL|Wittman W-9 Tailwind|g
W11|Wolf Boredom Fighter|g
W11|Wolf W-11 Boredom Fighter|g
CORV|Wolfsberg Corvus|g
WOPU|Woods Woody Pusher|g
MX1T|World Aircraft Sentinel|g
MX1T|World Aircraft Spirit|g
MX1T|World Aircraft Vision|g
MX1T|World Aircraft WA-100 Spirit|g
MX1T|World Aircraft WA-200 Vision|g
C182|Wren 460|g
EN28|Wuhan 280|h
EN48|Wuhan TH-28|h
MGIC|Wzl 3 DEKO-9|g
WUSH|Wüst Seagle|g
WUSH|Wüst Seahawk|g
WUSH|Wüst Shark|g
JH7|Xian FBC-1 Flying Leopard|b
JH7|Xian Flying Leopard|b
TU16|Xian H-6|b
JH7|Xian JH-7|b
Y20|Xian Kunpeng|a
MA60|Xian MA-60|t
MA6H|Xian MA-60H|t
Y20|Xian Y-20 Kunpeng|a
AN24|Xian Y-7-100|t
AN24|Xian Y-7-200|t
AN24|Xian Y-7E|t
AN26|Xian Y-7H|t
XA41|Xtremeair Sbach 300|g
XA42|Xtremeair Sbach 342|g
XA41|Xtremeair XA-41|g
XA42|Xtremeair XA-42|g
XA41|Xtremeair Xtreme 3000|g
PA18|Yakima Aerosport Super 18 Turbo Cub|g
RLU1|Yakima Aerosport Super Breezy|g
B360|Yakovlev Aircraft Bear 360|g
YK11|Yakovlev Yak-11|g
Y112|Yakovlev Yak-112|g
YK12|Yakovlev Yak-12|g
Y130|Yakovlev Yak-130|b
YK42|Yakovlev Yak-142|b
YK18|Yakovlev Yak-18|g
YK18|Yakovlev Yak-18A|g
YK18|Yakovlev Yak-18P|g
YK18|Yakovlev Yak-18PM|g
YK18|Yakovlev Yak-18PS|g
Y18T|Yakovlev Yak-18T|g
YK18|Yakovlev Yak-18U|g
YK28|Yakovlev Yak-28|b
YAK3|Yakovlev Yak-3|g
YK30|Yakovlev Yak-30|b
YK30|Yakovlev Yak-32|b
YK38|Yakovlev Yak-38|b
YK40|Yakovlev Yak-40|b
YK42|Yakovlev Yak-42|b
YK50|Yakovlev Yak-50|g
YK52|Yakovlev Yak-52|g
YK53|Yakovlev Yak-53|g
YK54|Yakovlev Yak-54|g
YK55|Yakovlev Yak-55|g
YK58|Yakovlev Yak-58|g
YAK9|Yakovlev Yak-9|g
AVID|Yalo Avid Flyer|g
SZ9M|Yalo Bocian M-2000|g
GM01|Yalo GM-01 Gniady|g
GM01|Yalo Gniady|g
SZ9M|Yalo SZD-9bis Bocian M-2000|g
YA1|Yeoman Cropmaster|g
YA1|Yeoman YA-1 Cropmaster|g
J600|Zair Skyleader 600|g
J400|Zall Jihlavan JA-400 Skyleader 400|g
J40E|Zall Jihlavan JA-400 Skyleader 400 Electric|g
J600|Zall Jihlavan JA-600 Skyleader 600|g
KP2|Zall Jihlavan KP-2 Skyleader 200|g
KP5|Zall Jihlavan KP-5 Skyleader 500|g
KP2|Zall Jihlavan Skyleader 200|g
J400|Zall Jihlavan Skyleader 400|g
J40E|Zall Jihlavan Skyleader 400 Electric|g
KP5|Zall Jihlavan Skyleader 500|g
J600|Zall Jihlavan Skyleader 600|g
GP1|Zall Jihlavan Skyleader GP One|g
CH15|Zenair Acro-Z|g
CH15|Zenair Acro-Zénith|g
CH10|Zenair CH-100 Mono-Z|g
CH10|Zenair CH-100 Mono-Zénith|g
CH15|Zenair CH-150 Acro-Z|g
CH15|Zenair CH-150 Acro-Zénith|g
CH18|Zenair CH-180 Super Acro-Z|g
CH18|Zenair CH-180 Super Acro-Zénith|g
CH20|Zenair CH-200 Zénith|g
CH2T|Zenair CH-2000 Zénith|g
CH25|Zenair CH-250 Zénith|g
CH30|Zenair CH-300 Tri-Z|g
CH30|Zenair CH-300 Tri-Zénith|g
CH50|Zenair CH-50 Mini Zénith|g
CH50|Zenair CH-50 Mini-Z|g
CH60|Zenair CH-600 Zodiac|g
CH60|Zenair CH-601 Super Zodiac|g
CH60|Zenair CH-601 Zodiac|g
CH62|Zenair CH-620 Gemini|g
CH64|Zenair CH-640 Zodiac|g
CH70|Zenair CH-701 Stol|g
CH75|Zenair CH-750 Cruzer|g
CH75|Zenair CH-750 Stol|g
CH80|Zenair CH-801 Stol|g
MC10|Zenair Cricri|g
CH75|Zenair Cruzer|g
CH62|Zenair Gemini|g
MC10|Zenair MC-12 Cricri|g
CH50|Zenair Mini Zénith|g
CH50|Zenair Mini-Z|g
CH10|Zenair Mono-Z|g
CH10|Zenair Mono-Zénith|g
CH75|Zenair Stol|g
CH70|Zenair Stol (CH-701)|g
CH80|Zenair Stol (CH-801)|g
CH18|Zenair Super Acro-Z|g
CH18|Zenair Super Acro-Zénith|g
CH60|Zenair Super Zodiac|g
CH30|Zenair Tri-Z|g
CH30|Zenair Tri-Zénith|g
CH60|Zenair Zodiac (CH-600/601)|g
CH64|Zenair Zodiac (CH-640)|g
CH20|Zenair Zénith (CH-200)|g
CH2T|Zenair Zénith (CH-2000)|g
CH25|Zenair Zénith (CH-250)|g
CH60|Zenith CH-601 Super Zodiac|g
CH60|Zenith CH-601 Zodiac|g
CH62|Zenith CH-620 Gemini|g
CH64|Zenith CH-640 Zodiac|g
CH70|Zenith CH-701 Stol|g
CH75|Zenith CH-750 Cruzer|g
CH75|Zenith CH-750 Stol|g
CH80|Zenith CH-801 Stol|g
CH75|Zenith Cruzer|g
CH62|Zenith Gemini|g
CH75|Zenith Stol|g
CH70|Zenith Stol (CH-701)|g
CH80|Zenith Stol (CH-801)|g
CH60|Zenith Super Zodiac|g
CH60|Zenith Zodiac (CH-601)|g
CH64|Zenith Zodiac (CH-640)|g
J600|Zigong Skyleader 600|g
EDGE|Zivko Edge 540|g
EDGT|Zivko Edge 540 T|g
EDGE|Zivko Edge 540A|g
Z26|Zlin Akrobat|g
Z26|Zlin Bohatyr|g
BU81|Zlin C-106|g
BU81|Zlin C-206|g
Z26|Zlin C-5 Trener|g
BU81|Zlin C-6|g
Z26|Zlin Condor|g
Z42|Zlin Firnas 142|g
Z22|Zlin Junak|g
SM92|Zlin Rhino|g
Z43|Zlin Safir 43|g
Z26|Zlin Skydevil|g
Z26|Zlin Trener|g
Z26|Zlin Trener 2|g
Z26|Zlin Trener 6|g
Z26|Zlin Trener Master|g
Z26|Zlin Universal|g
Z26|Zlin Z-126 Trener 2|g
Z42|Zlin Z-142|g
Z43|Zlin Z-143|g
BU81|Zlin Z-181|g
BU81|Zlin Z-182|g
BU81|Zlin Z-183|g
Z22|Zlin Z-22 Junak|g
Z26|Zlin Z-226 Akrobat|g
Z26|Zlin Z-226 Bohatyr|g
Z26|Zlin Z-226 Trener 6|g
Z42|Zlin Z-242|g
Z26|Zlin Z-26 Trener|g
Z26|Zlin Z-326 Akrobat|g
Z26|Zlin Z-326 Trener Master|g
SM92|Zlin Z-400 Rhino|g
Z42|Zlin Z-42|g
Z43|Zlin Z-43|g
Z50|Zlin Z-50|g
Z26|Zlin Z-526 Akrobat|g
Z26|Zlin Z-526 Condor|g
Z26|Zlin Z-526 Skydevil|g
Z26|Zlin Z-526 Trener Master|g
Z26|Zlin Z-626|g
Z26|Zlin Z-726 Universal|g`;
