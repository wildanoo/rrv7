import { supabase } from '~/supabase-client';
import type { Route } from './+types/items';
import { Link } from 'react-router';

export async function loader() {
  const { data, error } = await supabase.from('items').select('*');
  if (error) {
    return { error: error.message };
  }

  return { items: data };
}

export default function Items({ loaderData }: Route.ComponentProps) {
  const { error, items } = loaderData;

  return (
    <div>
      <h2>List of items</h2>
      {error && <div>{error}</div>}
      <ul className='space-y-4'>
        {items?.map((item) => (
          <li key={item.id} className='p-4 bg-white rounded shadow'>
            <Link to={`/items/${item.id}`} className='block text-indigo-600'>
              <span className='font-semibold text-xl'>{item.title}</span>
              <p className='text-gray-700'>{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
