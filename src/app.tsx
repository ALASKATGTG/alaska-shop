import { useMemo, useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown, Heart, Menu, Minus, Plus, Search, ShoppingBag, SlidersHorizontal, X, Zap } from 'lucide-react';
import { products, type Product } from './data';

const money = (n:number) => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';

export default function App() {
  const [category,setCategory] = useState('Все');
  const [sort,setSort] = useState('popular');
  const [search,setSearch] = useState('');
  const [cart,setCart] = useState<{product:Product;size:string;qty:number}[]>([]);
  const [favorites,setFavorites] = useState<number[]>([]);
  const [active,setActive] = useState<Product|null>(null);
  const [size,setSize] = useState('');
  const [cartOpen,setCartOpen] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const [toast,setToast] = useState('');
  const [onlyFav,setOnlyFav] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter(p => (category==='Все'||p.category===category) && p.name.toLowerCase().includes(search.toLowerCase()) && (!onlyFav||favorites.includes(p.id)));
    if(sort==='cheap') list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==='expensive') list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[category,sort,search,onlyFav,favorites]);
  const total = cart.reduce((s,i)=>s+i.product.price*i.qty,0);
  const count = cart.reduce((s,i)=>s+i.qty,0);
  const notify = (s:string) => {setToast(s); window.setTimeout(()=>setToast(''),2200);};
  const add = (p:Product, selectedSize:string) => {
    if(!selectedSize){notify('Выбери размер');return;}
    setCart(old=>{const found=old.find(i=>i.product.id===p.id&&i.size===selectedSize);return found?old.map(i=>i===found?{...i,qty:i.qty+1}:i):[...old,{product:p,size:selectedSize,qty:1}]});
    setActive(null);setSize('');notify('Добавлено в корзину');
  };
  const changeQty = (id:number,s:string,delta:number) => setCart(old=>old.map(i=>i.product.id===id&&i.size===s?{...i,qty:i.qty+delta}:i).filter(i=>i.qty>0));
  const toggleFav = (id:number) => setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);

  return <div className="app">
    <div className="topline"><span><Zap size={13}/> DROP 001 / NEW SEASON</span><span>ДОСТАВКА ПО ВСЕЙ РОССИИ</span><span>WEAR YOUR OWN RULES</span></div>
    <header className="header">
      <button className="icon-btn mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Меню">{menuOpen?<X/>:<Menu/>}</button>
      <a className="logo" href="#top">ALASKA<span>®</span><small>STORE / RUSSIA</small></a>
      <nav className={menuOpen?'nav open':'nav'}>
        <a href="#catalog" onClick={()=>setMenuOpen(false)}>КАТАЛОГ</a><a href="#new" onClick={()=>setMenuOpen(false)}>НОВИНКИ <i>NEW</i></a><a href="#manifesto" onClick={()=>setMenuOpen(false)}>О БРЕНДЕ</a>
      </nav>
      <div className="header-actions">
        <button className="icon-btn search-trigger" onClick={()=>document.getElementById('search')?.focus()} aria-label="Поиск"><Search/></button>
        <button className="icon-btn" onClick={()=>{setOnlyFav(!onlyFav);document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});}} aria-label="Избранное"><Heart/><span className="counter">{favorites.length}</span></button>
        <button className="bag-btn" onClick={()=>setCartOpen(true)}><ShoppingBag size={17}/> <span>КОРЗИНА</span><b>{count}</b></button>
      </div>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> INDEPENDENT STREETWEAR LABEL <span>— 2026</span></div>
          <h1>OWN<br/><em>YOUR</em><br/>RULES<span className="lime-dot">.</span></h1>
          <p>Не вписывайся. Выбирай своё.<br/>Одежда для тех, кто задаёт движение.</p>
          <a href="#catalog" className="lime-button">СМОТРЕТЬ КАТАЛОГ <ArrowUpRight size={18}/></a>
          <div className="hero-foot"><span>01 / 03</span><span>SCROLL TO EXPLORE <ArrowDownRight size={15}/></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image"></div>
          <div className="hero-stamp">A<br/>/S</div>
          <div className="vertical-note">ALASKA — STREET CULTURE / EST. 2026</div>
          <div className="hero-caption"><b>DROP 001</b><span>THE NEW UNIFORM</span></div>
          <div className="hero-index">01<span>—</span>26</div>
        </div>
        <div className="hero-ticker"><div>NO RULES <b>✳</b> NO LIMITS <b>✳</b> JUST YOURSELF <b>✳</b> NO RULES <b>✳</b> NO LIMITS <b>✳</b> JUST YOURSELF <b>✳</b></div></div>
      </section>

      <section className="category-strip" id="new">
        <div className="section-kicker">01 / FIND YOUR UNIFORM</div>
        <div className="category-heading"><h2>LESS TALK.<br/><span>MORE STYLE.</span></h2><p>Твой стиль — твои правила.<br/>Собери свой образ с ALASKA.</p></div>
        <div className="category-cards">
          <button className="category-card cat-one" onClick={()=>{setCategory('Одежда');document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});}}><span>01 / APPAREL</span><strong>ОДЕЖДА</strong><ArrowUpRight/></button>
          <button className="category-card cat-two" onClick={()=>{setCategory('Обувь');document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});}}><span>02 / FOOTWEAR</span><strong>ОБУВЬ</strong><ArrowUpRight/></button>
          <button className="category-card cat-three" onClick={()=>{setCategory('Аксессуары');document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});}}><span>03 / DETAILS</span><strong>АКСЕССУАРЫ</strong><ArrowUpRight/></button>
        </div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-kicker">02 / THE SELECTION</div>
        <div className="catalog-head"><div><h2>THE<br/><span>DROP.</span></h2><p>Вещи, которые говорят за тебя.</p></div><div className="catalog-tools">
          <div className="search-box"><Search size={16}/><input id="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Найти вещь..."/>{search&&<button onClick={()=>setSearch('')}><X size={14}/></button>}</div>
          <label className="sort-select"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">ПОПУЛЯРНОЕ</option><option value="cheap">СНАЧАЛА ДЕШЕВЛЕ</option><option value="expensive">СНАЧАЛА ДОРОЖЕ</option></select><ChevronDown size={14}/></label>
        </div></div>
        <div className="filters">{['Все','Одежда','Обувь','Аксессуары'].map(c=><button key={c} className={category===c?'filter active':'filter'} onClick={()=>{setCategory(c);setOnlyFav(false)}}>{c.toUpperCase()}</button>)}<span className="results-count">{onlyFav?'ИЗБРАННОЕ':`${filtered.length} ITEMS`}</span></div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}>
          <button className="product-image" onClick={()=>{setActive(p);setSize('')}}><img src={p.image} alt={p.name}/><span className="product-number">0{i+1}</span>{p.tag&&<span className="product-tag">{p.tag}</span>}<span className="quick-view">QUICK VIEW <ArrowUpRight size={15}/></span></button>
          <button className={favorites.includes(p.id)?'fav active':'fav'} onClick={()=>toggleFav(p.id)} aria-label="В избранное"><Heart size={18} fill={favorites.includes(p.id)?'currentColor':'none'}/></button>
          <div className="product-info"><div><h3>{p.name}</h3><span>{p.color}</span></div><div className="price">{money(p.price)}{p.oldPrice&&<del>{money(p.oldPrice)}</del>}</div></div>
        </article>)}</div>
        {filtered.length===0&&<div className="empty">НИЧЕГО НЕ НАШЛИ. ПОПРОБУЙ ДРУГОЙ ЗАПРОС.</div>}
        <div className="catalog-bottom"><span>END OF DROP 001</span><span>MORE COMING SOON <span className="lime-dot">✳</span></span></div>
      </section>

      <section className="manifesto" id="manifesto">
        <div className="manifesto-image"></div><div className="manifesto-content"><div className="section-kicker">03 / OUR MINDSET</div><div className="manifesto-mark">A<span>/</span>S</div><h2>DON'T<br/>FOLLOW.<br/><em>LEAD.</em></h2><p>ALASKA — это больше, чем одежда. Это свобода быть собой, экспериментировать и не просить разрешения. Свой темп. Свой маршрут. Свои правила.</p><a href="#catalog" className="text-link">НАЙДИ СВОЁ <ArrowUpRight size={17}/></a></div>
      </section>
      <section className="newsletter"><div><span className="section-kicker">04 / STAY IN THE LOOP</span><h2>BE FIRST.<br/><span>STAY DIFFERENT.</span></h2></div><p>Новые дропы, специальные предложения<br/>и новости ALASKA.</p><button className="lime-button" onClick={()=>notify('Скоро здесь появится подписка на новости')}>COMING SOON <ArrowRight size={17}/></button></section>
    </main>
    <footer><a className="logo footer-logo" href="#top">ALASKA<span>®</span><small>STORE / RUSSIA</small></a><span>© 2026 ALASKA STORE. ALL RIGHTS RESERVED.</span><div><a href="#catalog">КАТАЛОГ</a><a href="#manifesto">О БРЕНДЕ</a><a href="mailto:hello@alaska.store">КОНТАКТЫ</a></div></footer>

    {active&&<div className="overlay" onClick={()=>setActive(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setActive(null)}><X/></button><img src={active.image} alt={active.name}/><div className="modal-info"><span className="section-kicker">ALASKA / DROP 001</span><h2>{active.name}</h2><p className="modal-price">{money(active.price)} {active.oldPrice&&<del>{money(active.oldPrice)}</del>}</p><p className="muted">Цвет: {active.color}</p><h4>ВЫБЕРИ РАЗМЕР</h4><div className="sizes">{active.sizes.map(s=><button className={size===s?'selected':''} onClick={()=>setSize(s)} key={s}>{s}</button>)}</div><button className="lime-button full" onClick={()=>add(active,size)}>ДОБАВИТЬ В КОРЗИНУ <Plus size={17}/></button><p className="fineprint">Демонстрационный каталог. Наличие и доставка пока не подключены.</p></div></div></div>}
    {cartOpen&&<div className="overlay cart-overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><span className="section-kicker">YOUR SELECTION</span><h2>КОРЗИНА <span>({count})</span></h2></div><button className="close" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={35}/><h3>ПОКА ПУСТО</h3><p>Самое время найти что-то своё.</p><button className="lime-button" onClick={()=>setCartOpen(false)}>В КАТАЛОГ <ArrowRight size={16}/></button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.product.id+i.size}><img src={i.product.image} alt=""/><div className="cart-item-info"><b>{i.product.name}</b><span>SIZE: {i.size}</span><strong>{money(i.product.price)}</strong><div className="qty"><button onClick={()=>changeQty(i.product.id,i.size,-1)}><Minus size={13}/></button>{i.qty}<button onClick={()=>changeQty(i.product.id,i.size,1)}><Plus size={13}/></button></div></div></div>)}</div><div className="cart-total"><span>ИТОГО</span><b>{money(total)}</b></div><button className="lime-button full" onClick={()=>notify('Оформление заказа пока не подключено')}>ПЕРЕЙТИ К ОФОРМЛЕНИЮ <ArrowRight size={17}/></button><p className="fineprint">Это демонстрационная корзина. Заказы и оплата пока не принимаются.</p></>}</aside></div>}
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
  </div>;
}
