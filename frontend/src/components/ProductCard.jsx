import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Price, Rating } from './ui';

export default function ProductCard({ product, onAdd, view = 'grid', wished = false, onWish }) {
  const soldOut = product.countInStock === 0;
  return <article data-testid="product-card" className={`group overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card transition duration-300 hover:-translate-y-1 hover:border-border-strong ${view === 'list' ? 'flex' : ''}`}>
    <Link to={`/product/${product._id}`} className={`relative block overflow-hidden bg-surface-muted ${view === 'list' ? 'w-36 shrink-0 sm:w-52' : 'aspect-[4/3]'}`}>
      <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      {soldOut && <Badge variant="danger" className="absolute left-3 top-3">Out of stock</Badge>}
    </Link>
    <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5"><div className="mb-2 flex items-start justify-between gap-2"><span className="text-xs font-semibold uppercase tracking-wider text-primary">{product.category}</span><button onClick={() => onWish?.(product._id)} className="ui-focus -mr-1 -mt-1 grid size-8 place-items-center rounded-full text-foreground-muted hover:bg-surface-muted hover:text-danger" aria-label={`${wished ? 'Remove' : 'Add'} ${product.name} ${wished ? 'from' : 'to'} wishlist`}><Heart className={`size-4 ${wished ? 'fill-current text-danger' : ''}`} /></button></div><Link to={`/product/${product._id}`}><h3 className="line-clamp-2 font-semibold leading-snug text-foreground transition group-hover:text-primary">{product.name}</h3></Link><Rating value={product.rating} count={product.numReviews} size="sm" className="mt-2" /><div className="mt-auto flex items-end justify-between gap-3 pt-4"><Price amount={product.price} /><button onClick={() => onAdd(product)} disabled={soldOut} className="ui-focus grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition hover:bg-primary-hover active:scale-95 disabled:bg-surface-muted disabled:text-foreground-muted" aria-label={`Add ${product.name} to cart`}><ShoppingBag className="size-4" /></button></div></div>
  </article>;
}
