// Bambu Lab filament colours for DOMELAB: ABS-GF, ABS and every PETG line for the printed parts, PC for the diffuser.
// Taken from the Isles Institute fab manager's consumables catalogue (generated 2026-10-28), names, codes and hex as Bambu lists them.
// The catalogue has no hex for PC, PETG HF or PETG-CF; those swatches (marked est) are approximations from the names.
// Re-copy from isles-institute-internal/public/consumables/catalog.js when that catalogue is regenerated.
export const FAMILIES = {
 "abs-gf": {
  "name": "ABS-GF",
  "density": 1.08,
  "profile": "Bambu ABS-GF · H2D"
 },
 "abs-filament": {
  "name": "ABS",
  "density": 1.04,
  "profile": "Bambu ABS · H2D"
 },
 "petg-basic": {
  "name": "PETG Basic",
  "density": 1.25,
  "profile": "Bambu PETG Basic · H2D 0.4 nozzle"
 },
 "petg-matte": {
  "name": "PETG Matte",
  "density": 1.37,
  "profile": "Bambu PETG Matte · H2D 0.4 nozzle"
 },
 "petg-translucent": {
  "name": "PETG Translucent",
  "density": 1.25,
  "profile": "Bambu PETG Translucent · H2D 0.4 nozzle"
 },
 "petg-hf": {
  "name": "PETG HF",
  "density": 1.28,
  "profile": "Bambu PETG HF · H2D 0.4 nozzle"
 },
 "petg-cf": {
  "name": "PETG-CF",
  "density": 1.25,
  "profile": "Bambu PETG-CF · H2D 0.4 nozzle"
 },
 "pc-filament": {
  "name": "PC",
  "density": 1.185,
  "profile": "Bambu PC · H2D 0.4 nozzle"
 },
 "pc-fr": {
  "name": "PC FR",
  "density": 1.19,
  "profile": "Bambu PC FR · H2D 0.4 nozzle"
 }
};
export const GROUPS = {"printed":["abs-gf","abs-filament","petg-basic","petg-matte","petg-translucent","petg-hf","petg-cf"],"pc":["pc-filament","pc-fr"]};
export const COLORS = [
 {"f":"abs-filament","name":"Azure","code":"40601","hex":"#2E8BC0","tr":false},
 {"f":"abs-filament","name":"Bambu Green","code":"40500","hex":"#00AE42","tr":false},
 {"f":"abs-filament","name":"Black","code":"40101","hex":"#101010","tr":false},
 {"f":"abs-filament","name":"Blue","code":"40600","hex":"#2850E0","tr":false},
 {"f":"abs-filament","name":"Navy Blue","code":"40602","hex":"#1C2C5B","tr":false},
 {"f":"abs-filament","name":"Olive","code":"40502","hex":"#6B6E3A","tr":false},
 {"f":"abs-filament","name":"Orange","code":"40300","hex":"#FF6A13","tr":false},
 {"f":"abs-filament","name":"Red","code":"40200","hex":"#D32B2B","tr":false},
 {"f":"abs-filament","name":"Silver","code":"40102","hex":"#A6A9AD","tr":false},
 {"f":"abs-filament","name":"Tangerine Yellow","code":"40402","hex":"#F5B400","tr":false},
 {"f":"abs-filament","name":"White","code":"40100","hex":"#F4F4F4","tr":false},
 {"f":"abs-gf","name":"Black","code":"41101","hex":"#141414","tr":false},
 {"f":"abs-gf","name":"Blue","code":"41600","hex":"#2850E0","tr":false},
 {"f":"abs-gf","name":"Gray","code":"41102","hex":"#8C8E90","tr":false},
 {"f":"abs-gf","name":"Orange","code":"41300","hex":"#FF6A13","tr":false},
 {"f":"abs-gf","name":"Red","code":"41200","hex":"#C82E2E","tr":false},
 {"f":"abs-gf","name":"White","code":"41100","hex":"#F2F2F2","tr":false},
 {"f":"pc-filament","name":"Black","code":"60101","hex":"#1d1d1d","tr":false,"est":true},
 {"f":"pc-filament","name":"Clear Black","code":"60102","hex":"#3a3a3c","tr":true,"est":true},
 {"f":"pc-filament","name":"Transparent","code":"60103","hex":"#e9eef1","tr":true,"est":true},
 {"f":"pc-filament","name":"White","code":"60100","hex":"#f1f1ec","tr":false,"est":true},
 {"f":"pc-fr","name":"Black","code":"63100","hex":"#1d1d1d","tr":false,"est":true},
 {"f":"pc-fr","name":"Gray","code":"63102","hex":"#8d8f91","tr":false,"est":true},
 {"f":"pc-fr","name":"White","code":"63101","hex":"#f1f1ec","tr":false,"est":true},
 {"f":"petg-basic","name":"Black","code":"30105","hex":"#101010","tr":false},
 {"f":"petg-basic","name":"Dark Beige","code":"30403","hex":"#C7A77B","tr":false},
 {"f":"petg-basic","name":"Dark Brown","code":"30800","hex":"#5C3A26","tr":false},
 {"f":"petg-basic","name":"Gray","code":"30107","hex":"#8F9195","tr":false},
 {"f":"petg-basic","name":"Green","code":"30502","hex":"#2E8B3A","tr":false},
 {"f":"petg-basic","name":"Misty Blue","code":"30108","hex":"#9BB7C7","tr":false},
 {"f":"petg-basic","name":"Navy Blue","code":"30604","hex":"#1C2C5B","tr":false},
 {"f":"petg-basic","name":"Orange","code":"30301","hex":"#FF6A13","tr":false},
 {"f":"petg-basic","name":"Pine Green","code":"30503","hex":"#1F5B46","tr":false},
 {"f":"petg-basic","name":"Red","code":"30201","hex":"#C92C2C","tr":false},
 {"f":"petg-basic","name":"Reflex Blue","code":"30603","hex":"#1F3A93","tr":false},
 {"f":"petg-basic","name":"White","code":"30106","hex":"#F4F4F4","tr":false},
 {"f":"petg-basic","name":"Yellow","code":"30402","hex":"#F7D117","tr":false},
 {"f":"petg-cf","name":"Black","code":"31100","hex":"#262626","tr":false,"est":true},
 {"f":"petg-cf","name":"Brick Red","code":"31200","hex":"#8e3b2e","tr":false,"est":true},
 {"f":"petg-cf","name":"Indigo Blue","code":"31600","hex":"#2f3e6e","tr":false,"est":true},
 {"f":"petg-cf","name":"Malachite Green","code":"31500","hex":"#2e6e52","tr":false,"est":true},
 {"f":"petg-cf","name":"Titan Gray","code":"31101","hex":"#5e6266","tr":false,"est":true},
 {"f":"petg-cf","name":"Violet Purple","code":"31700","hex":"#5b3f86","tr":false,"est":true},
 {"f":"petg-hf","name":"Black","code":"33102","hex":"#1d1d1d","tr":false,"est":true},
 {"f":"petg-hf","name":"Blue","code":"33600","hex":"#1f5fb3","tr":false,"est":true},
 {"f":"petg-hf","name":"Forest Green","code":"33502","hex":"#2f5d3a","tr":false,"est":true},
 {"f":"petg-hf","name":"Gray","code":"33101","hex":"#8b8d8f","tr":false,"est":true},
 {"f":"petg-hf","name":"Green","code":"33500","hex":"#3fae49","tr":false,"est":true},
 {"f":"petg-hf","name":"Orange","code":"33300","hex":"#f28a1e","tr":false,"est":true},
 {"f":"petg-hf","name":"Peanut Brown","code":"33801","hex":"#8a6648","tr":false,"est":true},
 {"f":"petg-hf","name":"Red","code":"33200","hex":"#c8202b","tr":false,"est":true},
 {"f":"petg-hf","name":"White","code":"33100","hex":"#f3f3ef","tr":false,"est":true},
 {"f":"petg-hf","name":"Yellow","code":"33400","hex":"#f5cf1f","tr":false,"est":true},
 {"f":"petg-matte","name":"Avocado Green","code":"35501","hex":"#6E9F4E","tr":false},
 {"f":"petg-matte","name":"Baby Blue","code":"35600","hex":"#9CC9E3","tr":false},
 {"f":"petg-matte","name":"Black","code":"35101","hex":"#111111","tr":false},
 {"f":"petg-matte","name":"Gray","code":"35102","hex":"#8E9089","tr":false},
 {"f":"petg-matte","name":"Lime","code":"35500","hex":"#B6D447","tr":false},
 {"f":"petg-matte","name":"Pink","code":"35700","hex":"#F2A0B5","tr":false},
 {"f":"petg-matte","name":"Violet","code":"35702","hex":"#9A7FBF","tr":false},
 {"f":"petg-matte","name":"White","code":"35100","hex":"#F2F2F2","tr":false},
 {"f":"petg-translucent","name":"Brown","code":"32800","hex":"#C9A381","tr":true},
 {"f":"petg-translucent","name":"Clear","code":"32101","hex":"#EDEDED","tr":true},
 {"f":"petg-translucent","name":"Gray","code":"32100","hex":"#8E9089","tr":true},
 {"f":"petg-translucent","name":"Light Blue","code":"32600","hex":"#A9D3EA","tr":true},
 {"f":"petg-translucent","name":"Olive","code":"32500","hex":"#8A8E4B","tr":true},
 {"f":"petg-translucent","name":"Orange","code":"32300","hex":"#FF911A","tr":true},
 {"f":"petg-translucent","name":"Pink","code":"32200","hex":"#F2A6C0","tr":true},
 {"f":"petg-translucent","name":"Purple","code":"32700","hex":"#9C6BC0","tr":true},
 {"f":"petg-translucent","name":"Teal","code":"32501","hex":"#3C9A9A","tr":true}
];
