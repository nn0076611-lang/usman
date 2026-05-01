export default function Adoption() {
  return (
    <section className="mt-10 text-center">
      <h2 className="text-2xl font-semibold mb-6">
        Adoption Process
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-4 shadow rounded">
          <h3 className="font-bold mb-2">Choose a Pet</h3>
          <p className="text-gray-600">
            Browse and select your favorite pet
          </p>
        </div>

        <div className="p-4 shadow rounded">
          <h3 className="font-bold mb-2">Apply</h3>
          <p className="text-gray-600">
            Fill out the adoption form
          </p>
        </div>

        <div className="p-4 shadow rounded">
          <h3 className="font-bold mb-2">Bring Home</h3>
          <p className="text-gray-600">
            Welcome your new companion
          </p>
        </div>
      </div>
    </section>
  );
}