const{sin:z,cos:L,PI:N}=Math,y=2*N,x=[.78,.8,.85,.78],m=[.57,.595,.645,.72],M=[.18,.204,.253,.48],I=[.037,.05,.086,.25],F=[.03,.228,.699,.93],Y=[.76,.723,.66,.64],W=[.97,.985,1,.8],P=(u,n,h)=>[u,n*z(h),n*L(h)],D=([u,n,h,g],p)=>[u*p,n*p,h*p,g];function G(u,n){return[u[0]-n[0],u[1]-n[1],u[2]-n[2]]}function O(u,n){const h=u[1]*n[2]-u[2]*n[1],g=u[2]*n[0]-u[0]*n[2],p=u[0]*n[1]-u[1]*n[0],v=Math.hypot(h,g,p)||1;return[h/v,g/v,p/v]}function q(){const u=[],n=[];function h(t,o,e,c,s=0){const R=u.length/11,r=o+1,a=[];for(let i=0;i<=t;i++)for(let l=0;l<=o;l++)a.push(e(i/t,l/o));for(let i=0;i<=t;i++)for(let l=0;l<=o;l++){const d=i*r+l,f=R+d,w=G(a[i<t?d+r:d],a[i?d-r:d]),E=G(a[l<o?d+1:d],a[l?d-1:d]),j=O(w,E),H=typeof c=="function"?c(i/t,l/o):c;u.push(...a[d],...j,...H,s),i<t&&l<o&&n.push(f,f+r,f+1,f+1,f+r,f+r+1)}}function g(t,o,e=0,c=y,s=112){const R=t.length-1;h(R,s,(r,a)=>{const[i,l]=t[Math.round(r*R)];return P(i,l,e+a*(c-e))},o)}function p(t,o,e,c,s=.014,R=0,r=y){const a=Math.min(.004,(o-t)*.19,s*.4);g([[t,e-s],[t,e-a],[t+a,e],[o-a,e],[o,e-a],[o,e-s]],c,R,r,80)}function v(t,o,e,c,s,R=c*.48,r=8){const a=(i,l,d)=>[t+l*L(d),(o+i)*z(e)+l*z(d)*L(e),(o+i)*L(e)-l*z(d)*z(e)];h(1,r,(i,l)=>a(R*i,c*(1-i*.14),y*l),s),h(1,r,(i,l)=>a(R,c*(.86-.85*i),y*l),D(s,.85))}function B(t,o,e,c,s=0,R=y){for(let r=0;r<e;r++){const a=s+(R-s)*(r+.5)/e;v(t,o-.002,a,c,m)}}function _(t,o,e,c,s,R,r,a=!1){const i=y/c;for(let l=0;l<c;l++){const d=(f,w)=>{const E=o+(e-o)*f,j=a?.23*f-.405*f*f+.103*z(f*N):.024*f,H=(a?1.27-.2*f:1.06-.24*f)*i,V=l*i+j+w*H,K=(a?.32:.25)*z(N*w),X=a?.035*z(f*N)-.048*f*f:.009*f;return P(t+X+s*(w*(1.05-.34*f)-K),E,V)};h(a?24:5,a?14:5,d,(f,w)=>{const E=(.36+.64*z(N*(.22+.76*w)))*(.57+.43*z(N*f));return D(R,E)},r),h(a?24:5,1,(f,w)=>{const E=d(f,0);return E[0]+=(a?.007:.004)*w,E},a?m:W,r)}}const k=Array.from({length:25},(t,o)=>[.073-.076*z(N*o/24),.933+.067*L(N*o/24)]);g([[.22,.995],...k,[.13,.866]],x,0,y,160),g([[.057,.868],[.12,.86],[.26,.856],[.46,.847]],D(M,1.34)),p(.103,.111,.865,I,.006),g([[.452,.001],[.45,.87]],I),_(.174,.193,.854,22,.211,[.385,.4,.433,.63],1,!0);const U=t=>-.157+.85*t+2*t*t,A=Array.from({length:20},(t,o)=>[U(o/100),o/100]);g([...A,[.128,.208],[.183,.216],[.32,.216]],M),p(.156,.166,.218,m,.007),h(96,1,(t,o)=>{const e=t*y*1.18,c=.012+.167*t+.011*o;return P(U(c)-.002,c,e)},[1,1,1,.08],1),p(.197,.221,.999,m,.015),B(.21,.999,40,.006);function b(t,o,e,c,s,R){const r=y-s;g([[t,e],[o,c]],R,s,r),g([[t,e-.04],[o,c-.04]],M,s,r);for(const a of[s,r]){h(1,1,(l,d)=>P(t+(o-t)*l,e+(c-e)*l-.04*d,a),x);const i=a===s?1:-1;g([[t,e+.002],[o,c+.002]],x,a,a+i*.034,3);for(let l=1;l<8;l+=2)v(t+(o-t)*l/8,e+(c-e)*l/8+.001,a+i*.017,.008,m)}for(const[a,i]of[[t,e],[o,c]])g([[a,i-.04],[a,i+.001]],m,s,r)}b(.216,.57,.998,.958,.425,F),b(.57,.82,.958,.91,.443,F),b(.82,1.08,.91,.77,.5,F),b(1.08,1.49,.77,.65,.64,m),b(1.49,1.92,.65,.56,.77,D(m,.83)),b(1.92,2.34,.56,.507,.91,m);for(const t of[-1,1]){const o=t*.65;g([[.626,.953],[.784,.923]],m,o-.079,o+.079,8),g([[.63,.954],[.78,.926]],F,o-.074,o+.074,8);for(const e of[.646,.765])for(const c of[-.057,.057])v(e,.956-(e-.63)*.182,o+c,.009,x);v(.722,.939,o,.045,m,.011,8),v(.722,.95,o,.036,M,.005,8)}for(const[t,o,e]of[[.565,.961,.435],[.814,.914,.48],[1.075,.777,.64],[1.482,.657,.77],[1.91,.568,.91],[2.33,.514,.91]])p(t-.012,t+.012,o+.007,t<1?F:x,.036,e,y-e),B(t,o+.014,27,.009,e,y-e);function T(t,o,e){p(t,t+e,o,F,.064),p(t-.006,t+.004,o+.002,m,.056),p(t+e-.004,t+e+.005,o+.002,m,.056);for(let c=0;c<40;c++){const s=c*y/40;v(t+e/2,o-.001,s,e*.255,m,.004,12),v(t+e/2,o+.003,s,e*.214,c%5?I:x,.003,12)}}T(.505,.848,.077),T(1.43,.568,.069);for(let t=0;t<18;t++){const o=y*t/18;g([[.214,.986],[.5,.839]],x,o-.022,o+.022,2),g([[.214,.949],[.5,.802]],M,o-.022,o+.022,2);for(const e of[-.022,.022])h(1,1,(c,s)=>P(.214+.286*c,.986-.147*c-.037*s,o+e),m)}g([[.43,.25],[.66,.293],[1.42,.325],[1.62,.313],[1.91,.273],[2.38,.208]],M);for(let t=0;t<9;t++){const o=.593+.093*t,e=.286+.004*t,c=.393+.39*Math.exp(-t*.262);p(o-.015,o+.033,e+.026,m,.035),p(o+.036,o+.066,e+.016,D(m,.72),.028),_(o,e+.02,c,32+4*t,.066,t<3?x:m,t<3?1:1.7),t>0&&_(o-.03,e+.016,c*.94,32+4*t,.027,M,0),t>=2&&(p(o-.027,o-.008,c*.968,t%2?m:x,.024),p(o-.032,o-.026,c*.96,M,.03))}g([[1.51,.316],[1.58,.38],[1.72,.381],[1.94,.305]],Y);for(let t=0;t<9;t++){const o=1.546+t*.043;p(o,o+.02,.392-.05*Math.max(0,(t-4)/4),t%3?m:Y,.055)}for(let t=0;t<4;t++){const o=1.93+t*.103;p(o-.024,o+.038,.285-.011*t,m,.06),_(o,.256-.01*t,.414+.014*t,48,.081,t<2?x:Y,t<2?1.7:1),_(o+.061,.248-.01*t,.396+.014*t,48,.026,M,0)}p(2.34,2.378,.512,m,.058),B(2.36,.513,48,.009),g([[2.37,.505],[2.45,.49],[2.55,.429],[2.738,.359],[2.745,.34],[2.51,.34]],m),p(2.434,2.454,.494,M,.03),p(2.72,2.746,.365,x,.022),g([[2.45,.002],[2.45,.461]],I);function S(t,o,e){const c=t.map(([r,a,i])=>P(r,a,i)),s=[c[0]];for(let r=1;r<c.length-1;r++){const a=c[r-1],i=c[r],l=c[r+1];for(const d of[0,.33,.67,1]){const f=.21*(1-d)**2,w=.21*d*d;s.push([0,1,2].map(E=>f*a[E]+(1-f-w)*i[E]+w*l[E]))}}s.push(c[c.length-1]);const R=s.map((r,a)=>{const i=G(s[Math.min(a+1,s.length-1)],s[Math.max(0,a-1)]),l=O(i,[0,r[1],r[2]]);return[l,O(l,i)]});h(s.length-1,10,(r,a)=>{const i=Math.round(r*(s.length-1)),[l,d]=R[i];return[0,1,2].map(f=>s[i][f]+o*(l[f]*z(a*y)+d[f]*L(a*y)))},e)}for(const t of[1,-1]){for(let o=0;o<5;o++){const e=(.61+o*.139)*t,c=.046*o,s=[[.87+c,.866-.035*o,e],[.91+c,.936-.03*o,e],[1.08+c,.872-.022*o,e],[1.18+c,.806-.021*o,e+.135*t],[1.39,.752,e+.135*t],[1.52,.713,e+.312*t],[1.79,.648,e+.312*t],[1.89,.627,e+.436*t],[2.04,.609,e+.436*t],[2.17,.586,e+.436*t],[2.22,.516,e+.436*t]];S(s,o===0?.022:.013,o===1||o===4?F:x);for(const R of[2,4,6,8]){const[r,a,i]=s[R];v(r,a-.03,i,o===0?.046:.03,M,.04),v(r,a,i,o===0?.034:.024,R===4?F:m,.026,6),v(r,a+.026,i,.013,W,.006,6)}}S([[.57,.772,t*.34],[.73,.826,t*.41],[.97,.797,t*.43],[1.19,.651,t*.56],[1.465,.54,t*.615]],.012,m),S([[1.492,.49,t*.48],[1.63,.493,t*.48],[1.74,.564,t*.71],[1.95,.56,t*.91]],.021,x);for(let o=0;o<4;o++){const e=(.62+o*.3)*t;v(1.46,.661,e,.071,m,.067,24),v(1.46,.727,e,.059,x,.012,24),v(1.46,.739,e,.029,M,.011,6)}}return{vertices:new Float32Array(u),indices:new Uint32Array(n)}}const J=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 finish;
layout(location=3) in float shaft;
uniform vec4 view;
uniform float phase;
out vec3 n;
out vec3 local;
out vec4 material;
mat2 rotation(float a) {
  return mat2(cos(a), -sin(a), sin(a), cos(a));
}
void main(){
  vec3 p=point;
  local=point;
  n=normal;
  material=finish;
  mat2 spin=rotation(phase*shaft);
  p.yz=spin*p.yz;
  n.yz=spin*n.yz;
  mat2 yaw=rotation(view.x);
  p.xz=yaw*p.xz;
  n.xz=yaw*n.xz;
  p.x-=view.z;
  p.z+=1.22*sin(view.x);
  mat2 tilt=rotation(-view.y);
  p.yz=tilt*p.yz;
  n.yz=tilt*n.yz;
  gl_Position=vec4(p.xy*vec2(2./3.,1.)*view.w,-p.z*.26,1.);
}`,Q=`#version 300 es
precision highp float;
in vec3 n;
in vec3 local;
in vec4 material;
out vec4 pixel;
float boxLight(float d,float width,float blur){
  return 1.-smoothstep(width,width+blur,abs(d));
}
void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float polish=material.a;
  float blur=.27-.17*polish;
  // A cool strip overhead, vertical studio panels and a warm floor bounce.
  float panel=boxLight(R.y-.67+.17*R.x,.085,blur)
    +.58*boxLight(R.y+.58+.08*R.x,.052,blur)
    +.72*boxLight(R.x+.76,.045,blur)
    +.34*boxLight(R.x-.47,.023,blur);
  float sky=.5+.5*R.y;
  float soft=.5+.5*dot(N,normalize(vec3(-.6,.86,.54)));
  float rim=pow(max(0.,1.-N.z),3.);
  float gleam=pow(max(0.,dot(R,normalize(vec3(-.42,.35,.86)))),24.);
  float luma=.16+.48*soft+.24*sky+.22*R.z;
  luma+=polish*(panel*.7+.85*gleam+.23*rim);
  vec3 c=material.rgb*luma + vec3(.86,.93,1.)*(.093*panel+.24*gleam+.09*rim)*polish;
  // Shadow inside the intake and under the cut edges of the case.
  float r=length(local.yz);
  float intake=smoothstep(.07,.14,local.x)*(1.-smoothstep(.41,.49,local.x));
  float cavity=smoothstep(.48,.55,local.x)*(1.-smoothstep(2.3,2.37,local.x));
  c*=1.-intake*smoothstep(.68,.87,r)*(1.-smoothstep(.87,.91,r))*.58;
  c*=1.-cavity*(1.-smoothstep(.43,.80,r))*(.18+.32*smoothstep(.18,.43,abs(local.y)));
  // Shoulder on the highlights to keep the polished metal legible.
  vec3 high=max(c-.73,vec3(0.));
  c=min(c,vec3(.73))+.27*(1.-exp(-high/.27));
  // Subtle machined grain on the stationary shell, in model coordinates.
  float grain=fract(sin(dot(local,vec3(194.,37.,71.)))*437.5);
  c*=.978+.044*grain;
  pixel=vec4(c,1.);
}`;function Z(u){const n=u.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"});if(!n)return null;const h=n.createProgram();if(!h)return null;for(const[A,b]of[[n.VERTEX_SHADER,J],[n.FRAGMENT_SHADER,Q]]){const T=n.createShader(A);if(!T)return null;n.shaderSource(T,b),n.compileShader(T),n.attachShader(h,T),n.deleteShader(T)}if(n.linkProgram(h),!n.getProgramParameter(h,n.LINK_STATUS))return n.deleteProgram(h),null;n.useProgram(h);const g=n.getUniformLocation(h,"view"),p=n.getUniformLocation(h,"phase"),v=q(),B=n.createBuffer(),_=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,B),n.bufferData(n.ARRAY_BUFFER,v.vertices,n.STATIC_DRAW),n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,_),n.bufferData(n.ELEMENT_ARRAY_BUFFER,v.indices,n.STATIC_DRAW);const k=v.indices.length;let U=0;return[3,3,4,1].forEach((A,b)=>{n.enableVertexAttribArray(b),n.vertexAttribPointer(b,A,n.FLOAT,!1,44,U),U+=A*4}),n.enable(n.DEPTH_TEST),n.clearColor(0,0,0,0),{resize(){const A=Math.min(Math.round(u.clientWidth*Math.max(1.5,Math.min(2,window.devicePixelRatio))),1440);u.width=A,u.height=Math.round(A/1.5),n.viewport(0,0,u.width,u.height)},draw(A,b,T){const S=Math.sin(A),t=Math.cos(A),o=Math.min(-.952*S,-.16*t),e=Math.max(2.75*t+.368*S,.25*t+S),c=Math.min(2.94/(e-o),.975/(1+Math.abs(1.22*S*b)));n.clear(n.COLOR_BUFFER_BIT|n.DEPTH_BUFFER_BIT),n.uniform4f(g,A,b,(o+e)/2,c),n.uniform1f(p,T),n.drawElements(n.TRIANGLES,k,n.UNSIGNED_INT,0)},dispose(){n.deleteBuffer(B),n.deleteBuffer(_),n.deleteProgram(h)}}}export{Z as makeRenderer};
