import { petDetails, petFoods } from '../common/constants';
import { PetDetails, PetFood, PetProfiles } from '../common/types';

const JSONBIN_BASE_URL = 'https://api.jsonbin.io/v3/b';
const PETS_PROFILE_ID = '68559d338a456b7966b229f1';
const ACCESS_KEY =
  '$2a$10$xLaS5dMbhu6BfybqHltP/uCzec7yBf37vzAurBJTSmLa4.n3kSJvG';

/**
 * Handles fetch errors consistently.
 */
async function handleFetchError(response: Response): Promise<never> {
  const errorText = await response.text();
  throw new Error(`HTTP ${response.status}: ${errorText}`);
}

/**
 * TASK 1: FETCH PETS PROFILES and show them in the UI
 * @returns {Promise<PetProfiles>}
 */
export async function fetchPetsProfiles(): Promise<PetProfiles> {
  const url = `${JSONBIN_BASE_URL}/${PETS_PROFILE_ID}`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'X-Access-Key': ACCESS_KEY,
    },
  });

  if (!response.ok) {
    return handleFetchError(response);
  }

  return response.json();
}

/**
 * Get pet food by type.
 * TASK 2: FETCH PETS FOODS and show them in the UI
 * @param type - Pet type (e.g. "cat")
 * @returns {Promise<{ food: string }>}
 */
export async function fetchPetsFood(
  type: string
): Promise<{ food: string }> {
  const petFood: PetFood | undefined = petFoods.find(
    (pet) => pet.type.toLowerCase() === type.toLowerCase()
  );

  if (!petFood) {
    throw new Error(`No food found for pet type: ${type}`);
  }

  return { food: petFood.food };
}

/**
 * Get pet details by ID.
 * TASK 3: FETCH PETS DETAILS and show them in the UI
 * @param id - Pet ID
 * @returns {Promise<{ color: string; weight: number }>}
 */
export async function fetchPetDetails(
  id: number
): Promise<{ color: string; weight: number }> {
  const detail: PetDetails | undefined = petDetails.find(
    (pet) => pet.id === id
  );

  if (!detail) {
    throw new Error(`No details found for pet ID: ${id}`);
  }

  return {
    color: detail.color,
    weight: detail.weight,
  };
}
