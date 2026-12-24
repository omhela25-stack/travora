"use client";

import { useMemo, useState } from "react";

const packages = [
  {
    id: 1,
    destination: "Manali, Himachal Pradesh",
    title: "Manali Mountain Escape",
    duration: "5 days · 4 nights",
    price: 12999,
    rating: 4.7,
    hotel: "3-star hotel",
    includes: ["Hotel", "Breakfast", "Local sightseeing"],
    operator: "Himalayan Trails",
    tag: "Best value",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    destination: "Manali, Himachal Pradesh",
    title: "Manali Comfort & Adventure",
    duration: "5 days · 4 nights",
    price: 15499,
    rating: 4.8,
    hotel: "4-star hotel",
    includes: ["Hotel", "Breakfast", "Private transfers", "Sightseeing"],
    operator: "NorthPeak Holidays",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    destination: "Manali, Himachal Pradesh",
    title: "Premium Himachal Retreat",
    duration: "6 days · 5 nights",
    price: 18999,
    rating: 4.9,
    hotel: "Premium hotel",
    includes: ["Hotel", "All meals", "Private transfers", "Sightseeing"],
    operator: "Pine & Peak Travel",
    tag: "Premium",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    destination: "Srinagar, Kashmir",
    title: "Kashmir Valley Discovery",
    duration: "6 days · 5 nights",
    price: 21999,
    rating: 4.8,
    hotel: "4-star hotel",
    includes: ["Hotel", "Breakfast", "Houseboat stay", "Sightseeing"],
    operator: "Valley Routes",
    tag: "Scenic escape",
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d3f3f4a1?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 5,
    destination: "Gangtok, Sikkim",
    title: "Sikkim Himalayan Break",
    duration: "5 days · 4 nights",
    price: 16999,
    rating: 4.6,
    hotel: "3-star hotel",
    includes: ["Hotel", "Breakfast", "Transfers", "Sightseeing"],
    operator: "Eastern Horizon Tours",
    tag: "Mountain favourite",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    destination: "Goa",
    title: "Goa Coast & Culture",
    duration: "4 days · 3 nights",
    price: 11499,
    rating: 4.5,
    hotel: "3-star hotel",
    includes: ["Hotel", "Breakfast", "Airport transfers"],
    operator: "Coastal Getaways",
    tag: "Beach break",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85",
  },
];

