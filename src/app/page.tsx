import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/marketing');
  
  // This won't be rendered, but included as a fallback
  return null;
}
