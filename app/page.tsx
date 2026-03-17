export const dynamic = "force-dynamic";

const sections = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  title: `Section ${i + 1}`,
  primes: Array.from({ length: 200 }, (_, i) => i),
  fibonacci: Array.from({ length: 200 }, (_, i) => i),
}));

export default async function Home() {
  const currentTime = new Date().toISOString();
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Table Page</h1>
      <p className="text-lg font-mono px-4 py-2 rounded">A page with tables</p>
      <div className="p-8 max-w-7xl mx-auto bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <h1 className="text-4xl font-bold mb-6 text-gray-900 dark:text-gray-100">
          Server-Rendered Component
        </h1>

        <div className="mb-8 p-4 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow">
          <h2 className="text-2xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
            Statistics
          </h2>
          <p className="text-lg">
            Total Prime Numbers: {sections.length * sections[0].primes.length}
          </p>
          <p className="text-lg">
            Average Fibonacci Value:{" "}
            {(sections[0].fibonacci.length / 2).toFixed(2)}
          </p>
          <p className="text-lg">Total Sections: {sections.length}</p>
        </div>

        {sections.map((section) => (
          <div
            key={section.id}
            className="mb-8 border border-gray-200 dark:border-gray-700 rounded-lg p-6 bg-white dark:bg-gray-800 shadow"
          >
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
              {section.title}
            </h2>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2 text-purple-800 dark:text-purple-300">
                Prime Numbers
              </h3>
              <div className="grid grid-cols-10 gap-2">
                {section.primes.map((prime, idx) => (
                  <div
                    key={idx}
                    className="bg-purple-100 dark:bg-purple-900/60 p-2 text-center rounded text-sm text-purple-900 dark:text-purple-100 border border-purple-200 dark:border-purple-800"
                  >
                    {prime}
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-semibold mb-2 text-green-800 dark:text-green-300">
                Fibonacci Sequence
              </h3>
              <div className="flex flex-wrap gap-2">
                {section.fibonacci.map((fib, idx) => (
                  <div
                    key={idx}
                    className="bg-green-100 dark:bg-green-900/60 px-3 py-1 rounded text-sm text-green-900 dark:text-green-100 border border-green-200 dark:border-green-800"
                  >
                    {fib}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