const destinations = [
  { name: "Manali", note: "Mountain escapes", image: packages[0].image },
  { name: "Kashmir", note: "Valleys & lakes", image: packages[3].image },
  { name: "Sikkim", note: "Himalayan journeys", image: packages[4].image },
  { name: "Goa", note: "Sun, sand & sea", image: packages[5].image },
];

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function Home() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recommended");
  const [selected, setSelected] = useState([]);
  const [activePackage, setActivePackage] = useState(null);
  const [enquiry, setEnquiry] = useState({ name: "", phone: "", date: "", travellers: "2" });
  const [submitted, setSubmitted] = useState(false);

  const filteredPackages = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = packages.filter((item) =>
      [item.destination, item.title, item.operator].some((value) =>
        value.toLowerCase().includes(term)
      )
    );
    if (sort === "price-low") result.sort((a, b) => a.price - b.price);
    if (sort === "price-high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [query, sort]);

  const toggleCompare = (id) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length < 3
          ? [...current, id]
          : current
    );
  };

  const compareItems = packages.filter((item) => selected.includes(item.id));

  const openEnquiry = (item) => {
    setActivePackage(item);
    setSubmitted(false);
    setEnquiry({ name: "", phone: "", date: "", travellers: "2" });
  };

  const submitEnquiry = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Travora home">
          <span className="brand-mark">T</span>
          <span>travora</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#packages">Explore packages</a>
          <a href="#destinations">Destinations</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="header-cta" href="#packages">Find a trip <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <div className="eyebrow light"><span className="eyebrow-dot" /> YOUR NEXT JOURNEY STARTS HERE</div>
          <h1>More ways to go.<br /><em>Better ways to travel.</em></h1>
          <p>Discover holiday packages from different travel operators. Compare the details, find your fit, and travel with confidence.</p>
          <a className="button button-light" href="#packages">Explore packages <span>→</span></a>
          <div className="hero-note"><span>✳</span> Compare options. Choose what feels right.</div>
        </div>
        <div className="hero-index"><span>01</span><i /> INDIA, YOUR WAY</div>
      </section>

      <section className="search-wrap page-width" aria-label="Search trips">
        <div className="search-intro">
          <span className="eyebrow">START EXPLORING</span>
          <h2>Where would you<br />like to go?</h2>
        </div>
        <form className="search-panel" onSubmit={(event) => { event.preventDefault(); document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" }); }}>
          <label className="search-field">
            <span className="field-icon">⌕</span>
            <span><small>DESTINATION</small><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try Manali, Goa, Kashmir..." /></span>
          </label>
          <div className="search-divider" />
          <div className="search-field search-static">
            <span className="field-icon">▦</span>
            <span><small>TRAVEL STYLE</small><strong>Find your kind of trip</strong></span>
          </div>
          <button className="button button-dark search-button" type="submit">Search trips <span>→</span></button>
        </form>
      </section>

      <section className="section page-width" id="destinations">
        <div className="section-heading">
          <div><span className="eyebrow">A LITTLE INSPIRATION</span><h2>Places worth <em>the journey.</em></h2></div>
          <a className="text-link" href="#packages">View all packages <span>→</span></a>
        </div>
        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <button className="destination-card" key={destination.name} onClick={() => { setQuery(destination.name); document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" }); }}>
              <img src={destination.image} alt="" />
              <span className="destination-number">0{index + 1}</span>
              <span className="destination-copy"><strong>{destination.name}</strong><small>{destination.note}</small></span>
              <span className="destination-arrow">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section package-section" id="packages">
        <div className="page-width">
          <div className="section-heading">
            <div><span className="eyebrow">COMPARE BEFORE YOU GO</span><h2>Find your <em>kind of escape.</em></h2><p className="section-description">A few good options to get your plans moving. Prices are indicative until an operator confirms your dates.</p></div>
            <div className="sort-control"><label htmlFor="sort">SORT BY</label><select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></div>
          </div>
          <div className="package-grid">
            {filteredPackages.map((item) => (
              <article className="package-card" key={item.id}>
                <div className="package-image">
                  <img src={item.image} alt={item.destination} />
                  <span className="package-tag">{item.tag}</span>
                  <button className={selected.includes(item.id) ? "compare-toggle selected" : "compare-toggle"} onClick={() => toggleCompare(item.id)} aria-pressed={selected.includes(item.id)}>{selected.includes(item.id) ? "✓ Added" : "+ Compare"}</button>
                </div>
                <div className="package-body">
                  <div className="package-meta"><span>{item.duration}</span><span>★ {item.rating}</span></div>
                  <h3>{item.title}</h3>
                  <p className="package-location">⌖ {item.destination}</p>
                  <div className="inclusion-list">{item.includes.slice(0, 3).map((feature) => <span key={feature}>{feature}</span>)}</div>
                  <div className="package-footer">
                    <div><small>STARTING FROM / PERSON</small><strong>{money(item.price)}</strong></div>
                    <button className="button button-outline" onClick={() => openEnquiry(item)}>View & enquire <span>→</span></button>
                  </div>
                  <div className="operator-line">Offered by <strong>{item.operator}</strong></div>
                </div>
              </article>
            ))}
            {filteredPackages.length === 0 && <div className="empty-state"><h3>No packages found yet.</h3><p>Try another destination or clear your search.</p><button className="text-link" onClick={() => setQuery("")}>Clear search ↗</button></div>}
          </div>
        </div>
      </section>

      {compareItems.length > 0 && (
        <section className="compare-bar page-width">
          <div><strong>{compareItems.length} package{compareItems.length > 1 ? "s" : ""} selected</strong><span>Compare prices and inclusions side by side.</span></div>
          <button className="button button-dark" onClick={() => document.getElementById("comparison")?.scrollIntoView({ behavior: "smooth" })}>Compare now ↓</button>
          <button className="clear-compare" onClick={() => setSelected([])}>Clear</button>
        </section>
      )}

      {compareItems.length > 0 && (
        <section className="section page-width comparison-section" id="comparison">
          <div className="section-heading"><div><span className="eyebrow">SIDE BY SIDE</span><h2>Your shortlist, <em>simplified.</em></h2></div></div>
          <div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th>PACKAGE DETAILS</th>{compareItems.map((item) => <th key={item.id}>{item.title}</th>)}</tr></thead><tbody>
            <tr><td>Price / person</td>{compareItems.map((item) => <td key={item.id}><strong>{money(item.price)}</strong></td>)}</tr>
            <tr><td>Duration</td>{compareItems.map((item) => <td key={item.id}>{item.duration}</td>)}</tr>
            <tr><td>Hotel</td>{compareItems.map((item) => <td key={item.id}>{item.hotel}</td>)}</tr>
            <tr><td>Rating</td>{compareItems.map((item) => <td key={item.id}>★ {item.rating}</td>)}</tr>
            <tr><td>Includes</td>{compareItems.map((item) => <td key={item.id}>{item.includes.join(", ")}</td>)}</tr>
            <tr><td>Travel operator</td>{compareItems.map((item) => <td key={item.id}>{item.operator}</td>)}</tr>
            <tr><td>Availability</td>{compareItems.map((item) => <td key={item.id}><span className="pending-label">Confirm with operator</span></td>)}</tr>
          </tbody></table></div>
        </section>
      )}

      <section className="how-section" id="how-it-works">
        <div className="page-width how-inner">
          <div><span className="eyebrow light">TRAVEL, WITHOUT THE GUESSWORK</span><h2>Good trips start<br />with <em>good choices.</em></h2><p>We bring package options together so you can understand what is included, compare the details and contact the travel provider with confidence.</p></div>
          <div className="steps">
            <div><span>01</span><section><strong>Discover</strong><p>Explore destinations and holiday ideas.</p></section></div>
            <div><span>02</span><section><strong>Compare</strong><p>Review prices, stays, duration and inclusions.</p></section></div>
            <div><span>03</span><section><strong>Enquire</strong><p>Ask the listed operator to confirm availability.</p></section></div>
            <div><span>04</span><section><strong>Travel</strong><p>Review the operator's quotation and booking terms before paying them directly.</p></section></div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-top"><a className="brand brand-footer" href="#"><span className="brand-mark">T</span><span>travora</span></a><p>Compare more. Travel better.</p><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></div>
        <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Travora. All rights reserved.</span><span>Independent package comparison · Operator availability and prices require confirmation.</span></div>
      </footer>

      {activePackage && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setActivePackage(null); }}>
          <section className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
            <button className="modal-close" onClick={() => setActivePackage(null)} aria-label="Close">×</button>
            {!submitted ? (
              <>
                <span className="eyebrow">LET'S PLAN YOUR TRIP</span>
                <h2 id="enquiry-title">Enquire about<br /><em>{activePackage.title}.</em></h2>
                <p className="modal-summary">{activePackage.destination} · From {money(activePackage.price)} per person · Offered by {activePackage.operator}</p>
                <form className="enquiry-form" onSubmit={submitEnquiry}>
                  <label>Your name<input required value={enquiry.name} onChange={(event) => setEnquiry({ ...enquiry, name: event.target.value })} placeholder="Full name" /></label>
                  <label>Phone number<input required inputMode="tel" pattern="[0-9+ ()-]{8,18}" value={enquiry.phone} onChange={(event) => setEnquiry({ ...enquiry, phone: event.target.value })} placeholder="Your contact number" /></label>
                  <div className="form-row"><label>Preferred travel date<input required type="date" min={new Date().toISOString().slice(0, 10)} value={enquiry.date} onChange={(event) => setEnquiry({ ...enquiry, date: event.target.value })} /></label><label>Travellers<select value={enquiry.travellers} onChange={(event) => setEnquiry({ ...enquiry, travellers: event.target.value })}><option value="1">1 traveller</option><option value="2">2 travellers</option><option value="3">3 travellers</option><option value="4">4 travellers</option><option value="5+">5+ travellers</option></select></label></div>
                  <p className="privacy-note">Your enquiry details will be shared with the named travel operator so they can respond to your request. This demo form does not send or store personal information yet.</p>
                  <button className="button button-dark form-submit" type="submit">Review enquiry <span>→</span></button>
                </form>
              </>
            ) : (
              <div className="success-state"><div className="success-icon">✓</div><span className="eyebrow">DEMO ENQUIRY</span><h2>You're one step<br />closer to <em>the mountains.</em></h2><p>Your form is working locally, but no enquiry has been sent. We will connect it to the Travora operator system in the next development phase.</p><button className="button button-dark" onClick={() => setActivePackage(null)}>Got it</button></div>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
