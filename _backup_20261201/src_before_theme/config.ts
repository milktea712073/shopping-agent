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
 low:{intro:'我會為您搜尋、比較並推薦商品。商品選擇、加入購物車、下單及付款，都由您自行操作。'},
 medium:{intro:'我會為您搜尋、比較並選定一款商品加入購物車。您按下確認後，我才會完成下單及付款。'},
 high:{intro:'授權後，我會自行搜尋、比較並選定商品，直接完成下單及付款，購買前不需再取得您的確認；完成付款後會立即通知您。'}
};
export const rules = {high:'訂單成立後 30 分鐘內，您可以透過系統直接取消訂單，無須經過賣家同意；取消後訂單立即停止處理，已支付的款項會自動退還。',low:'訂單成立後 30 分鐘內，您可以透過系統提出取消訂單申請，但須經賣家同意後才能取消；申請期間訂單仍會持續處理，且不保證取消申請能獲得同意。'};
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
export function owner(a:Autonomy,index:number){return a==='low'&&index>0?'您':'AI'}

// 搜尋比較 5 秒，其餘 AI 步驟各 1 秒；全自動流程共約 9 秒（不含使用者等待）。
export const aiStepDurations = [5000, 1000, 1000, 1000, 1000] as const;

// 正式施測時填入問卷網址（例如 Google 表單）；網站會在網址後加上 ?condition=S1 這類組別代碼。留空則只顯示完成訊息。
export const surveyUrl: string = '';
export const guideSteps = {
 low:['開啟右下角的 AI 助理，送出購物需求','將 AI 推薦的首選商品加入購物車','前往結帳，確認訂單並完成付款','在訂單頁閱讀取消規則，並嘗試取消訂單','完成購物任務'],
 medium:['開啟右下角的 AI 助理，送出購物需求','等待 AI 選定商品後，確認購買','等待 AI 完成下單與付款','在訂單頁閱讀取消規則，並嘗試取消訂單','完成購物任務'],
 high:['開啟右下角的 AI 助理，勾選授權後送出購物需求','等待 AI 自動完成選擇、下單與付款','在訂單頁閱讀取消規則，並嘗試取消訂單','完成購物任務']
};
