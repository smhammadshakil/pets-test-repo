'use client';

import { useState } from 'react';
import { fetchPetDetails, fetchPetsFood, fetchPetsProfiles } from '../services/api';
import { FullProfile, PetProfiles } from '../common/types';

export const PetProfilesComponent = () => {
  const [results, setResults] = useState<FullProfile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPetProfiles = async () => {
    setLoading(true);
    setError(null);

    try {
      const { record }: PetProfiles = await fetchPetsProfiles();
      const fullProfiles: FullProfile[] = await Promise.all(
        record.map(async ({ id, type, name }) => {
          const [food, details] = await Promise.all([
            fetchPetsFood(type),
            fetchPetDetails(id),
          ]);

          return {
            id,
            type,
            name,
            ...food,
            ...details,
          };
        })
      );

      setResults(fullProfiles);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold">Pet Profiles</h1>
        <p className="text-gray-600">Fetch and explore detailed profiles of pets</p>
      </header>

      <div className="text-center">
        <button
          onClick={fetchPetProfiles}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Loading...' : 'Fetch Pet Profiles'}
        </button>
      </div>

      {error && (
        <div className="mt-6 max-w-lg mx-auto bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          <strong className="block font-semibold">Error:</strong>
          <span>{error}</span>
        </div>
      )}

      {results.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-4">
            Pet Profiles ({results.length})
          </h2>
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {results.map(({ name, food, color, weight, type, id }) => (
              <article
                key={id}
                className="border rounded-lg shadow-md p-5 bg-white hover:shadow-lg transition-shadow"
              >
                <h2 className="text-xl font-bold mb-3">- {name}</h2>
                <ul className="space-y-1 text-gray-700">
                  <li>
                    <strong>Type:</strong> {type}
                  </li>
                  <li>
                    <strong>Food:</strong> {food}
                  </li>
                  <li>
                    <strong>Color:</strong> {color}
                  </li>
                  <li>
                    <strong>Weight:</strong> {weight} kg
                  </li>
                </ul>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
