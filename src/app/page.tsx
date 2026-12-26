import { CargoShip, Water } from "./cargo-ship";

const steps = [
  {
    name: "Code",
    tool: "Git and GitHub",
    text: "Work on a feature branch, open a pull request, and merge it into main once it is ready.",
    color: "bg-cargo-red",
  },
  {
    name: "Build",
    tool: "Docker",
    text: "Package the app and everything it needs into one image that runs the same way everywhere.",
    color: "bg-cargo-yellow",
  },
  {
    name: "Test",
    tool: "Jenkins",
    text: "Check every change automatically, so mistakes are caught before they reach anyone.",
    color: "bg-cargo-cream",
  },
  {
    name: "Deploy",
    tool: "AWS EC2",
    text: "Run the new image on a cloud server, where people can open it in their browser.",
    color: "bg-cargo-teal",
  },
];

export default function Home() {
  return (
    <main>
      <section className="bg-sky pt-12 sm:pt-16">
        <div className="px-5 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <h1 className="font-display text-6xl leading-none font-bold text-balance sm:text-8xl">
              DevOps Concepts
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed">
              A practice project for learning how code travels from a laptop to a
              running server.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl">
          <CargoShip />
        </div>
        <Water />
      </section>

      <section className="relative -mt-px bg-sea px-5 py-14 text-white sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-4xl leading-tight font-bold sm:text-5xl">
            How a change gets shipped
          </h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.name}>
                <div className={`h-3 ${step.color}`} />
                <h3 className="mt-5 font-display text-3xl font-bold">
                  {step.name}
                </h3>
                <p className="mt-1 font-semibold">{step.tool}</p>
                <p className="mt-3 leading-relaxed text-white/85">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
          <a
            href="https://github.com/hamedsrkh/devops-concepts"
            className="mt-14 inline-flex min-h-11 items-center bg-cargo-yellow px-6 py-3 font-semibold text-ink hover:bg-cargo-cream focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            View the code on GitHub
          </a>
        </div>
      </section>
    </main>
  );
}
