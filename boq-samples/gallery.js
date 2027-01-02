(() => {
  const descriptions=[
  "Domestic hot and cold water pipes by diameter, with a 10% waste allowance.",
  "Seven receptacle types, including 24 duplex outlets and four ground fault interrupting outlets.",
  "Receptacles and switches, including 204 wall-mounted duplex receptacles and 150 single-pole switches.",
  "Speaker and intercom counts with the equipment specifications used for the takeoff.",
  "Four box types measured by count, including 23 junction boxes and 12 back boxes.",
  "Color-coded symbols and leader lines show how devices were counted on the electrical plan.",
  "Return piping by diameter, 922 tees, 1,912 elbows and two thicknesses of cellular glass insulation.",
  "Sewer pipe from 2 to 6 inches, vent pipe and separate counts for wyes, elbows, tees and traps.",
  "Storm drains, condensate lines, fittings and insulation measured for student housing.",
  "Fixture counts by model, including accessible showers, lavatories, bathtubs and kitchen sinks.",
  "Equipment schedule covering roof drains, floor drains, hydrants, balancing valves and a sump pump.",
  "One recirculation pump, three gas water heaters, a storage tank and separate floor and exterior cleanout counts.",
  "Conductor and ground wire lengths by gauge, plus conduit by size. The sheet shows a 10% waste allowance.",
  "Recessed LED troffers and emergency lighting with the associated conductors, ground wire and conduit.",
  "RJ-45 jacks for workstations, telephone jacks and a low-voltage cable plate.",
  "A concrete-encased electrode, two copper ground rods and wire lengths for two conductor sizes.",
  "Fixture tags and specifications with separate measurements for individual lights and linear runs.",
  "Colored markers show the fixture count on the retail floor plan. Compare the symbols with the lighting takeoff in sample 14.",
  "Junction boxes, switch types and panel counts for retail power.",
  "Distribution panels, back boxes and related electrical items.",
  "Conductors and grounding wire grouped by gauge.",
  "Five conduit sizes measured in linear feet.",
  "Communication outlets, cable and equipment counts.",
  "Two pipe sizes with measured lengths and waste allowances.",
  "Individual counts for shutoff equipment.",
  "General requirements including supervision, permits and mobilization.",
  "An area-based allowance for conduit and cabling.",
  "Equipment backing, telecom equipment and power supply quantities.",
  "Annotation symbols and a device key without floor plans or locations.",
  "A reference key for reading construction sheets.",
  "Marked symbols from a low-voltage drawing legend.",
  "Selected circuit rows from the marked electrical schedule.",
  "Symbols and abbreviations used on the civil sheets.",
  "Boundaries separating the measured work zones.",
  "Connection detail for the stormwater system.",
  "Marked pipe routes for the drainage takeoff.",
  "Paving extents and adjacent drainage on the first plan.",
  "Continuation of the paving and drainage markup.",
  "Marked surface areas for quantity measurement.",
  "Additional measured areas on the second plan.",
  "Drainage items listed against their drawing references.",
  "Construction details used to interpret the civil plans.",
  "A second sheet of civil construction details.",
  "Measured paving quantities split by duty class.",
  "Quantities for vehicle crossovers and gravel parking.",
  "Pit quantities for the stormwater system.",
  "Pipe and trench quantities for stormwater drainage.",
  "Planting areas marked on the ground floor plan.",
  "Planter locations and measured extents on landscape sheet 2.",
  "Planter locations and measured extents on landscape sheet 3.",
  "Planter locations and measured extents on landscape sheet 4.",
  "Planter locations and measured extents on landscape sheet 5.",
  "Planter locations and measured extents on landscape sheet 6.",
  "Measured areas for turf and garden beds.",
  "Quantities for raised and structural planters.",
  "Material and labor breakdown for planter work.",
  "Quantities for planting layers and drainage.",
  "Reinforcement scheduled for foundations, columns and beams.",
  "Bar schedule for lintels, roof beams and shades.",
  "Reinforcing bars scheduled for roof work.",
  "Summary of reinforcement weights.",
  "Treated sill plate, stair counts and reinforced slab area.",
  "One stair marked on the plan with its measured width.",
  "Roof areas, flashing lengths, seamless gutter and downspout counts.",
  "Highlighted foundation footprint and individual footing marks.",
  "Framing area and member marks on the first floor plan.",
  "Color-coded point counts across the framing plan.",
  "Two floor areas highlighted with separate framing marks.",
  "Post counts and sheathing entries with the marked floor outline.",
  "Color-coded roof sections and individual framing elements.",
  "Color-coded site zones measured in square feet.",
  "Interior and exterior walls by height with gypsum board ceiling area.",
  "Four exterior wall heights measured in linear feet.",
  "Roof coverage measured for rated plywood sheathing.",
  "Exterior wall lengths grouped by height and gypsum ceiling area.",
  "Wall lengths, interior partitions and gypsum ceiling area.",
  "Window and frame counts keyed to individual opening sizes.",
  "Highlighted floor area with separate support and framing markers.",
  "Two framing areas with distinct runs and point counts.",
  "Steel and LVL beams, fascia, roof rafters and blocking.",
  "Wood posts, steel columns, sheathing and anchor counts.",
  "Joist spacing and lengths with headers and blocking.",
  "Sill plate lengths, post counts and sheathing quantities.",
  "Headers by length with joists and LVL blocking.",
  "Removal quantities for paving, curbs, fencing and existing site features.",
  "Pavement areas, sidewalk quantities and curb lengths.",
  "Silt fence, trackout control mat and inlet protection.",
  "Sign counts by type for temporary traffic control.",
  "Storm pipe, water line, fittings, valves and drainage structures.",
  "Crushed shell area and drain pipe length from the hardscape detail.",
  "Tree and plant symbols matched to the planting quantity list.",
  "Mainline, lateral lines, valves, fittings and irrigation heads.",
  "Separate foundation zones and individual footing marks.",
  "Marked slab, wall and beam quantities for the addition.",
  "Roof zones with the structural member quantity list.",
  "Highlighted roof deck and supporting members.",
  "Separate linear measurements for railing and handrail finishes.",
  "Wall runs, door and frame counts, and rail finishes.",
  "Room-by-room measurements and opening counts.",
  "Room perimeter measurements, doors and handrails.",
  "Linear metal trim and painted column and beam areas.",
  "A second elevation with metal trim, beam and column measurements."
];
  const one = s=>document.querySelector(s), all = s=>[...document.querySelectorAll(s)];
  const book=one('main .xl').closest('section');
  const source=[book,one('#usa-samples'),one('#other-samples')];
  const panels=all('main .xl [data-panel]');
  const tabs=all('main .xl [data-tab]');
  // Preserve quotation IDs for the original 70 samples, including the non-US trades.
  const us=all('#usa-samples .usa-entry');
  const entries=[...us.slice(0,32),...all('#other-samples .usa-entry'),...us.slice(32)];
  const dialogs=all('dialog.original-view');
  if (dialogs.length!==3 || panels.length!==9 || entries.length!==102 || !one('.preview-btn')) return;
  const labels=['All samples','BOQ & cost estimates','USA takeoffs','Civil & infrastructure','Landscape','Reinforcement & steel'];
  const keys=['All','BOQ','USA','Civil','Landscape','Steel'];
  const icons=['M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z','M5 2h10l4 4v16H5zM8 9h8M8 13h8M8 17h5','M3 21V7l9-4v18M12 9h9v12H2M6 10h2m-2 4h2m8-1h1m-1 4h1','M2 10h20M4 10v10m16-10v10M4 17a8 8 0 0 1 16 0M3 6h18','M12 21V10M12 15Q2 15 3 4Q13 4 12 15M12 18Q22 18 21 8Q12 8 12 18','M4 3h16v4h-6v10h6v4H4v-4h6V7H4z'];
  const gallery=document.createElement('section');
  gallery.id='categories';
  gallery.className='wrap portfolio';
  gallery.innerHTML='<div class="sample-controls"><label for="sample-query">Browse samples</label><input id="sample-query" type="search" placeholder="Search by project or trade"><button type="button">Reset</button></div><div class="markets" role="group" aria-label="Categories"></div><div class="trades" role="group" aria-label="USA trades" hidden></div><div class="result-line"><h2></h2><span role="status"></span></div><div class="results"></div><div class="pager"><button type="button" class="more">Load more</button><a class="textlink" href="#categories">Back to categories</a></div>';
  const get=s=>gallery.querySelector(s);
  const input=get('input'),grid=get('.results'),more=get('.more'),trades=get('.trades');
  const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const items=[...panels,...entries].map((node,i)=>{
    const cat=i>=70?2:i<9?1:i<41?2:i<56?3:i<66?4:5;
    const n=i>=70?i-37:i-[0,0,9,41,56,66][cat]+1;
    const id=keys[cat]+' '+String(n).padStart(2,'0');
    const trade=cat===1?node.getAttribute('aria-label'):node.querySelector('.us-label').textContent.split('/').pop().trim();
    const title=i===4?"Kashmir Highway estimate comparison":node.querySelector('h3').textContent;
    const description=cat===1?node.querySelector('.xl-title p').textContent:descriptions[i-9];
    const opener=node.querySelector(cat===1?'.preview-btn':'a');
    const image=opener.querySelector('img').src;
    const service=cat===1?['boq','rate','quantity','boq','review','review','adjust','boq','pc1'][i]:['','','materials','civil','landscape','steel'][cat];
    const quote='/work-with-me/?service='+service+'&sample='+(i+1)+'#quote';
    const text=clean([id,labels[cat],title,trade,description,keys[cat]+' '+n,node.querySelector('.us-label')?.textContent].join(' '));
    return {id,title,trade,description,opener,image,cat,quote,text,node,dialog:dialogs[cat===1?0:cat===2?1:2]};
  });
  for(const [drawing,takeoff] of [[14,10],[26,22],[45,52],[44,55],[56,62]]){
    items[drawing].related=takeoff;
    items[drawing].action='Related takeoff';
    items[takeoff].related=drawing;
    items[takeoff].action='Related drawing';
  }
  const featured=[0,4,14,18,52,66];
  let category=-1,trade='',limit=12,results=[],current=-1,origin,position;
  const toggle=(btn,active)=>btn.setAttribute('aria-pressed',String(active));
  function choose(c){
    category=c;trade='';limit=12;input.value='';book.hidden=true;
    if(location.hash && location.hash!=='#categories') history.replaceState(null,'',location.pathname+location.search);
    render();
  }
  const buttons=labels.map((name,i)=>{
    const b=document.createElement('button');
    b.type='button';
    const count=i===0?items.length:items.filter(x=>x.cat===i).length;
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[i]+'"/></svg><span>'+name+'</span><b>'+count+'</b>';
    b.onclick=()=>choose(i);
    get('.markets').append(b);
    return b;
  });
  const tradesList=['','New samples',...new Set(items.filter(x=>x.cat===2).map(x=>x.trade))];
  const tradeButtons=tradesList.map(name=>{
    const b=document.createElement('button');
    b.type='button';b.textContent=name||'All trades';
    b.onclick=()=>{trade=name;limit=12;render();};
    trades.append(b);return b;
  });
  function card(i){
    const x=items[i], el=document.createElement('article');
    el.className='sheet-card';
    el.innerHTML='<button type="button" aria-haspopup="dialog" class="open-sheet"><span class="kind"></span><strong></strong><img alt="" loading="lazy" draggable="false"><span class="summary"></span><span class="spec"></span><span class="view">View original preview <b aria-hidden="true">+</b></span></button><div class="extras"></div>';
    const button=el.firstChild;
    button.querySelector('.kind').textContent=x.id+' / '+x.trade;
    button.querySelector('strong').textContent=x.title;
    button.querySelector('img').src=x.image;
    button.querySelector('.summary').textContent=x.description;
    const spec=button.querySelector('.spec');
    const measure={10:'EA',13:'EA',18:'EA',30:'Linear feet'};
    spec.textContent=i>=70?'Marked takeoff':x.cat===1?'BOQ worksheet':x.cat===5?'Bar bending schedule':/drawing/i.test(x.trade)?'Drawing excerpt':'Quantity takeoff';
    if(measure[i])spec.textContent+=' / '+measure[i];
    button.onclick=()=>open(i,button);
    const extra=el.lastChild;
    if(x.action || x.cat===1){
      const link=document.createElement('button');
      link.type='button';link.textContent=x.action||'Explore the table';
      link.onclick=()=>x.action?open(x.related,link):table(i);
      extra.append(link);
    }else extra.remove();
    return el;
  }
  function render(){
    const q=clean(input.value);
    const isFeatured=category===-1&&!q;
    results=isFeatured?featured:items.map((x,i)=>i).filter(i=>{
      const x=items[i];
      return (category<=0||x.cat===category||(category===6&&x.cat>=3))&&(!trade||trade===x.trade||(trade==='New samples'&&i>=70))&&q.split(' ').every(word=>x.text.includes(word));
    });
    buttons.forEach((b,i)=>toggle(b,!isFeatured&&i===Math.max(0,category)));
    trades.hidden=category!==2;
    tradeButtons.forEach((b,i)=>toggle(b,trade===tradesList[i]));
    get('h2').textContent=isFeatured?'Featured samples':q?'Search results':trade||labels[category]||"Civil, landscape & steel";
    grid.replaceChildren(...results.slice(0,limit).map(card));
    updateCount();
  }
  function updateCount(){
    const count=grid.children.length;
    get('[role=status]').textContent=!results.length?'No matches. Try another term or reset.':'Showing '+count+' of '+(category<0&&!input.value.trim()?items.length:results.length);
    more.hidden=count>=results.length && !(category<0&&!input.value.trim());
    more.textContent=category<0&&!input.value.trim()?'Browse all 111 samples':'Load more ('+(results.length-count)+' left)';
  }
  more.onclick=()=>{
    const start=grid.children.length;
    if(category<0&&!input.value.trim()){choose(0);get('h2').scrollIntoView();grid.querySelector('button').focus({preventScroll:true});return;}
    limit+=12;
    grid.append(...results.slice(start,limit).map(card));
    updateCount();
    const firstNew=grid.children[start];
    firstNew?.firstChild.focus({preventScroll:true});
    firstNew?.scrollIntoView({block:'start'});
  };
  get('.sample-controls button').onclick=()=>choose(-1);
  input.oninput=()=>{book.hidden=true;limit=12;render();};
  function table(i){
    book.hidden=false;
    tabs[i].click();
    book.scrollIntoView();
  }
  function restore(){
    if(dialogs.some(d=>d.open)||!origin)return;
    origin.focus({preventScroll:true});
    window.scrollTo({top:position,behavior:'instant'});
    origin=null;
  }
  dialogs.forEach(d=>{
    const row=document.createElement('div');
    row.className='viewer-actions';
    row.innerHTML='<button type="button" class="pair"></button><a>Request a Quote</a>';
    d.querySelector('.view-foot').before(row);
    d.addEventListener('close',restore);
    const [prev,next]=d.querySelectorAll('.steps button');
    prev.onclick=()=>open(results[results.indexOf(current)-1]);
    next.onclick=()=>open(results[results.indexOf(current)+1]);
  });
  function open(i,trigger){
    if(!items[i])return;
    if(trigger){origin=trigger;position=window.scrollY;}
    const x=items[i],d=x.dialog;
    dialogs.forEach(other=>{if(other!==d&&other.open)other.close();});
    current=i;
    x.opener.click();
    const index=results.indexOf(i);
    const [prev,next]=d.querySelectorAll('.steps button');
    prev.disabled=index<=0;next.disabled=index<0||index===results.length-1;
    d.querySelector('.steps span').textContent=index<0?'Linked':(index+1)+' / '+results.length;
    d.querySelector('strong').textContent=x.id+' / '+x.trade;
    const pair=d.querySelector('.pair');
    pair.hidden=!x.action;pair.textContent=x.action||'';
    pair.onclick=()=>open(x.related);
    d.querySelector('.viewer-actions a').href=x.quote;
  }
  // Keep the source book's own preview buttons on the same viewer path.
  panels.forEach((node,i)=>{
    const original=items[i].opener;
    const launch=original.onclick;
    items[i].opener={click:()=>launch.call(original)};
    original.onclick=()=>open(i,original);
  });
  function route(){
    const hash=location.hash.slice(1);
    if(!hash||hash==='categories'||hash==='main')return;
    const sheet=panels.findIndex(p=>p.id===hash);
    if(sheet>=0){category=1;trade='';input.value='';render();table(sheet);return;}
    if(hash==='new-usa'){
      category=2;limit=12;trade='New samples';input.value='';book.hidden=true;
      render();gallery.scrollIntoView();return;
    }
    const targets={'usa-samples':2,'other-samples':6,'trade-1':3,'trade-16':4,'trade-26':5};
    const index=items.findIndex(x=>x.node.id===hash);
    const cat=targets[hash]||items[index]?.cat;
    if(!cat)return;
    category=cat;limit=items.length;trade='';input.value='';book.hidden=true;render();
    (index>=0?grid.children[results.indexOf(index)]:gallery).scrollIntoView();
  }
  source.forEach(n=>n.hidden=true);
  gallery.setAttribute('aria-label','Sample gallery');
  book.before(gallery);
  window.addEventListener('hashchange',route);
  render();
  route();
})();
