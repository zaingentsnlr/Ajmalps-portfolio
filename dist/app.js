const projects={
zain:{name:'Zain POS',url:'https://zain-pos-with-web-dashboard.vercel.app/',category:'RETAIL OPERATIONS / 01',status:'Live in retail since Feb 2026',intro:'A practical system for the rhythm of everyday retail.',challenge:'A clothing shop needs billing, stock tracking, and sales reporting to work together throughout the day.',approach:'Built a custom POS covering daily billing, sales records, inventory tracking, GST reporting, purchase and supplier workflows, and dashboards — paired with a production MCP server giving AI assistants (ChatGPT, Claude) read-only access to shop data and a responsive storefront at zaingentspalace.in.',outcome:'Running in Zain Gents Palace since February 2026, supporting shop-floor operations alongside natural-language AI data analysis and an online storefront.'},
pharma:{name:'PharmaFlow Pro',url:'https://pharmaflow.eflybe.com/',category:'DISTRIBUTION SYSTEMS / 02',status:'In daily use since Mar 2026',intro:'Multi-tenant operational visibility, from inventory flow to delivery.',challenge:'A pharma distribution business needs a clear view of stock movement, orders, routes, receivables, and deliveries across its daily workflow.',approach:'Built a multi-tenant pharmaceutical distribution platform covering billing, purchases, stock ledger, orders, deliveries, returns, receivables, route planning, live tracking, attendance, user management, and activity logs — with tenant onboarding giving each client its own subdomain and branded portal.',outcome:'In daily use by a pharmaceutical client since March 2026, shaped around real distribution workflows.'},
dpr:{name:'DPR',url:'https://dpr.eflybe.com/',category:'FINANCIAL REPORTING / 03',status:'Publicly accessible · Under refinement',intro:'Turning business inputs into detailed project reports.',challenge:'Preparing a detailed project report for a bank loan application involves organizing business information and financial projections into a coherent report.',approach:'Built a financial reporting tool that generates detailed project reports, with a pay-per-use access model.',outcome:'Core functionality is working and publicly accessible. Projection formulas and financial logic are still being refined for greater accuracy.'},
storefront:{name:'Zain Storefront',url:'https://zaingentspalace.in/',category:'RETAIL STOREFRONT / 04',status:'Live at zaingentspalace.in',intro:'Bringing an owner-operated menswear store online.',challenge:'Showcase Zain Gents Palace’s clothing collections online with an experience that feels distinct rather than a generic catalog template.',approach:'Designed and built a responsive storefront at zaingentspalace.in showcasing clothing collections, anchored by an interactive rotating clothing-rail carousel.',outcome:'Live public storefront for Zain Gents Palace, connecting the physical retail store in Nileshwar with an online product showcase.'},
web:{name:'Client Web Platforms',links:[{name:'springdale.school',url:'https://www.springdale.school/'},{name:'eflybe.com',url:'https://www.eflybe.com/'},{name:'adhivedha.in',url:'https://www.adhivedha.in/'},{name:'familyzonebmart.com',url:'https://www.familyzonebmart.com/'}],category:'WEB DELIVERY / 05',status:'4 live client sites',intro:'Client websites and a school admin portal built for everyday updates.',challenge:'Small businesses and a local school needed clean public websites—and school staff needed a simple way to post photos, videos and principal messages without developer help.',approach:'Built landing pages for eflybe.com, adhivedha.in, familyzonebmart.com and springdale.school, adding a dedicated admin portal for Springdale School with Cloudinary media storage.',outcome:'All four client websites are live, giving Springdale School self-serve media publishing and each business a fast, clear online presence.'}};
const projectRoles={
  "zain": [
    "Designed and built the custom POS live in Zain Gents Palace since February 2026 (billing, sales records, inventory, GST reporting, purchase/supplier workflows and dashboards).",
    "Built a production MCP server giving ChatGPT and Claude read-only access to shop data for natural-language analysis.",
    "Continuously refine workflows around live shop-floor operations and daily reconciliation."
  ],
  "pharma": [
    "Gathered distribution workflows and built all operational modules except accounting: billing, purchases, stock ledger, orders, deliveries, returns, receivables, route planning, live tracking, attendance, user management and activity logs.",
    "Built multi-tenant onboarding giving each client company its own subdomain and branded portal.",
    "Coordinated client rollout and daily operational feedback since March 2026."
  ],
  "dpr": [
    "Defined the input-to-report workflow.",
    "Built the report generation tool using AI-assisted development.",
    "Continue to refine projection formulas and financial logic for greater accuracy."
  ],
  "storefront": [
    "Designed the responsive layout and visual showcase for Zain Gents Palace collections.",
    "Built the interactive rotating clothing-rail carousel and collection presentation.",
    "Connected store branding across the physical shop, POS and zaingentspalace.in."
  ],
  "web": [
    "Built and launched client websites: eflybe.com, adhivedha.in, familyzonebmart.com and springdale.school.",
    "Implemented the Springdale School admin portal for uploading staff photos, videos and principal messages with Cloudinary media storage.",
    "Coordinated client reviews, content updates and post-delivery refinements."
  ]
};
const dialog=document.querySelector('#project-dialog');
function updateProjectLiveLink(project) {
  dialog.querySelectorAll('.project-live-link').forEach(el => el.remove());
  const targets = project.links || (project.url ? [{ name: project.name, url: project.url }] : []);
  const anchor = dialog.querySelector('a.button');
  targets.forEach(item => {
    const link = document.createElement('a');
    link.className = 'button project-live-link';
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open ' + item.name + ' ↗';
    link.setAttribute('aria-label', 'Open ' + item.name + ' (opens in a new tab)');
    link.style.margin = '0 12px 12px 0';
    anchor.before(link);
  });
}

document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=projects[button.dataset.project];for(const [id,key] of [['title','name'],['category','category'],['status','status'],['intro','intro'],['challenge','challenge'],['approach','approach'],['outcome','outcome']])document.querySelector('#dialog-'+id).textContent=p[key];const roleList=document.querySelector('#dialog-role');if(roleList){roleList.replaceChildren(...projectRoles[button.dataset.project].map(text=>{const li=document.createElement('li');li.textContent=text;return li}))}updateProjectLiveLink(p);dialog.showModal();document.body.classList.add('modal-open')}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
const header=document.querySelector('header'),menu=document.querySelector('.menu'),pageSections=[document.querySelector('main'),document.querySelector('footer')].filter(Boolean);function setMenuOpen(open){menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');header.classList.toggle('menu-open',open);menu.textContent=open?'×':'☰';pageSections.forEach(el=>{el.inert=open})}menu.addEventListener('click',()=>setMenuOpen(menu.getAttribute('aria-expanded')!=='true'));document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));document.addEventListener('click',e=>{if(menu.getAttribute('aria-expanded')==='true'&&!header.contains(e.target))setMenuOpen(false)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenuOpen(false);menu.focus()}});matchMedia('(min-width: 901px)').addEventListener('change',e=>{if(e.matches)setMenuOpen(false)});
document.querySelector('#copy-email').addEventListener('click',async()=>{const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('ajmal17955@gmail.com');status.textContent='Email address copied.'}catch{status.textContent='Email: ajmal17955@gmail.com — select and copy the address above.'}});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.06});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
const updateProgress=()=>{const total=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(total>0?scrollY/total*100:0)+'%'};addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
function clock(){document.querySelector('#local-time').textContent='INDIA / '+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date())+' IST'}clock();setInterval(clock,60000);document.querySelector('#year').textContent=new Date().getFullYear();
