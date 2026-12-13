"use strict";
function sum(rows,terms){return rows.reduce((s,row)=>s+terms.reduce((a,k)=>a+(k.startsWith("-")?-Number(row[k.slice(1)]):Number(row[k])),0),0)}
function metric(rows,m){const n=sum(rows,m.n);if(m.d===null)return n*m.scale;const d=sum(rows,m.d);return d===0?null:n/d*m.scale}
function filtered(rows,group,month){return rows.filter(r=>(group==="All"||r.group===group)&&(month==="All"||r.month===month))}
function csv(rows,keys){return [keys.join(","),...rows.map(row=>keys.map(k=>'"'+String(row[k]).replace(/"/g,'""')+'"').join(","))].join("\n")+"\n"}
if(typeof module!=="undefined")module.exports={sum,metric,filtered,csv};
