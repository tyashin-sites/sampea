import { permanentRedirect } from 'next/navigation';

export default function ProductsIndex(): never {
  permanentRedirect('/shop');
}
