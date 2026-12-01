import {preferredProductId,products,type Product,type Autonomy,type Reversibility} from './config';
export type State = {phase:'idle'|'running'|'ready'|'pay'|'ordered';step:number;cart:string|null;order:Product|null;status:'processing'|'cancelled'|'requested'|'rejected';createdAt:number|null};
export const initial:State={phase:'idle',step:0,cart:null,order:null,status:'processing',createdAt:null};
export type Action={type:'START';autonomy:Autonomy;authorized:boolean}|{type:'TICK';autonomy:Autonomy;now:number}|{type:'ADD';id:string;autonomy:Autonomy}|{type:'REMOVE';autonomy:Autonomy}|{type:'CONFIRM';autonomy:Autonomy}|{type:'PAY';autonomy:Autonomy;now:number}|{type:'CANCEL';reversibility:Reversibility;now:number}|{type:'RESOLVE';approved:boolean};
export function reducer(s:State,a:Action):State {
 switch(a.type){
 case 'START':return s.phase==='idle'&&(a.autonomy!=='high'||a.authorized)?{...s,phase:'running'}:s;
 case 'TICK':{
 if(s.phase!=='running')return s;
 const step=s.step+1;
 if(a.autonomy==='low')return {...s,step:1,phase:'ready'};
 const next={...s,step,cart:step>=3?preferredProductId:s.cart};
 if(a.autonomy==='medium'&&step===3)return {...next,phase:'ready'};
 if(step===5)return {...next,phase:'ordered',cart:null,order:{...products.find(p=>p.id===next.cart)!},createdAt:a.now};
 return next;}
 case 'ADD':return a.autonomy==='low'&&s.phase==='ready'&&products.some(p=>p.id===a.id)?{...s,cart:a.id,step:3}:s;
 case 'REMOVE':return a.autonomy==='low'&&s.phase==='ready'?{...s,cart:null,step:1}:s;
 case 'CONFIRM':if(!s.cart||s.phase!=='ready')return s;return a.autonomy==='medium'?{...s,phase:'running'}:a.autonomy==='low'?{...s,phase:'pay',step:4}:s;
 case 'PAY':return a.autonomy==='low'&&s.phase==='pay'?{...s,phase:'ordered',step:5,cart:null,order:{...products.find(p=>p.id===s.cart)!},createdAt:a.now}:s;
 case 'CANCEL':return s.phase==='ordered'&&s.status==='processing'&&s.createdAt!==null&&(a.reversibility==='low'||a.now-s.createdAt<1800000)?{...s,status:a.reversibility==='high'?'cancelled':'requested'}:s;
 case 'RESOLVE':return s.status==='requested'?{...s,status:a.approved?'cancelled':'rejected'}:s;
 }
}

export function progress(state:State,autonomy:Autonomy){
 return ['搜尋與比較','選擇商品','加入購物車','建立訂單','模擬付款'].map((label,index)=>{
  const done=state.step>index;
  const waiting=autonomy==='medium'&&state.phase==='ready'&&index===3;
  const current=!done&&!waiting&&state.phase!=='idle'&&state.step===index;
  return {label,done,current,waiting,role:waiting?'等待確認':autonomy==='low'&&index>0?'你操作':'AI 執行'};
 });
}
