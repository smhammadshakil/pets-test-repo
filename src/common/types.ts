export type Profile = {
  id: number;
  type: string;
  name: string;
};

export type PetProfiles = {
  record: Profile[];
};

export type PetDetails = {
  id: number;
  color: string;
  weight: number;
};

export type PetFood = {
  type: string;
  food: string;
};

export type FullProfile = {
  id: number;
  type: string;
  name: string;
  color: string;
  weight: number;
  food: string;
};
