const pitches = {
  "561ceviche": `Subject: A website for 561CEVICHE — ready when you are

Hi 561CEVICHE team,

I built a custom website for your Peruvian kitchen at 1155 Royal Palm Beach Blvd. It uses your real phone, address, 4.8 rating from 410 reviews, and your Facebook and Instagram.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you want it, you get the full site files and a short setup guide. After that, the page is yours — I do not host or manage it.

Happy to walk you through the preview.
`,
  "moms-kitchen": `Subject: Mom's Kitchen deserves a real website

Hi Mom's Kitchen,

You've been on Lake Worth Road in Greenacres since around 1980, and people still find you through Facebook and Instagram. I built a warm, diner-style website with your address, phone, hours, and 4.5 rating from 415 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you purchase it, ownership transfers to you with the standalone files. I do not keep control of the page.

`,
  "bling-bling-barber": `Subject: A site for Bling Bling Barber Shop on Military Trail

Hi Bling Bling Barber Shop,

I put together a sharp, gold-on-black website for the shop at 1937 N Military Trl H. It includes your phone, 4.7 rating from 128 reviews, walk-in details, and your social links.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

Buy it and the site is yours to host. I step away after delivery.

`,
  "rnj-landscaping": `Subject: RNJ Landscaping — a site for Rick, Nick & Joe

Hi Rick, Nick, and Joe,

I built a straightforward lawn-care site for RNJ Landscaping & Lawn Care in Wellington. It covers mowing, palms, irrigation, mulch, and pressure washing, with your phone, email, and a quote request.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you want it, you take full ownership of the files. I do not manage the site afterward.

`,
  "lous-spot-barber": `Subject: Lou's Spot Barber Shop — preview site is ready

Hi Lou's Spot,

I designed a classic neighborhood barbershop site for 11490 Okeechobee Blvd Suite 6, with your Booksy booking link, phone, and 4.4 rating from 139 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

Purchase transfers the website to you. After that, hosting and updates are yours.

`,
  "keinos-underated": `Subject: Underated Barber Studio — a site that matches the chair

Hi Keino,

I built a studio-style website for Underated Barber Studio at 454 N Federal Highway. It points clients to Booksy, lists your public services, and shows the 4.9 rating from 199 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you buy it, you own the page and the files. I do not stay on as webmaster.

`,
  "andres-barber": `Subject: Andres Barber Shop on N Dixie — custom site preview

Hi Andres Barber Shop,

I made a Lake Worth Beach barbershop site for 2000 N Dixie Hwy Ste 1, with your phone, hours, Booksy, and 4.9 rating from 116 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you want it, ownership moves to you at purchase. Sales are final once the files are delivered.

`,
  "petes-crazy-grill": `Subject: Pete's Crazy Grill — a night-grill website preview

Hi Pete's Crazy Grill,

I built a BBQ site for 2601 President Barack Obama Hwy with your phone, Instagram, outdoor seating note, and 4.5 rating from 236 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

Buy it and the standalone files are yours to put on your own domain. I do not host it after delivery.

`,
  "dragon-hot-pot": `Subject: Dragon Hot Pot & BBQ — website preview for Okeechobee Blvd

Hi Dragon Hot Pot & BBQ,

I designed a hot-pot and Korean BBQ site for 4611 Okeechobee Blvd Ste 108, including the conveyor-belt buffet story, soup bases, phone, and 4.3 rating from 188 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

If you purchase it, you take full control. I do not manage the website afterward.

`,
  "lox-box-tacos": `Subject: Lox Box Ricos Tacos — a food-truck site preview

Hi Lox Box,

I built a street-food poster site for the truck at 6900 Barbour Road, with tacos, baleadas, your phone, Instagram, and 4.9 rating from 73 reviews.

Preview: {{PREVIEW}}
Claim and own it: {{CLAIM}}

Purchase transfers ownership to you with files you can host anywhere. I step away after delivery.

`
};

const LIVE_BASE = "https://everyetn.github.io/palm-beach-site-studio";

function pitchFor(biz) {
  const raw = pitches[biz.slug] || "";
  return raw
    .replaceAll("{{PREVIEW}}", `${LIVE_BASE}/${biz.slug}`)
    .replaceAll("{{CLAIM}}", `${LIVE_BASE}/claim/${biz.slug}`);
}

function chip(ok, yes, no) {
  return `<span class="chip ${ok ? "ok" : "miss"}">${ok ? yes : no}</span>`;
}

function render(list) {
  const grid = document.getElementById("grid");
  grid.innerHTML = list.map((biz) => `
    <article class="card" data-archetype="${biz.archetype}">
      <div class="stripe"></div>
      <div class="card-body">
        <h2>${biz.business_name}</h2>
        <p class="meta">Batch ${biz.batch || 1}</p>
        <p class="meta">${biz.city} · ${biz.niche} · ${biz.rating} ★ · ${biz.review_count} reviews</p>
        <div class="chips">
          ${chip(Boolean(biz.email), "Email on file", "No public email")}
          ${chip(Boolean(biz.phone), biz.phone, "No phone")}
          ${chip(biz.socials.length > 0, `${biz.socials.length} social/booking links`, "No social links")}
        </div>
        <div class="actions">
          <a class="btn" href="/palm-beach-site-studio/${biz.slug}/">Live Preview</a>
          <a class="btn sea" href="/palm-beach-site-studio/claim/${biz.slug}/">Claim &amp; Sales Agreement</a>
        </div>
        <details class="pitch">
          <summary>Customer-specific email pitch</summary>
          <pre>${pitchFor(biz)}</pre>
          <button class="btn ghost copy" type="button">Copy pitch</button>
        </details>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.parentElement.querySelector("pre").textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy pitch"; }, 1200);
      } catch {
        btn.textContent = "Select and copy";
      }
    });
  });
}

async function main() {
  const res = await fetch("/palm-beach-site-studio/data/businesses.json");
  const all = await res.json();
  document.getElementById("stats").innerHTML = `
    <div class="stat"><b>${all.length}</b><span>Finished previews</span></div>
    <div class="stat"><b>${all.filter(b => b.email).length}</b><span>Public emails</span></div>
    <div class="stat"><b>${all.filter(b => b.archetype === "restaurant").length}</b><span>Food businesses</span></div>
    <div class="stat"><b>${all.filter(b => b.archetype === "beauty").length}</b><span>Barbers &amp; salons</span></div>
  `;

  const apply = () => {
    const q = document.getElementById("q").value.trim().toLowerCase();
    const f = document.getElementById("filter").value;
    render(all.filter((b) => {
      const hay = `${b.business_name} ${b.city} ${b.niche} ${b.category}`.toLowerCase();
      return (f === "all" || b.archetype === f) && (!q || hay.includes(q));
    }));
  };
  document.getElementById("q").addEventListener("input", apply);
  document.getElementById("filter").addEventListener("change", apply);
  apply();
}

main();
