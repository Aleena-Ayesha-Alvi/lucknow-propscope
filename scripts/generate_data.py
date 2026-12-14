"""Generate the illustrative (synthetic) Lucknow listings used by the demo.

Rates are rough, hand-set approximations for demo purposes only;
they are NOT scraped or official market data.
"""
import json, random

random.seed(42)
LOCALITIES = {
    # name: (zone, base_rate_per_sqft)
    "Hazratganj": ("Central", 12000), "Gomti Nagar": ("East", 9000),
    "Vibhuti Khand": ("East", 9500), "Gomti Nagar Extension": ("East", 7500),
    "Mahanagar": ("North", 8500), "Indira Nagar": ("East", 7500),
    "Aliganj": ("North", 7000), "Jankipuram": ("North", 5000),
    "Sushant Golf City": ("South", 6500), "Ashiana": ("South", 5500),
    "Alambagh": ("South", 6000), "Raebareli Road": ("South", 4500),
    "Sultanpur Road": ("South-East", 4800), "Faizabad Road": ("East", 5200),
    "Chinhat": ("East", 4200), "Kanpur Road": ("South-West", 5000),
    "Vrindavan Yojana": ("South", 5500), "Rajajipuram": ("West", 5500),
}
TYPES = {"Apartment": 1.0, "Independent House": 1.15, "Villa": 1.35, "Plot": 0.8}
FURN = {"Unfurnished": 1.0, "Semi-furnished": 1.05, "Furnished": 1.1}
ADJ = ["Sunlit", "Spacious", "Modern", "Corner", "Park-facing", "Premium", "Cosy", "Newly built"]
props = []
for i in range(1, 181):
    loc = random.choice(list(LOCALITIES)); zone, rate = LOCALITIES[loc]
    ptype = random.choices(list(TYPES), weights=[60, 20, 8, 12])[0]
    bhk = 0 if ptype == "Plot" else random.choices([1, 2, 3, 4, 5], weights=[10, 35, 35, 15, 5])[0]
    area = int(random.gauss(1000 * 1.0, 150) if ptype == "Plot" else max(450, random.gauss(450 + bhk * 380, 120)))
    furn = "Unfurnished" if ptype == "Plot" else random.choice(list(FURN))
    age = 0 if ptype == "Plot" else random.choice([0, 0, 1, 2, 3, 5, 8, 12, 18])
    amen = random.sample(["Lift", "Power backup", "Parking", "Gym", "Swimming pool", "Security", "Club house", "Park", "Gated society"], k=random.randint(2, 6))
    ppsf = rate * TYPES[ptype] * FURN[furn] * (1 - min(age, 20) * 0.008) * random.uniform(0.88, 1.12)
    price = int(round(area * ppsf, -4))
    props.append({
        "id": f"LKO-{i:04d}", "title": f"{random.choice(ADJ)} {str(bhk)+' BHK ' if bhk else ''}{ptype} in {loc}",
        "locality": loc, "zone": zone, "type": ptype, "bhk": bhk, "areaSqft": area,
        "price": price, "pricePerSqft": int(price / area), "furnishing": furn, "ageYears": age,
        "amenities": amen, "reraRegistered": random.random() < 0.7,
        "listedDaysAgo": random.randint(0, 90),
    })
json.dump(props, open("src/data/properties.json", "w"), indent=1)
print(len(props))
