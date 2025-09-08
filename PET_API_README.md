# Pet Profile API Fetch Functions

This project includes a fetch function for the JSONBin API to retrieve pet profile data. The implementation includes TypeScript types, React hooks, and example components.

## API Structure

The project uses the JSONBin API endpoint: `https://api.jsonbin.io/v3/b/68559d338a456b7966b229f1`

### Available Endpoint:

- `pets_profile` - Contains pet profile information (name, email, phone, address, pets)

## Files Created

### 1. `src/services/api.ts`

Contains the core fetch function and TypeScript interface:

```typescript
// Fetch function
fetchPetsProfile(): Promise<PetProfile[]>
```

### 2. `src/hooks/usePetData.ts`

React hook for easy data fetching with loading and error states:

```typescript
// Hook
usePetsProfile(); // Returns {data, loading, error}
```

### 3. `src/components/PetDataExample.tsx`

Example component demonstrating how to use the hook and display the data.

## Usage Examples

### Using the API function directly:

```typescript
import { fetchPetsProfile } from '../services/api';

// Fetch pet profile data
const petsProfile = await fetchPetsProfile();
```

### Using React hook:

```typescript
import { usePetsProfile } from '../hooks/usePetData';

function MyComponent() {
  const { data: profiles, loading, error } = usePetsProfile();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {profiles.map((profile) => (
        <div key={profile.id}>{profile.name}</div>
      ))}
    </div>
  );
}
```

## TypeScript Interface

```typescript
interface PetProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  pets: string[];
}
```

## Error Handling

The function includes proper error handling:

- Network errors are caught and logged
- HTTP status errors are handled
- TypeScript provides type safety
- React hook provides loading and error states

## API Key Configuration

The JSONBin API key is configured in `src/services/api.ts`:

```typescript
const MASTER_KEY =
  '$2a$10$xLaS5dMbhu6BfybqHltP/uCzec7yBf37vzAurBJTSmLa4.n3kSJvG';
```

## Running the Example

1. Start the development server:

   ```bash
   npm run dev
   ```

2. Open your browser to `http://localhost:3000`

3. You'll see the Pet Profile Dashboard showing data from the pets_profile endpoint

## Notes for Candidates

This implementation provides:

- ✅ TypeScript support with proper interface
- ✅ React hook for easy integration
- ✅ Error handling and loading states
- ✅ Example component showing usage
- ✅ Clean, maintainable code structure
- ✅ Proper separation of concerns
- ✅ Single focused fetch function for pet profile data

The candidate can use this as a foundation and extend it based on their specific requirements.
