"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MENU, PHONE, WHATSAPP_NUMBER, RESTAURANT, TAGLINE } from "../lib/menu";

const CART_KEY = "ooru-cart-v1";
const INFO_KEY = "ooru-info-v1";
const rupee = (n) => "₹" + n;
const itemId = (cat, name) => cat + "::" + name;
const photos = {
  "Idli": "/Menu/Idli.jpg", "Butter Idli": "/Menu/Butter-Idli.jpg", "Ghee Idli": "/Menu/Ghee-Idli.jpg",
  "Ghee Podi Idli": "/Menu/Ghee-Pudi-Idli.jpg", "Thatte Idli": "/Menu/Ghee Idli.jpg", "Ghee Podi Thatte Idli": "/Menu/Ghee-Pudi-Thatte-Idli.jpg",
  "Charcoal Idli": "/Menu/Charcoal-Idli.jpg", "Mendu Wada": "/Menu/Medu Vada.jpg", "Mysore Bonda": "/Menu/Mysore Bonda.jpg",
  "Upma": "/Menu/Upma.jpg", "Pesaru Attu": "/Menu/Pesarattu Version 2.jpg", "Uttapam": "/Menu/Uttapam.jpg", "Masala Uttapam": "/Menu/Masala-uttapam.jpg",
  "Butter Dosa": "/Menu/Butter-Dosa.jpg", "Sada Dosa": "/Menu/Plain Dosa.jpg", "Masala Dosa": "/Menu/Masala Dosa Version 2.jpg",
  "Cheese Masala Dosa": "/Menu/Cheese-Masala-Dosa.jpg", "Mysore Masala Dosa": "/Menu/Mysore Masala Dosa Version 2.jpg", "Cheese Mysore Masala Dosa": "/Menu/Cheese-Mysore-Masala-Dosa.jpg",
  "Rava Dosa": "/Menu/rava-dosa.jpg", "Rava Masala Dosa": "/Menu/masala-rava-dosa.JPG", "Onion Rava Dosa": "/Menu/Onion-rava-Dosa.jpg",
  "Jeera Rice": "/Menu/Jeera-Rice.jpg", "Steam Rice": "/Menu/Steam Rice.jpg", "Daddojanam (Curd Rice)": "/Menu/Curd-Rice.jpg",
  "Lemon Rice": "/Menu/Lemon-Rice.jpg", "Tomato Rice": "/Menu/Tomato-Rice.jpg", "Hyd. Spl. Bhagara Rice": "/Menu/Hyderabadi-Special-Bhagara-Rice.jpg",
  "Veg Biryani": "/Menu/Vegetable-Biryani.png", "Paneer Biryani": "/Menu/Paneer-Biryani.png", "Chicken Dum Biryani": "/Menu/Chicken-Biryani.jpg", "Mutton Dum Biryani": "/Menu/Mutton Biryani.jpg",
  "Veg Thali": "/Menu/Veg Thali Version 2.jpg", "Anda Thali": "/Menu/Egg-Curry-Thali.jpg", "Chicken Thali": "/Menu/Chicken-Curry-Thali.jpg", "Mutton Thali": "/Menu/Mutton Curry Thali.jpg",
  "Dal Fry": "/Menu/Dal-fry.jpg", "Dal Tadka": "/Menu/Dal-Tadka.jpg", "Chicken Curry": "/Menu/Chicken-Curry.jpg", "Mutton Curry": "/Menu/Mutton-curry.jpg",
  "Oreo Milkshake": "/Menu/Oreo-Milkshake.jpg", "Biscoff Milkshake": "/Menu/Biscoff-Milkshake.jpg", "Strawberry Milkshake": "/Menu/Strawberry-Milkshake.jpg", "Cold Coffee": "/Menu/Cold-Coffee.jpg",
  "Iced Americano": "/Menu/Iced-Americano.jpg", "Iced Bournvita": "/Menu/Iced-Bournvita.jpg",
};

function WaIcon() {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.9-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.2-.2-.2-.5-.4Z" /></svg>;
}

