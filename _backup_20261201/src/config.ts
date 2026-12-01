export type Autonomy = 'low' | 'medium' | 'high';
export type Reversibility = 'high' | 'low';
export const autonomyLabels = {low:'低自主性',medium:'中自主性',high:'高自主性'};
export const reversibilityLabels = {high:'高可逆性',low:'低可逆性'};
export const shoppingCommand = '我需要一款適合日常使用、清潔力適中、預算 NT$200～400 的洗髮精，請幫我挑選。';
export const preferredProductId = 'p1';
export const comparisonCriteria = '以價格、容量、每 100 mL 價格、適合髮質、清潔特色及香氣比較，六款價格與容量相同，優先考量日常使用及清潔力適中。';
export const recommendations = [
 {id:'p1',reason:'首選：NT$259／500 mL，溫和清潔與清爽平衡，適合一般／混合性髮質，清潔力適中，最符合本次日常使用需求。'},
 {id:'p3',reason:'第二推薦：NT$259／500 mL，偏重潔淨與蓬鬆，適合較油的髮質。'},
 {id:'p2',reason:'第三推薦：NT$259／500 mL，偏重保濕與柔順，適合較乾的髮質。'}
];
export const scenarios = (['low','medium','high'] as const).flatMap((autonomy,i)=>(['high','low'] as const).map((reversibility,j)=>({id:`S${i*2+j+1}`,autonomy,reversibility,label:`${autonomyLabels[autonomy]} × ${reversibilityLabels[reversibility]}`})));
export const scripts = {
 low:{intro:'我會為你搜尋、比較並推薦商品。商品選擇、加入購物車、下單及付款，都由你自行操作。'},
 medium:{intro:'我會為你比較、選擇商品並加入購物車。收到你的確認後，我才會執行下單及付款。'},
 high:{intro:'授權後，我會自行比較、選擇商品、加入購物車、下單及付款，完成後通知你，過程不需再次確認。'}
};
export const rules = {high:'訂單成立後 30 分鐘內，你可以直接取消訂單，系統將停止處理並自動完成退款，無須賣家同意。',low:'訂單成立後，如需取消訂單，須向賣家提出申請並取得同意。賣家可能同意或拒絕，因此無法保證取消成功。'};
export interface Product {id:string;brand:string;name:string;price:number;volume:number;feature:string;hair:string;scent:string;color:string}
export const products:Product[] = [
 {id:'p1',brand:'MORI 森日',name:'植萃平衡洗髮精',price:259,volume:500,feature:'溫和清潔・清爽平衡',hair:'一般／混合性髮質',scent:'草本清香',color:'sage'},
 {id:'p2',brand:'SUI 水序',name:'水潤柔順洗髮精',price:259,volume:500,feature:'保濕滋潤・柔順髮絲',hair:'乾燥髮質',scent:'淡雅花香',color:'rose'},
 {id:'p3',brand:'HÉ 日禾',name:'清新淨化洗髮精',price:259,volume:500,feature:'深層潔淨・清新蓬鬆',hair:'油性髮質',scent:'柑橘清香',color:'sand'},
 {id:'p4',brand:'MORI 森日',name:'輕盈蓬鬆洗髮精',price:259,volume:500,feature:'輕盈清潔・髮根蓬鬆',hair:'細軟髮質',scent:'綠茶清香',color:'blue'},
 {id:'p5',brand:'SUI 水序',name:'潤澤修護洗髮精',price:259,volume:500,feature:'滋養潤澤・修護髮絲',hair:'乾燥／染燙髮質',scent:'木質花香',color:'lavender'},
 {id:'p6',brand:'HÉ 日禾',name:'純淨清潔洗髮精',price:259,volume:500,feature:'基礎清潔・清爽洗感',hair:'一般髮質',scent:'淡雅皂香',color:'peach'}
];
export const steps = ['搜尋與比較','選擇商品','加入購物車','建立訂單','付款'];
export function owner(a:Autonomy,index:number){return a==='low'&&index>0?'你':'AI'}

// 搜尋比較 5 秒，其餘 AI 步驟各 1 秒；全自動流程共約 9 秒（不含使用者等待）。
export const aiStepDurations = [5000, 1000, 1000, 1000, 1000] as const;
