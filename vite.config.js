import { useState, useRef, useEffect } from "react";

const OLYMPIKUS_LOGO = "https://images.seeklogo.com/logo-png/10/2/olympikus-logo-png_seeklogo-102929.png";

// ─── CATÁLOGO 1S26 ────────────────────────────────────────────────────────────
const CATALOG = [
  { id:"c1", category:"Corrida", model:"SWIFT 5", ref:"43559375", price:299.99, colors:["Preto","Ameixa","Cereja","Arenito/Preto","Lunar"] },
  { id:"c2", category:"Corrida", model:"ADRENA 2", ref:"43344456", price:329.99, colors:["Preto","Elderberry","Pewter","Arenito","Cristal"] },
  { id:"c3", category:"Corrida", model:"CHALLENGER 6", ref:"43341472", price:329.99, colors:["Preto/Grafite","Royal/Marinho","Pêssego Claro/Duna","Algodão/Chumbo","Arenito/Marfim","Preto/Preto"] },
  { id:"c4", category:"Corrida", model:"VOA 3", ref:"43263432", price:379.99, colors:["Preto/Chumbo","Arenito","Royal","Lunar","Chumbo/Preto","Preto/Preto","Algodão"] },
  { id:"w1", category:"Caminhada", model:"ATMOS", ref:"43286101", price:189.99, colors:["Musgo","Arenito/Pêssego","Preto"] },
  { id:"w2", category:"Caminhada", model:"CITRUS 2", ref:"43759258", price:189.99, colors:["Marinho/Marítimo","Preto/Bronze","Chumbo/Vanilla","Arenito"] },
  { id:"w3", category:"Caminhada", model:"VENUS 3", ref:"43547338", price:199.99, colors:["Marfim","Chumbo","Marinho/Rosa"] },
  { id:"w4", category:"Caminhada", model:"130G ULTRA LEVE", ref:"43336749", price:229.99, colors:["Musgo","Preto/Rosecopper","Marítimo","Preto"] },
  { id:"w5", category:"Caminhada", model:"ACQUA", ref:"43299316", price:229.99, colors:["Arenito","Preto","Chumbo/Organza","Marinho/Cristal"] },
  { id:"w6", category:"Caminhada", model:"APOLIS", ref:"43616206", price:229.99, colors:["Brisa/Marítimo","Chumbo/Hibisco","Marinho/Piscina","Musgo/Vanilla"] },
  { id:"w7", category:"Caminhada", model:"DAY", ref:"43927547", price:249.99, colors:["Chumbo","Preto","Stone/Amarilis"] },
  { id:"w8", category:"Caminhada", model:"PROOF 3", ref:"43320114", price:229.99, colors:["Marinho/Petróleo","Preto/Chumbo","Petróleo/Marinho","Preto/Militar"] },
  { id:"w9", category:"Caminhada", model:"ELEVADO", ref:"43353470", price:279.99, colors:["Preto/Preto","Arenito/Marinho","Preto","Rosa Antigo/Algodão","Algodão/Cinza Escuro"] },
  { id:"w10", category:"Caminhada", model:"BEATS", ref:"43701259", price:299.99, colors:["Preto","Marinho/Preto","Arenito/Chumbo","Militar/Preto"] },
  { id:"w11", category:"Caminhada", model:"DYNAMIC", ref:"43298343", price:299.99, colors:["Marinho/Dourado","Preto/Laranja","Preto"] },
  { id:"w12", category:"Caminhada", model:"MARTE", ref:"43395156", price:199.99, colors:["Preto/Dourado","Preto","Petróleo","Militar","Arenito"] },
  { id:"w13", category:"Caminhada", model:"INDEX 4", ref:"43376462", price:199.99, colors:["Preto/Preto","Marítimo/Marinho","Verde Militar","Arenito/Marfim","Marinho/Vermelho"] },
  { id:"w14", category:"Caminhada", model:"SAGAZ", ref:"43588382", price:229.99, colors:["Pewter/Preto","Militar/Verde Musgo","Marinho/Stone","Cinza Escuro/Preto"] },
  { id:"w15", category:"Caminhada", model:"COSMO", ref:"43554334", price:229.99, colors:["Preto","Preto/Preto","Verde Militar"] },
  { id:"w16", category:"Caminhada", model:"VOLCAN 2", ref:"43538342", price:249.99, colors:["Preto/Dourado","Preto/Preto","Marinho/Lunar"] },
  { id:"w17", category:"Caminhada", model:"SOMA 2", ref:"43407464", price:249.99, colors:["Preto/Preto","Grafite/Green","Algodão/Bege","Arenito/Marinho","Arenito/Cinza Escuro"] },
  { id:"w18", category:"Caminhada", model:"ÁPICE", ref:"43354465", price:259.99, colors:["Preto/Preto","Verde Escuro","Preto","Marinho"] },
  { id:"w19", category:"Caminhada", model:"PASSO", ref:"43242437", price:279.99, colors:["Preto/Preto","Chumbo/Preto","Cinza/Steel","Arenito/Marfim","Elderberry/Ameixa","Algodão/Dusty"] },
  { id:"w20", category:"Caminhada", model:"RUSH", ref:"43667419", price:299.99, colors:["Preto","Militar/Preto","Arenito","Pewter","Algodão/Pêssego Claro"] },
  { id:"wi1", category:"Infantil", model:"MARTE INFANTIL", ref:"43649393", price:189.99, colors:["Preto","Petróleo","Militar"] },
  { id:"wi2", category:"Infantil", model:"STREAM", ref:"43772253", price:199.99, colors:["Militar/Preto","Verde Jade/Lilás","Preto","Marinho/Rosa","Preto/Vermelho"] },
  { id:"wi3", category:"Infantil", model:"PROOF 3 INFANTIL", ref:"43213474", price:229.99, colors:["Marinho/Petróleo","Preto/Chumbo","Petróleo/Marinho","Preto/Militar"] },
  { id:"wi4", category:"Infantil", model:"ACQUA INFANTIL", ref:"43306412", price:229.99, colors:["Preto","Arenito","Chumbo/Organza","Marinho/Cristal"] },
  { id:"wi5", category:"Infantil", model:"PIXEL", ref:"43233414", price:249.99, colors:["Preto/Preto","Alfazema/Arenito","Marinho/Green","Olympian/Vermelho"] },
  { id:"k1", category:"Casual", model:"SAFIRA", ref:"43608374", price:199.99, colors:["Preto/Preto","Marinho","Musgo"] },
  { id:"k2", category:"Casual", model:"FLUTUA 2", ref:"43389459", price:199.99, colors:["Preto/Preto","Preto/Dusty","Chumbo/Hibisco","Musgo/Organza"] },
  { id:"k3", category:"Casual", model:"EASY 3", ref:"43609415", price:229.99, colors:["Mescla Preto/Preto","Mescla Stone","Mescla Vanguarda"] },
  { id:"k4", category:"Casual", model:"INTUIT", ref:"43418328", price:249.99, colors:["Preto/Preto","Preto","Arenito","Marítimo"] },
  { id:"k5", category:"Casual", model:"WELLNESS 2", ref:"43338186", price:249.99, colors:["Preto/Branco","Preto","Chumbo","Marinho"] },
  { id:"k6", category:"Casual", model:"CLIC", ref:"43303329", price:259.99, colors:["Preto/Preto","Marinho","Chumbo"] },
  { id:"k7", category:"Casual", model:"EROS 2", ref:"43409454", price:229.99, colors:["Branco","Preto/Preto","Preto","Lunar","Algodão","Arenito"] },
  { id:"k8", category:"Casual", model:"JOGGING 101 SE", ref:"43627383", price:249.99, colors:["Marfim/Arenito","Arenito","Verde Musgo/Militar","Lunar"] },
  { id:"k9", category:"Casual", model:"JOGGING 100", ref:"OBTN068", price:249.99, colors:["Preto","Branco"] },
  { id:"k10", category:"Casual", model:"EROS 2 INFANTIL", ref:"43406455", price:199.99, colors:["Branco","Preto/Preto","Preto","Lunar","Algodão","Arenito"] },
  { id:"s1", category:"Chinelos", model:"LIVRE", ref:"54110438", price:99.99, colors:["Preto","Verde Militar","Preto/Madeira","Arenito/Marrom","Azul Claro"] },
  { id:"s2", category:"Chinelos", model:"SERENO", ref:"54104269", price:129.99, colors:["Lime","Preto","Branco Floco","Militar","Organza"] },
  { id:"s3", category:"Chinelos", model:"MELBOURNE 2", ref:"54107376", price:149.99, colors:["Preto/Preto","Militar/Verde Musgo","Branco/Preto","Arenito","Preto/Branco"] },
  { id:"s4", category:"Chinelos", model:"PLENO", ref:"54113468", price:179.99, colors:["Preto/Preto","Chumbo/Preto","Petróleo/Green","Branco/Preto","Lime/Preto","Natural/Pêssego"] },
  { id:"s5", category:"Chinelos", model:"PÓS-CORRE", ref:"54111405", price:179.99, colors:["Preto/Preto","Branco Floco","Amarelo Limão","Arenito"] },
];

