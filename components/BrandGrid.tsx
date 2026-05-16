const brands = [
  "Pride Mobility",
  "Invacare",
  "Drive Medical",
  "Golden Technologies",
  "Joerns",
  "Merits",
  "ShopRider",
  "Afikim",
  "Transformer",
  "Triaxe",
  "Tzora",
  "E-Mobility",
];

export default function BrandGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {brands.map((brand) => (
        <div
          key={brand}
          className="bg-white border border-border rounded-lg px-4 py-3 text-center font-semibold text-navy text-sm hover:border-trust hover:shadow-sm transition-all"
        >
          {brand}
        </div>
      ))}
    </div>
  );
}
