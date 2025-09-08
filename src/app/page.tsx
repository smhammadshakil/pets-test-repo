import { PetProfilesComponent } from '@/components';

export default function Home() {
  return (
    <div className='min-h-screen bg-gray-100'>
      <div className='text-center py-8 bg-white shadow-sm'>
        <h1 className='text-4xl font-bold text-gray-800 mb-2'>
          Pet API Trafilea front end test
        </h1>
        <p className='text-gray-600'>
          Complete the tasks below to test your skills
        </p>
      </div>

      <PetProfilesComponent />
      <hr className='my-8' />
    </div>
  );
}
