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

  const footer=document.querySelector('.site-footer');
  if(footer){
    const socials=document.createElement('nav');
    socials.className='footer-social-links';
    socials.setAttribute('aria-label','Esther Ntinyari on social media');
    const profiles=[['Instagram','https://www.instagram.com/its_nyarii/'],['TikTok','https://www.tiktok.com/@esther_miriti04'],['Facebook','https://www.facebook.com/_Esther%C2%A0miriti']];
    profiles.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;a.setAttribute('aria-label',label+' profile');socials.append(a);});
    footer.append(socials);
    let network=footer.querySelector('.site-network,.portfolio-network');
    if(!network){
      network=document.createElement('nav');
      network.className='site-network';
      network.setAttribute('aria-label',"Esther's websites");
      const heading=document.createElement('span');heading.textContent="EXPLORE ESTHER'S WORK";network.append(heading);
      [['Modelling portfolio','https://johnchege00.github.io/esther-ntinyari/'],['Runway portfolio','https://johnchege00.github.io/esther-ntinyari-runway/']].forEach(([name,url])=>{const a=document.createElement('a');a.href=url;a.textContent=name+' ↗';network.append(a);});
      footer.append(network);
    }
    const share=document.createElement('div');
    share.className='page-share';
    share.setAttribute('aria-label','Share this page');
    const label=document.createElement('span');label.textContent='Share this page';share.append(label);
    const pageUrl=window.location.href;
    const shareText=encodeURIComponent(document.title+' '+pageUrl);
    [['WhatsApp','https://wa.me/?text='+shareText],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(pageUrl)],['X','https://twitter.com/intent/tweet?text='+encodeURIComponent(document.title)+'&url='+encodeURIComponent(pageUrl)]].forEach(([name,url])=>{const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=name;share.append(a);});
    const copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';
    copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(pageUrl);copy.textContent='Link copied';}catch{const field=document.createElement('textarea');field.value=pageUrl;field.setAttribute('readonly','');field.style.position='absolute';field.style.left='-9999px';document.body.append(field);field.select();const copied=document.execCommand('copy');field.remove();copy.textContent=copied?'Link copied':'Copy unavailable';}window.setTimeout(()=>copy.textContent='Copy link',2200);});
    share.append(copy);
    if(navigator.share){const native=document.createElement('button');native.type='button';native.textContent='Share';native.addEventListener('click',()=>navigator.share({title:document.title,url:pageUrl}).catch(()=>{}));share.append(native);}
    footer.append(share);
  }

})();