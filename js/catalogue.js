/* ============================================================
   Los Banditos : données du catalogue
   C'est le seul fichier à modifier pour changer un article ou un prix.

   Article : ["Nom", prix en $, "disponibilité"]
   Disponibilité : "stock" (en stock), "limite" (stock limité),
                   "commande" (sur commande)
   Les références sont attribuées dans l'ordre de la liste, à partir de
   0100. Pour ajouter un article sans décaler les autres, donnez-lui la
   prochaine référence libre en 4e valeur : ["Nom", 200, "stock", "0149"].
   ============================================================ */
const CATS = {
  assaut:{label:"Armes d'épaule", single:"Arme d'épaule", items:[
    ["ACR",14500,"stock"],["AR-15",8200,"stock"],["CZ 805 BREN",11000,"stock"],
    ["F90",13500,"stock"],["HK 416",14000,"stock"],["M4A1",8600,"stock"],
    ["MK 18",12900,"stock"],["MK 18 Mod",13200,"stock"],["Scar H",17500,"stock"],
    ["Scar L",13800,"stock"],["G36",12500,"stock"]]},
  sniper:{label:"Fusils de précision", single:"Fusil de précision", items:[
    ["Warface",22000,"limite"],["M24",19500,"limite"],["RFB",12800,"limite"],["M40 A1",17500,"limite"]]},
  shotgun:{label:"Fusils à pompe", single:"Fusil à pompe", items:[
    ["M590",4200,"stock"],["Nova",3400,"stock"],["M870",3900,"stock"]]},
  smg:{label:"Armes légères", single:"Arme légère", items:[
    ["MP5",6100,"stock"],["MP7",6800,"stock"],["UMP45",5600,"stock"]]},
  poing:{label:"Armes de poing", single:"Arme de poing", items:[
    ["Glock 19",1150,"stock"],["Glock 17",1200,"stock"],["Colt M45",3100,"stock"],
    ["CZ 75",1700,"stock"],["Five Seven MK2",2500,"stock"],["FNP 45",1950,"stock"],
    ["M9",1500,"stock"],["MK23",2600,"stock"],["MR96",1900,"stock"],
    ["P320",2100,"stock"],["P99",1600,"stock"],["Mr73",2400,"stock"]]},
  munition:{label:"Munitions", single:"Munition", items:[
    ["Boîte de 9mm",180,"stock"],["Boîte de 5.56x45",220,"stock"],["Boîte de 7.62x39",210,"stock"],
    ["Cartouches calibre 12",190,"stock"],["Munitions .50 BMG",650,"limite"],
    ["Boîte de .45 ACP",200,"stock","0143"],["Boîte de 7.62x51",260,"stock","0144"],["Boîte de .357 Magnum",210,"stock","0145"],
    ["Boîte de 5.7x28",240,"stock","0146"],["Boîte de 4.6x30",250,"stock","0147"],["Boîte de .338 Lapua Magnum",480,"limite","0148"]]},
  vetement:{label:"Vêtements", single:"Vêtement", items:[
    ["Gilet pare-balles",3200,"stock"],["Veste renforcée",2600,"stock"],["Cagoule tactique",450,"stock"],
    ["Gants tactiques",380,"stock"],["Treillis de combat",1400,"stock"]]}
};

/* Caractéristiques des armes.
   "Nom exact de l'arme": [calibre, chargeur, accessoires, origine] */
const TECHS = {
  /* Armes d'épaule */
  "ACR":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant","États-Unis"],
  "AR-15":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant","États-Unis"],
  "CZ 805 BREN":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant, silencieux","Tchéquie"],
  "F90":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant","Australie"],
  "HK 416":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant, silencieux","Allemagne"],
  "M4A1":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant, silencieux","États-Unis"],
  "MK 18":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant","États-Unis"],
  "MK 18 Mod":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant, silencieux","États-Unis"],
  "Scar H":["7,62 × 51 mm","20 cartouches","Lunette, bipied, silencieux","Belgique"],
  "Scar L":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant, silencieux","Belgique"],
  "G36":["5,56 × 45 mm","30 cartouches","Lunette, poignée avant","Allemagne"],
  /* Fusils de précision */
  "Warface":[".338 Lapua Magnum","5 cartouches","Lunette, bipied, silencieux","États-Unis"],
  "M24":["7,62 × 51 mm","5 cartouches","Lunette, bipied","États-Unis"],
  "RFB":["7,62 × 51 mm","20 cartouches","Lunette, bipied","États-Unis"],
  "M40 A1":["7,62 × 51 mm","5 cartouches","Lunette, bipied","États-Unis"],
  /* Fusils à pompe */
  "M590":["Calibre 12","8 cartouches","Lunette, poignée avant","États-Unis"],
  "Nova":["Calibre 12","5 cartouches","Lunette","Italie"],
  "M870":["Calibre 12","6 cartouches","Lunette, poignée avant","États-Unis"],
  /* Armes légères */
  "MP5":["9 × 19 mm","30 cartouches","Silencieux, viseur point rouge","Allemagne"],
  "MP7":["4,6 × 30 mm","40 cartouches","Silencieux, viseur point rouge","Allemagne"],
  "UMP45":[".45 ACP","25 cartouches","Silencieux, viseur point rouge","Allemagne"],
  /* Armes de poing */
  "Glock 19":["9 × 19 mm","15 cartouches","Silencieux, viseur","Autriche"],
  "Glock 17":["9 × 19 mm","17 cartouches","Silencieux, viseur","Autriche"],
  "Colt M45":[".45 ACP","7 cartouches","Silencieux, viseur","États-Unis"],
  "CZ 75":["9 × 19 mm","16 cartouches","Silencieux, viseur","Tchéquie"],
  "Five Seven MK2":["5,7 × 28 mm","20 cartouches","Silencieux","Belgique"],
  "FNP 45":[".45 ACP","15 cartouches","Silencieux","Belgique"],
  "M9":["9 × 19 mm","15 cartouches","Silencieux, viseur","Italie"],
  "MK23":[".45 ACP","12 cartouches","Silencieux, viseur laser","Allemagne"],
  "MR96":[".357 Magnum","6 cartouches","Viseur","France"],
  "P320":["9 × 19 mm","17 cartouches","Silencieux, viseur","États-Unis"],
  "P99":["9 × 19 mm","15 cartouches","Silencieux, viseur","Allemagne"],
  "Mr73":[".357 Magnum","6 cartouches","—","France"]
};

/* Calibre de chaque munition, écrit comme dans TECHS : sert à afficher
   les armes compatibles dans le rayon Munitions. */
const CALIBRES = {
  "Boîte de 9mm":"9 × 19 mm",
  "Boîte de 5.56x45":"5,56 × 45 mm",
  "Boîte de 7.62x39":"7,62 × 39 mm",
  "Cartouches calibre 12":"Calibre 12",
  "Munitions .50 BMG":".50 BMG",
  "Boîte de .45 ACP":".45 ACP",
  "Boîte de 7.62x51":"7,62 × 51 mm",
  "Boîte de .357 Magnum":".357 Magnum",
  "Boîte de 5.7x28":"5,7 × 28 mm",
  "Boîte de 4.6x30":"4,6 × 30 mm",
  "Boîte de .338 Lapua Magnum":".338 Lapua Magnum"
};
