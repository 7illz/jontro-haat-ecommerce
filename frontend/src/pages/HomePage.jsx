import { useContext, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Filter, Grid2X2, List, RotateCcw, ShieldCheck, SlidersHorizontal, Truck } from 'lucide-react';
import { StoreContext } from '../context/StoreContextContext';
import { listProducts } from '../api/productApi';
import ProductCard from '../components/ProductCard';
import { Badge, Button, Card, Select, Skeleton } from '../components/ui';

const PER_PAGE = 12;
const categoryIcons = ['⌚', '🎧', '💻', '📱', '⌨️', '📷'];

export default function HomePage() {
  const { searchQuery, addToCart, showToast } = useContext(StoreContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('newest');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [wishes, setWishes] = useState(() => JSON.parse(localStorage.getItem('wishlist') || '[]'));

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => { setLoading(true); setError(''); listProducts({ keyword: searchQuery, category, sort }).then(data => { if (!active) return; setProducts(data.products || []); setCategories(data.categories || []); setPage(1); }).catch(() => active && setError('We could not load the catalog. Please try again.')).finally(() => active && setLoading(false)); }, searchQuery ? 250 : 0);
    return () => { active = false; clearTimeout(timer); };
  }, [searchQuery, category, sort]);

  const pages = Math.max(1, Math.ceil(products.length / PER_PAGE));
  const visible = useMemo(() => products.slice((page - 1) * PER_PAGE, page * PER_PAGE), [products, page]);
  const toggleWish = (id) => { const next = wishes.includes(id) ? wishes.filter(item => item !== id) : [...wishes, id]; setWishes(next); localStorage.setItem('wishlist', JSON.stringify(next)); showToast?.(next.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist'); };
  const clear = () => { setCategory(''); setSort('newest'); setPage(1); };

  return <div className="space-y-16">
    {!searchQuery && <>
      <section className="relative overflow-hidden rounded-3xl bg-[#123e35] px-6 py-12 text-white shadow-overlay sm:px-10 lg:grid lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-14 lg:py-16">
        <div className="relative z-10 max-w-2xl"><Badge className="mb-5 bg-white/10 text-white">Curated technology · Delivered across Bangladesh</Badge><h1 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">Better technology,<br/><span className="text-[#f2c46d]">chosen with care.</span></h1><p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">Discover practical electronics and accessories with honest pricing, dependable support, and no unnecessary noise.</p><a href="#catalog" className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 font-semibold text-[#123e35] transition hover:-translate-y-0.5">Explore the collection <ArrowRight className="size-4" /></a></div>
        <div className="relative mt-10 min-h-56 lg:mt-0"><div className="absolute inset-4 rotate-3 rounded-[2rem] bg-[#f2c46d]/20"/><img src="/images/hero_slide_1.png" alt="Featured technology collection" className="relative mx-auto aspect-[4/3] max-h-80 w-full rounded-[2rem] object-cover shadow-overlay" /></div>
      </section>
      <section><div className="mb-6 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Browse by need</p><h2 className="mt-2 font-display text-3xl">Featured categories</h2></div></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">{categories.slice(0,6).map((item,i) => <button key={item} onClick={() => { setCategory(item); document.querySelector('#catalog')?.scrollIntoView(); }} className="ui-focus rounded-2xl border border-border bg-surface-raised p-5 text-left shadow-xs transition hover:-translate-y-1 hover:shadow-card"><span className="text-2xl" aria-hidden="true">{categoryIcons[i]}</span><span className="mt-4 block text-sm font-semibold">{item}</span></button>)}</div></section>
      <section className="grid gap-4 md:grid-cols-3"><Card className="p-6 md:col-span-2"><Badge variant="warning">Weekly edit</Badge><h2 className="mt-4 font-display text-3xl">Fresh arrivals for work, play and everyday life.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-foreground-muted">New products are added regularly from the same trusted catalog you already shop.</p></Card><Card className="flex flex-col justify-between bg-primary p-6 text-primary-foreground"><span className="text-sm font-semibold">Simple value</span><div><p className="font-display text-4xl">৳</p><p className="mt-2 text-sm opacity-80">Clear BDT pricing at every step.</p></div></Card></section>
      <section className="grid gap-3 sm:grid-cols-3">{[[Truck,'Nationwide delivery','Reliable delivery throughout Bangladesh'],[RotateCcw,'Straightforward support','Help when a purchase needs attention'],[ShieldCheck,'Secure checkout','Protected account and order details']].map(([Icon,title,text]) => <Card key={title} className="flex gap-4 p-5"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon className="size-5" /></span><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm text-foreground-muted">{text}</p></div></Card>)}</section>
    </>}

    <section id="catalog" className="scroll-mt-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">The catalog</p><h2 className="mt-2 font-display text-3xl sm:text-4xl">{searchQuery ? `Results for “${searchQuery}”` : category || 'Shop all products'}</h2><p className="mt-2 text-sm text-foreground-muted">{products.length} products</p></div><div className="flex gap-2"><Button variant="secondary" className="lg:hidden" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal className="size-4" />Filters</Button><div className="flex rounded-xl border border-border bg-surface p-1"><button onClick={() => setView('grid')} className={`ui-focus grid size-9 place-items-center rounded-lg ${view === 'grid' ? 'bg-surface-muted text-primary' : 'text-foreground-muted'}`} aria-label="Grid view"><Grid2X2 className="size-4" /></button><button onClick={() => setView('list')} className={`ui-focus grid size-9 place-items-center rounded-lg ${view === 'list' ? 'bg-surface-muted text-primary' : 'text-foreground-muted'}`} aria-label="List view"><List className="size-4" /></button></div></div></div>
      <div className={`mb-6 grid gap-3 rounded-2xl border border-border bg-surface-raised p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] ${filtersOpen ? '' : 'hidden lg:grid'}`}><Select label="Category" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{categories.map(item => <option key={item}>{item}</option>)}</Select><Select label="Sort by" value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest arrivals</option><option value="lowest">Price: low to high</option><option value="highest">Price: high to low</option></Select><Button variant="ghost" className="self-end" onClick={clear}><Filter className="size-4" />Clear</Button></div>
      {loading ? <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({length:8},(_,i) => <Skeleton key={i} className="h-80" />)}</div> : error ? <Card className="p-12 text-center"><h3 className="font-display text-2xl">Catalog unavailable</h3><p className="mt-2 text-foreground-muted">{error}</p><Button className="mt-5" onClick={() => setSort(sort)}>Try again</Button></Card> : !visible.length ? <Card className="p-12 text-center"><h3 className="font-display text-2xl">No matching products</h3><p className="mt-2 text-foreground-muted">Try another category or a broader search.</p><Button variant="secondary" className="mt-5" onClick={clear}>Clear filters</Button></Card> : <div className={view === 'grid' ? 'grid grid-cols-2 gap-4 lg:grid-cols-4' : 'grid gap-4 md:grid-cols-2'}>{visible.map(product => <ProductCard key={product._id} product={product} view={view} onAdd={addToCart} wished={wishes.includes(product._id)} onWish={toggleWish} />)}</div>}
      {pages > 1 && <nav className="mt-8 flex justify-center gap-2" aria-label="Catalog pages">{Array.from({length:pages},(_,i) => <button key={i} onClick={() => {setPage(i+1); document.querySelector('#catalog')?.scrollIntoView();}} className={`ui-focus grid size-10 place-items-center rounded-xl text-sm font-semibold ${page === i+1 ? 'bg-primary text-primary-foreground' : 'border border-border bg-surface-raised'}`}>{i+1}</button>)}</nav>}
    </section>
  </div>;
}
