export const names=["Alp","Evren","Kaan","Sarp","Toygar","Batu","Gökalp","Kuzey","Koray"]
export const pairs=names.flatMap((_,i)=>names.map((_,j)=>[i,j]).filter(p=>p[1]>i))