const CATEGORIES = ["Todos", ...Array.from(new Set(CATALOG.map(p => p.category)))];
const SIZES = Array.from({ length: 19 }, (_, i) => 28 + i);
const PAYMENT_TERMS = ["À vista (PIX)","7 dias","14 dias","21 dias","28 dias","30 dias","30/60 dias","30/60/90 dias","30/60/90/120 dias"];
const STORAGE_KEY = "olk_orders_v1";

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const genNum = () => "OLK-" + new Date().toISOString().slice(0,10).replace(/-/g,"") + "-" + String(Math.floor(Math.random()*9000)+1000);
const today = () => new Date().toISOString().slice(0,10);
const fmt = n => Number(n||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const fmtDate = s => s ? s.split("-").reverse().join("/") : "—";
const emptyItem = () => ({ id:Math.random().toString(36).slice(2), model:"", ref:"", color:"", price:"", discount:"", sizes:Object.fromEntries(SIZES.map(s=>[s,""])), photoURL:null, analyzing:false });
const emptyOrder = () => ({ number:genNum(), date:today(), billingDate:"", paymentTerm:"", seller:"", storeName:"", storeCNPJ:"", buyerName:"", items:[emptyItem()], globalDiscount:"", notes:"" });

function calcItem(it) {
  const pairs = SIZES.reduce((s,sz)=>s+(parseInt(it.sizes[sz])||0),0);
  const price=parseFloat(it.price)||0, disc=parseFloat(it.discount)||0;
  const sub=pairs*price, discAmt=sub*(disc/100);
  return { totalPairs:pairs, subtotal:sub, discAmt, total:sub-discAmt };
}
function calcOrder(order) {
  const items = order.items.map(it=>({...it,...calcItem(it)}));
  const raw=items.reduce((s,it)=>s+it.subtotal,0);
  const idiscs=items.reduce((s,it)=>s+it.discAmt,0);
  const gd=parseFloat(order.globalDiscount)||0, after=raw-idiscs, gdAmt=after*(gd/100);
  return { items, rawTotal:raw, itemDiscounts:idiscs, gDisc:gd, globalDiscAmt:gdAmt, grandTotal:after-gdAmt, totalPairs:items.reduce((s,it)=>s+it.totalPairs,0) };
}

// ─── STORAGE (localStorage para produção) ────────────────────────────────────
function loadOrders() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveOrders(orders) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(orders)); } catch {}
}

// ─── ANALYZE via backend API ─────────────────────────────────────────────────
async function analyzeImage(imageData) {
  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      imageData,
      catalogModels: CATALOG.map(p => p.model).join(", ")
    })
  });
  return res.json();
}

// ─── CSV EXPORT ───────────────────────────────────────────────────────────────
function exportToCSV(orders) {
  const rows = [["Nº Pedido","Data","Fat. Desejado","Pgto","Loja","CNPJ","Comprador","Vendedor","Modelo","Referência","Cor","Preço Unit.","Desc Item (%)","Total Pares","Subtotal","Desc Item (R$)","Total Item","Desc Geral (%)","Total Pedido","Grade","Observações"]];
  orders.forEach(order => {
    const calc = calcOrder(order);
    calc.items.forEach(it => {
      const grade = SIZES.filter(s=>parseInt(it.sizes[s])>0).map(s=>`${s}x${it.sizes[s]}`).join(" | ");
      rows.push([order.number, fmtDate(order.date), fmtDate(order.billingDate)||"", order.paymentTerm, order.storeName, order.storeCNPJ, order.buyerName, order.seller, it.model, it.ref, it.color,
        (parseFloat(it.price)||0).toFixed(2).replace(".",","), (parseFloat(it.discount)||0).toFixed(1).replace(".",","),
        it.totalPairs, it.subtotal.toFixed(2).replace(".",","), it.discAmt.toFixed(2).replace(".",","), it.total.toFixed(2).replace(".",","),
        (parseFloat(order.globalDiscount)||0).toFixed(1).replace(".",","), calc.grandTotal.toFixed(2).replace(".",","), grade, order.notes||""
      ]);
    });
  });
  const csv = rows.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(";")).join("\n");
  const blob = new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href=url; a.download=`Olympikus_Pedidos_1S26_${new Date().toISOString().slice(0,10)}.csv`;
  a.click(); URL.revokeObjectURL(url);
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const S = {
  inp: { width:"100%", boxSizing:"border-box", background:"#fff", border:"1px solid #d0dbe8", borderRadius:7, padding:"9px 11px", color:"#1a1a2e", fontSize:13, fontFamily:"inherit", outline:"none" },
  lbl: { display:"block", fontSize:10, fontWeight:800, letterSpacing:1.2, textTransform:"uppercase", color:"#7a8fa6", marginBottom:5 },
  card: { background:"#fff", borderRadius:12, border:"1px solid #d0dbe8", padding:"16px 18px", marginBottom:14, boxShadow:"0 1px 6px #005b9a08" },
  sec: { fontSize:10, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", color:"#005b9a", marginBottom:14 },
  btn: (bg,color="#fff",border="none",pad="11px 18px") => ({ padding:pad, borderRadius:8, background:bg, color, border, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }),
};

function Inp({ label, value, onChange, placeholder, type="text" }) {
  return <div style={{marginBottom:14}}>
    <label style={S.lbl}>{label}</label>
    <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder} style={S.inp}
      onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"} />
  </div>;
}

