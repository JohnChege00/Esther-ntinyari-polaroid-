(()=> {
  const root=document.documentElement;
  const themeButton=document.querySelector('.theme-toggle');
  const menuButton=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.primary-nav');
  const saved=localStorage.getItem('esther-diary-theme');
  if(saved==='dark')root.dataset.theme='dark';
  if(themeButton){
    const update=()=>themeButton.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light theme':'Switch to dark theme');
    update();
    themeButton.addEventListener('click',()=>{
      root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
      localStorage.setItem('esther-diary-theme',root.dataset.theme);
      update();
    });
  }
  if(menuButton&&nav){
    menuButton.addEventListener('click',()=>{
      const open=menuButton.getAttribute('aria-expanded')!=='true';
      menuButton.setAttribute('aria-expanded',String(open));
      menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
      nav.classList.toggle('is-open',open);
    });
    nav.addEventListener('click',e=>{
      if(e.target.closest('a')){
        menuButton.setAttribute('aria-expanded','false');
        menuButton.setAttribute('aria-label','Open navigation');
        nav.classList.remove('is-open');
      }
    });
    window.addEventListener('resize',()=>{
      if(window.innerWidth>850){
        menuButton.setAttribute('aria-expanded','false');
        nav.classList.remove('is-open');
      }
    });
  }
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
  document.querySelectorAll('.polaroid-hero [data-slideshow]').forEach(space=>{
    const image=space.querySelector('img');
    const sources=(space.dataset.slideshow||'').split('|').filter(Boolean);
    if(!image||sources.length<2||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let index=0;
    window.setInterval(()=>{
      image.classList.add('is-changing');
      window.setTimeout(()=>{
        index=(index+1)%sources.length;
        image.src=sources[index];
        image.classList.remove('is-changing');
      },450);
    },4200);
  });
  let lightbox=document.querySelector('#gallery-lightbox');
  if(!lightbox){
    lightbox=document.createElement('dialog');
    lightbox.id='gallery-lightbox';
    lightbox.className='gallery-lightbox';
    lightbox.setAttribute('aria-label','Photograph preview');
    lightbox.innerHTML='<button class="lightbox-close" type="button" aria-label="Close photograph">×</button><img class="lightbox-image" alt=""><p class="lightbox-caption"></p>';
    document.body.append(lightbox);
  }
  const preview=lightbox.querySelector('.lightbox-image');
  const caption=lightbox.querySelector('.lightbox-caption');
  const openPhoto=img=>{
    preview.src=img.currentSrc||img.src;
    preview.alt=img.alt||'Portfolio photograph';
    caption.textContent=img.closest('figure')?.querySelector('figcaption')?.textContent||img.alt||'';
    lightbox.showModal();
  };
  document.querySelectorAll('main img').forEach(img=>{
    if(img.classList.contains('lightbox-image'))return;
    img.tabIndex=0;
    img.setAttribute('role','button');
    img.setAttribute('aria-label','View photograph: '+(img.alt||'Portfolio photograph'));
    img.classList.add('gallery-photo');
  });
  document.addEventListener('click',e=>{
    const img=e.target.closest('main img.gallery-photo');
    if(!img)return;
    e.preventDefault();
    openPhoto(img);
  });
  document.addEventListener('keydown',e=>{
    const img=e.target.closest?.('main img.gallery-photo');
    if(!img||(e.key!=='Enter'&&e.key!==' '))return;
    e.preventDefault();
    openPhoto(img);
  });
  lightbox.querySelector('.lightbox-close')?.addEventListener('click',()=>lightbox.close());
  lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
  const filters=document.querySelectorAll('[data-filter]');
  const cards=document.querySelectorAll('[data-category]');
  filters.forEach(btn=>btn.addEventListener('click',()=>{
    filters.forEach(item=>item.setAttribute('aria-pressed','false'));
    btn.setAttribute('aria-pressed','true');
    const filter=btn.dataset.filter;
    cards.forEach(card=>card.hidden=filter!=='all'&&card.dataset.category!==filter);
  }));


  const footer = document.querySelector("footer");
  if (footer && !footer.querySelector(".footer-social-icons")) {
    const socials = document.createElement("nav");
    socials.className = "footer-social-icons";
    socials.setAttribute("aria-label", "Esther Ntinyari on social media");
    const profiles = [
      ["Instagram", "https://www.instagram.com/its_nyarii/", '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="ig-brand" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".5" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="url(#ig-brand)" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="url(#ig-brand)" stroke-width="2"/><circle cx="17.5" cy="6.8" r="1.2" fill="#d62976"/></svg>'],
      ["TikTok", "https://www.tiktok.com/@esther_miriti04", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3v11.1a4.2 4.2 0 1 1-3.5-4.14v3.1a1.2 1.2 0 1 0 .5 1V3h3c.2 2.3 1.5 3.8 4 4.2v3.1A8 8 0 0 1 15 8.7" fill="#111"/><path d="M14 4v10.1a4.2 4.2 0 0 1-4 4.2" fill="none" stroke="#25F4EE" stroke-width="1.5"/><path d="M16 3.5c.5 2.1 1.8 3.3 3.5 3.7" fill="none" stroke="#FE2C55" stroke-width="1.5"/></svg>'],
      ["Facebook", "https://www.facebook.com/_Esther%C2%A0miriti", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z" fill="#1877F2"/></svg>']
    ];
    profiles.forEach(([name, url, icon]) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", name + " profile");
      link.title = name;
      link.innerHTML = icon;
      socials.append(link);
    });
    footer.append(socials);
    if (!footer.querySelector(".portfolio-network,.site-network")) {
      const network = document.createElement("nav");
      network.className = "site-network";
      network.setAttribute("aria-label", "Esther's websites");
      const heading = document.createElement("span");
      heading.textContent = "Explore Esther's work";
      network.append(heading);
      [["Modelling portfolio","https://johnchege00.github.io/esther-ntinyari/"],["Runway portfolio","https://johnchege00.github.io/esther-ntinyari-runway/"]].forEach(([label, url]) => {
        const link = document.createElement("a");
        link.href = url;
        link.textContent = label + " ↗";
        network.append(link);
      });
      footer.append(network);
    }
  }

  document.querySelectorAll("footer").forEach((footer) => {
    const networks = Array.from(footer.querySelectorAll(".portfolio-network, .site-network"));
    const network = networks.shift();
    networks.forEach((duplicate) => duplicate.remove());
    if (network) {
      const seen = new Set();
      network.querySelectorAll("a").forEach((link) => {
        const href = link.href;
        if (seen.has(href)) link.remove();
        else seen.add(href);
      });
      const headings = network.querySelectorAll("span");
      headings.forEach((heading, index) => {
        if (index > 0) heading.remove();
      });
    }
  });
  document.querySelectorAll(".portfolio-network, .site-network").forEach((network) => {
    if (!network.closest("footer")) network.remove();
  });


  const portfolioNetworks = Array.from(document.querySelectorAll(".portfolio-network, .site-network"));
  const footerNetwork = portfolioNetworks.find((network) => network.closest(".site-footer, .page-footer, footer"));
  portfolioNetworks.forEach((network) => {
    if (network !== footerNetwork) network.remove();
  });
  if (footerNetwork) {
    const seenPortfolioUrls = new Set();
    footerNetwork.querySelectorAll("a").forEach((link) => {
      const url = link.href.replace(/\/$/, "");
      if (seenPortfolioUrls.has(url)) link.remove();
      else seenPortfolioUrls.add(url);
    });
  }

})();