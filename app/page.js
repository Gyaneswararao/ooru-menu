"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MENU, PHONE, WHATSAPP_NUMBER, RESTAURANT, TAGLINE } from "../lib/menu";

const CART_KEY = "ooru-cart-v1";
const INFO_KEY = "ooru-info-v1";
const rupee = (n) => "₹" + n;
const itemId = (cat, name) => cat + "::" + name;

function WaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.5 3.5A11 11 0 0 0 3.2 17.3L2 22l4.8-1.2A11 11 0 1 0 20.5 3.5Zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-2.8.7.8-2.7-.2-.3A9 9 0 1 1 12 20.5Zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.9 1.1-.3.2-.6.1a7.4 7.4 0 0 1-3.7-3.2c-.3-.5.3-.5.8-1.5.1-.2 0-.3 0-.5l-.9-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.2-.2-.2-.5-.4Z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.25 1Z" />
    </svg>
  );
}

export default function Page() {
  const [cart, setCart] = useState({}); // id -> { name, price, qty }
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [active, setActive] = useState(MENU[0].id);
  const [open, setOpen] = useState(false);
  const [info, setInfo] = useState({ name: "", address: "", notes: "" });
  const loaded = useRef(false);

  // restore from localStorage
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
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.setItem(INFO_KEY, JSON.stringify(info));
    } catch {}
  }, [cart, info]);

  // highlight tab for the section in view
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace("sec-", ""));
      },
      { rootMargin: "-120px 0px -70% 0px" }
    );
    document.querySelectorAll("section[data-sec]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });

  const q = query.trim().toLowerCase();
  const sections = useMemo(
    () =>
      MENU.map((s) => ({
        ...s,
        items: s.items.filter(
          (it) =>
            (!vegOnly || it.v) &&
            (!q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q))
        ),
      })).filter((s) => s.items.length),
    [q, vegOnly]
  );

  const lines = Object.entries(cart).filter(([, l]) => l.qty > 0);
  const count = lines.reduce((n, [, l]) => n + l.qty, 0);
  const total = lines.reduce((n, [, l]) => n + l.qty * l.price, 0);

  const change = (cat, it, d) =>
    setCart((c) => {
      const id = itemId(cat, it.name);
      const qty = Math.max(0, (c[id]?.qty || 0) + d);
      const next = { ...c };
      if (qty === 0) delete next[id];
      else next[id] = { name: it.name, price: it.price, qty };
      return next;
    });

  const goTo = (id) => {
    setActive(id);
    document.getElementById("sec-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  const orderText = () => {
    const rows = lines.map(([, l]) => `- ${l.qty} x ${l.name} = ${rupee(l.qty * l.price)}`);
    return [
      `Hello ${RESTAURANT}! I'd like to order for delivery.`,
      "",
      ...rows,
      "",
      `Total: ${rupee(total)}`,
      "",
      info.name ? `Name: ${info.name}` : "",
      info.address ? `Delivery address: ${info.address}` : "",
      info.notes ? `Notes: ${info.notes}` : "",
    ]
      .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
      .join("\n")
      .trim();
  };

  return (
    <main className="wrap">
      <header className="hero">
        <h1 className="logo">{RESTAURANT}</h1>
        <p className="tagline">{TAGLINE}</p>
        <div className="orn">&#10022;</div>
        <div className="actions">
          <a
            className="btn btn-wa"
            href={waLink("Hello Ooru! I'd like to ask about delivery.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WaIcon /> Delivery on WhatsApp
          </a>
          <a className="btn btn-call" href={`tel:+91${PHONE}`}>
            <PhoneIcon /> Call {PHONE}
          </a>
        </div>
        <p className="hint">Add items below, then send your order straight to us on WhatsApp.</p>
      </header>

      <div className="sticky">
        <input
          className="search"
          type="search"
          placeholder="Search dosa, biryani, coffee..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="row">
          <nav className="tabs" aria-label="Menu categories">
            {MENU.map((s) => (
              <button key={s.id} className={"tab" + (active === s.id ? " active" : "")} onClick={() => goTo(s.id)}>
                {s.title}
              </button>
            ))}
          </nav>
          <label className="vegtoggle">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} /> Veg
          </label>
        </div>
      </div>

      {sections.length === 0 && <div className="empty">Nothing found. Try another search.</div>}

      {sections.map((s) => (
        <section key={s.id} id={"sec-" + s.id} data-sec className="section">
          <h2>{s.title}</h2>
          <p className="sub">{s.sub}</p>
          <div className="divider" />
          {s.items.map((it) => {
            const qty = cart[itemId(s.id, it.name)]?.qty || 0;
            return (
              <div className="item" key={it.name}>
                <div className="info">
                  <div className="name">
                    <span className={"dot " + (it.v ? "v" : "n")} title={it.v ? "Vegetarian" : "Non-vegetarian"} />
                    {it.name}
                  </div>
                  {it.desc && <div className="desc">{it.desc}</div>}
                  <div className="price">{rupee(it.price)}</div>
                </div>
                {qty === 0 ? (
                  <button className="add" onClick={() => change(s.id, it, 1)}>ADD</button>
                ) : (
                  <div className="qty">
                    <button aria-label={"Remove one " + it.name} onClick={() => change(s.id, it, -1)}>-</button>
                    <span>{qty}</span>
                    <button aria-label={"Add one " + it.name} onClick={() => change(s.id, it, 1)}>+</button>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ))}

      <p className="footer">
        {RESTAURANT} - {TAGLINE}
        <br />
        Call or WhatsApp: {PHONE}
        <br />
        Prices in INR. Taxes and delivery charges, if any, are confirmed when we reply.
      </p>

      <div className="cartbar">
        {count > 0 ? (
          <button className="cartbtn" onClick={() => setOpen(true)}>
            <span>{count} item{count > 1 ? "s" : ""} | {rupee(total)}</span>
            <span>View order &rarr;</span>
          </button>
        ) : (
          <div className="floatbar">
            <a className="btn btn-wa" style={{ flex: 1 }} href={waLink("Hello Ooru! I'd like to ask about delivery.")} target="_blank" rel="noopener noreferrer">
              <WaIcon /> WhatsApp
            </a>
            <a className="btn btn-call" style={{ flex: 1 }} href={`tel:+91${PHONE}`}>
              <PhoneIcon /> Call
            </a>
          </div>
        )}
      </div>

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Your order">
            <h3>
              Your order
              <button className="close" onClick={() => setOpen(false)} aria-label="Close">&times;</button>
            </h3>

            {lines.length === 0 && <div className="empty">Your order is empty.</div>}

            {lines.map(([id, l]) => {
              const [cat] = id.split("::");
              const it = { name: l.name, price: l.price };
              return (
                <div className="line" key={id}>
                  <div>
                    <div className="n">{l.name}</div>
                    <div className="p">{rupee(l.price)} each = {rupee(l.price * l.qty)}</div>
                  </div>
                  <div className="qty">
                    <button onClick={() => change(cat, it, -1)} aria-label={"Remove one " + l.name}>-</button>
                    <span>{l.qty}</span>
                    <button onClick={() => change(cat, it, 1)} aria-label={"Add one " + l.name}>+</button>
                  </div>
                </div>
              );
            })}

            {lines.length > 0 && (
              <>
                <div className="total"><span>Total</span><span>{rupee(total)}</span></div>
                <input className="field" placeholder="Your name" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
                <textarea className="field" placeholder="Delivery address (house no., street, landmark)" value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} />
                <input className="field" placeholder="Notes (less spicy, no onion...) - optional" value={info.notes} onChange={(e) => setInfo({ ...info, notes: e.target.value })} />

                <a className="btn btn-wa" style={{ width: "100%" }} href={waLink(orderText())} target="_blank" rel="noopener noreferrer">
                  <WaIcon /> Send order on WhatsApp
                </a>
                <a className="btn btn-call" style={{ width: "100%", marginTop: 10 }} href={`tel:+91${PHONE}`}>
                  <PhoneIcon /> Prefer to call? {PHONE}
                </a>
                <p className="note">WhatsApp opens with your order filled in. Just press send.</p>
                <button className="clear" onClick={() => setCart({})}>Clear order</button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