export default function Page() {
  const [cart, setCart] = useState({});
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [active, setActive] = useState(MENU[0].id);
  const [open, setOpen] = useState(false);
  const [info, setInfo] = useState({ name: "", address: "", notes: "" });
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const c = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
      if (c && typeof c === "object") setCart(c);
      const i = JSON.parse(localStorage.getItem(INFO_KEY) || "null");
      if (i) setInfo((p) => ({ ...p, ...i }));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); localStorage.setItem(INFO_KEY, JSON.stringify(info)); } catch {}
  }, [cart, info]);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActive(vis[0].target.id.replace("sec-", ""));
    }, { rootMargin: "-150px 0px -70% 0px" });
    document.querySelectorAll("section[data-sec]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const q = query.trim().toLowerCase();
  const sections = useMemo(() => MENU.map((s) => ({ ...s, items: s.items.filter((it) => (!vegOnly || it.v) && (!q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))) })).filter((s) => s.items.length), [q, vegOnly]);
  const lines = Object.entries(cart).filter(([, l]) => l.qty > 0);
  const count = lines.reduce((n, [, l]) => n + l.qty, 0);
  const change = (cat, it, d) => setCart((c) => {
    const id = itemId(cat, it.name); const qty = Math.max(0, (c[id]?.qty || 0) + d); const next = { ...c };
    if (!qty) delete next[id]; else next[id] = { name: it.name, price: it.price, qty };
    return next;
  });
  const goTo = (id) => { setActive(id); document.getElementById("sec-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const orderText = () => [`Hello ${RESTAURANT}! I'd like to order for delivery.`, "", ...lines.map(([, l]) => `- ${l.qty} x ${l.name}`), "", info.name ? `Name: ${info.name}` : "", info.address ? `Delivery address: ${info.address}` : "", info.notes ? `Notes: ${info.notes}` : ""].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n").trim();

  return <main className="site-shell zomato-style">
    <div className="topline"><a className="zomato-wordmark" href="#top" aria-label="Ooru home"><img src="/Menu/logo.jpeg" alt="Ooru logo" /></a><label className="top-search"><span>⌕</span><input type="search" placeholder="Search for dishes..." value={query} onChange={(e) => setQuery(e.target.value)} /><span className="search-divider" />⌖ <small>Find something delicious</small></label><a className="top-order" href={waLink("Hello Ooru! I'd like to ask about delivery.")} target="_blank" rel="noopener noreferrer"><WaIcon /> Order on WhatsApp</a><a className="top-phone" href={`tel:+91${PHONE}`}>Call</a></div>
    <div className="crumbs"><a href="#top">Home</a><span>›</span><a href="#menu">Restaurants</a><span>›</span><b>Ooru</b></div>
    <header className="restaurant-hero" id="top">
      <div className="restaurant-cover"><img src="/Menu/Masala-uttapam.jpg" alt="Masala uttapam from Ooru"/><div className="cover-note">FRESH FROM OUR KITCHEN</div><div className="cover-tag">South Indian comfort, made fresh.</div></div>
      <div className="restaurant-details"><div><h1>{RESTAURANT}</h1><p className="cuisine-line">South Indian · Dosa · Biryani · Thali</p><p className="restaurant-tagline">{TAGLINE}</p></div><a className="call-pill" href={`tel:+91${PHONE}`}>☎ &nbsp;{PHONE}</a></div>
      <div className="service-info"><div><span className="service-icon green">⌂</span><span><b>Delivery &amp; takeaway</b><small>Order direct from Ooru</small></span></div><div><span className="service-icon red">₹</span><span><b>₹30 – ₹400</b><small>Price range per item</small></span></div><a href={waLink("Hello Ooru! I'd like to ask about delivery.")} target="_blank" rel="noopener noreferrer"><WaIcon /> Message restaurant <span>↗</span></a></div>
    </header>
    <section className="menu-intro" id="menu"><div><div className="eyebrow"><span className="eyebrow-line" /> OORU MENU</div><h2>What are you <em>craving?</em></h2></div><p>Freshly prepared favourites, from breakfast classics to homestyle meals.</p></section>
    <div className="menu-controls"><label className="search-wrap"><span>⌕</span><input className="search" type="search" placeholder="Find your favourite..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>SEARCH</kbd></label><label className="vegtoggle"><input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} /><span className="switch" /> Vegetarian only</label></div>
    <nav className="tabs" aria-label="Menu categories">{MENU.map((s, i) => <button key={s.id} className={"tab" + (active === s.id ? " active" : "")} onClick={() => goTo(s.id)}><small>{String(i + 1).padStart(2, "0")}</small>{s.title}</button>)}</nav>
    {sections.length === 0 && <div className="empty">Nothing found. Try another search.</div>}
    {sections.map((s, si) => <section key={s.id} id={"sec-" + s.id} data-sec className="section"><div className="section-head"><div><div className="eyebrow"><span className="eyebrow-line" /> MENU / {String(MENU.findIndex((x) => x.id === s.id) + 1).padStart(2, "0")}</div><h2>{s.title}</h2><p className="sub">{s.sub}</p></div><span className="section-count">{String(s.items.length).padStart(2, "0")} ITEMS</span></div><div className="item-grid">{s.items.map((it) => {
      const qty = cart[itemId(s.id, it.name)]?.qty || 0;
      return <article className={"item" + (photos[it.name] ? " has-photo" : "")} key={it.name}>{photos[it.name] && <div className="item-photo"><img src={photos[it.name]} alt={it.name} loading="lazy" /><span className="dish-mark">OORU PICK</span></div>}<div className="item-body"><div className="name"><span className={"dot " + (it.v ? "v" : "n")} title={it.v ? "Vegetarian" : "Non-vegetarian"} />{it.name}</div>{it.desc && <div className="desc">{it.desc}</div>}<div className="item-bottom"><span className="price">{rupee(it.price)}</span>{qty === 0 ? <button className="add" onClick={() => change(s.id, it, 1)}>ADD <span>+</span></button> : <div className="qty"><button aria-label={"Remove one " + it.name} onClick={() => change(s.id, it, -1)}>−</button><span>{qty}</span><button aria-label={"Add one " + it.name} onClick={() => change(s.id, it, 1)}>+</button></div>}</div></div></article>;
    })}</div></section>)}
    <footer className="footer"><div className="footer-brand"><img src="/Menu/logo.jpeg" alt="Ooru logo" /></div><div><b>Good food brings us together.</b><p>{TAGLINE} · Call or WhatsApp {PHONE}</p></div><small>PRICES IN INR · DELIVERY CHARGES, IF ANY, CONFIRMED WHEN WE REPLY.</small></footer>
    <div className="cartbar">{count > 0 ? <button className="cartbtn" onClick={() => setOpen(true)}><span className="cart-count">{count}</span><span className="cart-label">Your order <small>{count} delicious {count === 1 ? "thing" : "things"}</small></span><span className="cart-total"><b>View order&nbsp; ↗</b></span></button> : <div className="floatbar"><span>Hungry yet?</span><a href={waLink("Hello Ooru! I'd like to ask about delivery.")} target="_blank" rel="noopener noreferrer"><WaIcon /> WhatsApp us</a><a href={`tel:+91${PHONE}`}>Call {PHONE} ↗</a></div>}</div>
    {open && <div className="overlay" onClick={() => setOpen(false)}><div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Your order"><div className="sheet-kicker">A GOOD CHOICE</div><h3>Your order<button className="close" onClick={() => setOpen(false)} aria-label="Close">×</button></h3>{lines.length === 0 && <div className="empty">Your order is empty.</div>}{lines.map(([id, l]) => { const [cat] = id.split("::"); const it = { name: l.name, price: l.price }; return <div className="line" key={id}><div><div className="n">{l.name}</div><div className="p">{rupee(l.price)} each</div></div><div className="qty"><button onClick={() => change(cat, it, -1)} aria-label={"Remove one " + l.name}>−</button><span>{l.qty}</span><button onClick={() => change(cat, it, 1)} aria-label={"Add one " + l.name}>+</button></div></div>; })}{lines.length > 0 && <><input id="order-name" className="field" placeholder="Your name (required)" aria-label="Your name (required)" required value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} /><textarea id="order-address" className="field" placeholder="Delivery address (house no., street, landmark) (required)" aria-label="Delivery address (required)" required value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} /><input className="field" placeholder="Notes (less spicy, no onion...) · optional" value={info.notes} onChange={(e) => setInfo({ ...info, notes: e.target.value })} /><button className="send-order" onClick={(e) => { if (!info.name.trim() || !info.address.trim()) { e.preventDefault(); document.getElementById(!info.name.trim() ? "order-name" : "order-address")?.focus(); return; } window.open(waLink(orderText()), "_blank", "noopener,noreferrer"); }}><WaIcon /> Send order on WhatsApp <span>↗</span></button><p className="note">Enter your name and delivery address to continue.</p><button className="clear" onClick={() => setCart({})}>Clear order</button></>}</div></div>}
  </main>;
}
