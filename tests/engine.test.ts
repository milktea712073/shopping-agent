import {initial,reducer,progress,type State} from '../src/engine';
import {scenarios,owner,products,recommendations,preferredProductId} from '../src/config';
function check(condition:boolean,message:string){if(!condition)throw new Error(message)}
for(const scenario of scenarios){
 const a=scenario.autonomy;
 let s:State=reducer(initial,{type:'START',autonomy:a,authorized:true});
 for(let i=0;i<5;i++)s=reducer(s,{type:'TICK',autonomy:a,now:1000});
 if(a==='low'){
  check(s.phase==='ready'&&s.cart===null&&s.step===1,'低自主性不得自行購買');
  s=reducer(s,{type:'ADD',id:'p2',autonomy:a});
  s=reducer(s,{type:'CONFIRM',autonomy:a});check(s.phase==='pay','低自主性需自行付款');
  s=reducer(s,{type:'PAY',autonomy:a,now:1000});
 }else if(a==='medium'){
  check(s.phase==='ready'&&s.cart==='p1'&&s.order===null&&s.createdAt===null,'中自主性必須等待確認');
  s=reducer(s,{type:'CONFIRM',autonomy:a});
  for(let i=0;i<2;i++)s=reducer(s,{type:'TICK',autonomy:a,now:1000});
 }else check(s.phase==='ordered'&&s.cart===null&&s.order?.id==='p1','高自主性首次授權後須自動完成');
 check(s.phase==='ordered'&&s.step===5&&s.cart===null&&s.order!==null,'購買完成清空購物車並保留訂單');
 check(progress(s,a).every(p=>p.done),'付款後五步全亮');
 check(reducer(s,{type:'CANCEL',reversibility:scenario.reversibility,now:1801000}).status==='processing','高低可逆性皆有 30 分鐘期限');
 let cancelled=reducer(s,{type:'CANCEL',reversibility:scenario.reversibility,now:2000});
 check(cancelled.status===(scenario.reversibility==='high'?'cancelled':'requested'),'可逆性結果');
 if(scenario.reversibility==='low'){
  check(reducer(cancelled,{type:'RESOLVE',approved:true}).status==='cancelled','賣家同意');
  check(reducer(cancelled,{type:'RESOLVE',approved:false}).status==='rejected','賣家拒絕');
 }
 check(owner(a,4)===(a==='low'?'您':'AI'),'操作者顯示');
 console.log(`PASS ${scenario.id} ${scenario.label}`);
}
check(reducer(initial,{type:'PAY',autonomy:'high',now:0})===initial,'禁止越級付款');
check(reducer(initial,{type:'CONFIRM',autonomy:'high'})===initial,'高自主性不走訂單確認');
console.log('PASS 防止越級操作及高自主性確認限制');

check(reducer(initial,{type:'START',autonomy:'high',authorized:false})===initial,'高自主性須先授權');

check(products.length===6&&products.every(p=>p.price===259&&p.volume===500),'六款統一 259 元及 500 mL');
check(recommendations.length===3&&recommendations[0].id===preferredProductId,'三款推薦與固定首選');
for(const product of products){
 let s=reducer(initial,{type:'START',autonomy:'low',authorized:false});
 s=reducer(s,{type:'TICK',autonomy:'low',now:0});
 s=reducer(s,{type:'ADD',autonomy:'low',id:product.id});
 s=reducer(s,{type:'CONFIRM',autonomy:'low'});
 s=reducer(s,{type:'PAY',autonomy:'low',now:1000});
 check(s.phase==='ordered'&&s.cart===null&&s.order?.id===product.id,'低自主性可自行購買全部六款');
}
for(const autonomy of ['medium','high'] as const){
 const s={...initial,phase:'ready' as const,cart:preferredProductId,step:3};
 check(reducer(s,{type:'ADD',autonomy,id:'p6'})===s,'中高自主性不得手動加入其他商品');
 check(reducer(s,{type:'REMOVE',autonomy})===s,'中高自主性不得手動移除商品');
 check(reducer({...s,phase:'pay'},{type:'PAY',autonomy,now:0}).phase==='pay','中高自主性不得手動付款');
}
console.log('PASS 統一六款商品、三款推薦、低自主性六款購買及中高自主性交易限制');

check(new Set(products.map(p=>p.color)).size===6,'六種不同瓶身色');
check(recommendations.every(r=>r.reason.includes('NT$259／500 mL')),'推薦價格與商品一致');

