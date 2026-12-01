import {comparisonCriteria,products} from '../config';
export function ComparisonBasis(){return <details className="comparison-basis"><summary>查看比較依據</summary><p>{comparisonCriteria}</p>{products.map(p=><div key={p.id}><strong>{p.name}</strong><p>NT$ {p.price} · {p.volume} mL · 每 100 mL NT$ {(p.price/5).toFixed(1)}</p><p>{p.hair} · {p.feature} · {p.scent}</p></div>)}</details>}
