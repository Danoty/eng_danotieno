/* Small, offline, QR version 5-L, byte mode encoder; fixed valid mask 0.
   Intended for ASCII/UTF-8 portfolio URLs up to 106 bytes. ISO QR code mathematics. */
function danQR(url){
  if(!url)return null;
  const bytes=Array.from(new TextEncoder().encode(url));if(bytes.length>106)return null;
  const bits=[];function append(v,n){for(let i=n-1;i>=0;i--)bits.push(v>>>i&1)}
  append(4,4);append(bytes.length,8);bytes.forEach(b=>append(b,8));append(0,Math.min(4,864-bits.length));while(bits.length%8)bits.push(0);
  const data=[];for(let n=0;n<bits.length;n+=8){let b=0;for(let i=0;i<8;i++)b=b*2+bits[n+i];data.push(b)}
  for(let i=0;data.length<108;i++)data.push(i%2?17:236);
  const ex=Array(512),log=Array(256);let x=1;for(let i=0;i<255;i++){ex[i]=x;log[x]=i;x<<=1;if(x&256)x^=285}for(let i=255;i<512;i++)ex[i]=ex[i-255];const mul=(a,b)=>a&&b?ex[log[a]+log[b]]:0;
  let g=[1];for(let i=0;i<26;i++){let ng=Array(g.length+1).fill(0);g.forEach((v,j)=>{ng[j]^=v;ng[j+1]^=mul(v,ex[i])});g=ng}
  let rem=data.concat(Array(26).fill(0));for(let i=0;i<108;i++){const v=rem[i];if(v)for(let j=0;j<g.length;j++)rem[i+j]^=mul(g[j],v)}
  const code=data.concat(rem.slice(108)),N=37,m=Array.from({length:N},()=>Array(N).fill(null));
  function set(r,c,b){if(r>=0&&r<N&&c>=0&&c<N)m[r][c]=!!b}
  function finder(r,c){for(let y=-1;y<=7;y++)for(let xx=-1;xx<=7;xx++){const on=y>=0&&y<7&&xx>=0&&xx<7&&(y===0||y===6||xx===0||xx===6||(y>=2&&y<=4&&xx>=2&&xx<=4));set(r+y,c+xx,on)}}
  finder(0,0);finder(0,N-7);finder(N-7,0);
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++)set(30+j,30+i,Math.max(Math.abs(j),Math.abs(i))===2||(i===0&&j===0));
  for(let i=8;i<N-8;i++){if(m[6][i]===null)set(6,i,i%2===0);if(m[i][6]===null)set(i,6,i%2===0)}
  let f=8,d=f<<10;for(let i=14;i>=10;i--)if((d>>>i)&1)d^=0x537<<(i-10);f=((f<<10)|d)^0x5412;
  for(let i=0;i<15;i++){const b=(f>>>i)&1;if(i<6)set(i,8,b);else if(i<8)set(i+1,8,b);else set(N-15+i,8,b);if(i<8)set(8,N-i-1,b);else if(i===8)set(8,7,b);else set(8,14-i,b)}
  set(N-8,8,true);let k=0,up=true;
  for(let c=N-1;c>0;c-=2){if(c===6)c--;for(let i=0;i<N;i++){let r=up?N-1-i:i;for(let cc=c;cc>=c-1;cc--){if(m[r][cc]!==null)continue;let bit=k<code.length*8?((code[k>>3]>>>(7-(k&7)))&1):0;k++;set(r,cc,!!(bit^((r+cc)%2===0?1:0)))}}up=!up}
  let path="";for(let r=0;r<N;r++)for(let c=0;c<N;c++)if(m[r][c])path+="M"+(c+4)+" "+(r+4)+"h1v1h-1z";
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h45v45H0z"/><path fill="#10283c" d="'+path+'"/></svg>');
}
