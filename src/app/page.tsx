export default function Home() {
  return (
    <main className="mx-auto max-w-[var(--width)] px-4 py-10">
      <h1 className="font-heading text-4xl font-bold">Marlow Bindery</h1>
      <p className="mt-2 text-lg text-muted">Hand-bound notebooks and book repairs, made in a back room in Leeds.</p>

      <h2 className="mt-10 font-heading text-2xl font-bold">What I do</h2>
      <ul className="mt-3 list-disc pl-5">
        <li>Notebooks sewn by hand, from £18. Plain, ruled or dotted paper.</li>
        <li>Repairs for loose spines and torn covers, from £25. Most take two weeks.</li>
        <li>One-off albums and guest books for weddings, made to order.</li>
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-bold">Who I am</h2>
      <p className="mt-3 max-w-prose">
        I am Nell Marlow. I learned binding at evening classes eleven years ago and have worked from a small room behind
        Armley Road Books since 2019. I answer messages myself.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-bold">Get in touch</h2>
      <p className="mt-3">
        <a href="mailto:nell@marlowbindery.example">
          Email Nell
        </a>
      </p>
      <p className="mt-3 text-muted">Open Thursday to Saturday, 11 to 17. 14 Armley Road, Leeds LS12.</p>
    </main>
  );
}
