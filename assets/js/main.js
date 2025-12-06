// Centralized car database
const CAR_DATABASE = [
  {id:'car-1',title:'Tesla Model S (2022)',desc:'Electric — 20,000 km — $69,900',img:'assets/images/car1.svg',search:'Tesla Model S 2022'},
  {id:'car-2',title:'BMW M3 (2019)',desc:'Sport — 45,000 km — $49,500',img:'assets/images/car2.svg',search:'BMW M3 2019'},
  {id:'car-3',title:'Audi A6 (2018)',desc:'Luxury — 60,000 km — $29,900',img:'assets/images/car3.svg',search:'Audi A6 2018'},
  {id:'car-4',title:'Car Model 1 — 2011',desc:'Coupe — 20000 km — $26500',img:'assets/images/car2.svg',search:'Car Model 1 — 2011 Coupe — 20000 km — $26500'},
  {id:'car-5',title:'Car Model 2 — 2012',desc:'SUV — 40000 km — $28000',img:'assets/images/car3.svg',search:'Car Model 2 — 2012 SUV — 40000 km — $28000'},
  {id:'car-6',title:'Car Model 3 — 2013',desc:'Hatchback — 60000 km — $29500',img:'assets/images/car1.svg',search:'Car Model 3 — 2013 Hatchback — 60000 km — $29500'},
  {id:'car-7',title:'Car Model 4 — 2014',desc:'Sedan — 80000 km — $31000',img:'assets/images/car2.svg',search:'Car Model 4 — 2014 Sedan — 80000 km — $31000'},
  {id:'car-8',title:'Car Model 5 — 2015',desc:'Coupe — 100000 km — $32500',img:'assets/images/car3.svg',search:'Car Model 5 — 2015 Coupe — 100000 km — $32500'},
  {id:'car-9',title:'Car Model 6 — 2016',desc:'SUV — 120000 km — $34000',img:'assets/images/car1.svg',search:'Car Model 6 — 2016 SUV — 120000 km — $34000'},
  {id:'car-10',title:'Car Model 7 — 2017',desc:'Hatchback — 140000 km — $35500',img:'assets/images/car2.svg',search:'Car Model 7 — 2017 Hatchback — 140000 km — $35500'},
  {id:'car-11',title:'Car Model 8 — 2018',desc:'Sedan — 160000 km — $37000',img:'assets/images/car3.svg',search:'Car Model 8 — 2018 Sedan — 160000 km — $37000'},
  {id:'car-12',title:'Car Model 9 — 2019',desc:'Coupe — 180000 km — $38500',img:'assets/images/car1.svg',search:'Car Model 9 — 2019 Coupe — 180000 km — $38500'},
  {id:'car-13',title:'Car Model 10 — 2020',desc:'SUV — 200000 km — $40000',img:'assets/images/car2.svg',search:'Car Model 10 — 2020 SUV — 200000 km — $40000'},
  {id:'car-14',title:'Car Model 11 — 2021',desc:'Hatchback — 220000 km — $41500',img:'assets/images/car3.svg',search:'Car Model 11 — 2021 Hatchback — 220000 km — $41500'},
  {id:'car-15',title:'Car Model 12 — 2010',desc:'Sedan — 240000 km — $43000',img:'assets/images/car1.svg',search:'Car Model 12 — 2010 Sedan — 240000 km — $43000'}
];

