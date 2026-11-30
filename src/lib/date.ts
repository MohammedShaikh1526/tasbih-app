export const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const dayStart = (key: string) => new Date(`${key}T00:00:00`).getTime();
export const weekStart = (d = new Date()) => { const x = new Date(d); x.setHours(0,0,0,0); x.setDate(x.getDate() - ((x.getDay()+6)%7)); return x; };
export const monthStart = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), 1);
export const fmt = (n:number) => new Intl.NumberFormat().format(n);
export const shortDate = (s:string) => new Date(s).toLocaleDateString(undefined,{month:'short',day:'numeric'});
