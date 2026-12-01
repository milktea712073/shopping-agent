import type {ReactNode} from 'react';
import {Sparkles} from 'lucide-react';

export function ChatMessage({sender,children}:{sender:'ai'|'user';children:ReactNode}){
 return <div className={`chat-message chat-message--${sender}`}>
  {sender==='ai'&&<span className="chat-avatar" aria-hidden="true"><Sparkles size={14}/></span>}
  <div className="chat-message-content"><span className="chat-sender">{sender==='ai'?'選物集 AI':'您'}</span><div className="chat-bubble">{children}</div></div>
 </div>;
}
