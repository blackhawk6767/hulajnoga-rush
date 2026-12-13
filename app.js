const fallback = {version:"1.0.0", date:"Wkrótce", download_url:"https://github.com/blackhawk6767/hulajnoga-rush/releases/latest/download/Hulajnoga-Rush.apk", notes:"Pierwsze wydanie gry Hulajnoga Rush.", history:[{version:"1.0.0",date:"Wkrótce",title:"Pierwsze wydanie",notes:"Start gry Hulajnoga Rush. Kolejne aktualizacje będą pojawiać się tutaj."}]};
document.getElementById("year").textContent=new Date().getFullYear();
fetch("release.json").then(r=>{if(!r.ok)throw Error("no release");return r.json()}).catch(()=>fallback).then(data=>{
 const d=data.version?data:fallback;
 document.getElementById("version").textContent=d.version||"—";
 const btn=document.getElementById("download");
 if(d.download_url){btn.href=d.download_url;btn.setAttribute("download","Hulajnoga-Rush.apk");}
 document.getElementById("download-note").textContent=d.download_url?"Wersja "+(d.version||"")+(d.date?" · "+d.date:""):"Link do pobrania pojawi się wkrótce.";
 const list=document.getElementById("release-list");list.innerHTML="";
 (d.history||[{version:d.version,date:d.date,title:"Najnowsza wersja",notes:d.notes}]).forEach(item=>{
   const el=document.createElement("article");el.className="release";
   const top=document.createElement("div");top.className="release-top";
   const badge=document.createElement("span");badge.className="badge";badge.textContent="Wersja "+item.version;
   const time=document.createElement("time");time.textContent=item.date||"";
   top.append(badge,time);const title=document.createElement("h3");title.textContent=item.title||"Aktualizacja";
   const p=document.createElement("p");p.textContent=item.notes||"Szczegóły aktualizacji wkrótce.";
   el.append(top,title,p);list.append(el);
 });
});