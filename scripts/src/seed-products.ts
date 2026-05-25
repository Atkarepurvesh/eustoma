import { db, productsTable } from "@workspace/db";

interface ProductSeed {
  name: string;
  composition: string;
  category: string;
  subcategory?: string;
  pack: string;
  packType: string;
  mrpInr: number;
}

const products: ProductSeed[] = [
  // INJECTION SECTION
  { name: "AMIMA-500", composition: "Amikacin Sulphate 500mg", category: "Injection", subcategory: "Antibiotic Injections", pack: "2ml", packType: "VIAL", mrpInr: 113 },
  { name: "AXTRON 1G INJ.", composition: "Ceftriaxone 1 gm", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 62.32 },
  { name: "AXTRON-S 1.5 INJ.", composition: "Ceftriaxone 1000 mg + Sulbactam 500 mg", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 245 },
  { name: "AXTRON 2G INJ.", composition: "Ceftriaxone 2 gm", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 155 },
  { name: "AXTRON-DC", composition: "Doxycycline 100mg with Vitamin C Inj.", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 562.91 },
  { name: "CODEMA-1MIU", composition: "Colistimethate Sodium 1MIU", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 1650 },
  { name: "CODEMA-2MIU", composition: "Colistimethate Sodium 2MIU", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 3200 },
  { name: "CODEMA-3MIU", composition: "Colistimethate Sodium 3MIU", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 3950 },
  { name: "CODEMA-4.5MIU", composition: "Colistimethate Sodium 4.5MIU", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 4500 },
  { name: "DECONAX-50 INJ", composition: "Nandrolone Decanoate 50mg", category: "Injection", subcategory: "Neuro Injections", pack: "1ml", packType: "STERILE DISPOSABLE", mrpInr: 310 },
  { name: "DICLOMA-1ML INJ", composition: "Diclofenac Sodium 75mg", category: "Injection", subcategory: "Painkiller Injections", pack: "5 PACK", packType: "AMPULE", mrpInr: 22 },
  { name: "EROFEM-500 INJ", composition: "Tranexamic Acid 500mg", category: "Injection", subcategory: "Gynae Injections", pack: "5 PACK", packType: "AMPULE", mrpInr: 95 },
  { name: "EUSTAM-500", composition: "Levetiracetam 500mg", category: "Injection", subcategory: "Neuro Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 128.91 },
  { name: "EUSTO-AC 2ML", composition: "Acetylcysteine B.P 20% w/v", category: "Injection", subcategory: "Critical Care", pack: "5 PACK", packType: "2ML", mrpInr: 50.5 },
  { name: "EUSTO-AC 5ML", composition: "Acetylcysteine B.P 20% w/v", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "5ML", mrpInr: 126.6 },
  { name: "EUSTO-C INJ.", composition: "Ascorbic Acid 1500mg Inj", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "VIAL", mrpInr: 350 },
  { name: "EUSTO-K", composition: "Phytomenadione Inj", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "1ML", mrpInr: 56.71 },
  { name: "EUSTODOX-100", composition: "Doxofylline 100mg Inj", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "10ML", mrpInr: 180 },
  { name: "EUSTOMINE-100", composition: "Thiamine HCL 100mg", category: "Injection", subcategory: "Neuro Injections", pack: "SINGLE", packType: "2ML", mrpInr: 57.03 },
  { name: "EUSTO-NORD INJ.", composition: "Noradrenaline 2mg", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "2ML", mrpInr: 43.09 },
  { name: "EUSTO-PHENY 2ML", composition: "Phenytoin Sodium I.P 50mg", category: "Injection", subcategory: "Neuro Injections", pack: "SINGLE", packType: "2ML", mrpInr: 12.7 },
  { name: "EUSTOX-2%", composition: "Lignocaine 2% Inj", category: "Injection", subcategory: "Painkiller Injections", pack: "SINGLE", packType: "30ML", mrpInr: 34.94 },
  { name: "EUSTOX-AD", composition: "Lignocaine and Adrenaline Inj", category: "Injection", subcategory: "Painkiller Injections", pack: "SINGLE", packType: "30ML", mrpInr: 35.28 },
  { name: "EUSTOWIN", composition: "Bupivacaine HCL 5mg", category: "Injection", subcategory: "Painkiller Injections", pack: "SINGLE", packType: "20ML", mrpInr: 99 },
  { name: "EUSTOWIN-HEAVY", composition: "Bupivacaine HCL 5mg and Dextrose Anhy. 80mg", category: "Injection", subcategory: "Painkiller Injections", pack: "SINGLE", packType: "4ML", mrpInr: 140 },
  { name: "IROROS-5MI INJ.", composition: "Iron Sucrose 100mg/5ml", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "5ml", mrpInr: 321 },
  { name: "GLUMA-600", composition: "Glutathione 600mg", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "VIAL", mrpInr: 3000 },
  { name: "PRITAX 1.125G", composition: "Piperacillin 1 gm + Tazobactam 125mg", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 111.5 },
  { name: "PRITAX 2.250G", composition: "Piperacillin 2 gm + Tazobactam 250mg", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 214.5 },
  { name: "PRITAX 4.5G INJ.", composition: "Piperacillin 4 gm + Tazobactam 0.5gm", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 546 },
  { name: "INDAM-300 INJ.", composition: "Clindamycin 150mg + Benzyl Alcohol 0.945% v/v", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "AMPULE", mrpInr: 220 },
  { name: "INDAM-600 INJ.", composition: "Clindamycin 300mg + Benzyl Alcohol 0.945% v/v", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "AMPULE", mrpInr: 271 },
  { name: "ONDOMA", composition: "Ondansetron Hydrochloride Dihydrate 2mg", category: "Injection", subcategory: "Critical Care", pack: "2ml", packType: "AMPULE", mrpInr: 13 },
  { name: "ETOXIL-1.2GM", composition: "Amoxycillin 1000mg + Clavulanic Acid 200mg", category: "Injection", subcategory: "Antibiotic Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 157 },
  { name: "EUSDOL-100", composition: "Tramadol 50mg", category: "Injection", subcategory: "Painkiller Injections", pack: "2ml", packType: "AMPULE", mrpInr: 22.96 },
  { name: "EUSTOMER-S 1.5", composition: "Meropenem 1gm + Sulbactam 500mg", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 2800 },
  { name: "EUSTOMER 1GM", composition: "Meropenem 1gm", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 1067 },
  { name: "LEVOLAC-25", composition: "Levosulpiride 25mg", category: "Injection", subcategory: "Critical Care", pack: "2ml", packType: "AMPULE", mrpInr: 95 },
  { name: "KETORMA", composition: "Ketorolac Tromethamine", category: "Injection", subcategory: "Painkiller Injections", pack: "1ML", packType: "AMPULE", mrpInr: 45 },
  { name: "L-ORNIPAR", composition: "L-Ornithine L-Aspartate 5mg/10ml", category: "Injection", subcategory: "Critical Care", pack: "10ml", packType: "AMPULE", mrpInr: 350 },
  { name: "LABEMA", composition: "Labetalol 20mg", category: "Injection", subcategory: "ICU Injections", pack: "4ML", packType: "AMPULE", mrpInr: 220 },
  { name: "M-SHOLE 1GM", composition: "Methylprednisolone Sodium Succinate 1000mg", category: "Injection", subcategory: "ICU Injections", pack: "1000MG", packType: "VIAL", mrpInr: 2200 },
  { name: "M-SHOLE 40MG", composition: "Methylprednisolone Sodium Succinate 40mg", category: "Injection", subcategory: "Critical Care", pack: "40MG", packType: "VIAL", mrpInr: 51.14 },
  { name: "PANTONIM IV", composition: "Pantoprazole 40mg", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "VIAL", mrpInr: 56.5 },
  { name: "EUSTOGEST-500", composition: "Hydroxyprogesterone 500mg/ml", category: "Injection", subcategory: "Gynae Injections", pack: "2ml", packType: "AMPULE", mrpInr: 350 },
  { name: "EUSTONATE-60 INJ", composition: "Artesunate 60mg", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "VIAL", mrpInr: 274 },
  { name: "EUSTONATE-120 INJ", composition: "Artesunate 120mg", category: "Injection", subcategory: "Critical Care", pack: "SINGLE", packType: "VIAL", mrpInr: 588 },
  { name: "TGMA-50 INJ", composition: "Tigecycline 50mg", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 3200 },
  { name: "VANCOMA-1GM", composition: "Vancomycin 1000mg", category: "Injection", subcategory: "ICU Injections", pack: "SINGLE", packType: "VIAL", mrpInr: 700 },
  { name: "ZINCOLIN", composition: "Piracetam 200mg/ml", category: "Injection", subcategory: "Neuro Injections", pack: "SINGLE", packType: "15ML", mrpInr: 200 },

  // IV INFUSION SECTION
  { name: "EUSTOLID IV. 300ML", composition: "Linezolid I.V 2mg/ml", category: "IV Infusion", pack: "300ML", packType: "INFUSION", mrpInr: 533 },
  { name: "EUSTOMOX IV", composition: "Moxifloxacin 400mg", category: "IV Infusion", pack: "100ML", packType: "INFUSION", mrpInr: 330 },
  { name: "AXTRON-MG", composition: "Mannitol 10mg and Glycerin 10mg", category: "IV Infusion", pack: "100ML", packType: "INFUSION", mrpInr: 230 },
  { name: "MALTOP IV", composition: "Paracetamol Infusion 1000mg", category: "IV Infusion", pack: "100ML", packType: "INFUSION", mrpInr: 440 },
  { name: "LEVOFIL IV", composition: "Levofloxacin 100ml", category: "IV Infusion", pack: "100ML", packType: "INFUSION", mrpInr: 240 },

  // TABLET / CAPSULE SECTION
  { name: "AZIMA-250", composition: "Azithromycin 250mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "2*5*6", packType: "BLISTER", mrpInr: 710 },
  { name: "AZIMA-500", composition: "Azithromycin 500mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "2*5*3", packType: "BLISTER", mrpInr: 790 },
  { name: "CODEMA-E2", composition: "Estradiol Valerate 2mg", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*1*28T", packType: "BLISTER", mrpInr: 4200 },
  { name: "CODEMA-N5", composition: "Norethisterone 5mg", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*10", packType: "ALU-ALU", mrpInr: 650 },
  { name: "CODEMA-MYO", composition: "Myo-Inositol, D-Chiro Inositol, L-Methyl Folate, Beta Carotene, L-Arginine & Vitamin D3", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*1*10", packType: "ALU-ALU", mrpInr: 2800 },
  { name: "DOXYMA-PLUS", composition: "Doxylamine Succinate 20mg + Pyridoxine HCL 20mg and Folic Acid 5mg", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*10", packType: "ALU-ALU", mrpInr: 1000 },
  { name: "ESBON-D3", composition: "Calcium Carbonate 500mg and Vitamin D3 250IU", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*15", packType: "BLISTER", mrpInr: 1200 },
  { name: "ESBON-T2", composition: "Boswellia Serrata, Collagen Peptide Type II, Chondroitin Sulphate, Rosehip Extract and Vitamin C", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*1*10", packType: "ALU-ALU", mrpInr: 2900 },
  { name: "EUSTOFEB-40", composition: "Febuxostat 40mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1110 },
  { name: "EUSTOFEB-80", composition: "Febuxostat 80mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1980 },
  { name: "EUSTOPAM", composition: "Escitalopram 10mg + Clonazepam 0.5mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1350 },
  { name: "EUSTO-N", composition: "N-Acetylcysteine 600mg + Acebrophylline 100mg", category: "Tablet/Capsule", subcategory: "Respiratory", pack: "10*10", packType: "ALU-ALU", mrpInr: 3000 },
  { name: "EUSTO-DM", composition: "Acebrophylline SR 200mg + Desloratadine 5mg and Montelukast 10mg", category: "Tablet/Capsule", subcategory: "Respiratory", pack: "10*10", packType: "ALU-ALU", mrpInr: 2500 },
  { name: "EUSTO-SPAS", composition: "Dicyclomine HCL 10mg and Mefenamic Acid 250mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "20*10", packType: "BLISTER", mrpInr: 960 },
  { name: "EROFEN-ES", composition: "Tranexamic Acid 250mg + Etamsylate 250mg", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*10", packType: "ALU-ALU", mrpInr: 200 },
  { name: "EROFEN-TM", composition: "Tranexamic Acid 500mg + Mefenamic Acid 250mg", category: "Tablet/Capsule", subcategory: "Women's Health", pack: "10*10", packType: "ALU-ALU", mrpInr: 2800 },
  { name: "EUSTOL-150", composition: "Tolperisone 150mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1450 },
  { name: "ETOXIL-1GM TAB.", composition: "Amoxycillin 875mg + Clavulanic Acid 125mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 5100 },
  { name: "ETOXIL-625 TAB.", composition: "Amoxycillin 500mg + Clavulanic Acid 125mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 2040 },
  { name: "ETOXIL-625 LB", composition: "Amoxycillin 500mg + Clavulanic Acid 125mg with Lactic Acid Bacillus", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*1*6", packType: "ALU-ALU", mrpInr: 1800 },
  { name: "ETIMA-0.5 TAB", composition: "Etizolam 0.50mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "BLISTER", mrpInr: 500 },
  { name: "ETIMA-P TAB", composition: "Etizolam 0.50mg + Propranolol 20mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "BLISTER", mrpInr: 480 },
  { name: "ESTEXIM-LB TAB.", composition: "Cefixime 200mg with Lactic Acid Bacillus", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 1950 },
  { name: "ESTEXIM-SB", composition: "Cefixime 200mg + Sulbactam 150mg with Lactic Acid Bacillus", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 4100 },
  { name: "ESTEXIM-O", composition: "Cefixime 200mg + Ofloxacin 200mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 2400 },
  { name: "EUSTODEF-6", composition: "Deflazacort 6mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1400 },
  { name: "EUSTOLID-600", composition: "Linezolid 600mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*4", packType: "ALU-ALU", mrpInr: 1590 },
  { name: "EUSTOCAM-BR", composition: "Trypsin 48mg, Bromelain 90mg & Rutoside Trihydrate 100mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 2200 },
  { name: "EUSTODOX-400", composition: "Doxofylline 400mg", category: "Tablet/Capsule", subcategory: "Respiratory", pack: "10*10", packType: "ALU-ALU", mrpInr: 1400 },
  { name: "EUSTOFEX-M", composition: "Fexofenadine HCL 120mg and Montelukast Sodium 10mg", category: "Tablet/Capsule", subcategory: "Respiratory", pack: "10*10", packType: "ALU-ALU", mrpInr: 1600 },
  { name: "EUSTOLEV-M", composition: "Levocetirizine 5mg + Montelukast 10mg", category: "Tablet/Capsule", subcategory: "Respiratory", pack: "10*10", packType: "ALU-ALU", mrpInr: 1200 },
  { name: "EUSTOM-500", composition: "Levetiracetam 500mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "BLISTER", mrpInr: 1800 },
  { name: "EUSTOPRE", composition: "Pregabalin 75mg and Nortriptyline 10mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1490 },
  { name: "EUSTOPRE-NT", composition: "Pregabalin 75mg (SR), Methylcobalamin 1500mcg and Nortriptyline 10mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "ALU-ALU", mrpInr: 2200 },
  { name: "EUSTOPRE-M", composition: "Pregabalin 75mg and Methylcobalamin 750mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1500 },
  { name: "EUSTORAB-DSR", composition: "Rebeprazole 20mg + Domperidone 30mg SR", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "STRIP", mrpInr: 110 },
  { name: "EUSTORAB-L", composition: "Rebeprazole 20mg + Levosulpride 75mg SR", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "STRIP", mrpInr: 1900 },
  { name: "EUSTOSIN-0.4MG", composition: "Tamsulosin HCL 0.4mg (Modified Release)", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 950 },
  { name: "EUSTOXIB-90", composition: "Etoricoxib 90mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1050 },
  { name: "EUSTOXIB-120", composition: "Etoricoxib 120mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1350 },
  { name: "EUSTOXIB-MR4", composition: "Etoricoxib 60mg & Thiocolchicoside 4mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 2400 },
  { name: "EUSTOPOD-200", composition: "Cefpodoxime Proxetil 200mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 2500 },
  { name: "EUSTOPOD-CV 325", composition: "Cefpodoxime 200mg + Potassium Clavulanic Acid 125mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*6", packType: "ALU-ALU", mrpInr: 2280 },
  { name: "EUSTOPOD-O", composition: "Cefixime 200mg + Ofloxacin 200mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 2950 },
  { name: "ITRAMA-100 CAPS.", composition: "Itraconazole 100mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "STRIP PACK", mrpInr: 1800 },
  { name: "ITRAMA-200 CAPS.", composition: "Itraconazole 200mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*1*4", packType: "STRIP PACK", mrpInr: 3100 },
  { name: "IROROS", composition: "Carbonyl Iron 100mg, Folic Acid 1.5mg, Vitamin B12 15mcg, Vitamin C 75mg, Zinc Sulphate 61.8mg", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*10", packType: "BLISTER", mrpInr: 1000 },
  { name: "IROROS-XT", composition: "Ferrous Ascorbate 100mg & Folic Acid 1.5mg", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*10", packType: "ALU-ALU", mrpInr: 1320 },
  { name: "INDAM-300", composition: "Clindamycin 300mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 3170 },
  { name: "LYCOMA CAP.", composition: "Multivitamin with Lycopene Capsule", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*10", packType: "ALU-ALU", mrpInr: 1400 },
  { name: "LYCOMA-G CAPS.", composition: "Ginseng Enriched with Multivitamin, Multimineral and Antioxidants", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*1*10", packType: "BLISTER", mrpInr: 1150 },
  { name: "LEVOFIL-500 TAB.", composition: "Levofloxacin 500mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 98 },
  { name: "LEVOFIL-750 TAB.", composition: "Levofloxacin 750mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 1390 },
  { name: "MALTOP-PLUS", composition: "Nimesulide 100mg & Paracetamol 325mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "20*10", packType: "BLISTER", mrpInr: 1200 },
  { name: "MALTOP-650", composition: "Paracetamol 650mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "BLISTER", mrpInr: 20.04 },
  { name: "MALTOP-A", composition: "Aceclofenac 100mg + Paracetamol 325mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "BLISTER", mrpInr: 750 },
  { name: "MALTOP-T", composition: "Tramadol HCL 37.5mg + Paracetamol 325mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "1*15", packType: "BLISTER", mrpInr: 1500 },
  { name: "MALTOP-ASP", composition: "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1300 },
  { name: "MALTOP-SP", composition: "Paracetamol 325mg + Diclofenac 50mg + Serratiopeptidase 10mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "BLISTER", mrpInr: 1100 },
  { name: "MALTOP-COLD", composition: "Levocetirizine 5mg, Phenylephrine HCL 5mg, Paracetamol 325mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "BLISTER", mrpInr: 750 },
  { name: "MALTOP-MR", composition: "Aceclofenac 100mg + Paracetamol 325mg + Chlorzoxazone 250mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "BLISTER", mrpInr: 1100 },
  { name: "MALTOP-MF", composition: "Drotaverine HCL 80mg + Mefenamic Acid 250mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1200 },
  { name: "MALTOP-ND", composition: "Naproxen 500mg and Domperidone 10mg", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 220 },
  { name: "MALTOP-SPAS", composition: "Aceclofenac 100mg + Drotaverine HCL", category: "Tablet/Capsule", subcategory: "Pain Management", pack: "10*10", packType: "ALU-ALU", mrpInr: 1250 },
  { name: "METHYMA-PLUS", composition: "Methylcobalamin 1500mcg, Alpha Lipoic Acid 100mg, Pyridoxine HCL 3mg & Folic Acid 1.5mg", category: "Tablet/Capsule", subcategory: "Supplements", pack: "10*10", packType: "ALU-ALU", mrpInr: 1950 },
  { name: "EUSTOMOX-400", composition: "Moxifloxacin HCL 400mg", category: "Tablet/Capsule", subcategory: "Antibiotics", pack: "10*10", packType: "ALU-ALU", mrpInr: 2840 },
  { name: "PANTONIM-40", composition: "Pantoprazole 40mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 750 },
  { name: "PANTONIM-D", composition: "Pantoprazole 40mg + Domperidone 30mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 900 },
  { name: "PANTONIM DSR CAPS.", composition: "Pantoprazole 40mg + Domperidone 30mg SR", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1375 },
  { name: "PANTONIM L CAPS.", composition: "Pantoprazole 40mg + Levosulpride 75mg SR", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1950 },
  { name: "RIFAMA-200", composition: "Rifaximin 200mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 200 },
  { name: "RIFAMA-400", composition: "Rifaximin 400mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 3900 },
  { name: "RIFAMA-550", composition: "Rifaximin 550mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 5500 },
  { name: "URSOMA-300", composition: "Ursodeoxycholic Acid 300mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 3700 },
  { name: "VOXIMA-200", composition: "Flavoxate 200mg", category: "Tablet/Capsule", subcategory: "Gastro", pack: "10*10", packType: "ALU-ALU", mrpInr: 1650 },
  { name: "NITROMA-2.6", composition: "Nitroglycerin 2.6mg", category: "Tablet/Capsule", subcategory: "Supplements", pack: "30 CAP", packType: "30 CAP", mrpInr: 210 },
  { name: "ZICOLIN-P TABLET", composition: "Citicoline Sodium 500mg and Piracetam 800mg", category: "Tablet/Capsule", subcategory: "Neuro", pack: "10*1*10T", packType: "ALU-ALU", mrpInr: 850 },

  // SOFTGEL SECTION
  { name: "CODIMA SOFTGEL", composition: "Evening Primrose Oil 500mg & Cod Liver Oil 300mg", category: "Softgel", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 2600 },
  { name: "CODIMA-PRO 100", composition: "Progesterone Soft Gelatin Capsule 100mg", category: "Softgel", subcategory: "Women's Health", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 1600 },
  { name: "CODIMA-PRO 200", composition: "Progesterone Soft Gelatin Capsule 200mg", category: "Softgel", subcategory: "Women's Health", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 3500 },
  { name: "CODIMA-PRO 300", composition: "Progesterone Soft Gelatin Capsule 300mg", category: "Softgel", subcategory: "Women's Health", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 4800 },
  { name: "CODIMA-PRO 400", composition: "Progesterone Soft Gelatin Capsule 400mg", category: "Softgel", subcategory: "Women's Health", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 6800 },
  { name: "ESBON-60K", composition: "Cholecalciferol 60000 IU Soft Gelatin Cap", category: "Softgel", subcategory: "Supplements", pack: "10*1*4", packType: "SOFT GELATIN", mrpInr: 1460 },
  { name: "ESBON SOFT GEL", composition: "Calcium Carbonate + Calcitriol & Zinc", category: "Softgel", subcategory: "Supplements", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 1400 },
  { name: "ESBON-M", composition: "Methylcobalamin 1500mcg + Omega 3 Fatty Acid (EPA 180mg & DHA 120mg) + Folic Acid 400mcg + Boron 1.5mg + Calcium Carbonate 500mg + Calcitriol 0.25mcg", category: "Softgel", subcategory: "Supplements", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 2600 },
  { name: "ESBON-K27", composition: "Calcium Carbonate 500mg + Calcitriol 0.25mcg + Zinc 7.5mg + Magnesium 50mg + Vitamin K27 45mcg + Methylcobalamin 1500mcg & L-Methylfolate 800mcg", category: "Softgel", subcategory: "Supplements", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 2500 },
  { name: "LYCOMA-G SOFTGEL", composition: "Ginseng, Multivitamin and Multimineral with Antioxidants", category: "Softgel", subcategory: "Supplements", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 1250 },
  { name: "LYCOMA-SG", composition: "Lycopene 6%, Vitamin E, Vitamin C, Vitamin A, Zinc Sulphate", category: "Softgel", subcategory: "Supplements", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 1400 },
  { name: "LYCOMA-4G", composition: "Green Tea Extract, Ginkgo Biloba, Ginseng, Grape Seed Extract, Omega-3 Fatty Acid, Antioxidants, Vitamins, Minerals & Trace Elements", category: "Softgel", subcategory: "Supplements", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 1950 },
  { name: "LYCOMA-12G", composition: "Omega-3 Fatty Acid, Amino Acids, Citrus Bioflavonoid, L-Carnitine, Lycopene, Multimineral, Multivitamin & Trace Elements with 12G Blend Ginseng, Green Tea Extract, Grape Seed Extract, Garlic Powder, Guggul, Ginger Root Extract, Green Coffee Bean Extract, Glycyrrhiza Glabra Extract, Gulab Extract, Green Chirata Extract & Giloy Extract", category: "Softgel", subcategory: "Supplements", pack: "10*1*10", packType: "SOFT GELATIN", mrpInr: 2950 },
  { name: "LYCOMA-Q10", composition: "Ubidecarenone (Co-Enzyme Q10) 100mg, L-Arginine 100mg, Omega-3 Fatty Acid 500mg (EPA 90mg, DHA 60mg), Selenium Dioxide 70mcg", category: "Softgel", subcategory: "Supplements", pack: "10*10", packType: "SOFT GELATIN", mrpInr: 4800 },

  // SYRUP SECTION
  { name: "BRAIN JUMP", composition: "Omega-3 Fatty Acid 590mg (EPA 250mg, DHA 185mg), Energy, Carbohydrates, Fats, Protein", category: "Syrup", subcategory: "Nutrition", pack: "225ML", packType: "METLIK PACK", mrpInr: 980 },
  { name: "CODEMA-O SUSP", composition: "Sucralfate 1000mg and Oxetacaine 20mg per 10ml", category: "Syrup", subcategory: "Digestive", pack: "220ML", packType: "PET", mrpInr: 260 },
  { name: "CYPOFIL SYP.", composition: "Cyproheptadine Hydrochloride 2mg + Tricholine Citrate 275mg per 5ml", category: "Syrup", subcategory: "Nutrition", pack: "200ML", packType: "PET", mrpInr: 125 },
  { name: "LYCOMA SYP.", composition: "Lycopene + Vitamins + Minerals per 5ml", category: "Syrup", subcategory: "Nutrition", pack: "200ML", packType: "PET", mrpInr: 215 },
  { name: "LYCOMA-PLUS", composition: "Lycopene + Vitamins + Minerals etc", category: "Syrup", subcategory: "Nutrition", pack: "200ML", packType: "PET", mrpInr: 220 },
  { name: "IROROS SYP", composition: "Ferrous Ascorbate eq. to elemental Iron 30mg, Folic Acid 550mcg per 5ml", category: "Syrup", subcategory: "Nutrition", pack: "200ML", packType: "PET", mrpInr: 185 },
  { name: "EUSTOZYME SYP.", composition: "Fungal Diastase 50mg & Pepsin 10mg per 5ml", category: "Syrup", subcategory: "Digestive", pack: "200ML", packType: "PET", mrpInr: 150 },
  { name: "EUSTASIUM", composition: "Potassium Citrate 1100mg + Citric Acid 334mg per 5ml", category: "Syrup", subcategory: "Digestive", pack: "200ML", packType: "PET", mrpInr: 170 },
  { name: "EUSTOPLEX SYRUP", composition: "Vitamin B-Complex with Lysine Syrup", category: "Syrup", subcategory: "Nutrition", pack: "200ML", packType: "PEL", mrpInr: 160 },
  { name: "ESBON SYP", composition: "Calcium Carbonate 625mg, Vitamin D3 125IU, L-Lysine 50mg per 5ml", category: "Syrup", subcategory: "Nutrition", pack: "200 ML", packType: "PET", mrpInr: 150 },
  { name: "EUSTODRYL", composition: "Diphenhydramine HCL, Ammonium Chloride & Sodium Citrate Syrup", category: "Syrup", subcategory: "Cough Syrups", pack: "100ML", packType: "PET", mrpInr: 120 },
  { name: "EUSTO-T SYP.", composition: "Terbutaline Sulphate, Bromhexine HCL, Guaiphenesin & Menthol", category: "Syrup", subcategory: "Cough Syrups", pack: "100ML", packType: "PET", mrpInr: 99 },
  { name: "EUSTO-D SYP.", composition: "Dextromethorphan Hydrobromide 10mg, Chlorpheniramine Maleate 2mg, Phenylephrine HCL 5mg", category: "Syrup", subcategory: "Cough Syrups", pack: "100ML", packType: "PET", mrpInr: 115 },
  { name: "EUSTO-LS SYP.", composition: "Levosalbutamol 1mg, Ambroxol HCL 30mg, Guaiphenesin 50mg", category: "Syrup", subcategory: "Cough Syrups", pack: "100ML", packType: "PET", mrpInr: 100 },
  { name: "EUSTO-P DS SUSP.", composition: "Paracetamol 250mg, Phenylephrine HCL 5mg, Chlorpheniramine Maleate 2mg", category: "Syrup", subcategory: "Pediatric", pack: "60ML", packType: "PET", mrpInr: 130 },
  { name: "EUSTO-P SUSP.", composition: "Paracetamol 125mg, Phenylephrine HCL 5mg, Chlorpheniramine Maleate 1mg", category: "Syrup", subcategory: "Pediatric", pack: "60ML", packType: "PET", mrpInr: 120 },
  { name: "EUSTO SUSP.", composition: "Phenylephrine HCL 5mg, Chlorpheniramine Maleate 2mg", category: "Syrup", subcategory: "Pediatric", pack: "60ML", packType: "PET", mrpInr: 110 },
  { name: "EUSTOLEM-M SUSP.", composition: "Levocetirizine 2.5mg and Montelukast 4mg", category: "Syrup", subcategory: "Pediatric", pack: "60ML", packType: "PET", mrpInr: 130 },
  { name: "LACTIMA SYP 100ML", composition: "Lactulose Concentrate 10gm eq. to Lactulose (66% w/v)", category: "Syrup", subcategory: "Digestive", pack: "100ML", packType: "PET", mrpInr: 140 },
  { name: "LACTIMA SYP 200ML", composition: "Lactulose Concentrate 10gm eq. to Lactulose (66% w/v)", category: "Syrup", subcategory: "Digestive", pack: "200ML", packType: "PET", mrpInr: 270 },
  { name: "L-ORNIPAR SYP", composition: "L-Ornithine, L-Aspartate, Silymarin with B-Complex", category: "Syrup", subcategory: "Digestive", pack: "200ML", packType: "PET", mrpInr: 240 },
  { name: "URIMA SYRUP", composition: "D-Mannose, Cranberry Extract with Potassium Magnesium Citrate Syrup", category: "Syrup", subcategory: "Digestive", pack: "200ML", packType: "PET", mrpInr: 240 },

  // DRY POWDER SECTION
  { name: "CODEMA DRINK", composition: "Instant Energy Drink", category: "Dry Powder", pack: "100GM", packType: "PACK", mrpInr: 95 },
  { name: "ESBON-D3 SACHET", composition: "Cholecalciferol 60K (Vitamin D3) Sachet", category: "Dry Powder", pack: "20*1GM", packType: "SACHET", mrpInr: 800 },
  { name: "PROTINAY (CHO) 200GM", composition: "Whey Protein with Vitamins and Minerals", category: "Dry Powder", pack: "200GM", packType: "TIN", mrpInr: 390 },
  { name: "PROTINAY (CHO) TIN", composition: "Whey Protein with Vitamins and Minerals", category: "Dry Powder", pack: "200GM", packType: "TIN", mrpInr: 425 },

  // EXTERNAL USE SECTION
  { name: "KETOMA", composition: "Ketoconazole 2% Soap", category: "External Use", pack: "75GM", packType: "PET", mrpInr: 125 },
  { name: "CODEMA GARGLE", composition: "Povidone Iodine Gargle 2% Mint Flavour", category: "External Use", pack: "100ML", packType: "PET", mrpInr: 230 },
  { name: "CODEMA MOUTHWASH", composition: "Chlorhexidine Mouthwash I.P 0.2% w/v", category: "External Use", pack: "100ML", packType: "DOSSIER BOTTLE", mrpInr: 150 },
  { name: "CODEMA BODY LOTION", composition: "Enriched with Aloe Vera & Vitamin E, Relieves Skin Dryness, Suitable for All Skin Types", category: "External Use", pack: "100ML", packType: "AMBER BOTTLE", mrpInr: 180 },
  { name: "CODEMA OINTMENT", composition: "Povidone Iodine Ointment 2%", category: "External Use", pack: "20GM", packType: "OINTMENT", mrpInr: 145 },
  { name: "CODEMA SOLUTION", composition: "Povidone Iodine Solution 10%", category: "External Use", pack: "100ML", packType: "AMBER BOTTLE", mrpInr: 104.16 },
  { name: "CODEMA WASH", composition: "Vaginal Wash 100ml", category: "External Use", pack: "100ML", packType: "PRT", mrpInr: 180 },
  { name: "DICLOMA GEL", composition: "Diclofenac Diethylamine, Virgin Linseed Oil, Methyl Salicylate and Menthol Gel", category: "External Use", pack: "30GM", packType: "PET", mrpInr: 120 },
  { name: "ZICOLIN GEL", composition: "Triamcinolone Acetonide Dental Paste USP 0.1% w/w", category: "External Use", pack: "5G", packType: "PET", mrpInr: 95 },

  // EYE DROPS SECTION
  { name: "CODEMA EYE DROPS", composition: "Carboxymethylcellulose Sodium 0.50% W/V", category: "Eye Drops", pack: "10ML", packType: "PET", mrpInr: 135 },
  { name: "CODEMA-DS EYE DROPS", composition: "Carboxymethylcellulose Sodium 0.50% W/V", category: "Eye Drops", pack: "10ML", packType: "PET", mrpInr: 185 },
  { name: "EUSTOMOX EYE DROPS", composition: "Moxifloxacin 0.5% w/v Eye Drops", category: "Eye Drops", pack: "5ML", packType: "PET", mrpInr: 110 },
  { name: "EUSTOMOX-D EYE DROPS", composition: "Moxifloxacin 0.5% w/v + Dexamethasone 0.1% w/v", category: "Eye Drops", pack: "5ML", packType: "PET", mrpInr: 120 },
  { name: "EUSTOMOX-KT EYE DROPS", composition: "Moxifloxacin 0.5% & Ketorolac 0.5% w/v", category: "Eye Drops", pack: "5ML", packType: "PET", mrpInr: 140 },

  // DROPS SECTION
  { name: "EUSTOZYME DROPS", composition: "Fungal Diastase, Simethicone with Papain", category: "Drops", pack: "15ML", packType: "PET", mrpInr: 90 },
  { name: "IROROS-XT DROPS", composition: "Ferrous Ascorbate & Folic Acid Drop", category: "Drops", pack: "15ML", packType: "PET", mrpInr: 90 },
  { name: "LYCOMA DROPS", composition: "DHA with Multivitamins & Multiminerals", category: "Drops", pack: "15ML", packType: "PET", mrpInr: 80 },

  // RESPULES SECTION
  { name: "BUDEWAY", composition: "Budesonide Nebuliser Suspension 0.5mg", category: "Respules", pack: "5*2ML", packType: "2ML", mrpInr: 120 },
  { name: "DULIN-3", composition: "Levosalbutamol 1.125mg & Ipratropium Bromide 500mcg", category: "Respules", pack: "5*2ML", packType: "3ML", mrpInr: 140 },
  { name: "FLOHEAL", composition: "Fluticasone Propionate 0.5mg", category: "Respules", pack: "5*2ML", packType: "2ML", mrpInr: 180 },
];

async function seed() {
  console.log("Checking existing products...");
  const existing = await db.select().from(productsTable).limit(1);
  if (existing.length > 0) {
    console.log("Products already seeded, skipping...");
    process.exit(0);
  }

  console.log(`Seeding ${products.length} products with 60% price increase...`);
  
  const values = products.map(p => {
    const exportPriceInr = p.mrpInr * 1.40;
    const exportPriceUsd = exportPriceInr / 85;
    return {
      name: p.name,
      composition: p.composition,
      category: p.category,
      subcategory: p.subcategory ?? null,
      pack: p.pack,
      packType: p.packType,
      mrpInr: p.mrpInr.toString(),
      exportPriceInr: exportPriceInr.toFixed(2),
      exportPriceUsd: exportPriceUsd.toFixed(2),
      imageUrl: null,
      moq: "100 units",
      isActive: true,
    };
  });

  // Insert in batches of 50
  for (let i = 0; i < values.length; i += 50) {
    const batch = values.slice(i, i + 50);
    await db.insert(productsTable).values(batch);
    console.log(`Inserted ${Math.min(i + 50, values.length)} / ${values.length} products`);
  }

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
