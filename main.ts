import F from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output',BS=Date.UTC(1899,11,30),M=Math,V='#VALUE!',U='#NUM!',H='#DIV/0!',J='#N/A',R='#REF!',Z='#NAME?',W='#CIRC!',EC=e=>typeof e=='string'?e:V,LC=s=>s.toLowerCase(),C=q=>String.fromCharCode(64+q),P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
let S,mm,vs=[],cy,i,k,q,s,ref,ln,r,c,t,e,v,m,x,y,txt,ord,out,a,f,d,n,b,ct,z,p;
const tn=v=>{if(!v[0])return v;if(v[0]==2)return[0,+v[1]];if(v[0]==4)return[0,0];let s=v[1].trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?$/.test(s))throw V;return[0,p?+s/100:+s]},
tt=v=>v[0]==1?v[1]:v[0]==4?'':v[0]==2?v[1]?'TRUE':'FALSE':''+(+v[1].toPrecision(15)),
tb=v=>{if(v[0]==2)return v;if(!v[0])return[2,v[1]!=0];if(v[0]==4)return[2,0];s=LC(v[1]);if(s=='true')return[2,1];if(s=='false')return[2,0];throw V},
rk=v=>v[0]==0?0:v[0]==1?1:2,
BZ=(x,y)=>x[0]==4?(y[0]==0?[0,0]:y[0]==1?[1,'']:[2,0]):x,
cv=(a,b)=>{a=BZ(a,b);b=BZ(b,a);let r=rk(a)-rk(b);if(r)return r;if(a[0]==0)return a[1]<b[1]?-1:a[1]>b[1];if(a[0]==1){x=LC(a[1]),y=LC(b[1]);return x<y?-1:x>y?1:0}return a[1]==b[1]?0:a[1]?1:-1},
cr=k=>[k.charCodeAt(0)-64,+k.slice(1)],
bd=(a,b)=>{let[x,c]=cr(a),[y,d]=cr(b);return[M.min(x,y),M.min(c,d),M.max(x,y),M.max(c,d)]},
rg=(x,c,y,d)=>{let o=[];for(r=c;r<=d;r++)for(q=x;q<=y;q++)o.push(C(q)+r);return o},
tk=s=>{a=[];r=/\s+|(\d+\.?\d*|\.\d+)|"((?:[^"]|"")*)"|(\$?[A-Za-z]\$?\d+|[A-Za-z]+)|(<=|>=|<>|[=<>+\-*/^%&(),:])/y;while(r.lastIndex<s.length){m=r.exec(s);if(!m)throw 0;if(m[1])a.push(['n',+m[1]]);else if(m[2]!=null)a.push(['s',m[2].replace(/""/g,'"')]);else if(m[3]){let w=m[3].replace(/\$/g,'').toUpperCase();a.push([/\d/.test(w)?'r':'w',w])}else if(m[4])a.push(['o',m[4]])}return a},
lk=(v,l,t)=>{s=-1;i=-1;for(c of l){i++;if(c[0]>2||rk(c)!=rk(v))continue;m=cv(c,v);if(!t){if(!m)return i}else{if(t==1?m>0:m<0)break;s=i}}return s},
RF=sl=>{if(sl.length==1&&sl[0][0]=='r'){k=sl[0][1];return[[k],...cr(k),...cr(k)]}if(sl.length==3&&sl[0][0]=='r'&&sl[1][1]==':'&&sl[2][0]=='r'){let[a,cc,b,dd]=bd(sl[0][1],sl[2][1]);return[rg(a,cc,b,dd),a,cc,b,dd]}return null},
PE=a=>{let p=0;const pk=()=>a[p]||['e'],nx=()=>a[p++]||['e'];
function ARGS(){if(pk()[1]==')'){p++;return[]}let d=0,o=[];s=p;for(;p<a.length;p++){t=a[p];if(t[0]=='o'){if(t[1]=='(')d++;else if(t[1]==')'){if(!d){o.push(a.slice(s,p));p++;return o}d--}else if(t[1]==','&&!d){o.push(a.slice(s,p));s=p+1}}}throw Z}
function pr(){t=nx();if('ns'.includes(t[0]))return[t[0]=='s'?1:0,t[1]];if(t[0]=='r'){if(pk()[1]==':')throw V;return get(t[1])}if(t[0]=='w'){if(pk()[1]=='('){nx();return FN(t[1],ARGS())}if(t[1]=='TRUE'||t[1]=='FALSE')return[2,+(t[1]=='TRUE')]}if(t[1]=='('){e=ex(0);return nx(),e}throw Z}
function un(){let t=pk();if(t[0]=='o'&&'-+'.includes(t[1])){nx();v=un();return[0,(t[1]=='+'?1:-1)*tn(v)[1]||0]}e=pr();while(pk()[1]=='%'){nx();e=[0,tn(e)[1]/100]}return e}
function ex(m){let l=un();for(;;){t=pk();let q=P[t[1]];if(!(q>=m))break;nx();let o=t[1],r=ex(q+1);if(o=='&')l=[1,tt(l)+tt(r)];else if('=<>'.includes(o[0])){c=cv(l,r);l=[2,({'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0})[o]]}else{let x=tn(l)[1],y=tn(r)[1];if(o=='/'){if(!y)throw H;z=x/y}else if(o=='^'){if(!x&&!y)throw U;if(!x&&y<0)throw H;z=M.pow(x,y);if(isNaN(z))throw U}else z=[x+y,x-y,x*y][o=='+'?0:o=='-'?1:2];if(!isFinite(z))throw U;l=[0,z]}}return l}
return ex(0)},
FN=(nm,sl)=>{let Y={SUM:1,AVERAGE:1,MIN:1,MAX:1,COUNT:1,CONCAT:1,IF:'23',VLOOKUP:'34',INDEX:'23',MATCH:'23',LEFT:'12',RIGHT:'12',LEN:'11',YEAR:'11',MONTH:'11',DAY:'11',DATE:'33'},a=Y[nm],L=sl.length;if(a===undefined)throw Z;if(a===1)a='1?';if(L<a[0]||a[1]!='?'&&L>a[1])throw V;const Q=x=>M.trunc(tn(PE(x))[1]);
if('SUM AVERAGE MIN MAX'.includes(nm)){let sm=0,n=0,mn=1/0,mx=-1/0;const A=x=>{if(x[0]==3)throw x[1];if(!x[0]){y=x[1];sm+=y;n++;if(y<mn)mn=y;if(y>mx)mx=y}};for(s of sl){let T=RF(s);if(T)for(k of T[0])A(gv(k));else A([0,tn(PE(s))[1]])}if(nm=='SUM'&&!isFinite(sm))throw U;if(nm=='AVERAGE'&&!n)throw H;return[0,nm=='SUM'?sm:nm=='AVERAGE'?sm/n:n?nm=='MIN'?mn:mx:0]}
if(nm=='COUNT'){let c=0;for(s of sl){let T=RF(s);if(T){for(k of T[0])if(!gv(k)[0])c++}else{try{v=PE(s);if(!v[0]||v[0]==2||v[0]==1&&tn(v))c++}catch{}}}return[0,c]}
if(nm=='CONCAT'){let s='';const F=x=>{if(x[0]==3)throw x[1];s+=tt(x)};for(a of sl){let T=RF(a);if(T){for(k of T[0])F(gv(k))}else F(PE(a))}return[1,s]}
if(nm=='IF'){b=tb(PE(sl[0]));return b[1]?PE(sl[1]):L>2?PE(sl[2]):[2,0]}
if(nm=='VLOOKUP'||nm=='MATCH'){let v=PE(sl[0]);if(v[0]==4)throw J;let T=RF(sl[1]);if(!T)throw V;let[,a,cc,b,dd]=T;if(nm=='VLOOKUP'){let q=Q(sl[2]),ab=tb(L>3?PE(sl[3]):[2,1]);if(q<1)throw V;if(q>b-a+1)throw R;let f=lk(v,rg(a,cc,a,dd).map(gv),ab[1]?1:0);if(f<0)throw J;return get(C(a+q-1)+(cc+f))}let ty=L>2?M.sign(Q(sl[2])):1;if(dd>cc&&b>a)throw J;let f=lk(v,T[0].map(gv),ty);if(f<0)throw J;return[0,f+1]}
if(nm=='INDEX'){let T=RF(sl[0]);if(!T)throw V;let[,a,cc,b,dd]=T,row=Q(sl[1]),col=L>2?Q(sl[2]):1;if(L==2&&dd==cc&&b>a){col=row;row=1}if(row<1||col<1)throw V;if(row>dd-cc+1||col>b-a+1)throw R;return get(C(a+col-1)+(cc+row-1))}
if('LEFT RIGHT LEN'.includes(nm)){let s=tt(PE(sl[0]));if(nm=='LEN')return[0,s.length];n=L>1?Q(sl[1]):1;if(n<0)throw V;return[1,nm=='LEFT'?s.slice(0,n):s.slice(-n||s.length)]}
if(nm=='DATE'){let[yy,m,d]=sl.map(Q);if(yy<1900||yy>9999)throw U;s=M.round((Date.UTC(yy,m-1,d)-BS)/864e5);if(s<61||s>2958465)throw U;return[0,s]}
f=Q(sl[0]);if(f<61||f>2958465)throw U;d=new Date(BS+f*864e5);return[0,nm=='YEAR'?d.getUTCFullYear():nm=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()]},
get=k=>{c=S[k];if(!c)return[4];if(!c.f)return c.v;if(cy[k])throw W;if(mm[k])return mm[k];if(vs.includes(k)){for(y of vs.slice(vs.indexOf(k)))cy[y]=1;throw W}vs.push(k);try{v=PE(c.a);mm[k]=v;return v}finally{vs.pop()}},
gv=k=>{try{return get(k)}catch(e){return[3,EC(e)]}};
for(const id of F.readdirSync(I)){try{txt=F.readFileSync(`${I}/${id}/workbook.txt`,'utf8')}catch{continue}S={};ord=[];for(ln of txt.split('\n')){if(!ln)continue;p=ln.split('\t');ref=p[0];ct=p[1]||'';ord.push(ref);if(ct[0]=='='){try{a=tk(ct.slice(1))}catch{a=[['x']]}S[ref]={f:1,a}}else S[ref]={f:0,v:ct[0]=="'"?[1,ct.slice(1)]:ct=='TRUE'?[2,1]:ct=='FALSE'?[2,0]:/^-?\d+(\.\d+)?$/.test(ct)?[0,+ct]:[1,ct]}}
mm={};cy={};vs=[];out='';for(ref of ord){c=S[ref];if(!c.f)continue;try{v=get(ref)}catch(e){v=[3,EC(e)]}if(v[0]==4)v=[0,0];out+=ref+'\t'+(!v[0]?''+v[1]:v[0]==1?JSON.stringify(v[1]):v[0]==2?v[1]?'TRUE':'FALSE':v[1])+'\n'}F.mkdirSync(`${O}/${id}`,{recursive:true});F.writeFileSync(`${O}/${id}/values.txt`,out)}
