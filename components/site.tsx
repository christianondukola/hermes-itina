"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Landmark, BookOpen,
  Scale, Users, GraduationCap, HandHeart, BriefcaseBusiness, MapPin,
  Mail, Phone, Search, FileText, ShieldCheck, Route, ChevronRight, CheckCircle2
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;
const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .7, ease } } };
const reveal = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: .18 }, variants: fadeUp };

const initiatives = [
  { date:"02/04/2026", type:"Question orale avec débat", target:"Victor Tumba — DG de l’OVD", subject:"État de dégradation des routes secondaires à Kinshasa.", category:"infra" },
  { date:"16/03/2026", type:"Question orale avec débat", target:"Acacia Bandubola — Ministre des Hydrocarbures", subject:"Politique de gestion et d’implantation des stations-services près des habitations.", category:"infra" },
  { date:"16/03/2026", type:"Question orale avec débat", target:"Marc Ekila — Ministre de la Formation professionnelle", subject:"Quasi-absence de centres modernes de formation professionnelle publics dans les zones à forte densité démographique.", category:"education" },
  { date:"16/03/2026", type:"Question orale avec débat", target:"Raïssa Malu — Ministre de l’Éducation nationale", subject:"Évaluation et orientations de la politique éducative actuelle.", category:"education" },
  { date:"24/10/2025", type:"Question écrite", target:"Daniel Mukoko — VPM Économie", subject:"Appréciation du franc congolais face au dollar sans répercussion sur la baisse des prix sur le marché.", category:"economy" },
  { date:"17/10/2025", type:"Question orale avec débat", target:"Ève Bazaiba — Ministre des Affaires sociales", subject:"Prise en charge et situation des sinistrés des inondations à Kinshasa.", category:"social" },
  { date:"17/10/2025", type:"Question orale avec débat", target:"Malick Ndiaye — DG de SEP-Congo", subject:"Blocage des travaux de réhabilitation de la route Kulumba à Kinshasa.", category:"infra" },
  { date:"17/10/2025", type:"Question écrite", target:"Jacquemain Shabani — VPM Intérieur", subject:"Prolifération des armes à feu et recrudescence des vols à main armée.", category:"social" },
  { date:"09/01/2025", type:"Question écrite", target:"Barnabé Muakadi — DG de la DGI", subject:"Retards dans la délivrance des plaques d’immatriculation et des cartes roses des véhicules.", category:"economy" },
  { date:"13/12/2024", type:"Question écrite", target:"Noëlla Ayeganagato — Ministre de la Jeunesse", subject:"Mécanismes de financement des entreprises créées par les jeunes.", category:"education" }
] as const;

const filters = [
  { id:"all", label:"Toutes" }, { id:"infra", label:"Infrastructures & voiries" },
  { id:"economy", label:"Économie & pouvoir d’achat" }, { id:"education", label:"Éducation & jeunesse" },
  { id:"social", label:"Sécurité & social" }
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => { const h = document.documentElement; setProgress(h.scrollHeight > h.clientHeight ? h.scrollTop / (h.scrollHeight-h.clientHeight) * 100 : 0); };
    window.addEventListener("scroll", update, { passive:true }); update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [["Accueil","#accueil"],["À propos","#apropos"],["Action parlementaire","#parlement"],["Engagements","#engagements"],["Espace citoyen","#citoyen"]];
  return <>
    <div className="fixed top-0 left-0 z-[70] h-[3px] bg-electric" style={{width:`${progress}%`}} />
    <header className="fixed top-3 left-0 right-0 z-50 px-3">
      <nav className="glass container-shell flex h-[70px] items-center justify-between rounded-2xl px-4 shadow-[0_8px_35px_rgba(11,25,44,.07)] md:px-6">
        <a href="#accueil" className="leading-tight">
          <span className="display block text-[13px] font-extrabold tracking-[-.04em] text-navy md:text-[15px]">HERMÈS ITINA MAYAMBA</span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[.12em] text-slate-500">Député national · Tshangu</span>
        </a>
        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([label,href])=><a key={href} href={href} className="text-[11px] font-semibold text-slate-600 transition hover:text-electric">{label}</a>)}
          <a href="#citoyen" className="btn-primary !px-4 !py-3 !text-[11px]">Soumettre une doléance <ArrowUpRight size={14}/></a>
        </div>
        <button aria-label={open?"Fermer le menu":"Ouvrir le menu"} onClick={()=>setOpen(!open)} className="rounded-xl border border-slate-200 p-2 lg:hidden">{open?<X size={19}/>:<Menu size={19}/>}</button>
      </nav>
      {open && <div className="glass container-shell mt-2 rounded-2xl p-3 text-center shadow-soft lg:hidden">
        {links.map(([label,href])=><a onClick={()=>setOpen(false)} key={href} href={href} className="block rounded-xl px-4 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-blue-50">{label}</a>)}
        <a onClick={()=>setOpen(false)} href="#citoyen" className="btn-primary mt-2 w-full">Soumettre une doléance <ArrowUpRight size={15}/></a>
      </div>}
    </header>
  </>;
}