function ProductPicker({ item, onSelect }) {
  const [open,setOpen]=useState(false), [q,setQ]=useState(""), [cat,setCat]=useState("Todos");
  const filtered = CATALOG.filter(p=>(cat==="Todos"||p.category===cat)&&(!q||p.model.toLowerCase().includes(q.toLowerCase())||p.ref.includes(q)));
  return <div style={{position:"relative",marginBottom:14}}>
    <label style={S.lbl}>Modelo — Coleção 1S26</label>
    <button type="button" onClick={()=>setOpen(o=>!o)} style={{...S.inp,cursor:"pointer",display:"flex",alignItems:"center",gap:8,textAlign:"left"}}>
      {item.model
        ? <><span style={{fontSize:13,fontWeight:700,flex:1}}>{item.model}</span><span style={{fontSize:11,color:"#7a8fa6"}}>{item.ref}</span><span style={{fontSize:12,fontWeight:800,color:"#005b9a"}}>{fmt(item.price)}</span></>
        : <span style={{color:"#bcc8d8"}}>Selecione o modelo…</span>}
      <span style={{fontSize:10,color:"#aab"}}>▾</span>
    </button>
    {open && <div style={{position:"absolute",zIndex:400,top:"calc(100% + 4px)",left:0,right:0,background:"#fff",border:"1px solid #d0dbe8",borderRadius:10,boxShadow:"0 8px 28px #0003",overflow:"hidden"}}>
      <div style={{padding:"8px 10px",borderBottom:"1px solid #eef2f8"}}>
        <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar modelo ou ref…"
          style={{...S.inp,padding:"7px 10px",fontSize:12}}
          onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"} />
      </div>
      <div style={{display:"flex",gap:4,padding:"6px 10px",borderBottom:"1px solid #eef2f8",overflowX:"auto"}}>
        {CATEGORIES.map(c=><button key={c} type="button" onClick={()=>setCat(c)} style={{padding:"3px 10px",borderRadius:20,border:"none",cursor:"pointer",fontSize:11,fontWeight:700,whiteSpace:"nowrap",background:cat===c?"#005b9a":"#f0f4f8",color:cat===c?"#fff":"#7a8fa6",fontFamily:"inherit"}}>{c}</button>)}
      </div>
      <div style={{maxHeight:240,overflowY:"auto"}}>
        {filtered.length===0
          ? <div style={{padding:"14px",fontSize:12,color:"#aaa",textAlign:"center"}}>Nenhum produto encontrado</div>
          : filtered.map(p=><button key={p.id} type="button" onClick={()=>{onSelect(p);setOpen(false);setQ("");}} style={{width:"100%",padding:"10px 14px",background:"none",border:"none",borderBottom:"1px solid #f0f4f8",cursor:"pointer",textAlign:"left",fontFamily:"inherit",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div><div style={{fontSize:13,fontWeight:700,color:"#1a1a2e"}}>{p.model}</div><div style={{fontSize:11,color:"#7a8fa6"}}>Ref: {p.ref} · {p.category} · {p.colors.length} cor(es)</div></div>
              <span style={{fontSize:13,fontWeight:800,color:"#005b9a",whiteSpace:"nowrap",marginLeft:8}}>{fmt(p.price)}</span>
            </button>)}
      </div>
    </div>}
  </div>;
}

function ColorPicker({ value, onChange, colors }) {
  const [open,setOpen]=useState(false);
  return <div style={{position:"relative",marginBottom:14}}>
    <label style={S.lbl}>Cor</label>
    <button type="button" onClick={()=>setOpen(o=>!o)} style={{...S.inp,cursor:"pointer",display:"flex",alignItems:"center",gap:8,textAlign:"left"}}>
      {value?<span style={{fontSize:13}}>{value}</span>:<span style={{color:"#bcc8d8"}}>Selecione a cor…</span>}
      <span style={{marginLeft:"auto",fontSize:10,color:"#aab"}}>▾</span>
    </button>
    {open && <div style={{position:"absolute",zIndex:300,top:"calc(100% + 4px)",left:0,right:0,background:"#fff",border:"1px solid #d0dbe8",borderRadius:10,padding:10,display:"flex",flexWrap:"wrap",gap:5,boxShadow:"0 8px 24px #0003",maxHeight:180,overflowY:"auto"}}>
      {(colors||[]).map(c=><button key={c} type="button" onClick={()=>{onChange(c);setOpen(false);}} style={{padding:"5px 11px",border:value===c?"2px solid #005b9a":"1px solid #d0dbe8",borderRadius:20,background:value===c?"#e8f2ff":"#f8fafc",cursor:"pointer",fontSize:12,fontWeight:value===c?700:400,color:"#1a1a2e",fontFamily:"inherit"}}>{c}</button>)}
    </div>}
  </div>;
}

function SizeGrid({ sizes, onChange }) {
  const total = SIZES.reduce((s,sz)=>s+(parseInt(sizes[sz])||0),0);
  function fillAll(qty){ SIZES.forEach(sz=>onChange(sz,qty>0?String(qty):"")); }
  return <div style={{marginBottom:14}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
      <label style={{...S.lbl,marginBottom:0}}>Grade (28–46)</label>
      <div style={{display:"flex",alignItems:"center",gap:5}}>
        <button type="button" onClick={()=>fillAll(0)} style={{fontSize:10,padding:"2px 7px",borderRadius:4,border:"1px solid #d0dbe8",background:"#f8fafc",cursor:"pointer",color:"#7a8fa6",fontFamily:"inherit"}}>Limpar</button>
        {[1,2,3,6].map(n=><button key={n} type="button" onClick={()=>fillAll(n)} style={{fontSize:10,padding:"2px 7px",borderRadius:4,border:"1px solid #d0dbe8",background:"#f0f6ff",cursor:"pointer",color:"#005b9a",fontFamily:"inherit",fontWeight:700}}>{n}×</button>)}
        <span style={{fontSize:11,fontWeight:800,color:"#005b9a"}}>{total} par{total!==1?"es":""}</span>
      </div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(50px,1fr))",gap:4}}>
      {SIZES.map(sz=>{
        const val=sizes[sz]||"", active=parseInt(val)>0;
        return <div key={sz} style={{border:active?"1.5px solid #005b9a":"1px solid #d0dbe8",borderRadius:7,background:active?"#e8f2ff":"#f8fafc",padding:"4px 3px",textAlign:"center"}}>
          <div style={{fontSize:9,fontWeight:800,color:active?"#005b9a":"#bbc"}}>{sz}</div>
          <input type="number" min="0" max="999" value={val} onChange={e=>onChange(sz,e.target.value)} placeholder="0"
            style={{width:"100%",border:"none",background:"transparent",textAlign:"center",fontSize:13,fontWeight:700,color:active?"#1a1a2e":"#bbc",outline:"none",fontFamily:"inherit"}} />
        </div>;
      })}
    </div>
  </div>;
}

function ItemCard({ item, idx, onChange, onRemove, onPhoto, canRemove }) {
  const { totalPairs, subtotal, discAmt, total } = calcItem(item);
  const fileRef=useRef(), camRef=useRef();
  const prod = CATALOG.find(p=>p.model===item.model);

  function handleSelect(p) {
    onChange("model",p.model); onChange("ref",p.ref);
    onChange("price",String(p.price)); onChange("color","");
  }

  return <div style={{...S.card,borderLeft:"4px solid #005b9a",padding:"14px 16px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <span style={{background:"#005b9a",color:"#fff",borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800}}>#{idx+1}</span>
        <span style={{fontSize:12,color:"#7a8fa6",fontWeight:600}}>{item.model||"Novo produto"}</span>
      </div>
      <div style={{display:"flex",gap:5}}>
        <button type="button" onClick={()=>camRef.current.click()} style={{padding:"5px 8px",borderRadius:6,background:"#f0f6ff",border:"1px solid #d0dbe8",cursor:"pointer",fontSize:14}} title="Tirar foto">📷</button>
        <button type="button" onClick={()=>fileRef.current.click()} style={{padding:"5px 8px",borderRadius:6,background:"#f0f6ff",border:"1px solid #d0dbe8",cursor:"pointer",fontSize:14}} title="Galeria">🖼</button>
        {canRemove&&<button type="button" onClick={onRemove} style={{padding:"5px 8px",borderRadius:6,background:"#fff0f0",border:"1px solid #fcc",cursor:"pointer",fontSize:13,color:"#c0392b"}}>✕</button>}
      </div>
    </div>
    {/* Camera: capture="environment" abre câmera traseira no celular */}
    <input ref={camRef} type="file" accept="image/*" capture="environment" style={{display:"none"}} onChange={e=>{if(e.target.files[0])onPhoto(e.target.files[0]);}} />
    <input ref={fileRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{if(e.target.files[0])onPhoto(e.target.files[0]);}} />
    {item.photoURL && <div style={{position:"relative",marginBottom:12,borderRadius:8,overflow:"hidden",maxHeight:120}}>
      <img src={item.photoURL} alt="produto" style={{width:"100%",height:120,objectFit:"cover"}}/>
      {item.analyzing&&<div style={{position:"absolute",inset:0,background:"#005b9acc",display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
        <span style={{fontSize:20,animation:"spin 1s linear infinite",display:"inline-block"}}>🔍</span>
        <span style={{color:"#fff",fontSize:12,fontWeight:700}}>Identificando…</span>
      </div>}
    </div>}
    <ProductPicker item={item} onSelect={handleSelect} />
    <div style={{display:"flex",gap:8}}>
      <div style={{flex:1,marginBottom:14}}><label style={S.lbl}>Referência</label>
        <input value={item.ref} onChange={e=>onChange("ref",e.target.value)} placeholder="—" style={S.inp}
          onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
      <div style={{flex:1,marginBottom:14}}><label style={S.lbl}>Preço unit. (R$)</label>
        <input type="number" min="0" step="0.01" value={item.price} onChange={e=>onChange("price",e.target.value)} placeholder="0,00" style={S.inp}
          onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
    </div>
    <ColorPicker value={item.color} onChange={v=>onChange("color",v)} colors={prod?.colors||[]} />
    <div style={{marginBottom:14}}><label style={S.lbl}>Desconto item (%)</label>
      <input type="number" min="0" max="100" step="0.5" value={item.discount} onChange={e=>onChange("discount",e.target.value)} placeholder="0" style={{...S.inp,maxWidth:160}}
        onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
    <SizeGrid sizes={item.sizes} onChange={(sz,v)=>onChange("sizes_"+sz,v)} />
    {totalPairs>0&&<div style={{background:"#f0f6ff",border:"1px solid #d0dbe8",borderRadius:8,padding:"10px 14px",display:"flex",flexWrap:"wrap",gap:12,justifyContent:"space-between"}}>
      {[["PARES",totalPairs,null],["SUBTOTAL",fmt(subtotal),null],discAmt>0?["DESCONTO","- "+fmt(discAmt),"#c0392b"]:null,["TOTAL",fmt(total),"#005b9a"]].filter(Boolean).map(([l,v,c])=>(
        <div key={l} style={{textAlign:"center"}}>
          <div style={{fontSize:9,fontWeight:800,letterSpacing:1,color:"#7a8fa6",textTransform:"uppercase"}}>{l}</div>
          <div style={{fontSize:15,fontWeight:800,color:c||"#1a1a2e",marginTop:2}}>{v}</div>
        </div>
      ))}
    </div>}
  </div>;
}

function openPrint(order, calc) {
  const rows=calc.items.map((it,i)=>{
    const grade=SIZES.filter(s=>parseInt(it.sizes[s])>0).map(s=>`<span style="display:inline-block;margin:2px;background:#eef2f8;border-radius:4px;padding:1px 6px;font-size:10px"><b>${s}</b>×${it.sizes[s]}</span>`).join("");
    return `<tr><td>${i+1}</td><td><strong>${it.model||"—"}</strong> <span style="color:#999;font-size:11px">${it.ref||""}</span><div style="margin-top:3px">${grade}</div></td><td>${it.color||"—"}</td><td style="text-align:center">${fmt(it.price)}</td><td style="text-align:center;color:#c0392b">${it.discount?it.discount+"%":"—"}</td><td style="text-align:center;font-weight:700">${it.totalPairs}</td><td style="text-align:right;font-weight:800;color:#005b9a">${fmt(it.total)}</td></tr>`;
  }).join("");
  const html=`<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"/><title>${order.number}</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',Arial,sans-serif;padding:28px 32px;color:#1a1a1a;font-size:13px}.hdr{display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:3px solid #005b9a;margin-bottom:18px}.hdr img{height:38px;object-fit:contain}.badge{background:#005b9a;color:#fff;border-radius:6px;padding:4px 12px;font-size:12px;font-weight:800;font-family:monospace}.lbl{font-size:9px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#999;display:block;margin-bottom:2px}.sec{font-size:9px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#005b9a;margin:16px 0 7px}.igrid{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;background:#f5f8ff;border:1px solid #dde8f5;border-radius:8px;padding:12px 16px}table{width:100%;border-collapse:collapse}th{background:#005b9a;color:#fff;padding:8px 10px;font-size:10px;letter-spacing:.8px;text-transform:uppercase;font-weight:700;text-align:left}th:nth-child(n+4){text-align:center}th:last-child{text-align:right}td{padding:9px 10px;border-bottom:1px solid #eef2f8;vertical-align:top}tr:nth-child(even) td{background:#fafcff}.tbox{display:flex;justify-content:flex-end;margin-top:14px}.tinner{background:#f5f8ff;border:1px solid #dde8f5;border-radius:10px;padding:12px 20px;min-width:250px}.tr{display:flex;justify-content:space-between;padding:3px 0;font-size:13px}.grand{border-top:2px solid #005b9a;margin-top:8px;padding-top:9px}.grand span:last-child{font-size:18px;font-weight:900;color:#005b9a}.footer{margin-top:24px;border-top:1px solid #dde;padding-top:10px;display:flex;justify-content:space-between;font-size:10px;color:#aaa;align-items:center}.footer img{height:16px;opacity:.35}@media print{button{display:none!important}}</style></head><body><div class="hdr"><div><img src="${OLYMPIKUS_LOGO}" alt="Olympikus"/><div style="font-size:11px;color:#999;margin-top:4px">Coleção 1S26 · Pedido B2B</div></div><div style="text-align:right"><div class="badge">${order.number}</div><div style="display:flex;gap:20px;justify-content:flex-end;margin-top:8px"><div><span class="lbl">Data</span><strong>${fmtDate(order.date)}</strong></div><div><span class="lbl">Fat.</span><strong>${fmtDate(order.billingDate)||"—"}</strong></div><div><span class="lbl">Pgto</span><strong>${order.paymentTerm||"—"}</strong></div></div></div></div><div class="sec">Dados do Pedido</div><div class="igrid"><div style="grid-column:1/3"><span class="lbl">Razão Social</span><strong style="font-size:15px">${order.storeName||"—"}</strong></div><div><span class="lbl">CNPJ</span><strong>${order.storeCNPJ||"—"}</strong></div><div><span class="lbl">Comprador</span><strong>${order.buyerName||"—"}</strong></div><div style="grid-column:2/4"><span class="lbl">Vendedor</span><strong>${order.seller||"—"}</strong></div></div><div class="sec">Produtos · Coleção 1S26</div><table><thead><tr><th>#</th><th>Produto / Grade</th><th>Cor</th><th>Preço</th><th>Desc.</th><th>Pares</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table><div class="tbox"><div class="tinner"><div class="tr"><span style="color:#888">Total pares</span><span><strong>${calc.totalPairs}</strong></span></div><div class="tr"><span style="color:#888">Subtotal</span><span>${fmt(calc.rawTotal)}</span></div>${calc.itemDiscounts>0?`<div class="tr"><span style="color:#888">Desc. itens</span><span style="color:#c0392b">- ${fmt(calc.itemDiscounts)}</span></div>`:""}${calc.gDisc>0?`<div class="tr"><span style="color:#888">Desc. geral (${calc.gDisc}%)</span><span style="color:#c0392b">- ${fmt(calc.globalDiscAmt)}</span></div>`:""}<div class="tr grand"><span>TOTAL DO PEDIDO</span><span>${fmt(calc.grandTotal)}</span></div></div></div>${order.notes?`<div class="sec">Observações</div><div style="background:#f5f8ff;border:1px solid #dde8f5;border-radius:8px;padding:12px 16px;color:#555">${order.notes}</div>`:""}<div class="footer"><span>Gerado em ${new Date().toLocaleString("pt-BR")} · ${order.number}</span><img src="${OLYMPIKUS_LOGO}" alt="Olympikus"/></div><script>window.onload=()=>window.print()</script></body></html>`;
  window.open(URL.createObjectURL(new Blob([html],{type:"text/html"})),"_blank");
}

function buildWA(order,calc){
  let t=`👟 *OLYMPIKUS 1S26 — ${order.number}*\n📅 ${fmtDate(order.date)} | Fat: ${fmtDate(order.billingDate)||"—"} | Pgto: ${order.paymentTerm||"—"}\n🏪 *${order.storeName}* | ${order.storeCNPJ}\n👤 ${order.buyerName} | Vendedor: ${order.seller}\n\n📦 *PRODUTOS:*`;
  calc.items.forEach((it,i)=>{ t+=`\n\n*${i+1}. ${it.model||"Produto"}* (${it.ref||"—"}) — ${it.color||"—"}\nPreço: ${fmt(it.price)} | Pares: ${it.totalPairs}${it.discount?` | Desc: ${it.discount}%`:""}`; const g=SIZES.filter(s=>parseInt(it.sizes[s])>0).map(s=>`${s}×${it.sizes[s]}`).join(" "); if(g) t+=`\nGrade: ${g}`; t+=`\nTotal: ${fmt(it.total)}`; });
  t+=`\n\n📊 *Pares: ${calc.totalPairs}* | *TOTAL: ${fmt(calc.grandTotal)}*`;
  if(order.notes) t+=`\n📝 ${order.notes}`;
  return t;
}

// ─── HISTORY ─────────────────────────────────────────────────────────────────
function HistoryScreen({ onBack, onNewOrder }) {
  const [orders,setOrders]=useState([]);
  const [selected,setSelected]=useState(null);
  const [deleting,setDeleting]=useState(null);
  const [exportMsg,setExportMsg]=useState("");

  useEffect(()=>{ setOrders(loadOrders()); },[]);

  function handleDelete(num) {
    const updated=orders.filter(o=>o.number!==num);
    saveOrders(updated); setOrders(updated); setDeleting(null);
  }

  function handleExport() {
    if(!orders.length) return;
    exportToCSV(orders);
    setExportMsg("✅ Baixado!"); setTimeout(()=>setExportMsg(""),3000);
  }

  const totalVal=orders.reduce((s,o)=>s+calcOrder(o).grandTotal,0);
  const totalPrs=orders.reduce((s,o)=>s+calcOrder(o).totalPairs,0);

  return <div style={{minHeight:"100vh",background:"#f0f5fb",fontFamily:"'Segoe UI',Arial,sans-serif",padding:"24px 16px"}}>
    <div style={{maxWidth:520,margin:"0 auto"}}>
      <div style={{...S.card,display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <button onClick={onBack} style={{...S.btn("#f0f6ff","#005b9a","1px solid #d0dbe8","8px 12px"),fontSize:16}}>←</button>
          <div><img src={OLYMPIKUS_LOGO} alt="Olympikus" style={{height:22,objectFit:"contain",display:"block"}} onError={e=>e.target.style.display="none"}/><div style={{fontSize:10,color:"#7a8fa6",fontWeight:700,marginTop:2}}>HISTÓRICO DE PEDIDOS</div></div>
        </div>
        <button onClick={onNewOrder} style={{...S.btn("#005b9a"),fontSize:12,padding:"8px 12px"}}>+ Novo</button>
      </div>
      {orders.length>0&&<><div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
        {[["Pedidos",orders.length,"📋"],["Pares",totalPrs,"👟"],["Total",fmt(totalVal),"💰"]].map(([l,v,e])=>(
          <div key={l} style={{...S.card,textAlign:"center",marginBottom:0,padding:"12px 8px"}}>
            <div style={{fontSize:18}}>{e}</div><div style={{fontSize:16,fontWeight:900,color:"#005b9a",marginTop:4}}>{v}</div>
            <div style={{fontSize:10,color:"#7a8fa6",fontWeight:700,letterSpacing:.5,textTransform:"uppercase",marginTop:2}}>{l}</div>
          </div>
        ))}
      </div>
      <button onClick={handleExport} style={{...S.btn("#22c55e"),width:"100%",marginBottom:14,padding:"13px",fontSize:14,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
        <span style={{fontSize:18}}>📊</span> {exportMsg||`Exportar ${orders.length} pedido(s) — Excel/CSV`}
      </button></>}
      {orders.length===0
        ? <div style={{textAlign:"center",padding:"40px 20px"}}>
            <div style={{fontSize:40,marginBottom:12}}>📋</div>
            <div style={{fontSize:15,fontWeight:700,color:"#2a2a3e",marginBottom:6}}>Nenhum pedido ainda</div>
            <div style={{fontSize:13,color:"#7a8fa6",marginBottom:20}}>Pedidos confirmados aparecem aqui</div>
            <button onClick={onNewOrder} style={{...S.btn("#005b9a"),padding:"12px 24px",fontSize:14}}>+ Criar pedido</button>
          </div>
        : [...orders].reverse().map(order=>{
            const calc=calcOrder(order); const isOpen=selected===order.number;
            return <div key={order.number} style={{...S.card,padding:"14px 16px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",cursor:"pointer"}} onClick={()=>setSelected(isOpen?null:order.number)}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                    <span style={{fontFamily:"monospace",fontSize:11,fontWeight:800,color:"#005b9a"}}>{order.number}</span>
                    <span style={{fontSize:10,background:"#f0f6ff",color:"#005b9a",padding:"1px 7px",borderRadius:10,fontWeight:700}}>{calc.items.length} item(ns)</span>
                  </div>
                  <div style={{fontSize:13,fontWeight:700}}>{order.storeName||"—"}</div>
                  <div style={{fontSize:11,color:"#7a8fa6",marginTop:2}}>{fmtDate(order.date)} · {order.seller} · {calc.totalPairs} pares</div>
                </div>
                <div style={{textAlign:"right",marginLeft:10}}>
                  <div style={{fontSize:15,fontWeight:900,color:"#005b9a"}}>{fmt(calc.grandTotal)}</div>
                  <div style={{fontSize:18,color:"#7a8fa6",marginTop:4}}>{isOpen?"▲":"▼"}</div>
                </div>
              </div>
              {isOpen&&<div style={{marginTop:12,borderTop:"1px solid #eef2f8",paddingTop:12}}>
                {calc.items.map(it=><div key={it.id} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #f8faff",fontSize:13}}>
                  <div><span style={{fontWeight:700}}>{it.model}</span><span style={{color:"#7a8fa6",marginLeft:6,fontSize:11}}>{it.color}</span></div>
                  <div style={{textAlign:"right"}}><span style={{fontWeight:700,color:"#005b9a"}}>{fmt(it.total)}</span><span style={{color:"#7a8fa6",fontSize:11,marginLeft:6}}>{it.totalPairs}p</span></div>
                </div>)}
                <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
                  <button onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent(buildWA(order,calc))}`,"_blank")} style={{...S.btn("#25D366"),flex:1,padding:"9px",fontSize:12}}>💬 WA</button>
                  <button onClick={()=>openPrint(order,calc)} style={{...S.btn("#005b9a"),flex:1,padding:"9px",fontSize:12}}>📄 PDF</button>
                  <button onClick={()=>setDeleting(order.number)} style={{...S.btn("#fff0f0","#c0392b","1px solid #fcc"),flex:1,padding:"9px",fontSize:12}}>🗑 Excluir</button>
                </div>
                {deleting===order.number&&<div style={{marginTop:10,background:"#fff5f5",border:"1px solid #fcc",borderRadius:8,padding:"12px"}}>
                  <div style={{fontSize:13,fontWeight:700,color:"#c0392b",marginBottom:8}}>Confirma exclusão de {order.number}?</div>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={()=>handleDelete(order.number)} style={{...S.btn("#c0392b"),flex:1,padding:"8px",fontSize:13}}>Sim, excluir</button>
                    <button onClick={()=>setDeleting(null)} style={{...S.btn("#f0f6ff","#005b9a","1px solid #d0dbe8"),flex:1,padding:"8px",fontSize:13}}>Cancelar</button>
                  </div>
                </div>}
              </div>}
            </div>;
          })}
    </div>
  </div>;
}

function ConfirmedScreen({ order, calc, onNew, onHistory }) {
  const [copied,setCopied]=useState(false);
  return <div style={{minHeight:"100vh",background:"#f0f5fb",fontFamily:"'Segoe UI',Arial,sans-serif",padding:"24px 16px"}}>
    <div style={{maxWidth:520,margin:"0 auto"}}>
      <div style={{textAlign:"center",marginBottom:22}}>
        <img src={OLYMPIKUS_LOGO} alt="Olympikus" style={{height:28,objectFit:"contain",marginBottom:10}} onError={e=>e.target.style.display="none"}/>
        <div style={{fontSize:20,fontWeight:900,color:"#005b9a"}}>✅ Pedido Registrado!</div>
        <div style={{display:"inline-block",background:"#005b9a",color:"#fff",borderRadius:6,padding:"4px 14px",fontFamily:"monospace",fontSize:12,fontWeight:800,marginTop:8,letterSpacing:1}}>{order.number}</div>
      </div>
      <div style={S.card}>
        <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8,marginBottom:12}}>
          <div><div style={{fontSize:16,fontWeight:800}}>{order.storeName}</div><div style={{fontSize:11,color:"#7a8fa6"}}>CNPJ: {order.storeCNPJ}{order.buyerName&&` · ${order.buyerName}`}</div></div>
          <div style={{textAlign:"right"}}><div style={{...S.lbl,marginBottom:2}}>Vendedor</div><div style={{fontSize:13,fontWeight:700}}>{order.seller}</div></div>
        </div>
        <div style={{display:"flex",gap:16,flexWrap:"wrap",marginBottom:12,paddingBottom:12,borderBottom:"1px solid #eef2f8"}}>
          {[["Pedido",fmtDate(order.date)],["Fat.",fmtDate(order.billingDate)||"—"],["Pgto",order.paymentTerm]].map(([l,v])=>(
            <div key={l}><div style={{...S.lbl,marginBottom:2}}>{l}</div><div style={{fontSize:12,fontWeight:700}}>{v}</div></div>
          ))}
        </div>
        {calc.items.map(it=><div key={it.id} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #f0f4f8"}}>
          <div><div style={{fontWeight:700,fontSize:13}}>{it.model||"Produto"}{it.ref&&<span style={{fontSize:11,color:"#7a8fa6",marginLeft:6}}>{it.ref}</span>}</div><div style={{fontSize:11,color:"#7a8fa6",marginTop:2}}>{it.color||"—"} · {it.totalPairs} pares</div></div>
          <div style={{textAlign:"right"}}><div style={{fontSize:13,fontWeight:800,color:"#005b9a"}}>{fmt(it.total)}</div>{it.discount&&<div style={{fontSize:10,color:"#c0392b"}}>desc {it.discount}%</div>}</div>
        </div>)}
        <div style={{marginTop:12,background:"#f0f6ff",border:"1px solid #d0dbe8",borderRadius:8,padding:"10px 14px"}}>
          {calc.itemDiscounts>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:"#7a8fa6"}}>Desc. itens</span><span style={{color:"#c0392b"}}>- {fmt(calc.itemDiscounts)}</span></div>}
          {calc.gDisc>0&&<div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}><span style={{color:"#7a8fa6"}}>Desc. geral ({calc.gDisc}%)</span><span style={{color:"#c0392b"}}>- {fmt(calc.globalDiscAmt)}</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",borderTop:"2px solid #005b9a",paddingTop:8,marginTop:8}}>
            <span style={{fontSize:13,fontWeight:800}}>TOTAL · {calc.totalPairs} pares</span>
            <span style={{fontSize:18,fontWeight:900,color:"#005b9a"}}>{fmt(calc.grandTotal)}</span>
          </div>
        </div>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:10}}>
        <button onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent(buildWA(order,calc))}`,"_blank")} style={{...S.btn("#25D366"),flex:1,fontSize:14,padding:"13px"}}>💬 WhatsApp</button>
        <button onClick={()=>openPrint(order,calc)} style={{...S.btn("#005b9a"),flex:1,fontSize:14,padding:"13px"}}>📄 PDF</button>
      </div>
      <button onClick={()=>{navigator.clipboard?.writeText(buildWA(order,calc));setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{...S.btn(copied?"#e8f6ee":"#f0f5fb",copied?"#1a7a4a":"#1a1a2e","1px solid #d0dbe8"),width:"100%",marginBottom:10,fontSize:13,padding:"11px"}}>
        {copied?"✅ Copiado!":"📋 Copiar texto"}
      </button>
      <div style={{display:"flex",gap:10}}>
        <button onClick={onHistory} style={{...S.btn("#f0f6ff","#005b9a","1px solid #d0dbe8"),flex:1,fontSize:13,padding:"12px"}}>📋 Histórico</button>
        <button onClick={onNew} style={{...S.btn("#005b9a"),flex:1,fontSize:14,padding:"12px"}}>+ Novo Pedido</button>
      </div>
    </div>
  </div>;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen,setScreen]=useState("form");
  const [order,setOrder]=useState(emptyOrder());
  const calc=calcOrder(order);

  function setField(f,v){ setOrder(o=>({...o,[f]:v})); }
  function setItem(id,field,value){
    setOrder(o=>({...o,items:o.items.map(it=>{
      if(it.id!==id) return it;
      if(field.startsWith("sizes_")) return {...it,sizes:{...it.sizes,[field.replace("sizes_","")]:value}};
      return {...it,[field]:value};
    })}));
  }
  function addItem(){ setOrder(o=>({...o,items:[...o.items,emptyItem()]})); }
  function removeItem(id){ setOrder(o=>({...o,items:o.items.filter(it=>it.id!==id)})); }

  function handleConfirm() {
    const existing=loadOrders();
    const toSave={...order,items:order.items.map(it=>({...it,photoURL:null,analyzing:false}))};
    saveOrders([...existing,toSave]);
    setScreen("confirmed"); window.scrollTo(0,0);
  }

  async function handlePhoto(id, file) {
    const reader=new FileReader();
    reader.onload=async ev=>{
      const dataURL=ev.target.result, b64=dataURL.split(",")[1];
      setItem(id,"photoURL",dataURL); setItem(id,"analyzing",true);
      try {
        // Chama o backend Vercel — câmera funciona aqui em produção!
        const info=await analyzeImage(b64);
        const matched=CATALOG.find(p=>p.model.toLowerCase()===(info.model||"").toLowerCase());
        setOrder(o=>({...o,items:o.items.map(it=>{
          if(it.id!==id) return it;
          return {...it,analyzing:false,model:matched?.model||info.model||it.model,ref:matched?.ref||it.ref,price:matched?.price?String(matched.price):it.price,color:info.color||it.color};
        })}));
      } catch { setItem(id,"analyzing",false); }
    };
    reader.readAsDataURL(file);
  }

  const canConfirm=order.storeName&&order.seller&&order.paymentTerm&&calc.totalPairs>0;
  const select={...S.inp,appearance:"none",backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%237a8fa6'/%3E%3C/svg%3E\")",backgroundRepeat:"no-repeat",backgroundPosition:"right 10px center"};

  if(screen==="confirmed") return <ConfirmedScreen order={order} calc={calc} onNew={()=>{setOrder(emptyOrder());setScreen("form");}} onHistory={()=>setScreen("history")}/>;
  if(screen==="history") return <HistoryScreen onBack={()=>setScreen("form")} onNewOrder={()=>{setOrder(emptyOrder());setScreen("form");}}/>;

  return (
    <div style={{minHeight:"100vh",background:"#f0f5fb",fontFamily:"'Segoe UI',Arial,sans-serif",padding:"24px 16px"}}>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}} input::placeholder{color:#bcc8d8} input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0} textarea{resize:vertical}`}</style>
      <div style={{maxWidth:520,margin:"0 auto"}}>
        <div style={{...S.card,display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,marginBottom:20}}>
          <div><img src={OLYMPIKUS_LOGO} alt="Olympikus" style={{height:28,objectFit:"contain",display:"block"}} onError={e=>e.target.style.display="none"}/><div style={{fontSize:10,color:"#7a8fa6",marginTop:3,fontWeight:700,letterSpacing:.5}}>COLEÇÃO 1S26 · {CATALOG.length} produtos</div></div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{textAlign:"right"}}><div style={{fontSize:10,fontWeight:800,letterSpacing:1,color:"#7a8fa6",textTransform:"uppercase"}}>Pedido</div><div style={{fontSize:11,fontFamily:"monospace",fontWeight:800,color:"#005b9a"}}>{order.number}</div></div>
            <button onClick={()=>setScreen("history")} title="Histórico" style={{...S.btn("#f0f6ff","#005b9a","1px solid #d0dbe8","8px 10px"),fontSize:18}}>📋</button>
          </div>
        </div>
        <div style={S.card}>
          <div style={S.sec}>📅 Datas & Pagamento</div>
          <div style={{display:"flex",gap:10}}>
            <div style={{flex:1,marginBottom:14}}><label style={S.lbl}>Data do pedido</label><input type="date" value={order.date} onChange={e=>setField("date",e.target.value)} style={S.inp} onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
            <div style={{flex:1,marginBottom:14}}><label style={S.lbl}>Fat. desejado</label><input type="date" value={order.billingDate} onChange={e=>setField("billingDate",e.target.value)} style={S.inp} onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
          </div>
          <div><label style={S.lbl}>Prazo de pagamento</label><select value={order.paymentTerm} onChange={e=>setField("paymentTerm",e.target.value)} style={select}><option value="">Selecione…</option>{PAYMENT_TERMS.map(o=><option key={o} value={o}>{o}</option>)}</select></div>
        </div>
        <div style={S.card}>
          <div style={S.sec}>🏪 Loja & Vendedor</div>
          <Inp label="Razão social / Nome da loja" value={order.storeName} onChange={v=>setField("storeName",v)} placeholder="Ex: Esporte Total Ltda" />
          <Inp label="CNPJ" value={order.storeCNPJ} onChange={v=>setField("storeCNPJ",v)} placeholder="00.000.000/0001-00" />
          <div style={{display:"flex",gap:10}}>
            <div style={{flex:1}}><Inp label="Comprador" value={order.buyerName} onChange={v=>setField("buyerName",v)} placeholder="Nome do comprador" /></div>
            <div style={{flex:1}}><Inp label="Vendedor" value={order.seller} onChange={v=>setField("seller",v)} placeholder="Nome do vendedor" /></div>
          </div>
        </div>
        <div style={{fontSize:10,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",color:"#005b9a",marginBottom:10,paddingLeft:2}}>📦 Produtos — {calc.totalPairs} par{calc.totalPairs!==1?"es":""} · {fmt(calc.grandTotal)}</div>
        {order.items.map((item,idx)=>(
          <ItemCard key={item.id} item={item} idx={idx} onChange={(f,v)=>setItem(item.id,f,v)} onRemove={()=>removeItem(item.id)} onPhoto={file=>handlePhoto(item.id,file)} canRemove={order.items.length>1} />
        ))}
        <button onClick={addItem} style={{width:"100%",padding:"13px",borderRadius:10,background:"#fff",border:"2px dashed #005b9a",color:"#005b9a",fontSize:14,fontWeight:700,cursor:"pointer",marginBottom:14}}>+ Adicionar produto</button>
        <div style={S.card}>
          <div style={S.sec}>💰 Desconto Geral & Observações</div>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{flex:"0 0 150px"}}><label style={S.lbl}>Desconto geral (%)</label><input type="number" min="0" max="100" step="0.5" value={order.globalDiscount} onChange={e=>setField("globalDiscount",e.target.value)} placeholder="0" style={S.inp} onFocus={e=>e.target.style.borderColor="#005b9a"} onBlur={e=>e.target.style.borderColor="#d0dbe8"}/></div>
            <div style={{fontSize:11,color:"#7a8fa6",paddingTop:18}}>Aplicado após descontos por item</div>
          </div>
          <div><label style={S.lbl}>Observações</label><textarea value={order.notes} onChange={e=>setField("notes",e.target.value)} placeholder="Instruções, urgência…" style={{...S.inp,minHeight:72}}/></div>
        </div>
        <div style={{...S.card,borderTop:"3px solid #005b9a"}}>
          <div style={S.sec}>📊 Resumo</div>
          {[["Total de pares",calc.totalPairs,null],["Subtotal bruto",fmt(calc.rawTotal),null],calc.itemDiscounts>0?["Desc. por item","- "+fmt(calc.itemDiscounts),"#c0392b"]:null,calc.gDisc>0?[`Desc. geral (${calc.gDisc}%)`,"- "+fmt(calc.globalDiscAmt),"#c0392b"]:null].filter(Boolean).map(([l,v,c])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}><span style={{color:"#7a8fa6"}}>{l}</span><span style={{fontWeight:600,color:c||"#1a1a2e"}}>{v}</span></div>
          ))}
          <div style={{display:"flex",justifyContent:"space-between",borderTop:"2px solid #005b9a",paddingTop:12,marginTop:6}}>
            <span style={{fontSize:15,fontWeight:800}}>TOTAL DO PEDIDO</span>
            <span style={{fontSize:22,fontWeight:900,color:"#005b9a"}}>{fmt(calc.grandTotal)}</span>
          </div>
        </div>
        <button onClick={handleConfirm} disabled={!canConfirm} style={{...S.btn(canConfirm?"#005b9a":"#c8d8e8"),width:"100%",padding:"16px",borderRadius:10,fontSize:16,fontWeight:900,cursor:canConfirm?"pointer":"not-allowed",marginBottom:32}}>
          {canConfirm?"✅ Confirmar Pedido":"Preencha loja, vendedor e pagamento"}
        </button>
      </div>
    </div>
  );
}