document.addEventListener('DOMContentLoaded', ()=>{
  const FAV_KEY = 'cdh_favorites_v1';
  const CMP_KEY = 'cdh_compare_v1';
  function getFavs(){ try{return JSON.parse(localStorage.getItem(FAV_KEY))||[] }catch(e){return[]} }
  function getCmps(){ try{return JSON.parse(localStorage.getItem(CMP_KEY))||[] }catch(e){return[]} }
  function saveFavs(a){ localStorage.setItem(FAV_KEY, JSON.stringify(a)) }
  function saveCmps(a){ localStorage.setItem(CMP_KEY, JSON.stringify(a)) }

  // Helper to create card HTML
  function createCardHTML(car){
    return `<article class="card" data-id="${car.id}" data-search="${car.search}">
      <img src="${car.img}" alt="${car.title}">
      <div class="meta"><h3>${car.title}</h3><p>${car.desc}</p></div>
    </article>`;
  }

  // Initialize buttons on all cards
  function initCardButtons(card){
    const id = card.dataset.id;
    if(!id) return;
    let ctrl = card.querySelector('.controls');
    if(!ctrl){
      ctrl = document.createElement('div');
      ctrl.className = 'controls';
      ctrl.style.display = 'flex';
      ctrl.style.gap = '8px';
      ctrl.style.marginTop = '8px';
      card.querySelector('.meta').appendChild(ctrl);
    }
    const favBtn = document.createElement('button');
    favBtn.className = 'fav-btn';
    favBtn.innerText = '♡';
    favBtn.style.padding = '8px 12px';
    favBtn.style.borderRadius = '8px';
    favBtn.style.border = '1px solid var(--muted)';
    favBtn.style.cursor = 'pointer';
    favBtn.style.background = 'transparent';
    favBtn.style.color = 'var(--muted)';
    favBtn.style.fontSize = '16px';
    favBtn.style.transition = 'all 0.2s ease';
    
    const cmpBtn = document.createElement('button');
    cmpBtn.className = 'cmp-btn';
    cmpBtn.innerText = '⇄';
    cmpBtn.style.padding = '8px 12px';
    cmpBtn.style.borderRadius = '8px';
    cmpBtn.style.border = '1px solid var(--muted)';
    cmpBtn.style.cursor = 'pointer';
    cmpBtn.style.background = 'transparent';
    cmpBtn.style.color = 'var(--muted)';
    cmpBtn.style.fontSize = '16px';
    cmpBtn.style.transition = 'all 0.2s ease';

    if(getFavs().includes(id)){
      favBtn.style.borderColor = 'var(--accent)';
      favBtn.style.color = 'var(--accent)';
    }
    if(getCmps().includes(id)){
      cmpBtn.style.borderColor = 'var(--accent)';
      cmpBtn.style.color = 'var(--accent)';
    }

    favBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const favs = getFavs();
      if(favs.includes(id)){
        favs.splice(favs.indexOf(id),1);
        favBtn.style.borderColor = 'var(--muted)';
        favBtn.style.color = 'var(--muted)';
      } else {
        favs.push(id);
        favBtn.style.borderColor = 'var(--accent)';
        favBtn.style.color = 'var(--accent)';
      }
      saveFavs(favs);
    });

    cmpBtn.addEventListener('click', (e)=>{
      e.stopPropagation();
      let cmps = getCmps();
      if(cmps.includes(id)){
        cmps = cmps.filter(x=>x!==id);
        cmpBtn.style.borderColor = 'var(--muted)';
        cmpBtn.style.color = 'var(--muted)';
      } else {
        if(cmps.length >= 4){
          alert('You can compare up to 4 cars.');
          return;
        }
        cmps.push(id);
        cmpBtn.style.borderColor = 'var(--accent)';
        cmpBtn.style.color = 'var(--accent)';
      }
      saveCmps(cmps);
    });

    ctrl.appendChild(favBtn);
    ctrl.appendChild(cmpBtn);
  }

  // Search functionality
  const searchInput = document.getElementById('search');
  if(searchInput){
    searchInput.addEventListener('input', ()=>{
      const q = searchInput.value.toLowerCase();
      document.querySelectorAll('.card').forEach(card=>{
        const txt = card.dataset.search || '';
        card.style.display = txt.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // Initialize buttons on existing cards
  document.querySelectorAll('.card').forEach(initCardButtons);

  // Render favorites page
  const favContainer = document.getElementById('favorites-list');
  if(favContainer){
    const favs = getFavs();
    if(favs.length === 0){
      favContainer.innerHTML = '<div style="grid-column:1/-1;padding:40px 20px;text-align:center;color:var(--muted)">No favorites yet. Add some from the catalog!</div>';
    } else {
      favContainer.innerHTML = '';
      favs.forEach(id=>{
        const car = CAR_DATABASE.find(c=>c.id===id);
        if(car){
          const range = document.createRange();
          const fragment = range.createContextualFragment(createCardHTML(car));
          const card = fragment.querySelector('.card');
          favContainer.appendChild(card);
          initCardButtons(card);
        }
      });
    }
  }

  // Render compare page
  const cmpContainer = document.getElementById('compare-grid');
  if(cmpContainer){
    const cmps = getCmps();
    if(cmps.length === 0){
      cmpContainer.innerHTML = '<div style="grid-column:1/-1;padding:40px 20px;text-align:center;color:var(--muted)">Select up to 4 cars to compare from the catalog.</div>';
    } else {
      cmpContainer.innerHTML = '';
      cmps.forEach(id=>{
        const car = CAR_DATABASE.find(c=>c.id===id);
        if(car){
          const range = document.createRange();
          const fragment = range.createContextualFragment(createCardHTML(car));
          const card = fragment.querySelector('.card');
          cmpContainer.appendChild(card);
          initCardButtons(card);
        }
      });
    }
  }
});