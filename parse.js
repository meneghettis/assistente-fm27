// Leitor de saves .fms do FM27 Mobile. Só lê; nunca grava no arquivo.
// Não usa posições fixas: cada tabela é achada por contagem, sequência de ids e marcas do formato.
// Atributos por posição do byte na ficha do jogador:
const RAW=33, REL=new Set([0,1,2,3,4,7,8,22,23,24,27,28,30,31,32]);
// descompactador zstd: fzstd 0.1.1, de Arjun Barrett, licença MIT
const fzstd=(()=>{const module={exports:{}},exports=module.exports;!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(['fzstd',f]):(typeof self!='undefined'?self:this).fzstd=f()}(function(){var _e={};"use strict";var r=ArrayBuffer,t=Uint8Array,e=Uint16Array,n=Int16Array,a=Uint32Array,s=Int32Array,i=function(r,e,n){if(t.prototype.slice)return t.prototype.slice.call(r,e,n);(null==e||e<0)&&(e=0),(null==n||n>r.length)&&(n=r.length);var a=new t(n-e);return a.set(r.subarray(e,n)),a},o=function(r,e,n,a){if(t.prototype.fill)return t.prototype.fill.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;++n)r[n]=e;return r},u=function(r,e,n,a){if(t.prototype.copyWithin)return t.prototype.copyWithin.call(r,e,n,a);for((null==n||n<0)&&(n=0),(null==a||a>r.length)&&(a=r.length);n<a;)r[e++]=r[n++]};_e.ZstdErrorCode={InvalidData:0,WindowSizeTooLarge:1,InvalidBlockType:2,FSEAccuracyTooHigh:3,DistanceTooFarBack:4,UnexpectedEOF:5};var h=["invalid zstd data","window size too large (>2046MB)","invalid block type","FSE accuracy too high","match distance too far back","unexpected EOF"],f=function(r,t,e){var n=Error(t||h[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,f),!e)throw n;return n},l=function(r,t,e){for(var n=0,a=0;n<e;++n)a|=r[t++]<<(n<<3);return a},v=function(r,t){return(r[t]|r[t+1]<<8|r[t+2]<<16|r[t+3]<<24)>>>0},c=function(r,e){var n=r[0]|r[1]<<8|r[2]<<16;if(3126568==n&&253==r[3]){var a=r[4],i=a>>5&1,o=a>>2&1,u=3&a,h=a>>6;8&a&&f(0);var c=6-i,b=3==u?4:u,y=l(r,c,b),p=h?1<<h:i,w=l(r,c+=b,p)+(1==h&&256),g=w;if(!i){var d=1<<10+(r[5]>>3);g=d+(d>>3)*(7&r[5])}g>2145386496&&f(1);var m=new t((1==e?w||g:e?0:g)+12);return m[0]=1,m[4]=4,m[8]=8,{b:c+p,y:0,l:0,d:y,w:e&&1!=e?e:m.subarray(12),e:g,o:new s(m.buffer,0,3),u:w,c:o,m:Math.min(131072,g)}}if(25481893==(n>>4|r[3]<<20))return v(r,4)+8;f(0)},b=function(r){for(var t=0;1<<t<=r;++t);return t-1},y=function(a,s,i){var o=4+(s<<3),u=5+(15&a[s]);u>i&&f(3);for(var h=1<<u,l=h,v=-1,c=-1,y=-1,p=h,w=new r(512+(h<<2)),g=new n(w,0,256),d=new e(w,0,256),m=new e(w,512,h),z=512+(h<<1),E=new t(w,z,h),k=new t(w,z+h);v<255&&l>0;){var A=b(l+1),T=o>>3,x=(1<<A+1)-1,F=(a[T]|a[T+1]<<8|a[T+2]<<16)>>(7&o)&x,S=(1<<A)-1,B=x-l-1,I=F&S;if(I<B?(o+=A,F=I):(o+=A+1,F>S&&(F-=B)),g[++v]=--F,-1==F?(l+=F,E[--p]=v):l-=F,!F)do{var U=o>>3;c=(a[U]|a[U+1]<<8)>>(7&o)&3,o+=2,v+=c}while(3==c)}(v>255||l)&&f(0);for(var D=0,M=(h>>1)+(h>>3)+3,W=h-1,O=0;O<=v;++O){var j=g[O];if(j<1)d[O]=-j;else for(y=0;y<j;++y){E[D]=O;do{D=D+M&W}while(D>=p)}}for(D&&f(0),y=0;y<h;++y){var C=d[E[y]]++,H=k[y]=u-b(C);m[y]=(C<<H)-h}return[o+7>>3,{b:u,s:E,n:k,t:m}]},p=function(r,n){var a=0,s=-1,i=new t(292),u=r[n],h=i.subarray(0,256),l=i.subarray(256,268),v=new e(i.buffer,268);if(u<128){var c=y(r,n+1,6),p=c[1],w=c[0]<<3,g=r[n+=u];g||f(0);for(var d=0,m=0,z=p.b,E=z,k=(++n<<3)-8+b(g);!((k-=z)<w);){var A=k>>3;if(h[++s]=p.s[d+=(r[A]|r[A+1]<<8)>>(7&k)&(1<<z)-1],(k-=E)<w)break;h[++s]=p.s[m+=(r[A=k>>3]|r[A+1]<<8)>>(7&k)&(1<<E)-1],z=p.n[d],d=p.t[d],E=p.n[m],m=p.t[m]}++s>255&&f(0)}else{for(s=u-127;a<s;a+=2){var T=r[++n];h[a]=T>>4,h[a+1]=15&T}++n}var x=0;for(a=0;a<s;++a)(I=h[a])>11&&f(0),x+=I&&1<<I-1;var F=b(x)+1,S=1<<F,B=S-x;for(B&B-1&&f(0),h[s++]=b(B)+1,a=0;a<s;++a){var I;++l[h[a]=(I=h[a])&&F+1-I]}var U=new t(S<<1),D=U.subarray(0,S),M=U.subarray(S);for(v[F]=0,a=F;a>0;--a){var W=v[a];o(M,a,W,v[a-1]=W+l[a]*(1<<F-a))}for(v[0]!=S&&f(0),a=0;a<s;++a){var O=h[a];if(O){var j=v[O];o(D,a,j,v[O]=j+(1<<F-O))}}return[n,{n:M,b:F,s:D}]},w=y(new t([81,16,99,140,49,198,24,99,12,33,196,24,99,102,102,134,70,146,4]),0,6)[1],g=y(new t([33,20,196,24,99,140,33,132,16,66,8,33,132,16,66,8,33,68,68,68,68,68,68,68,68,36,9]),0,6)[1],d=y(new t([32,132,16,66,102,70,68,68,68,68,36,73,2]),0,5)[1],m=function(r,t){for(var e=r.length,n=new s(e),a=0;a<e;++a)n[a]=t,t+=1<<r[a];return n},z=new t(new s([0,0,0,0,16843009,50528770,134678020,202050057,269422093]).buffer,0,36),E=m(z,0),k=new t(new s([0,0,0,0,0,0,0,0,16843009,50528770,117769220,185207048,252579084,16]).buffer,0,53),A=m(k,3),T=function(r,t,e){var n=r.length,a=t.length,s=r[n-1],i=(1<<e.b)-1,o=-e.b;s||f(0);for(var u=0,h=e.b,l=(n<<3)-8+b(s)-h,v=-1;l>o&&v<a;){var c=l>>3;t[++v]=e.s[u=(u<<h|(r[c]|r[c+1]<<8|r[c+2]<<16)>>(7&l))&i],l-=h=e.n[u]}l==o&&v+1==a||f(0)},x=function(r,t,e){var n=6,a=t.length+3>>2,s=a<<1,i=a+s;T(r.subarray(n,n+=r[0]|r[1]<<8),t.subarray(0,a),e),T(r.subarray(n,n+=r[2]|r[3]<<8),t.subarray(a,s),e),T(r.subarray(n,n+=r[4]|r[5]<<8),t.subarray(s,i),e),T(r.subarray(n),t.subarray(i),e)},F=function(r,n,a){var s,u=n.b,h=r[u],l=h>>1&3;n.l=1&h;var v=h>>3|r[u+1]<<5|r[u+2]<<13,c=(u+=3)+v;if(1==l){if(u>=r.length)return;return n.b=u+1,a?(o(a,r[u],n.y,n.y+=v),a):o(new t(v),r[u])}if(!(c>r.length)){if(0==l)return n.b=c,a?(a.set(r.subarray(u,c),n.y),n.y+=v,a):i(r,u,c);if(2==l){var m=r[u],F=3&m,S=m>>2&3,B=m>>4,I=0,U=0;F<2?1&S?B|=r[++u]<<4|(2&S&&r[++u]<<12):B=m>>3:(U=S,S<2?(B|=(63&r[++u])<<4,I=r[u]>>6|r[++u]<<2):2==S?(B|=r[++u]<<4|(3&r[++u])<<12,I=r[u]>>2|r[++u]<<6):(B|=r[++u]<<4|(63&r[++u])<<12,I=r[u]>>6|r[++u]<<2|r[++u]<<10)),++u;var D=a?a.subarray(n.y,n.y+n.m):new t(n.m),M=D.length-B;if(0==F)D.set(r.subarray(u,u+=B),M);else if(1==F)o(D,r[u++],M);else{var W=n.h;if(2==F){var O=p(r,u);I+=u-(u=O[0]),n.h=W=O[1]}else W||f(0);(U?x:T)(r.subarray(u,u+=I),D.subarray(M),W)}var j=r[u++];if(j){255==j?j=32512+(r[u++]|r[u++]<<8):j>127&&(j=j-128<<8|r[u++]);var C=r[u++];3&C&&f(0);for(var H=[g,d,w],L=2;L>-1;--L){var Z=C>>2+(L<<1)&3;if(1==Z){var q=new t([0,0,r[u++]]);H[L]={s:q.subarray(2,3),n:q.subarray(0,1),t:new e(q.buffer,0,1),b:0}}else 2==Z?(u=(s=y(r,u,9-(1&L)))[0],H[L]=s[1]):3==Z&&(n.t||f(0),H[L]=n.t[L])}var G=n.t=H,J=G[0],K=G[1],N=G[2],P=r[c-1];P||f(0);var Q=(c<<3)-8+b(P)-N.b,R=Q>>3,V=0,X=(r[R]|r[R+1]<<8)>>(7&Q)&(1<<N.b)-1,Y=(r[R=(Q-=K.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<K.b)-1,$=(r[R=(Q-=J.b)>>3]|r[R+1]<<8)>>(7&Q)&(1<<J.b)-1;for(++j;--j;){var _=N.s[X],rr=N.n[X],tr=J.s[$],er=J.n[$],nr=K.s[Y],ar=K.n[Y],sr=1<<nr,ir=sr+((r[R=(Q-=nr)>>3]|r[R+1]<<8|r[R+2]<<16|r[R+3]<<24)>>>(7&Q)&sr-1);R=(Q-=k[tr])>>3;var or=A[tr]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<k[tr])-1);R=(Q-=z[_])>>3;var ur=E[_]+((r[R]|r[R+1]<<8|r[R+2]<<16)>>(7&Q)&(1<<z[_])-1);if(R=(Q-=rr)>>3,X=N.t[X]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<rr)-1),R=(Q-=er)>>3,$=J.t[$]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<er)-1),R=(Q-=ar)>>3,Y=K.t[Y]+((r[R]|r[R+1]<<8)>>(7&Q)&(1<<ar)-1),ir>3)n.o[2]=n.o[1],n.o[1]=n.o[0],n.o[0]=ir-=3;else{var hr=ir-(0!=ur);hr?(ir=3==hr?n.o[0]-1:n.o[hr],hr>1&&(n.o[2]=n.o[1]),n.o[1]=n.o[0],n.o[0]=ir):ir=n.o[0]}for(L=0;L<ur;++L)D[V+L]=D[M+L];M+=ur;var fr=(V+=ur)-ir;if(fr<0){var lr=-fr,vr=n.e+fr;for(lr>or&&(lr=or),L=0;L<lr;++L)D[V+L]=n.w[vr+L];V+=lr,or-=lr,fr=0}for(L=0;L<or;++L)D[V+L]=D[fr+L];V+=or}if(V!=M)for(;M<D.length;)D[V++]=D[M++];else V=D.length;a?n.y+=V:D=i(D,0,V)}else if(a){if(n.y+=B,M)for(L=0;L<B;++L)D[L]=D[M+L]}else M&&(D=i(D,M));return n.b=c,D}f(2)}},S=function(r,e){if(1==r.length)return r[0];for(var n=new t(e),a=0,s=0;a<r.length;++a){var i=r[a];n.set(i,s),s+=i.length}return n};function B(r,t){for(var e=[],n=+!t,a=0,s=0;r.length;){var i=c(r,n||t);if("object"==typeof i){for(n?(t=null,i.w.length==i.u&&(e.push(t=i.w),s+=i.u)):(e.push(t),i.e=0);!i.l;){var o=F(r,i,t);o||f(5),t?i.e=i.y:(e.push(o),s+=o.length,u(i.w,0,o.length),i.w.set(o,i.w.length-o.length))}a=i.b+4*i.c}else a=i;r=r.subarray(a)}return S(e,s)}_e.decompress=B;var I=function(){function r(r){this.ondata=r,this.c=[],this.l=0,this.z=0}return r.prototype.push=function(r,e){if("number"==typeof this.s){var n=Math.min(r.length,this.s);r=r.subarray(n),this.s-=n}var a=r.length+this.l;if(!this.s){if(e){if(!a)return void this.ondata(new t(0),!0);a<5&&f(5)}else if(a<18)return this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),"number"==typeof(this.s=c(r)))return this.push(r,e)}if("number"!=typeof this.s){if(a<(this.z||3))return e&&f(5),this.c.push(r),void(this.l=a);if(this.l&&(this.c.push(r),r=S(this.c,a),this.c=[],this.l=0),!this.z&&a<(this.z=2&r[this.s.b]?4:3+(r[this.s.b]>>3|r[this.s.b+1]<<5|r[this.s.b+2]<<13)))return e&&f(5),this.c.push(r),void(this.l=a);for(this.z=0;;){var s=F(r,this.s);if(!s){e&&f(5);var i=r.subarray(this.s.b);return this.s.b=0,this.c.push(i),void(this.l+=i.length)}if(this.ondata(s,!1),u(this.s.w,0,s.length),this.s.w.set(s,this.s.w.length-s.length),this.s.l){var o=r.subarray(this.s.b);return this.s=4*this.s.c,void this.push(o,e)}}}else e&&f(5)},r}();_e.Decompress=I;return _e});return module.exports})();
function parseSave(buf,say=()=>{}){
  const d=new Uint8Array(buf),v=new DataView(buf),N=d.length,td=new TextDecoder('utf-8',{fatal:true});
  const u16=o=>v.getUint16(o,true),u32=o=>v.getUint32(o,true),NIL=0xffffffff;
  const fail=m=>{throw new Error(m)};
  const str=(o,max)=>{if(o+4>N)return null;const n=u32(o);if(n<1||n>=max||o+4+n>N)return null;
    try{const t=td.decode(d.subarray(o+4,o+4+n));return /[\u0000-\u001f]/.test(t)?null:[t,o+4+n]}catch{return null}};
  // cabeçalho: nome, nome curto, sigla, clube, data do jogo
  let h=str(0,100),h2=h&&str(h[1],100),h3=h2&&str(h2[1],20);
  if(!h3)fail('Este arquivo não parece um save do FM27 Mobile.');
  const myClub=u32(h3[1]),day=u16(h3[1]+28),year=u16(h3[1]+30);
  if(year<2020||year>2200||day>366)fail('Não reconheci a data do jogo neste save.');
  say('Lendo nomes',5);
  let names=null,p=0;
  for(let o=h3[1];o<60000&&!names;o++){
    const c=u32(o);if(c<5000||c>1e6)continue;
    let q=o+4,L=[],ok=true;
    for(let i=0;i<c;i++){const n=q+4<=N?u32(q):999;if(n>120){ok=false;break}
      if(i<40){const s=n?str(q,121):['',q+4];if(!s){ok=false;break}}
      L.push(q);q+=4+n}
    if(ok&&L.length===c){names=L;p=q}
  }
  if(!names)fail('Não achei a tabela de nomes neste save.');
  const nm=i=>{const o=names[i];return o===undefined?'?':new TextDecoder().decode(d.subarray(o+4,o+4+u32(o)))};
  say('Lendo pessoas',15);
  let pc=0;const isP=(o,i)=>{if(o+30>N||u32(o)!==i)return false;const y=u16(o+22);return u16(o+20)<367&&y>1900&&y<=year};
  for(let o=p;o<p+64&&!pc;o++){const c=u32(o);if(c>5000&&c<1e6)for(const g of[5,4])if(isP(o+g,0)){pc=c;p=o+g;break}}
  if(!pc)fail('Não achei a tabela de pessoas neste save.');
  const P=[];let o=p,maxF=0,maxL=0;
  for(let i=0;i<pc;i++){
    if(i){let q=o+60,e=o+4000;while(q<e&&!isP(q,i))q++;if(q>=e)fail('A tabela de pessoas parou no registro '+i+' de '+pc+'.');o=q}
    P.push(o)
  }
  // fim das pessoas: contagem de jogadores e a ficha 0
  say('Lendo jogadores',30);
  let jc=0,q=o+60;
  for(;q<o+4000;q++){const c=u32(q);if(c>5000&&c<1e6&&u32(q+4)===0&&[82,101].some(a=>u32(q+4+a)===1&&[82,101].some(b=>u32(q+4+a+b)===2))){jc=c;q+=4;break}}
  if(!jc)fail('Não achei as fichas de jogadores neste save.');
  const R=[q];
  for(let i=1;i<jc;i++){let x=R[i-1]+70,e=x+400;const un=u32(R[i-1]+78),nx=R[i-1]+82+19*un;if(un<20&&u32(nx)===i)x=nx;else if(u32(R[i-1]+82)===i)x=R[i-1]+82;else while(x<e&&u32(x)!==i)x++;
    if(x>=e)fail('As fichas de jogadores pararam em '+i+' de '+jc+'.');R.push(x)}
  say('Lendo clubes',45);
  const C=new Map,nat={},cand={};let last=-1,end=0;
  for(let i=R[jc-1]+70;i<N-200;i++){
    if(d[i+2]|d[i+3])continue;const id=u32(i);
    if(last>=0?(id<=last||id>last+12):id!==0)continue;
    const a=str(i+8,100);if(!a||d[a[1]]>15)continue;
    const b=str(a[1]+1,80);if(!b||d[b[1]]>15)continue;
    const c=str(b[1]+1,20);if(!c)continue;
    const e=str(c[1],20);let s=e?e[1]:c[1]+4;const f=str(s,20);s=f?f[1]:s+4;const n=u16(s)<400?u16(s):-1;
    if(n>=0&&!f&&e&&c[0].length===3&&c[0]===e[0])(cand[n]=cand[n]||[]).push([b[0],c[0],a[0]]);
    C.set(id,{id,n:b[0],nat:n,at:b[1],o:i,div:-1,sq:[]});last=id;end=b[1];i=b[1]+60
    if(C.size>3000&&!C.has(myClub)&&id>myClub+5000)break;
  }
  // seleção principal = a que também tem versão sub-21
  const club=[...C.values()],cn=new Set(club.map(c=>c.n));
  for(const n in cand)nat[n]=(cand[n].find(x=>cn.has(x[0]+' S21')||cn.has(x[2]+' S21')||cn.has(x[0]+' U21'))||cand[n][0]).slice(0,2);
  if(!C.has(myClub))fail('Não achei o seu clube na lista de clubes.');
  say('Lendo ligas',55);
  const comp={};let lc=-1;
  for(let i=end;i<Math.min(end+600000,N-200);i++){
    if(d[i+1]>8||d[i+9]|d[i+8]|d[i+7])continue;const id=u16(i);if(id<lc||id>lc+60)continue;
    const a=str(i+6,100);if(!a||d[a[1]]>1||a[0].length<3)continue;const b=str(a[1]+1,80);if(!b||d[b[1]]>1)continue;const c=str(b[1]+1,12);if(!c)continue;
    comp[id]=b[0];lc=id;i=c[1]+10
  }
  // nomes: três tabelas (sobrenome, nome, apelido) de 16 bytes por linha
  say('Ligando nomes',62);
  const T=[],nc=names.length;
  const isT=x=>u32(x+4)===0&&u32(x+20)===1&&u32(x+36)===2&&u32(x)<nc&&u32(x+16)<nc&&u32(x+32)<nc;
  let i=end;
  for(;i<N-80&&T.length<3;i++){if(d[i]!==255||u32(i)!==NIL||u32(i+4)!==NIL)continue;const c=u32(i+8);
    if(c<200||c>1e6||!isT(i+12)||i+12+16*c>N)continue;let g=3;while(g<c&&u32(i+16+16*g)===g)g++;if(g<Math.min(c,200))continue;T.push([i+12,g]);i+=11+16*g-24}
  if(T.length<3)fail('Não achei as tabelas que ligam os nomes neste save.');
  const tn=(t,i)=>i<T[t][1]?nm(u32(T[t][0]+16*i)):'?';
  say('Lendo contratos',72);
  const K=new Map,ptop=P.length;
  for(let i=end,e=T[0][0];i<e;i++){
    if(d[i+18]!==year+12>>8&&d[i+18]!==year>>8)continue;
    const t=d[i+6];if(t<1||t>4||d[i+5]||d[i+4]>15||d[i+10]||d[i+9]>3||u32(i+11)||u16(i+19))continue;
    const y=u16(i+17);if(y<year||y>year+12||u16(i+15)>366)continue;
    const pi=u32(i+2),cl=u16(i);if(pi>=ptop||!C.has(cl))continue;
    if(!K.has(pi))K.set(pi,[]);K.get(pi).push([cl,u32(i+7),y,d[i+46],u16(i+15),d[i-4],u16(i-3),d[i+21],u16(i+40)]);
  }
  // 13 = acertado, 30 = compra amarrada no fim do empréstimo. Medido entre saves: os dois se cumprem; 0, 1, 6 e 19 quase nunca
  const fechado=z=>z[5]===30||z[5]===13&&(day-z[6]+365)%365<160&&z[8]>=year-1?1:0;
  say('Montando elencos',84);
  const out=[],has=new Uint8Array(ptop);
  for(let i=0;i<ptop;i++){
    const o=P[i],e=i+1<ptop?P[i+1]:o+110;let j=0;
    for(let k=o+50;k<o+92&&k+20<=e;k++)if(u32(k)===NIL&&u32(k+4)===NIL&&u32(k+8)===NIL&&u32(k+12)===NIL&&u32(k+16)===NIL){j=k;break}
    // quem também tem função na comissão ocupa um dos cinco espaços vazios: confirma pelo clube, pela data e pelos atributos
    if(!j)for(let k=o+50;k<o+92&&k+20<=e;k++){const c=u32(k-22),y=u16(k-16);if(u32(k-4)>=jc||(c!==NIL&&!C.has(c))||y<1995||y>year||u16(k-18)>366)continue;let ok=1,q=0;for(let z=k-12;z<k-4;z++)if(d[z]<1||d[z]>20)ok=0;for(let z=0;z<4;z++)if(u32(k+4*z)===NIL)q++;else if(u32(k+4*z)>2e5)ok=0;if(ok&&q===3){j=k;break}}
    if(!j)continue;const id=u32(j-4);if(id>=jc)continue;
    const b=R[id],ca=d[b+59],pa=Math.max(ca,d[b+61]);if(ca<20||ca>200||pa>200)continue;
    const own=u32(j-22),ks=K.get(i)||[],k=ks.find(x=>x[0]===own&&x[5]===255)||ks.find(x=>x[0]===own)||ks.find(x=>x[5]===255)||null,cn=u32(o+16);
    const raw=[];for(let z=0;z<RAW;z++)raw.push(v.getInt8(b+8+z));
    has[i]=1;
    // indisponível: itens de 19 bytes (tipo, início, fim); tipo 14 é lesão longa, 11 é suspensão
    let ou=0;const un=u32(b+78);if(un<9)for(let z=0;z<un;z++){const q=b+82+19*z,t=d[q],ey=u16(q+9),em=d[q+8],ed=u16(q+6);if(em>11||ed<1||ed>31||ey<year)continue;const e=ey*1e4+(em+1)*100+ed,dt=new Date(Date.UTC(year,0,1+day)),n=dt.getUTCFullYear()*1e4+(dt.getUTCMonth()+1)*100+dt.getUTCDate();if(e>=n)ou=t===14||ou===1?1:Math.max(ou,e)}
    out.push({i,f:id,uid:u32(o+4),n:cn!==NIL?tn(2,cn):tn(1,u32(o+8))+' '+tn(0,u32(o+12)),y:u16(o+22),d:u16(o+20),nat:u16(o+24),n2:((c)=>c>0&&c<6?Array.from({length:c},(_,z)=>u16(o+28+2*z)):[])(u16(o+26)),
      own:C.has(own)?own:own===NIL?-1:-2,sq:-1,jy:u16(j-16),jd:u16(j-18),w:k?k[1]:0,end:k?k[2]:0,st:k?k[3]:0,ed:k?k[4]:0,li:k&&k[5]===255?k[7]&67:0,cc:k&&k[5]===255&&k[0]!==own?k[0]:undefined,mk:ks.some(z=>z[0]!==own&&fechado(z))?1:0,ng:(l=>l.length?l:undefined)([...new Map(ks.filter(z=>z[5]!==255&&z[0]!==own).sort((a,b)=>fechado(a)-fechado(b)).map(z=>[z[0],[z[0],z[5],z[1],z[2],z[6]]])).values()]),ca,pa,rep:u16(b+63),rw:u16(b+67),inj:d[b+25],con:d[b+22],pr:d[j-7],dt:d[j-10],ou,val:0,raw,pos:[...d.subarray(b+42,b+57)],ft:[d[b+57],d[b+58]]});
  }
  // valor de mercado (libras): o jogo só guarda o do elenco do usuário e de parte dos mais conhecidos
  {const m=new Map(out.map(x=>[x.i,x]));for(let i=Math.floor(N*.8);i<N-24;i++){if(d[i+10]!==255||d[i+11]!==255)continue;const x=m.get(u32(i));if(!x||x.val||x.own<0||u16(i+4)!==x.nat||u16(i+8)!==(x.own&65535))continue;const v=u32(i+12);if(v>=5e4&&v<=4e8)x.val=v}}
  const isNat=c=>{const q=nat[c.nat][0];return c.n===q||c.n.startsWith(q+' ')&&/^( [SU]\d+| B| Ol.*)$/.test(c.n.slice(q.length))};
  const at=new Map(out.map(x=>[x.i,x]));
  club.forEach((c,ix)=>{
    const lim=Math.min(ix+1<club.length?club[ix+1].o:c.at+9000,c.at+9000);
    for(let k=c.at+80;k<Math.min(c.at+300,lim);k++)if(d[k]===255&&d[k+1]===255&&d[k+2]===0){c.div=u16(k-2);break}
    for(let k=c.at+150;k<lim-160;k++)if(d[k]===40&&d[k+1]===0){
      if(!comp[c.div]||nat[c.nat]&&isNat(c))break;const s=new Set;let n=0,g=0;for(let z=0;z<40;z++){const x=u32(k+2+4*z);if(x===NIL)continue;n++;if(x<ptop&&has[x])g++;s.add(x)}
      if(n>=11&&s.size===n&&g>=.9*n){for(const x of s){const y=at.get(x);if(y&&(y.sq<0||c.id!==y.own))y.sq=c.id}c.ok=1;break}
    }
  });
  // comissão: quatro tabelas logo depois dos jogadores (atributos, treinadores, olheiros, fisioterapeutas)
  const staff=[];try{
    const tb=[];let z=R[jc-1]+78;
    while(tb.length<4&&z<R[jc-1]+3e6){
      while(!(u32(z)===NIL&&u32(z+4)===NIL&&u32(z+8)<1e5&&u32(z+8)>20&&u32(z+12)===0)&&z<R[jc-1]+3e6)z++;
      const n=u32(z+8),b=z+12;let w=0;for(let c=6;c<70&&!w;c++){w=c;for(let q=1;q<20;q++)if(u32(b+c*q)!==q){w=0;break}}
      if(!w){z++;continue}tb.push([b,n,w]);z=b+n*w}
    if(tb.length===4&&tb[1][2]===7&&tb[2][2]===7&&tb[3][2]===7)for(let i=0;i<ptop;i++){
      const o=P[i],n2=u16(o+26);if(n2>8)continue;const q=o+62+2*n2;
      for(let t=1;t<4;t++){const id=u32(q+4*(t+1));if(id>=tb[t][1])continue;const r=tb[t][0]+7*id;if(u32(r)!==id)continue;
        const ai=u32(q+4),a=t===1&&ai<tb[0][1]?tb[0][0]+tb[0][2]*ai:0,cl=u32(o+44+2*n2),cn=u32(o+16);
        staff.push([t,cn!==NIL?tn(2,cn):tn(1,u32(o+8))+' '+tn(0,u32(o+12)),u16(o+22),u16(o+20),cl===NIL?-1:C.has(cl)?cl:-2,d[r+4],d[r+5],d[r+6],a?u16(a+8):0]);break}
    }}catch{}
  for(const x of out)if(x.sq<0)x.sq=x.own;
  say('Pronto',100);
  // preço que o clube pede (libras): uma linha por ficha de jogador, com fim fixo
  try{const e=[];for(let z=Math.floor(end);z<T[0][0]&&e.length<=jc;z++)if(d[z]===204&&d[z+1]===0&&d[z+2]===179&&d[z+3]===7&&d[z+4]===204&&d[z+5]===0&&d[z+6]===179&&d[z+7]===7&&d[z+8]===0&&d[z+9]===0){e.push(z+10);z+=60}
    if(e.length===jc)for(const x of out){const a=x.f?e[x.f-1]:e[0]-129,n=d[a+45];if(d[a+30]<=20)x.mo=d[a+30];{const l=[],g=[];for(let w=31;w<36;w++)if(d[a+w]&&d[a+w]<=10)l.push(d[a+w]);for(let w=16;w<30;w+=2){const c=u16(a+w);if(c!==65535&&C.has(c)&&c!==x.own)g.push(c)}if(l.length)x.fo=l;if(g.length&&d[a+11]<=7)x.it=g}if(n>8||x.own<0)continue;const w=u32(a+46+5*n);if(!u32(a+50+5*n)&&w>=500&&w<6e8)x.ask=w}}catch{}
  // carreira: temporada, jogos, gols, nota média, clube e taxa; cada linha aponta para a próxima
  try{let h=0,cn=0;// quantidade seguida de linhas de 16 bytes; linhas de quem saiu do jogo são reaproveitadas, então confere uma amostra em vez do começo
    const lm=year-1970+1,rw=(o,c)=>{if(d[o]<8||d[o]>lm||u16(o+6)>1000&&u16(o+6)!==65535)return false;const nx=u32(o+12),cl=u16(o+8);return(nx===NIL||nx<c)&&(cl===65535||C.has(cl))};
    for(let z=T[2][0];z<N-80&&!h;z++){if(d[z+3]||d[z+4]<8||d[z+4]>lm)continue;const c=u32(z);if(c<1e5||c>5e6||z+4+16*c>N)continue;let k=0;while(k<8&&rw(z+4+16*k,c))k++;if(k<8)continue;let g=0;for(let q=0;q<400;q++)if(rw(z+4+16*Math.floor(c*q/400),c))g++;if(g>=360){h=z+4;cn=c}}
    if(h){const lim=year-1970-4;for(const x of out){let k=u32(R[x.f]+4),g=0;const l=[];while(k<cn&&g++<60){const o=h+16*k;if(d[o]>=lim&&d[o]<=year-1970+1)l.push([d[o]+1970,u16(o+8),d[o+1],d[o+2],u16(o+6)<=1000?u16(o+6):0,d[o+3],u16(o+10)]);k=u32(o+12)}if(l.length)x.cr=l;const e=l[l.length-1];if(x.own===myClub&&x.sq===myClub&&e&&e[6]===65534&&e[0]===year&&e[1]!==myClub&&C.has(e[1]))x.sq=e[1],x.lo=1}}}catch{}
  // arquivos internos compactados: índice, calendário e placares
  let fx=null;try{let a=-1;for(let z=N-24;z>N*.9;z--)if(d[z]===102&&d[z+1]===109&&d[z+2]===102&&d[z+3]===46&&d[z+24]===40&&d[z+25]===181&&d[z+26]===47&&d[z+27]===253)a=z;
    if(a>0){const b0=a+24,ix=fzstd.decompress(d.subarray(b0+u32(a+7)-8,N-4)),iv=new DataView(ix.buffer,ix.byteOffset,ix.length),L={};
      for(let z=0;z<ix.length-40;z++){const n=iv.getUint32(z,true);if(n<2||n>40||z+n+36>ix.length||iv.getUint32(z+4+n,true)!==4||ix[z+8+n]!==46||ix[z+9+n]!==100)continue;let g=0;for(let w=0;w<n;w++)if(ix[z+4+w]<32||ix[z+4+w]>126)g=1;if(g)continue;L[td.decode(ix.subarray(z+4,z+4+n))]=[iv.getUint32(z+12+n,true),iv.getUint32(z+20+n,true)];z+=n+27}
      const get=k=>L[k]&&fzstd.decompress(d.subarray(b0+L[k][0],b0+L[k][0]+L[k][1])),rg=get('rgman'),cm={};
      if(rg){const q=new DataView(rg.buffer,rg.byteOffset,rg.length);for(let z=16,k=0;z+24<=rg.length;z+=24,k++){if(q.getUint32(z,true)!==k)break;cm[k]=q.getUint32(z+4,true)}}
      const m=get('fix_man');if(m){const q=new DataView(m.buffer,m.byteOffset,m.length),U=o=>q.getUint32(o,true),H=o=>q.getUint16(o,true),mx=club[club.length-1].id+1,mine=C.get(myClub).div,dv=x=>{const c=C.get(x);return c?c.div:-1};fx=[];
        for(let z=60;z<m.length-40;z++){const y=H(z+14);if(y<year-1||y>year+2||m[z+2]|m[z+3]|m[z+8]|m[z+9])continue;const p=U(z),r=U(z+6),t=H(z+12);if(p>=mx||r>=mx||p===r||(t&511)>366||m[z-2]!==2&&m[z-2]!==34)continue;
          if(p===myClub||r===myClub||dv(p)===mine&&dv(r)===mine){const k=U(z-10),pl=m[z-43]===1&&m[z-42]===31&&U(z-41)===NIL&&m[z-36]===255&&m[z-31]===255;
            // [ano, dia, casa, fora, campeonato, rodada, gols casa, gols fora]
            fx.push([y,(t&511)-1,p,r,cm[k]===undefined?-1:cm[k],m[z+31]===0&&m[z+32]===255&&m[z+34]===255?m[z+33]+1:0,pl?m[z-37]:-1,pl?m[z-32]:-1])}
          z+=15}
        fx.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}}}catch{fx=null}
  // verba de transferências (libras): uma ficha por clube, na ordem do número do clube
  let wb=0;const bd={};try{ // wb: orçamento salarial do clube do treinador, na mesma unidade dos salários
    const q=o=>v.getInt32(o+4,true)*4294967296+u32(o),ok=o=>{if(o<0||o+140>N||(d[o+8]>9&&d[o+8]<250)||d[o+12]||d[o+131]>1)return false;const b=q(o);if(b<-2e9||b>2e10)return false;for(let z=117;z<129;z++)if(d[o+z]!==255&&d[o+z]>20)return false;return true},nx=o=>o+132+(d[o+131]===1?68:0),M=2e7;
    let e=-1;for(let z=end;z<Math.min(N-60,T[0][0]);z++)if(d[z+1]===45&&d[z+2]===49&&u32(z)===M&&!u32(z+4)&&u32(z+8)===M&&u32(z+16)===M&&u32(z+24)===M&&u32(z+32)===M){e=z-65;break}
    if(e>0){const nc=club[club.length-1].id+1;let n=0,o=e;while(n<nc&&ok(o)){o=nx(o);n++}
      const k0=nc-n;let st=-1,qt=0;for(let z=e-132*k0;z>=e-200*k0-1&&z>0;z--){let x=z,k=0;while(k<k0&&x<e&&ok(x)){x=nx(x);k++}if(k===k0&&x===e){if(st<0||nx(z)!==nx(st))qt++;if(st<0)st=z}}
      if(k0>0&&qt===1){let x=st;for(let k=0;k<nc;k++){const c=C.get(k);if(c&&(c.div>=0||k===myClub)){const b=q(x);if(b>=0)bd[k]=b;if(k===myClub){const w=q(x+9);if(w>0&&w<5e6)wb=w}}x=nx(x)}}}
  }catch{}
  // números da temporada do clube do treinador: listas seguidas de (jogador, quantidade) — gols, assistências, 0, sem levar gol, jogos, melhor em campo.
  // só vale se os gols baterem com os placares de liga e copa
  try{if(fx){const by=new Map(out.map(p=>[p.i,p])),ls=o=>{const n=u32(o);if(!n||n>90)return n===0?[]:null;const l=[],s=new Set;for(let k=0;k<n;k++){const i=u32(o+4+6*k),w=u16(o+8+6*k);if(!w||w>400||!by.has(i)||s.has(i))return null;s.add(i);l.push([i,w])}return l},sz=l=>4+6*l.length,sm=l=>l.reduce((a,x)=>a+x[1],0),
    // o save guarda placares de mais de uma temporada: tenta primeiro os jogos depois da última pausa longa
    td=fx.filter(g=>(g[2]===myClub||g[3]===myClub)&&g[6]>=0&&comp[g[4]]),dd=g=>g[0]*365+g[1],ini=[0];td.forEach((g,i)=>{if(i&&dd(g)-dd(td[i-1])>34)ini.unshift(i)});
    let ok=0;for(const k0 of ini){if(ok)break;const pj=td.slice(k0),gf=pj.reduce((a,g)=>a+(g[2]===myClub?g[6]:g[7]),0),gs=pj.length;
    if(gs)for(let z=Math.floor(end);z<N-900;z++){if(d[z+1]||d[z+2]||d[z+3]||!d[z]||d[z]>60||d[z+6]>3||d[z+7]||d[z+9])continue;
      const g=ls(z);if(!g||!g.length||sm(g)>gf||sm(g)<gf-Math.max(2,gf*.12))continue;let o=z+sz(g);const a=ls(o);if(!a)continue;o+=sz(a);if(u32(o))continue;o+=4;const c=ls(o);if(!c)continue;o+=sz(c);const j=ls(o);if(!j||j.length<11)continue;o+=sz(j);const mx=Math.max(...j.map(x=>x[1]));
      if(mx>gs||sm(j)<gs*11||sm(j)>gs*16)continue;const m=ls(o)||[];
      const put=(l,k)=>{for(const[i,w]of l){const p=by.get(i);(p.se=p.se||[0,0,0,0,0])[k]=w}};put(j,0);put(g,1);put(a,2);put(c,3);put(m,4);for(const x of out)if(x.lo&&x.se)x.sq=myClub;ok=1;break}}}}catch{}
  // partidas do clube do treinador, desde o começo da carreira: vinte fichas de 72 bytes por time, com o jogador numerado de 1 a 20 em +23.
  // [ano, dia, casa, fora, campeonato, gols, chutes, no alvo, gols esperados x100, passes, passes certos (casa e fora), instruções da tática (duas palavras), nome da formação, posição das onze vagas]
  const jg=[];try{const s=(z,o)=>{let x=0;for(let i=0;i<20;i++)x+=d[z+72*i+o];return x};
    // formação: o nome fica 1247 bytes antes das instruções; as onze vagas, 1215 antes (bits 0 a 6: linha; 7 a 11: lado)
    const fo=k=>{let n='';for(let o=k-1247;n.length<30&&d[o]>31&&d[o]<127;o++)n+=String.fromCharCode(d[o]);const p=Array.from({length:11},(_,i)=>u16(k-1215+2*i)),b1=x=>x&&!(x&(x-1));return[/^\d-\d/.test(n)?n:'',p[0]===1&&p.every((x,i)=>x<4096&&b1(x&127)&&(i?b1(x>>7):!(x>>7)))?p:0]};
    for(let z=Math.max(2700,Math.floor(N*.4));z<N-3400;z++){if(d[z+23]!==1||d[z+95]!==2||d[z+167]!==3||d[z+239]!==4||d[z+311]!==5)continue;
      const h=u16(z-1020),a=u16(z-1018),dy=u16(z-1016),y=u16(z-1014),c=z+1688;if(h!==myClub&&a!==myClub||h===a||y<year-30||y>year+1||dy>366||d[c+23]!==1||d[c+95]!==2)continue;
      let k=-1;for(let q=z-1030;q>z-2800;q--){let n=0;while(n<11&&d[q-n]===18)n++;if(n===11){k=q-10;break}}
      jg.push([y,dy,h,a,u16(z-1023),d[z-47],d[z-20],d[z+1500],d[c+1500],d[z+1501],d[c+1501],u16(z+1524),u16(c+1524),s(z,7),s(c,7),s(z,8),s(c,8),k<0?0:u32(k-104),k<0?0:u32(k-96),...k<1300?['',0]:fo(k)]);z=c+1000}}catch{}
  const ds={};for(const c of club)if(c.ok&&c.div>=0&&comp[c.div])ds[c.div]=(ds[c.div]||0)+1;
  return{v:5.2,wb,jg,bd,fx,cn:comp,my:myClub,day,year,people:ptop,staff,players:out,
    clubs:club.filter(c=>c.ok||c.id===myClub).map(c=>[c.id,c.n,c.nat,c.div]),
    names:Object.fromEntries(club.map(c=>[c.id,c.n])),nat,
    comps:Object.fromEntries(Object.keys(ds).filter(k=>ds[k]>=8&&ds[k]<=40).map(k=>[k,comp[k]]))};
}
function peek(buf){ // só o cabeçalho, para escolher o save mais novo
  const v=new DataView(buf);let o=0,s='';
  for(let i=0;i<3;i++){const n=v.getUint32(o,true);if(n<1||n>100)throw 0;if(i===1)s=new TextDecoder().decode(new Uint8Array(buf,o+4,n));o+=4+n}
  return{club:s,day:v.getUint16(o+28,true),year:v.getUint16(o+30,true)};
}
if(typeof module!=='undefined')module.exports={parseSave,peek};
else if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=async e=>{
  try{const r=parseSave(await e.data.arrayBuffer(),(t,p)=>self.postMessage({t,p}));self.postMessage({r})}
  catch(x){self.postMessage({err:x&&x.message||String(x)})}
};