function SectionHeading({kicker,title,body}:{kicker:string;title:string;body?:string}) {
  return <motion.div {...reveal} className="mx-auto mb-12 max-w-2xl text-center md:mx-0 md:text-left">
    <p className="eyebrow mb-4">{kicker}</p>
    <h2 className="display text-3xl font-extrabold leading-[1.08] text-navy md:text-[44px]">{title}</h2>
    {body && <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 md:mx-0">{body}</p>}
  </motion.div>;
}

function Hero() {
  const stats = [{n:"2",label:"Propositions de loi déposées",icon:FileText},{n:"10",label:"Initiatives de contrôle",icon:Scale},{n:"5",label:"Communes de la Tshangu",icon:MapPin},{n:"AAE + BCP",label:"Engagement éducatif et social",icon:HandHeart}];
  return <section id="accueil" className="relative overflow-hidden pb-10 pt-36 md:pt-44">
    <div className="absolute inset-0 -z-10 grid-line opacity-70"/>
    <div className="absolute -right-28 top-28 -z-10 h-[430px] w-[430px] rounded-full bg-blue-100/70 blur-3xl"/>
    <div className="container-shell">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div {...reveal} className="text-center lg:col-span-7 lg:text-left">
          <div className="mx-auto mb-7 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[.11em] text-electric shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber"/> Législature 2024–2028 <span className="text-slate-300">•</span> Tshangu, Kinshasa
          </div>
          <h1 className="display mx-auto max-w-[760px] text-[42px] font-extrabold leading-[1.04] tracking-[-.055em] text-navy sm:text-5xl md:text-[62px] lg:mx-0">
            La rigueur économique et <span className="text-electric">l’action de proximité</span> au service de la Tshangu.
          </h1>
          <p className="mx-auto mt-7 max-w-[620px] text-[15px] leading-8 text-slate-600 lg:mx-0">
            Hermès Itina Mayamba, député national ACPG & Alliés, membre de la commission Écofin, économiste, entrepreneur et promoteur social.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#parlement" className="btn-primary">Explorer l’action parlementaire <ArrowRight size={16}/></a>
            <a href="#apropos" className="btn-secondary">Découvrir son parcours <ArrowDown size={15}/></a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-3 border-t border-slate-200 pt-6 text-center text-[11px] font-semibold text-slate-500 lg:justify-start lg:text-left">
            <span className="flex items-center gap-2"><Landmark size={14} className="text-electric"/> Assemblée nationale · RDC</span>
            <span className="flex items-center gap-2"><MapPin size={14} className="text-electric"/> Masina · Kimbanseke · Ndjili · Nsele · Maluku</span>
          </div>
        </motion.div>
        <motion.div {...reveal} className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto">
          <div className="absolute -inset-4 rotate-[-4deg] rounded-[34px] border border-blue-200/80"/>
          <div className="absolute -inset-2 rotate-[3deg] rounded-[30px] bg-electric"/>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-slate-200 shadow-[0_30px_80px_rgba(11,25,44,.2)]">
            <Image src="/images/hermes-itina-mayamba.jpg" alt="Portrait de Hermès Itina Mayamba" fill priority sizes="(max-width: 768px) 90vw, 440px" className="object-cover object-top"/>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent p-6 pt-24 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[.2em] text-blue-200">Portrait officiel</p>
              <p className="display mt-2 text-xl font-bold">Hermès Itina Mayamba</p>
              <p className="mt-1 text-xs text-white/75">Député national · Circonscription de la Tshangu</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:block">
            <p className="eyebrow !text-[9px]">Mandat en cours</p><p className="display mt-1 text-xl font-extrabold text-navy">2024–2028</p>
          </div>
        </motion.div>
      </div>
      <div className="mt-20 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s,i)=><motion.div {...reveal} transition={{delay:i*.07}} key={s.label} className="card p-5 text-center md:p-6">
          <div className="flex items-center justify-center gap-4"><span className="display text-3xl font-extrabold tracking-tight text-navy md:text-4xl">{s.n}</span><s.icon size={18} className="text-electric"/></div>
          <p className="mx-auto mt-3 max-w-[160px] text-[11px] font-semibold leading-5 text-slate-500">{s.label}</p>
        </motion.div>)}
      </div>
      <p className="mt-3 text-center text-[10px] text-slate-400 lg:text-right">Données de mandat présentées selon les éléments documentés.</p>
    </div>
  </section>;
}

