import Logo from "./Logo";

function Hero() {
  return (
    <section className="rounded-4xl bg-brand p-6 text-white">
      <Logo background="brand" />
      <div className="mx-auto max-w-4xl py-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-balance md:text-7xl">
          Tus gastos,{" "}
          <span className="text-brand-subtle">como tú los dices.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-xl">
          Son las 2:40.Acabas de pagar unos tacos. Escribes «Tacos 250» y ya
          sabes que el dinero te alcanza hasta el jueves
        </p>
      </div>
    </section>
  );
}

export default Hero;
