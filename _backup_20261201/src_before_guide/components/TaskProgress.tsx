import {useEffect,useState} from 'react';
import {Check} from 'lucide-react';
import {aiStepDurations,type Autonomy} from '../config';
import {progress,type State} from '../engine';

export function TaskProgress({state,autonomy,timing}:{state:State;autonomy:Autonomy;timing:{step:number;startedAt:number}}){
 const [frame,setFrame]=useState({step:-1,startedAt:0,value:0});
 useEffect(()=>{
  if(state.phase!=='running'||timing.step!==state.step)return;
  let request=0;
  const draw=()=>{const value=Math.min(1,Math.max(0,(performance.now()-timing.startedAt)/(aiStepDurations[state.step]??1000)));setFrame({step:state.step,startedAt:timing.startedAt,value});if(value<1)request=requestAnimationFrame(draw)};
  draw();return()=>cancelAnimationFrame(request);
 },[state.phase,state.step,timing.step,timing.startedAt]);
 return <section className="task-progress" aria-label="任務執行進度"><div className="progress-title"><strong>任務執行進度</strong><span>{state.step} / 5</span></div><ol className="steps">{progress(state,autonomy).map((step,i)=>{
 const active=state.phase==='running'&&state.step===i&&!step.done;
 const value=active&&frame.step===i&&frame.startedAt===timing.startedAt?frame.value:0;
 return <li key={step.label} className={step.done?'done':active?'current':step.waiting?'waiting':''} aria-current={step.current||step.waiting?'step':undefined}><span className={`step-dot ring-dot ${active?'ring-running':''}`}><svg className="step-ring" viewBox="0 0 32 32" aria-hidden="true"><circle className="ring-track" cx="16" cy="16" r="14"/>{active&&<circle className="ring-fill" cx="16" cy="16" r="14" pathLength="1" strokeDasharray="1" strokeDashoffset={1-value}/>}</svg><span className="ring-center">{step.done?<Check size={15}/>:i+1}</span></span><span>{step.label==='模擬付款'?'完成付款':step.label}<span className="sr-only">：{step.done?'已完成':active?'進行中':step.waiting?'等待確認':step.current?'等待操作':'尚未完成'}</span></span><small>{step.role}</small></li>;
 })}</ol></section>;
}
