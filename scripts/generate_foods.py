import json
from itertools import cycle

foods_by_category = {
    "North Indian": [
        ("Roti",120,3.2,18,3.5,"1 roti"),("Tandoori Roti",110,3.8,20,1.2,"1 roti"),("Naan",260,7,40,8,"1 naan"),
        ("Missi Roti",170,6,25,5,"1 roti"),("Dal Tadka",180,9,22,6,"1 katori"),("Dal Makhani",240,11,24,11,"1 katori"),
        ("Rajma",230,10,30,7,"1 katori"),("Chole",250,11,32,8,"1 katori"),("Kadhi Pakora",210,8,18,10,"1 katori"),
        ("Palak Paneer",280,13,12,20,"1 katori"),("Paneer Butter Masala",340,12,14,27,"1 katori"),("Shahi Paneer",360,13,16,28,"1 katori"),
        ("Aloo Gobi",190,5,22,9,"1 katori"),("Bhindi Masala",170,4,15,10,"1 katori"),("Baingan Bharta",160,4,14,9,"1 katori"),
        ("Matar Paneer",310,14,16,22,"1 katori"),("Jeera Aloo",210,4,28,9,"1 katori"),("Malai Kofta",370,10,22,27,"1 katori"),
        ("Sarson Ka Saag",190,7,14,11,"1 katori"),("Makki Ki Roti",220,5,33,7,"1 roti"),
    ],
    "South Indian": [
        ("Idli",58,2.1,12,0.4,"1 idli"),("Dosa",168,4.2,26,5,"1 dosa"),("Masala Dosa",320,7.5,45,12,"1 dosa"),
        ("Rava Dosa",250,5.5,35,9,"1 dosa"),("Uttapam",220,6.5,32,7,"1 uttapam"),("Pongal",290,8,38,11,"1 plate"),
        ("Upma",230,6,33,8,"1 plate"),("Lemon Rice",260,5,39,9,"1 plate"),("Curd Rice",240,7,34,8,"1 plate"),
        ("Sambar",140,6,18,5,"1 katori"),("Rasam",70,2,10,2,"1 katori"),("Avial",180,4.5,16,10,"1 katori"),
        ("Poriyal",150,4,14,8,"1 katori"),("Medu Vada",150,3.5,16,8,"1 vada"),("Appam",130,2.5,24,2.5,"1 appam"),
        ("Stew",170,4,13,10,"1 katori"),("Pesarattu",210,10,28,6,"1 dosa"),("Adai",240,11,30,8,"1 adai"),
        ("Bisibelebath",320,10,48,9,"1 plate"),("Puliyodarai",300,6,45,9,"1 plate"),
    ],
    "Street Food": [
        ("Vada Pav",290,8,34,13,"1 piece"),("Pav Bhaji",420,11,52,18,"1 plate"),("Pani Puri",180,4,30,4,"6 puri"),
        ("Bhel Puri",220,6,34,7,"1 plate"),("Sev Puri",260,5,30,11,"1 plate"),("Dahi Puri",240,6,28,10,"1 plate"),
        ("Aloo Tikki",280,5,32,13,"2 tikki"),("Samosa",262,5,31,13,"1 piece"),("Kachori",300,6,34,15,"1 piece"),
        ("Dabeli",320,7,42,13,"1 piece"),("Kathi Roll",380,15,36,18,"1 roll"),("Frankie",350,12,40,14,"1 roll"),
        ("Chole Bhature",550,15,64,26,"1 plate"),("Kulcha Chole",480,14,58,20,"1 plate"),("Momos",240,9,32,8,"1 plate"),
        ("Chicken Momos",290,16,30,11,"1 plate"),("Egg Roll",330,14,35,15,"1 roll"),("Bombay Sandwich",310,9,42,11,"1 sandwich"),
        ("Misal Pav",390,14,45,17,"1 plate"),("Ragda Pattice",340,10,42,12,"1 plate"),
    ],
    "Snacks": [
        ("Poha",250,6,38,8,"1 plate"),("Sabudana Khichdi",310,4,46,12,"1 plate"),("Thepla",160,4.5,22,6,"1 thepla"),
        ("Dhokla",140,6,20,4,"4 pieces"),("Khaman",150,6,21,5,"4 pieces"),("Handvo",220,9,28,8,"1 slice"),
        ("Murmura Chivda",130,2.5,22,3.5,"1 bowl"),("Roasted Chana",120,6,18,2,"1 handful"),("Peanut Chikki",170,5,16,9,"1 bar"),
        ("Khakhra",110,3,17,3,"1 piece"),("Mathri",160,3,18,8,"2 pieces"),("Namak Pare",180,3,20,9,"1 handful"),
        ("Besan Chilla",210,10,20,9,"2 chilla"),("Moong Dal Chilla",190,11,18,7,"2 chilla"),("Aloo Paratha",300,8,42,11,"1 paratha"),
        ("Paneer Paratha",340,14,38,15,"1 paratha"),("Methi Paratha",260,7,32,10,"1 paratha"),("Stuffed Kulcha",330,9,46,12,"1 kulcha"),
        ("Sprouts Chaat",180,10,26,4,"1 bowl"),("Fruit Chaat",130,2,30,1,"1 bowl"),
    ],
    "Rice dishes": [
        ("Veg Biryani",380,9,54,13,"1 plate"),("Chicken Biryani",480,22,52,20,"1 plate"),("Mutton Biryani",560,24,50,28,"1 plate"),
        ("Egg Biryani",430,17,50,17,"1 plate"),("Jeera Rice",230,4,40,6,"1 plate"),("Peas Pulao",280,6,44,8,"1 plate"),
        ("Veg Pulao",300,7,46,9,"1 plate"),("Khichdi",260,9,42,6,"1 plate"),("Masala Khichdi",300,10,45,8,"1 plate"),
        ("Curd Rice Bowl",250,7,36,8,"1 bowl"),("Tomato Rice",290,6,45,8,"1 plate"),("Coconut Rice",320,5,43,12,"1 plate"),
        ("Lemon Rice Bowl",270,5,41,9,"1 bowl"),("Tamarind Rice",300,6,47,9,"1 plate"),("Fried Rice Veg",340,8,49,11,"1 plate"),
        ("Schezwan Rice",380,9,54,13,"1 plate"),("Paneer Pulao",360,12,48,13,"1 plate"),("Rajma Chawal",420,14,63,10,"1 plate"),
        ("Kaddu Chawal",250,5,39,7,"1 plate"),("Curd Quinoa Pulao",310,11,40,10,"1 bowl"),
    ],
    "Beverages": [
        ("Masala Chai",120,3,14,5,"1 cup"),("Ginger Chai",110,3,13,4,"1 cup"),("Filter Coffee",90,2.5,11,3,"1 cup"),
        ("Buttermilk",60,2.5,6,2,"1 glass"),("Lassi Sweet",220,7,30,8,"1 glass"),("Lassi Salted",150,7,14,6,"1 glass"),
        ("Mango Lassi",260,8,36,9,"1 glass"),("Nimbu Pani",55,0.2,14,0,"1 glass"),("Jaljeera",40,0.5,9,0.2,"1 glass"),
        ("Coconut Water",45,0.5,10,0,"1 glass"),("Sattu Drink",170,8,24,4,"1 glass"),("Badam Milk",240,9,24,12,"1 glass"),
        ("Turmeric Milk",180,8,16,9,"1 glass"),("Sugarcane Juice",180,0.4,45,0,"1 glass"),("Aam Panna",95,0.5,23,0.2,"1 glass"),
        ("Solkadhi",80,1.5,7,5,"1 glass"),("Ragi Malt",160,5,25,4,"1 glass"),("Kanji",35,1,7,0.1,"1 glass"),
        ("Cold Coffee Indian",190,6,24,7,"1 glass"),("Rose Milk",210,7,31,6,"1 glass"),
    ],
}

variants = ["", " (ghar ka)", " (restaurant style)", " (low oil)", " (high protein)"]
entries = []

for category, foods in foods_by_category.items():
    for idx, (name, cal, protein, carbs, fats, portion) in enumerate(foods):
        for v in variants:
            c = cal
            p = protein
            cb = carbs
            f = fats
            if v == " (ghar ka)":
                c = round(cal * 0.92)
                f = round(fats * 0.85,1)
            elif v == " (restaurant style)":
                c = round(cal * 1.18)
                f = round(fats * 1.25,1)
            elif v == " (low oil)":
                c = round(cal * 0.88)
                f = round(fats * 0.7,1)
            elif v == " (high protein)":
                c = round(cal * 1.06)
                p = round(protein * 1.35,1)
            entries.append({
                "name": f"{name}{v}",
                "category": category,
                "calories": int(c),
                "protein": round(p,1),
                "carbs": round(cb,1),
                "fats": round(f,1),
                "portion": portion,
            })


with open('packages/shared/data/indian_foods.json','w') as f:
    json.dump(entries,f,indent=2,ensure_ascii=False)

print(len(entries))
