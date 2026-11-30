import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const F='URFDLB';
const B=['30124567000000003012456789ab000000000000','41207563200110028123b56749a0000000000000','15230467120021000923486715ab010001001100','01235674000000000123567489ab000000000000','026341570120021001a34597826b000000000000','0137452600120021012b456a8937000100010011'].map(s=>[[...s.slice(0,8)].map(c=>+c),[...s.slice(8,16)].map(c=>+c),[...s.slice(16,28)].map(c=>parseInt(c,16)),[...s.slice(28)].map(c=>+c)]);
const hx=s=>{const a=[];for(let i=0;i<s.length;i+=2)a.push(parseInt(s.substr(i,2),16));return a;};
const C1=hx('08091406122600242f022d0b1d1a0f1b2c1821352a231133'),E1=hx('050a07130325012e20101c191e2b2234170c15293227300e');
const CC=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'],EC=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
const C=(n,k)=>k===1?n:k===2?n*(n-1)/2:k===3?n*(n-1)*(n-2)/6:n*(n-1)*(n-2)*(n-3)/24;
const tw=s=>{let v=0;for(let i=0;i<7;i++)v=3*v+s[8+i];return v;};
const fl=s=>{let v=0;for(let i=0;i<11;i++)v=2*v+s[28+i];return v;};
const fr=s=>{let x=0,y=0,v=[];for(let p=11;p>=0;p--)if(s[16+p]>=8){v.unshift(s[16+p]-8);x+=C(11-p,y+1);y++;}let d=0;for(let k=0;k<4;k++){let e=0;for(let j=k+1;j<4;j++)if(v[j]<v[k])e++;d=d*(4-k)+e;}return x*24+d;};
const cp=s=>{let v=0;for(let i=0;i<8;i++){let d=0;for(let j=i+1;j<8;j++)if(s[j]<s[i])d++;v=v*(8-i)+d;}return v;};
const eu=s=>{const q=[];for(let p=0;p<12;p++)if(s[16+p]<8)q.push(s[16+p]);let v=0;for(let i=0;i<8;i++){let d=0;for(let j=i+1;j<8;j++)if(q[j]<q[i])d++;v=v*(8-i)+d;}return v;};
function ap(s,j){const m=B[j],t=s.slice();for(let i=0;i<8;i++){s[i]=t[m[0][i]];s[8+i]=(t[8+m[0][i]]+m[1][i])%3;}for(let i=0;i<12;i++){s[16+i]=t[16+m[2][i]];s[28+i]=(t[28+m[2][i]]+m[3][i])%2;}}
function mt(n,g,mk){const T=new Int32Array(n*18),S=[],Q=[0],V=new Uint8Array(n);S[0]=Array.from({length:40},(_,i)=>i<8?i:i<16?0:i<28?i-16:0);V[0]=1;for(let h=0;h<Q.length;h++){const i=Q[h];for(let j=0;j<6;j++){let s=S[i].slice();for(let k=0;k<3;k++){ap(s,j);if(!(mk[j]>>k&1))continue;const m=j*3+k,y=g(s);T[i*18+m]=y;if(!V[y]){V[y]=1;S[y]=s.slice();Q.push(y);}}}}return T;}
function bf(n,mv,nx){const t=new Uint8Array(n).fill(255),q=new Int32Array(n);let a=0,b=0;t[0]=0;q[b++]=0;while(a<b){const i=q[a++];for(const m of mv){const j=nx(i,m);if(t[j]>250){t[j]=t[i]+1;q[b++]=j;}}}return t;}
const A18=Array.from({length:18},(_,m)=>m);
const TM=mt(2187,tw,'777777'),FM=mt(2048,fl,'777777'),RM=mt(11880,fr,'777777'),CM=mt(40320,cp,'777777'),EM=mt(40320,eu,'722722');
const SM=new Int32Array(495*18);
for(let s=0;s<495;s++)for(let m=0;m<18;m++)SM[s*18+m]=(RM[s*24*18+m]/24)|0;
const TW=bf(2187*512,A18,(i,m)=>TM[(i>>9)*18+m]*512+SM[(i&511)*18+m]);
const FL=bf(2048*512,A18,(i,m)=>FM[(i>>9)*18+m]*512+SM[(i&511)*18+m]);
const M2=[0,1,2,4,7,9,10,11,13,16];
const CP=bf(40320*24,M2,(i,m)=>CM[((i/24)|0)*18+m]*24+RM[(i%24)*18+m]);
const EU=bf(40320*24,M2,(i,m)=>EM[((i/24)|0)*18+m]*24+RM[(i%24)*18+m]);
const h1=(a,b,c)=>Math.max(TW[a*512+c],FL[b*512+c]);
const h2=(a,b,c)=>Math.max(CP[a*24+c],EU[b*24+c]);
let nd=0,BG=3e6,SC=1/0,CA=1/0,ab=0,sa=0,FI=0;
const pa=new Int8Array(32),pb=new Int8Array(32);
let f2=-1;
function p2(d,t,a,b,c,l){
if(++nd>BG){ab=1;return 0;}
if(nd>CA){sa=1;return 0;}
const h=h2(a,b,c);
if(!h){f2=d;return 1;}
if(d+h>t)return 0;
for(const m of M2){const f=(m/3)|0;if(l!==6&&(f===l||f===l-3))continue;pb[d]=m;if(p2(d+1,t,CM[a*18+m],EM[b*18+m],RM[c*18+m],f))return 1;if(ab||sa)return 0;}
return 0;
}
function ax(c0,d1,d2,se){
CA=nd+SC;sa=0;
let ok=0;
function p1(d,a,b,c,l){
if(++nd>BG){ab=1;return 0;}
if(nd>CA){sa=1;return 0;}
if(d===d1){
if(a||b||c)return 0;
const u=c0[3].slice();
for(let i=0;i<d1;i++){const m=pa[i];for(let k=0;k<=m%3;k++)ap(u,(m/3)|0);}
const x=cp(u),y=eu(u),z=fr(u),g=z%24;
const k=(x*40320+y)*24+g;
if(se.has(k))return 0;
se.add(k);
const h=h2(x,y,g);
if(h>d2)return 0;
for(let t=FI?d2:h;t<=d2;t++){
f2=-1;
if(p2(0,t,x,y,g,d1===0?6:(pa[d1-1]/3)|0)){ok=1;return 1;}
if(ab||sa)return 0;
}
return 0;
}
if(h1(a,b,c)>d1-d)return 0;
for(let m=0;m<18;m++){const f=(m/3)|0;if(l!==6&&(f===l||f===l-3))continue;
pa[d]=m;
if(p1(d+1,TM[a*18+m],FM[b*18+m],SM[c*18+m],f))return 1;
if(ab||sa)return 0;
}
return 0;
}
p1(0,c0[0],c0[1],c0[2],6);
return ok;
}
function ff(s){
if(typeof s!=='string'||!/^[URFDLB]{54}$/.test(s))return null;
const p=new Array(8),o=new Array(8),e=new Array(12),d=new Array(12),x=new Set(),y=new Set();
for(let i=0;i<8;i++){
let r=0;
while(r<3&&s[C1[i*3+r]]!=='U'&&s[C1[i*3+r]]!=='D')r++;
if(r===3)return null;
const k=CC.indexOf(s[C1[i*3+r]]+s[C1[i*3+(r+1)%3]]+s[C1[i*3+(r+2)%3]]);
if(k<0||x.has(k))return null;
x.add(k);p[i]=k;o[i]=r;
}
for(let i=0;i<12;i++){
const a=s[E1[i*2]],b=s[E1[i*2+1]];
let k=EC.indexOf(a+b),z=0;
if(k<0){k=EC.indexOf(b+a);z=1;}
if(k<0||y.has(k))return null;
y.add(k);e[i]=k;d[i]=z;
}
return p.concat(o,e,d);
}
function co(s){
const c=ff(s);
if(!c)return null;
return[tw(c),fl(c),(fr(c)/24)|0,c];
}
const P=["!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUV","KHELIFMJG'$!(%\")&#963:74;850-*1.+2/,B?<C@=DA>PSVORUNQT","DCBA@?>=<MLKJIHGFE;:9876543)('&%$#\"!210/.-,+*VUTSRQPON",",/2+.1*-0>AD=@C<?B58;47:369GJMFILEHK#&)\"%(!$'TQNUROVSP","VUTSRQPON,/2+.1*-0!\"#$%&'()3456789:;KHELIFMJGDCBA@?>=<","3456789:;0-*1.+2/,<=>?@ABCDVUTSRQPONGJMFILEHK)('&%$#\"!"];const R=["URFDLB","RDFLUB","DLFURB","LUFRDB","FRDBLU","BRUFLD"];
function rs(s,i){
const p=P[i],r=R[i];
let t='';
for(let j=0;j<54;j++)t+=r[F.indexOf(s[p.charCodeAt(j)-33])];
return t;
}
function um(mv,i){
const r=R[i];
return mv.map(m=>r.indexOf(F[(m/3)|0])*3+(m%3));
}
function sc(s){
const A=P.map((_,i)=>({i,c:co(rs(s,i))}));
if(!A[0].c)return null;
nd=0;ab=0;sa=0;BG=3e6;SC=1/0;FI=1;
let best=null;
for(let d1=0;d1<=12&&!best;d1++){
for(const{i,c}of A){
if(!c)continue;
if(ax(c,d1,22-d1,new Set())){best=um([...pa.slice(0,d1),...pb.slice(0,f2)],i);break;}
if(ab)break;
}
if(ab)break;
}
if(!best)return null;
nd=0;ab=0;sa=0;BG=6e7;SC=25e5;FI=0;
let L=best.length-1;
while(L>=16&&!ab){
let fd=null;
for(const{i,c}of A){
if(!c)continue;
const h=h1(c[0],c[1],c[2]);
if(h>L)continue;
for(let d1=h;d1<=Math.min(11,L-4);d1++){
if(ax(c,d1,L-d1,new Set())){fd=um([...pa.slice(0,d1),...pb.slice(0,f2)],i);break;}
if(ab)break;
sa=0;
}
if(fd||ab)break;
}
if(fd){if(fd.length<best.length)best=fd;L=fd.length-1;}
else L--;
}
return best;
}
const mn=m=>F[(m/3)|0]+['','2',"'"][m%3];
if(process.argv[1]&&process.argv[1].endsWith('main.ts')){
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I).sort()){
const s=readFileSync(join(I,id,'cube.txt'),'utf8').trim();
const mv=sc(s);
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),(mv??[]).map(mn).join(' ')+'\n');
}
}
