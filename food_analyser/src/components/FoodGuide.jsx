const FoodGuide = () => {
const cards = [
  {
    title: 'Rich, even colour',
    description: 'Bright, even colour in fruits and vegetables often means they are ripe, fresh, and likely higher in vitamins and antioxidants like those found in berries, mangoes, and leafy greens.',
  },
  {
    title: 'Firm and crisp',
    description: 'Firmness and crunch usually show that produce is fresh and well‑hydrated; soft spots, blemishes, or mushy areas can mean it’s starting to go bad or has been over‑handled.',
  },
  {
    title: 'Fresh, natural smell',
    description: 'A clean, natural smell – especially in fruits like mangoes, pineapples, and citrus – is a sign they are ripe and fresh; strong chemical or sour odours can suggest they are overripe or stored badly.',
  },
];

  const myths = [
    {
      title: 'Frozen produce is less nutritious than fresh.',
      subtitle: 'Fact',
      detail: 'Frozen fruits and vegetables are often frozen very soon after harvest, which helps keep vitamins and minerals locked in. Fresh produce that travels long distances or sits in markets for days can lose some of its nutrients over time. For many Kenyan households, frozen or well‑stored produce can be a practical and still nutritious option, especially when fresh supply is unreliable or expensive.',
    },
    {
      title: 'Organic food is always much healthier or more nutritious.',
      subtitle: 'Myth',
      detail: 'Major reviews and institutions such as the Mayo Clinic and Harvard‑affiliated researchers find little to no difference in overall nutrient content between most organic and conventional foods.',
    },
    {
      title: 'Washing removes all pesticides.',
      subtitle: 'Myth',
      detail: 'Systemic pesticides are absorbed into plant tissue itself, making external washing only partially effective.',
    },
    {
      title: 'Organic means pesticide‑free.',
      subtitle: 'Myth',
      detail: 'Organic farming limits synthetic pesticides, but it can still use approved, naturally derived pesticides under strict regulations',
    },
  ];

  return (
    <main className="space-y-8">
      <section className="grid gap-6 rounded-[32px] border border-slate-300/30 bg-white p-8 shadow-[0_18px_35px_rgba(6,27,14,0.08)]">
        <div className="space-y-5">
          <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700">
            Nutritional Education
          </span>
          <h1 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Mastering the art of conscious consumption</h1>
          <p className="text-sm leading-7 text-slate-600">
            Deepen your understanding of food quality, from soil health to final plate density.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {cards.map((item) => (
            <div key={item.title} className="rounded-[28px] border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm font-semibold text-slate-950">{item.title}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[18.3fr_0.1fr]">

        <div className=" border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-950">Facts vs myths</h3>
          <div className="mt-6 space-y-4">
            {myths.map((item) => (
              <div key={item.title} className="rounded-[28px] border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.subtitle}</p>
                <p className="mt-3 text-base font-semibold text-slate-950">{item.title}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
    </main>
  );
};

export default FoodGuide;