function About() {
  const milestones = [
    {tag:"Formation",title:"Enfance & parcours scolaire",desc:"Né le 30 août 1987 à Kinshasa, il a grandi dans la Tshangu. Études primaires à l’EP 1 Lokali (Mbila), puis au Lycée Professionnel Presbytérien de Masina (LPPM), où il obtient le diplôme d’État en option Commerciale & Administrative en qualité de lauréat de la RDC. Il poursuit une formation supérieure en sciences économiques.",icon:BookOpen},
    {tag:"Engagement",title:"Entrepreneuriat & action sociale",desc:"Son engagement se prolonge à travers Democratic Republic of Congo Entreprise Opportunity (DRCEO), Real Estate Solution (RES), les écoles American Academy of Excellence (AAE), Break the Chain of Poverty (BCP) et l’Orphelinat BCP.",icon:Users},
    {tag:"Mandat",title:"Représentation nationale",desc:"Élu député national de la Tshangu pour la législature 2024–2028, il siège au regroupement ACPG & Alliés et participe aux travaux de la commission Économique, financière et contrôle budgétaire (Écofin).",icon:Landmark}
  ];
  return <section id="apropos" className="section-pad bg-white">
    <div className="container-shell">
      <SectionHeading kicker="À propos" title="Un parcours enraciné dans la Tshangu." body="De la formation économique à l’engagement public, son parcours s’inscrit dans les réalités des cinq communes de sa circonscription."/>
      <div className="grid gap-12 lg:grid-cols-12">
        <motion.div {...reveal} className="text-center lg:col-span-5 lg:text-left">
          <p className="display text-2xl font-bold leading-snug text-navy">« Né, ayant grandi et résidant dans la Tshangu, il connaît de l’intérieur les réalités quotidiennes de ses communes. »</p>
          <p className="mt-6 text-sm leading-8 text-slate-600">Économiste de formation, entrepreneur, conférencier, polyglotte et acteur social engagé, Hermès Itina Mayamba est député national de la République démocratique du Congo, élu de la circonscription de la Tshangu à Kinshasa.</p>
          <p className="mt-4 text-sm leading-8 text-slate-600">À l’Assemblée nationale, il siège au sein du regroupement parlementaire ACPG & Alliés et contribue aux travaux de la commission Écofin, notamment sur les questions budgétaires, économiques et de contrôle de l’action gouvernementale.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">{["Masina","Kimbanseke","Ndjili","Nsele","Maluku"].map(x=><span key={x} className="rounded-full bg-blue-50 px-3 py-2 text-[10px] font-bold text-blue-800">{x}</span>)}</div>
        </motion.div>
        <div className="relative lg:col-span-7">
          <div className="absolute bottom-8 left-[19px] top-8 w-px bg-blue-100"/>
          <div className="space-y-4">
            {milestones.map((m,i)=><motion.div {...reveal} key={m.title} className="relative flex gap-5 rounded-2xl text-left border border-slate-100 bg-paper p-5 md:p-6">
              <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-white"><m.icon size={18}/></div>
              <div><p className="eyebrow !text-[9px]">{m.tag}</p><h3 className="display mt-1 text-lg font-extrabold text-navy">{m.title}</h3><p className="mt-2 text-xs leading-6 text-slate-600">{m.desc}</p></div>
            </motion.div>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}

function Parliament() {
  const [tab,setTab] = useState<"laws"|"oversight">("laws");
  const [filter,setFilter] = useState<string>("all");
  const [query,setQuery] = useState("");
  const filtered = useMemo(()=>initiatives.filter(x=>(filter==="all"||x.category===filter) && `${x.date} ${x.type} ${x.target} ${x.subject}`.toLowerCase().includes(query.toLowerCase())),[filter,query]);
  const laws = [
    {date:"20 avril 2026",title:"Enseignement national",desc:"Proposition de loi modifiant et complétant la loi-cadre de l’enseignement national.",num:"01",icon:GraduationCap},
    {date:"27 juillet 2026",title:"Armes et munitions",desc:"Proposition de loi modifiant et complétant l’ordonnance-loi portant régime des armes et munitions.",num:"02",icon:ShieldCheck}
  ];
  return <section id="parlement" className="section-pad">
    <div className="container-shell">
      <SectionHeading kicker="Action parlementaire · 2024–2028" title="Le travail parlementaire, documenté." body="Deux propositions de loi et dix initiatives de contrôle de l’action gouvernementale sont présentées dans ce tableau de bord."/>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-center md:justify-between md:text-left">
        <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
          <button onClick={()=>setTab("laws")} className={`rounded-full px-5 py-3 text-xs font-bold transition ${tab==="laws"?"bg-navy text-white shadow":"text-slate-500 hover:text-navy"}`}>Propositions de loi <span className="ml-1 opacity-70">02</span></button>
          <button onClick={()=>setTab("oversight")} className={`rounded-full px-5 py-3 text-xs font-bold transition ${tab==="oversight"?"bg-navy text-white shadow":"text-slate-500 hover:text-navy"}`}>Contrôle de l’exécutif <span className="ml-1 opacity-70">10</span></button>
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-slate-400">Commission Écofin · ACPG & Alliés</span>
      </div>
      {tab==="laws" ? <motion.div key="laws" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="grid gap-4 md:grid-cols-2">
        {laws.map(l=><article key={l.num} className="card group relative overflow-hidden p-7 text-center md:text-left transition hover:-translate-y-1 hover:shadow-soft md:p-9">
          <div className="absolute right-5 top-0 text-[86px] font-black leading-none text-slate-50">{l.num}</div>
          <div className="relative"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-electric"><l.icon size={22}/></div>
            <p className="mt-7 text-[10px] font-bold uppercase tracking-[.15em] text-amber">{l.date}</p>
            <h3 className="display mt-2 text-2xl font-extrabold text-navy">{l.title}</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 md:mx-0 text-slate-600">{l.desc}</p>
            <div className="mt-7 flex items-center justify-center gap-2 text-[11px] md:justify-start font-bold text-electric">Initiative législative déposée <ArrowUpRight size={14}/></div>
          </div>
        </article>)}
      </motion.div> : <motion.div key="oversight" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}>
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">{filters.map(f=><button key={f.id} onClick={()=>setFilter(f.id)} className={`rounded-full border px-3 py-2 text-[10px] font-bold transition ${filter===f.id?"border-navy bg-navy text-white":"border-slate-200 bg-white text-slate-500 hover:border-blue-300 hover:text-electric"}`}>{f.label}</button>)}</div>
          <label className="relative block w-full lg:max-w-[280px]"><Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Rechercher une question..." className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-4 text-xs"/></label>
        </div>
        <div className="mb-3 flex items-center justify-between text-[10px] font-semibold text-slate-400"><span>{filtered.length} initiative(s) affichée(s)</span><span>Tri chronologique inversé · dates fournies</span></div>
        <div className="space-y-3">
          {filtered.map((item,i)=><motion.article layout key={item.date+item.target} initial={{opacity:0}} animate={{opacity:1}} className="card grid gap-3 p-5 text-center md:grid-cols-[115px_1fr] md:text-left md:gap-6">
            <div><span className="inline-flex rounded-lg bg-blue-50 px-3 py-2 text-[11px] font-extrabold text-electric">{item.date}</span></div>
            <div><div className="flex flex-wrap items-center justify-center gap-2 md:justify-start"><span className="text-[9px] font-extrabold uppercase tracking-[.1em] text-amber">{item.type}</span><span className="h-1 w-1 rounded-full bg-slate-300"/><span className="text-[10px] font-semibold text-slate-500">{item.target}</span></div><p className="mt-2 text-sm font-semibold leading-6 text-navy">{item.subject}</p></div>
          </motion.article>)}
          {filtered.length===0 && <div className="card p-10 text-center text-sm text-slate-500">Aucune initiative ne correspond à cette recherche.</div>}
        </div>
      </motion.div>}
      <div className="mt-12 overflow-hidden rounded-[26px] bg-navy p-7 text-center text-white md:p-10 md:text-left">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="eyebrow !text-blue-300">Focus · Tshangu & Kinshasa</p><h3 className="display mt-3 text-2xl font-extrabold md:text-3xl">Suivre les infrastructures de proximité.</h3><p className="mt-3 max-w-2xl text-xs leading-7 text-slate-300">Suivi des travaux routiers et de drainage, notamment sur les axes Kulumba, Mokali, Ndjoko et les voiries secondaires. Le contrôle parlementaire porte également sur l’implantation des stations-services près des habitations.</p></div>
          <div className="flex flex-wrap justify-center gap-2 md:max-w-[220px] md:justify-start">{["Kulumba","Mokali","Ndjoko","Voiries secondaires"].map(x=><span key={x} className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[10px] font-semibold text-blue-100">{x}</span>)}</div>
        </div>
      </div>
    </div>
  </section>;
}

function Engagements() {
  return <section id="engagements" className="section-pad bg-white">
    <div className="container-shell">
      <SectionHeading kicker="Engagements sur le terrain" title="Agir au-delà de l’hémicycle." body="L’engagement éducatif, social et entrepreneurial se déploie à travers des structures et initiatives présentées ici selon les informations disponibles."/>
      <div className="grid gap-4 lg:grid-cols-12">
        <motion.article {...reveal} className="group relative overflow-hidden rounded-[26px] bg-navy p-8 text-center text-white lg:col-span-7 lg:p-10">
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full border-[35px] border-white/5 transition-transform duration-700 group-hover:scale-110"/>
          <div className="relative"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-blue-200"><GraduationCap size={23}/></div><p className="mt-8 text-[10px] font-bold uppercase tracking-[.18em] text-blue-300">Éducation · AAE</p><h3 className="display mt-2 text-3xl font-extrabold md:text-4xl">American Academy of Excellence</h3><p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">Réseau d’établissements scolaires orienté vers la formation intégrale et le bilinguisme, implanté notamment à Bibwa dans la Tshangu. Le programme comprend l’octroi de bourses scolaires aux enfants issus de familles vulnérables.</p><div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start"><span className="rounded-full bg-white/10 px-3 py-2 text-[10px] font-semibold">Bilinguisme</span><span className="rounded-full bg-white/10 px-3 py-2 text-[10px] font-semibold">Formation intégrale</span><span className="rounded-full bg-white/10 px-3 py-2 text-[10px] font-semibold">Bourses scolaires</span></div></div>
        </motion.article>
        <motion.article {...reveal} className="card group p-8 text-center transition hover:-translate-y-1 hover:shadow-soft lg:col-span-5 lg:text-left">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber"><HandHeart size={23}/></div><p className="eyebrow mt-8 !text-amber">Action sociale · BCP</p><h3 className="display mt-2 text-2xl font-extrabold text-navy">Break the Chain of Poverty</h3><p className="mt-4 text-sm leading-7 text-slate-600">Association et Orphelinat BCP engagés dans l’accompagnement social et l’autonomisation des orphelins, des veuves, des jeunes et des ménages défavorisés.</p><div className="mt-7 flex items-center justify-center gap-2 text-xs font-bold text-navy"><Users size={16} className="text-amber"/> Orphelinat BCP</div>
        </motion.article>
        <motion.article {...reveal} className="card group flex flex-col justify-between p-8 text-center transition hover:-translate-y-1 hover:shadow-soft lg:col-span-12 lg:flex-row lg:items-center lg:gap-10">
          <div className="mx-auto max-w-2xl md:mx-0"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-electric"><BriefcaseBusiness size={22}/></div><p className="eyebrow mt-7">Entrepreneuriat · Jeunesse</p><h3 className="display mt-2 text-2xl font-extrabold text-navy">DRCEO & Real Estate Solution</h3><p className="mt-3 text-sm leading-7 text-slate-600">À travers Democratic Republic of Congo Entreprise Opportunity (DRCEO) et Real Estate Solution (RES), il anime des conférences et programmes dédiés à l’insertion professionnelle et à la création d’entreprises par les jeunes.</p></div>
          <div className="mt-7 flex shrink-0 justify-center gap-3 lg:mt-0"><span className="rounded-2xl bg-paper px-5 py-4 text-xs font-extrabold text-navy">DRCEO</span><span className="rounded-2xl bg-paper px-5 py-4 text-xs font-extrabold text-navy">RES</span></div>
        </motion.article>
      </div>
    </div>
  </section>;
}

function Citizen() {
  const [commune,setCommune] = useState("Masina");
  const [category,setCategory] = useState("Voirie & Drainage");
  const [message,setMessage] = useState("");
  const [name,setName] = useState("");
  const [notice,setNotice] = useState("");
  const [error,setError] = useState("");
  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setNotice("");
    if(message.trim().length<20){setError("Veuillez décrire votre préoccupation en 20 caractères au minimum.");return;}
    setNotice("Votre message a été validé dans cette démonstration. Aucun envoi n’a été effectué : le canal officiel de réception reste à configurer.");
    setMessage("");
  }
  return <section id="citoyen" className="section-pad">
    <div className="container-shell">
      <SectionHeading kicker="Espace citoyen · Tshangu" title="Votre préoccupation mérite d’être entendue." body="Ce guichet permet de préparer une doléance locale. Les coordonnées officielles et le système sécurisé de transmission devront être renseignés avant la mise en production."/>
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div {...reveal} className="rounded-[26px] bg-white p-6 text-center shadow-soft md:p-9 md:text-left lg:col-span-7">
          <div className="mb-7 flex items-center justify-center gap-3 md:justify-start"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-electric"><FileText size={19}/></div><div><h3 className="display text-xl font-extrabold text-navy">Soumettre une doléance</h3><p className="mt-1 text-[10px] text-slate-400">Les champs marqués * sont obligatoires</p></div></div>
          <form onSubmit={submit} className="space-y-5">
            <div><label className="mb-2 block text-xs font-bold text-slate-700">Nom et prénom (facultatif)</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="Votre nom" className="w-full rounded-xl border border-slate-200 bg-paper px-4 py-3 text-sm"/></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="mb-2 block text-xs font-bold text-slate-700">Commune *</label><select value={commune} onChange={e=>setCommune(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-paper px-4 py-3 text-sm"><option>Masina</option><option>Kimbanseke</option><option>Ndjili</option><option>Nsele</option><option>Maluku</option></select></div>
              <div><label className="mb-2 block text-xs font-bold text-slate-700">Catégorie *</label><select value={category} onChange={e=>setCategory(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-paper px-4 py-3 text-sm"><option>Voirie & Drainage</option><option>Éducation</option><option>Sécurité</option><option>Social</option><option>Autre</option></select></div>
            </div>
            <div><label className="mb-2 block text-xs font-bold text-slate-700">Votre message *</label><textarea value={message} onChange={e=>setMessage(e.target.value)} rows={5} placeholder="Décrivez le problème, sa localisation et ses conséquences..." className="w-full resize-y rounded-xl border border-slate-200 bg-paper px-4 py-3 text-sm leading-6"/></div>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs font-semibold text-red-700">{error}</p>}
            {notice && <p role="status" className="flex justify-center gap-2 rounded-xl bg-amber-50 md:justify-start p-3 text-xs leading-5 text-amber-900"><CheckCircle2 size={17} className="mt-0.5 shrink-0"/>{notice}</p>}
            <button type="submit" className="btn-primary mx-auto w-full justify-center sm:mx-0 sm:w-auto">Valider ma doléance <ArrowRight size={15}/></button>
            <p className="text-[10px] leading-5 text-slate-400">Ne transmettez pas de données personnelles sensibles ou de documents confidentiels dans ce formulaire de démonstration.</p>
          </form>
        </motion.div>
        <motion.aside {...reveal} className="flex flex-col gap-4 lg:col-span-5">
          <div className="rounded-[26px] bg-navy p-7 text-center text-white md:p-8 md:text-left"><p className="eyebrow !text-blue-300">Permanence parlementaire</p><h3 className="display mt-3 text-2xl font-extrabold">Restons en contact.</h3><p className="mt-3 text-xs leading-6 text-slate-300">Les coordonnées ci-dessous sont à compléter avec les canaux officiels validés.</p>
            <div className="mt-8 space-y-5">
              <div className="flex justify-center gap-3 text-left md:justify-start"><MapPin size={17} className="mt-0.5 text-blue-300"/><div><p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Adresse</p><p className="mt-1 text-xs leading-5 text-white">[À COMPLÉTER : Adresse physique de la permanence parlementaire]</p></div></div>
              <div className="flex justify-center gap-3 text-left md:justify-start"><Mail size={17} className="mt-0.5 text-blue-300"/><div><p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Email</p><p className="mt-1 text-xs text-white">[À COMPLÉTER : Email officiel]</p></div></div>
              <div className="flex justify-center gap-3 text-left md:justify-start"><Phone size={17} className="mt-0.5 text-blue-300"/><div><p className="text-[10px] font-bold uppercase tracking-wider text-blue-200">Téléphone</p><p className="mt-1 text-xs text-white">[À COMPLÉTER : Téléphone]</p></div></div>
            </div>
          </div>
          <div className="card p-7 text-center md:text-left"><div className="flex items-center justify-center gap-3 md:justify-start"><ShieldCheck size={20} className="text-electric"/><h4 className="display font-extrabold text-navy">Confidentialité</h4></div><p className="mt-3 text-xs leading-6 text-slate-500">Avant l’ouverture du guichet, une politique de confidentialité devra préciser le responsable du traitement, la finalité, la durée de conservation, les destinataires et les modalités d’exercice des droits des citoyens.</p></div>
        </motion.aside>
      </div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="bg-[#071321] pb-8 pt-14 text-center text-white md:text-left">
    <div className="container-shell">
      <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
        <div className="md:col-span-5"><a href="#accueil" className="display text-lg font-extrabold tracking-tight">HERMÈS ITINA MAYAMBA</a><p className="mt-2 text-[10px] font-semibold uppercase tracking-[.14em] text-blue-300">Député national · Circonscription de la Tshangu</p><p className="mt-5 max-w-sm text-xs leading-6 text-slate-400">Assemblée nationale · République démocratique du Congo<br/>Législature 2024–2028</p></div>
        <div className="md:col-span-3"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-blue-300">Navigation</p><div className="mt-4 grid gap-3 text-xs text-slate-300"><a href="#apropos" className="hover:text-white">À propos</a><a href="#parlement" className="hover:text-white">Action parlementaire</a><a href="#engagements" className="hover:text-white">Engagements</a><a href="#citoyen" className="hover:text-white">Espace citoyen</a></div></div>
        <div className="md:col-span-4"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-blue-300">Réseaux & informations</p><div className="mt-4 grid gap-3 text-xs text-slate-300"><span>[À COMPLÉTER : Page Facebook officielle]</span><span>[À COMPLÉTER : Compte X officiel]</span><span>[À COMPLÉTER : Compte Instagram officiel]</span><span>[À COMPLÉTER : Mentions légales et éditeur du site]</span></div></div>
      </div>
      <div className="flex flex-col items-center justify-between gap-3 pt-6 text-center text-[10px] text-slate-500 sm:flex-row md:items-start md:text-left"><span>© {new Date().getFullYear()} Hermès Itina Mayamba. Tous droits réservés.</span><span>Les doléances ne sont pas transmises tant que le canal sécurisé officiel n’est pas configuré.</span></div>
    </div>
  </footer>;
}

export default function Site() {
  const reduce = useReducedMotion();
  return <><Header/><main><Hero/><About/><Parliament/><Engagements/><Citizen/></main><Footer/><a href="#accueil" aria-label="Retour en haut" className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-electric text-white shadow-lg transition hover:-translate-y-1"><ChevronRight size={18} className="-rotate-90"/></a></>;
}