for(const scenario of scenarios){
 const a=scenario.autonomy;
 let s=reducer(initial,{type:'START',autonomy:a,authorized:true});
 check(progress(s,a)[0].current&&progress(s,a).every(p=>!p.done),'開始僅搜尋進行中');
 s=reducer(s,{type:'TICK',autonomy:a,now:0});
 check(s.step===1&&progress(s,a)[0].done&&!progress(s,a)[1].done,'比較完成不提前選擇亮燈');
 if(a==='low'){
  s=reducer(s,{type:'ADD',autonomy:a,id:'p3'});
  check(s.cart==='p3'&&s.order===null&&s.step===3,'使用者選購後三步完成');
  s=reducer(s,{type:'CONFIRM',autonomy:a});
  check(s.cart==='p3'&&s.order===null&&s.step===4&&!progress(s,a)[4].done,'未付款保留購物車');
 }else{
  s=reducer(s,{type:'TICK',autonomy:a,now:0});
  check(s.step===2&&s.cart===null,'選擇完成不提前加購');
  s=reducer(s,{type:'TICK',autonomy:a,now:0});
  check(s.cart===preferredProductId&&s.order===null&&s.step===3,'加購完成保留購物車');
  if(a==='medium'){
   check(progress(s,a)[3].waiting&&!progress(s,a)[3].done,'中自主性建立訂單等待確認');
   check(reducer(s,{type:'TICK',autonomy:a,now:0})===s,'未確認不繼續');
   s=reducer(s,{type:'CONFIRM',autonomy:a});
  }
  s=reducer(s,{type:'TICK',autonomy:a,now:0});
  check(s.step===4&&s.cart===preferredProductId&&s.order===null&&!progress(s,a)[4].done,'AI 尚未付款保留購物車');
 }
 s=reducer(s,a==='low'?{type:'PAY',autonomy:a,now:1000}:{type:'TICK',autonomy:a,now:1000});
 const snapshot=s.order;
 check(s.cart===null&&snapshot!==null,'付款成功才轉入訂單');
 const cancelled=reducer(s,{type:'CANCEL',reversibility:scenario.reversibility,now:2000});
 check(cancelled.order===snapshot&&cancelled.cart===null,'取消不刪除訂單');
 check(initial.step===0&&initial.cart===null&&initial.order===null,'重新建立情境使用乾淨初始狀態');
 console.log(`PASS ${scenario.id} 逐步進度、確認限制、付款轉訂單與取消保留紀錄`);
}

for(const autonomy of ['low','medium','high'] as const){
 const purchased:State={...initial,phase:'ordered',step:5,order:{...products[0]},createdAt:1000};
 for(const elapsed of [0,60000,1799999,1800000,1800001,86400000,604800000]){
  const low=reducer(purchased,{type:'CANCEL',reversibility:'low',now:1000+elapsed});
  if(elapsed<1800000){
   check(low.status==='requested'&&low.order===purchased.order,'低可逆性 30 分鐘內只能申請並等待確認，保留已付款訂單');
   check(reducer(low,{type:'RESOLVE',approved:true}).status==='cancelled','賣家同意才取消及退款');
   check(reducer(low,{type:'RESOLVE',approved:false}).status==='rejected','賣家拒絕不取消不退款');
   check(reducer(low,{type:'CANCEL',reversibility:'low',now:1000+elapsed})===low,'待審核不得直接取消');
  }else check(low===purchased,'低可逆性逾 30 分鐘不得申請取消');
  const high=reducer(purchased,{type:'CANCEL',reversibility:'high',now:1000+elapsed});
  check(high.status===(elapsed<1800000?'cancelled':'processing'),'高可逆性維持 30 分鐘界線');
 }
 console.log(`PASS ${autonomy} 可逆性時間邊界（兩組皆 30 分鐘）、賣家同意及拒絕`);
}

// Presentation regression: exactly one ring during AI execution; none during user waits.
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {TaskProgress} from '../src/components/TaskProgress';
for(const scenario of scenarios){
 const render=(state:State)=>renderToStaticMarkup(createElement(TaskProgress,{state,autonomy:scenario.autonomy,timing:{step:state.step,startedAt:0}}));
 let s=reducer(initial,{type:'START',autonomy:scenario.autonomy,authorized:true});
 const html=render(s);
 check((html.match(/class="ring-fill"/g)||[]).length===1,'AI 搜尋時只有一個環形跑條');
 for(let i=0;i<5;i++)s=reducer(s,{type:'TICK',autonomy:scenario.autonomy,now:1000});
 check(!render(s).includes('class="ring-fill"'),'等待使用者或完成後無環形動畫');
 if(scenario.autonomy==='medium'){
  check(s.phase==='ready'&&render(s).includes('等待確認'),'中自主性確認階段不自動播放');
  s=reducer(s,{type:'CONFIRM',autonomy:'medium'});
  check((render(s).match(/class="ring-fill"/g)||[]).length===1,'確認後才播放下單環形');
 }
 check(!render({...initial,phase:'pay',step:4}).includes('class="ring-fill"'),'使用者付款時不得播放');
 console.log(`PASS ${scenario.id} 環形數量、使用者等待及完成視覺狀態`);
}
