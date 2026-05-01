import Image from "next/image";

export default function Pets() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold text-center mb-6">
        Available Pets
      </h2>

      <div className="grid sm:grid-cols-2 gap-6">
        <Image
          src="/pet1.jpg"
          alt="Pet 1"
          width={500}
          height={300}
          className="rounded hover:scale-105 transition"
        />

        <Image
          src="/pet2.jpg"
          alt="Pet 2"
          width={500}
          height={300}
          className="rounded hover:scale-105 transition"
        />
      </div>
    </section>
  );
}