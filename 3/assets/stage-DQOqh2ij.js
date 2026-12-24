import{$ as e,A as t,At as n,B as r,Bt as i,C as a,Ct as o,D as s,Dt as c,E as l,Et as u,F as d,Ft as f,G as p,Gt as m,H as h,Ht as g,I as _,It as v,J as y,K as b,Kt as x,L as S,Lt as C,M as w,Mt as T,N as E,Nt as ee,O as te,Ot as ne,P as re,Pt as ie,Q as ae,R as D,Rt as oe,S as se,St as O,T as k,Tt as ce,U as A,Ut as le,V as ue,Vt as de,W as et,Wt as j,X as tt,Y as nt,Z as rt,_ as it,_t as at,a as ot,at as st,b as ct,bt as lt,c as ut,ct as M,d as dt,dt as en,et as tn,f as nn,ft as rn,g as N,h as P,ht as F,i as an,it as on,j as sn,jt as I,k as cn,kt as L,l as ln,lt as R,m as un,n as dn,nt as er,o as tr,p as nr,pt as rr,q as ir,qt as z,r as ar,rt as B,s as or,st as sr,t as cr,tt as lr,u as ur,ut as V,v as H,vt as dr,w as ei,wt as ti,x as ni,xt as ri,y as ii,yt as ai,z as oi,zt as si}from"./shade-Db6ImMq1.js";import{a as ci,f as li,i as ui,n as di,o as ea,r as ta,t as na}from"./index-B0iON9_G.js";import{An as ra,B as ia,Bn as aa,Dn as oa,Gn as sa,Jn as ca,Jt as la,P as ua,Pt as da,R as eo,S as to,Tn as no,_t as U,b as ro,c as io,d as ao,dr as W,et as oo,fr as G,ft as so,jn as co,k as lo,l as uo,ot as es,p as ts,pr as ns,rr as rs,s as is,st as as,tt as os,vt as ss,z as K}from"./three.core-BKz3KH78.js";var q={color:0xffc777,radius:100,thrown:1200,seen:6,within:2.5,steep:2.2,haze:25e-6},cs=.5,ls=e=>e.div(cs).add(1).log().mul(cs),us=.22,ds=.25,ec=512,tc=ea.frame.hexCircumradius+4,J=192,Y=96,nc=[0,.4,1,2.2],rc=4,X=[128,256,16],ic=4500,ac=.5,oc=400,sc=32,cc=8,lc=1.3,uc=class extends it{light;static get type(){return`HexSurfaceLightNode`}constructor(e){super(),this.light=e}setup(e){return this.light(e),null}},dc=class{o;masks;mesh=new ss(new ro(1,1,1,64),new tr);wall=new ss(new ro(1,1,1,8,1,!0,Math.PI/8),new tr({side:1}));frame=g(new U);back=new U;u={radius:g(q.radius),height:g(1),light:g(1),color:g(new ts(q.color)),coverBack:g(0),coverFront:g(0),shutterFront:g(0),shutterBack:g(0),shutter:g(0),haze:g(q.haze)};states;stale=new Set;units;touched=Array.from({length:8},()=>0);faces=le(this.touched,`float`).setGroup(o);lit;volume;work;close;reach;constructor(e){this.o=e,this.close=ac/e.frame.apothem,this.reach=1-e.frame.apothem/ic-this.close;let t=8*e.rings;this.masks=new to(new Uint8Array(ec*ec*2*t),ec,ec,2*t),this.masks.format=oa,this.masks.minFilter=this.masks.magFilter=es,this.masks.unpackAlignment=1,this.masks.needsUpdate=!0,this.states=Array.from({length:t},()=>new ns(1,0,0,0)),this.units=le(this.states,`vec4`).setGroup(o),this.lit=new nn(8*J,e.rings*Y),this.lit.type=ua,this.lit.minFilter=this.lit.magFilter=es,this.lit.generateMipmaps=!1,this.volume=new ur(8*X[0],X[1],X[2]),this.volume.type=K,this.volume.wrapS=co,e.world&&this.frame.value.copy(this.back.copy(e.world)).invert(),this.setPlates(e.plates),this.work=this.makeWork();let n=k(A(F,O.sub(re).normalize()));this.mesh.material.colorNode=this.u.color.mul(this.u.light).mul(q.seen).mul(V(.7,1,n)),this.wall.material.colorNode=this.far(),this.mesh.add(this.wall),this.stand()}setPlates(e){for(let t of[`coverBack`,`coverFront`,`shutterFront`,`shutterBack`,`shutter`])this.u[t].value=e[t];this.states?.forEach((e,t)=>e.z&&this.changed(t))}set(e){let t=e.height!==void 0&&e.height!==this.u.height.value;for(let[t,n]of Object.entries(e))this.u[t].value=n;t&&(this.stand(),this.states.forEach((e,t)=>e.z&&this.changed(t)))}stand(){let{radius:e,height:t}=this.u;this.mesh.scale.set(e.value,t.value,e.value),this.mesh.position.set(0,t.value/2,0).applyMatrix4(this.back),this.mesh.quaternion.setFromRotationMatrix(this.back);let n=(this.o.frame.apothem+this.u.shutterBack.value-.1)/Math.cos(Math.PI/8)/e.value;this.wall.scale.set(n,1,n)}turn(e,t){let n=this.states[e],r=t===this.o.rest?0:1,i=t*Math.PI/180;(n.x!==Math.cos(i)||n.y!==Math.sin(i)||n.z!==r)&&((r||n.z)&&this.changed(e),n.set(Math.cos(i),Math.sin(i),r,n.w))}changed(e){this.stale.add(e)}update(e){if(this.stale.size){this.states.forEach((e,t)=>e.w=+!!this.stale.has(t)),this.touched.fill(0);for(let e of this.stale)this.touched[e%8]=1;this.stale.clear(),e.compute(this.work)}}dispose(){for(let e of[this.masks,this.lit,this.volume])e.dispose();for(let e of this.work)e.dispose();for(let e of[this.mesh,this.wall])e.geometry.dispose(),e.material.dispose()}opening=(e,t)=>C(this.masks,t.div(2*tc).add(.5)).depth(e).level(p(0)).r.sub(.5).mul(8);clear(e,t,n){let{u:r,o:i}=this,a=this.units.element(e),[o,s]=[Math.cos(i.frame.turn*Math.PI/180),Math.sin(i.frame.turn*Math.PI/180)],c=e=>m(e.x.mul(o).add(e.y.mul(s)),e.y.mul(o).sub(e.x.mul(s)));return n.map(n=>{let i=c(t(r[n])).toVar();if(n===`coverBack`||n===`coverFront`)return this.opening(e.mul(2),i);let o=m(a.x.mul(i.x).add(a.y.mul(i.y)),a.x.mul(i.y).sub(a.y.mul(i.x)));return L(B(i).greaterThanEqual(r.shutter),p(4),this.opening(e.mul(2).add(1),o))}).reduce((e,t)=>R(e,t))}makeWork(){let{u:t,o:r}=this,{cellW:a,cellH:o,apothem:s}=r.frame,c=r.rings*Y,l=ae(8*c*J,`vec4`),[u,d]=[a/J,o/Y],h=P(()=>{let t=e(rt).toVar(),n=t.mod(c).toVar(),r=n.div(Y).mul(8).add(t.div(c)).toVar(),i=this.units.element(r);N(i.w.greaterThan(0),()=>{let e=z(0).toVar(),c=p(n.mod(Y)).div(Y).sub(.5).mul(o).toVar();H(J,({i:n})=>{N(i.z.greaterThan(0),()=>{let t=p(n).add(.5).mul(u).sub(a/2).toVar(),i=z(0).toVar();H(3,({i:e})=>{let n=c.add(p(e).add(.5).mul(d/3)).toVar(),a=nc.map(e=>this.clear(r,r=>m(t.mul(r.div(s).add(1)),n.add(r.mul(e))),[`coverBack`,`coverFront`,`shutterFront`,`shutterBack`]).div(u).add(.5).clamp());i.addAssign(z(a[0],a[1],a[2],a[3]))}),e.addAssign(i.mul(u*d/3))}),l.element(t.mul(J).add(n)).assign(e)})})})().compute(8*c,[64]),g=P(()=>{let t=e(rt).toVar(),n=t.div(J).toVar();N(this.faces.element(n).greaterThan(0),()=>{let e=z(0).toVar();H(c,({i:r})=>{e.addAssign(l.element(n.mul(c).add(r).mul(J).add(t.mod(J)))),i(this.lit,lr(t,r),e)})})})().compute(8*J,[64]),v=(e,t,n)=>{let r=_(t.div(a).add(.5).mul(J),1,J).sub(.5).add(p(e).mul(J)),i=_(n.div(d),1,c).sub(.5);return C(this.lit,m(r.div(8*J),i.div(c))).level(p(0))},y=(e,n,r,i,a)=>{let o=p(s).div(r).toVar(),c=f(r.mul(r).add(i.mul(i))).toVar(),l=M(t.radius.mul(c).div(r).mul(o.oneMinus()),u/2).toVar(),[d,m]=[i.mul(o).sub(l).toVar(),i.mul(o).add(l).toVar()],h=M(r.sub(s),1).toVar(),[g,y]=[a.negate().div(r).toVar(),t.height.sub(a).div(r).toVar()],b=e=>{let t=a.add(e.mul(h)).toVar();return v(n,m,t).sub(v(n,d,t))},x=[rc,...[...nc].reverse()].map(e=>-e).concat(nc.slice(1),rc),S=_(p(x[0]),g,y).toVar(),C=b(S).toVar();x.slice(1).forEach((t,n)=>{let i=_(p(t),g,y).toVar();N(i.greaterThan(S),()=>{let a=b(i).toVar(),o=k(S.add(i)).mul(.5),[s,u]=[Math.min(Math.abs(x[n]),Math.abs(t)),Math.max(Math.abs(x[n]),Math.abs(t))],d=nc.findIndex(e=>e===s),m=o.sub(s).div(u-s),g=`xyzw`.split(``).map((e,t)=>t===d?m.oneMinus():t===d+1?m:p(0)),_=A(a.sub(C),z(g[0],g[1],g[2],g[3])).div(l.mul(2).mul(h).mul(i.sub(S))).clamp(),v=[S,i].map(e=>e.mul(r).div(c).toVar()),y=e=>e(v[1]).sub(e(v[0])),T=y(e=>w(e).add(e.div(e.mul(e).add(1))).mul(.5)),E=y(e=>e.mul(e).div(e.mul(e).add(1)).mul(.5)),ee=y(e=>e.div(f(e.mul(e).add(1))));e.addAssign(z(T,t>0?E:0,t>0?0:E.negate(),ee).mul(_)),C.assign(a),S.assign(i)})})},[b,x,S]=X;return[h,g,P(()=>{let o=e(rt).toVar(),c=o.mod(8*b).toVar(),l=c.div(b).toVar(),d=p(c.mod(b)).add(.5).div(b).sub(.5).mul(a).toVar(),f=e(n(d)).toVar(),m=l.add(f).add(8).mod(8).toVar(),h=p(o.div(8*b*x)).div(S-1),g=p(1).sub(h.mul(h).mul(this.reach).add(this.close)).toVar(),_=p(s).div(g).toVar(),v=d.div(g).toVar(),C=k(d).add(t.radius.mul(1.1).mul(g.oneMinus()).max(u)).greaterThan(a/2).toVar();N(this.faces.element(l).greaterThan(0).or(C.and(this.faces.element(m).greaterThan(0))),()=>{let e=p(o.div(8*b).mod(x)).add(.5).div(x).mul(r.top).toVar(),t=z(0).toVar();y(t,l,_,v,e);let n=p(f),a=_.add(k(v)).mul(Math.SQRT1_2).toVar();N(C.and(a.greaterThan(s)),()=>y(t,m,a,n.mul(k(v).sub(_)).mul(Math.SQRT1_2).toVar(),e)),i(this.volume,er(c,o.div(8*b).mod(x),o.div(8*b*x)),t)})})().compute(8*b*x*S,[64])]}window(){let{u:e}=this,t=new tr;return t.colorNode=P(()=>{let t=this.frame.mul(z(O,1)).xz.toVar(),n=t.sub(this.frame.mul(z(re,1)).xz).normalize().toVar(),r=k(t.x.mul(n.y).sub(t.y.mul(n.x))).div(e.radius),i=r.lessThan(1).and(A(t,n).lessThan(0));return e.color.mul(e.light).mul(L(i,V(.7,1,f(r.mul(r).oneMinus().max(0))).mul(q.seen),ds*q.within))})(),t}far(){let{u:e,o:t}=this;return P(()=>{let n=this.frame.mul(z(O,1)).xyz.toVar(),{face:r,d:i,s:a}=this.onFace(n),{unit:o,y:s}=this.unitAt(n,r),c=n.sub(this.frame.mul(z(re,1)).xyz).toVar(),l=r.mul(2*Math.PI/8),u=m(c.x.mul(D(l)).sub(c.z.mul(I(l))),c.y).div(M(this.outward(c,r),1)).toVar(),d=i.sub(t.frame.apothem).toVar(),f=this.clear(o,e=>m(a,s).add(u.mul(e.sub(d))),[`coverBack`,`coverFront`,`shutterFront`,`shutterBack`]);return e.color.mul(e.light).mul(ds*q.within).mul(f.div(.6).add(.5).clamp().oneMinus())})()}onFace=e=>{let t=ce(w(e.x,e.z).mul(8/(2*Math.PI))).toVar(),n=t.mul(2*Math.PI/8).toVar(),[r,i]=[D(n).toVar(),I(n).toVar()];return{face:t,d:e.x.mul(i).add(e.z.mul(r)).toVar(),s:e.x.mul(r).sub(e.z.mul(i)).toVar()}};unitAt(t,n){let{cellH:r}=this.o.frame,i=_(b(t.y.div(r)),0,this.o.rings-1).toVar();return{unit:e(i.mul(8).add(n.add(8).mod(8))).toVar(),y:t.y.sub(i.add(.5).mul(r)).toVar()}}leaving(e){let t=this.o.frame.apothem,{face:n,d:r,s:i}=this.onFace(e),a=p(t).div(M(r,t)).toVar(),o=f(a.oneMinus().sub(this.close).max(0).div(this.reach)),s=x(n.add(.5).add(i.mul(a).div(this.o.frame.cellW)).div(8),e.y.div(this.o.top),o.mul(X[2]-1).add(.5).div(X[2])),c=M(B(e.xz),1).toVar(),l=oe(this.volume,s).level(p(0)).mul(this.u.radius.mul(2).div(c)).toVar();return{inward:x(e.x,0,e.z).div(c).negate(),level:l.x,above:l.y,below:l.z,all:l.w}}lighting(){let{u:e}=this,t=new uc(n=>{let{lightingModel:r,reflectedLight:i}=n.context,a=this.leaving(this.frame.mul(z(O,1)).xyz.toVar()),o=a.inward.mul(a.level).add(x(0,a.above.sub(a.below),0)).toVar(),s=B(o).toVar(),c=z(o.div(M(s,1e-6)),0).mul(this.frame).xyz;r.direct({lightDirection:d.mul(z(c,0)).xyz.normalize(),lightColor:e.color.mul(e.light).mul(q.thrown).mul(s),lightNode:t,reflectedLight:i},n)});return t}inside=e=>{if(e===`facet`)return p(0);let t=this.frame.mul(z(O,1)).xyz,{d:n,face:r}=this.onFace(t),i=n.sub(this.o.frame.apothem).toVar(),a=i.lessThan(this.u.shutterBack.add(.02)).and(t.y.lessThan(this.u.height.add(.5))),o=i.lessThan(this.u.coverBack.add(.02)).and(this.outward(this.frame.mul(z(F,0)).xyz,r).lessThan(-.5));return L(e===`frame`?a:a.or(o),p(1),p(0))};outward(e,t){let n=t.mul(2*Math.PI/8);return e.x.mul(I(n)).add(e.z.mul(D(n)))}onParts(e,t){let{u:n,o:r}=this;return P(()=>{let i=this.frame.mul(z(O,1)).xyz.toVar(),a=this.frame.mul(z(F,0)).xyz.toVar(),o=x(0).toVar(),s=()=>{let s=this.leaving(i),c=M(A(a,s.inward),0).mul(s.level).add(M(a.y,0).mul(s.above)).add(M(a.y.negate(),0).mul(s.below)).toVar();t===`unit`&&N(s.all.greaterThan(1e-5).and(this.onFace(i).d.lessThan(n.coverFront.add(r.frame.apothem+.02))),()=>{c.assign(this.between(a,i))}),o.assign(ls(e.mul(n.color).mul(n.light).mul(c.mul(q.thrown/Math.PI))))};return t===`facet`?s():N(this.inside(t).greaterThan(0),()=>{let t=M(B(i.xz),1).toVar(),[s,c]=[i.y.negate().div(t).toVar(),n.height.sub(i.y).div(t).toVar()],l=e=>w(e).add(e.div(e.mul(e).add(1))).mul(.5),u=e=>e.mul(e).div(e.mul(e).add(1)).mul(.5),d=A(a.xz,i.xz).div(t).negate().mul(l(c).sub(l(s))).add(a.y.mul(u(c).sub(u(s)))).max(0).mul(n.radius.mul(2).div(t));o.assign(M(e,r.inside).mul(n.color).mul(n.light).mul(d.div(Math.PI).add(us).mul(q.within)))}).Else(s),o})()}between(e,t){let{u:r,o:i}=this,a=i.frame.apothem,{face:o,d:s,s:c}=this.onFace(t),{unit:l,y:u}=this.unitAt(t,o),d=s.sub(a).toVar(),f=M(B(t.xz),1).toVar(),h=this.outward(e,o).toVar(),g=o.mul(2*Math.PI/8),v=e.x.mul(D(g)).sub(e.z.mul(I(g))).toVar(),y=k(v).mul(r.radius).div(f).max(1e-4).toVar(),b=(e,t)=>[`coverBack`,`shutterFront`,`shutterBack`].map(n=>{let i=d.sub(r[n]).toVar(),a=M(i.mul(t).mul(.5),.2).min(4);return L(i.greaterThan(.01),this.clear(l,e,[n]).add(.12).div(a.mul(2)).add(.5).clamp(),p(1))}).reduce((e,t)=>R(e,t)),x=p(0).toVar(),S=2*lc/cc;H(cc,({i})=>{let o=p(i).add(.5).mul(S).sub(lc).toVar(),s=I(o).div(D(o)).toVar(),l=v.mul(c).add(h.mul(d.add(a))).negate().div(f).add(e.y.mul(s)).toVar(),g=L(l.greaterThan(y),l,l.add(y).max(0).pow(2).div(y.mul(4))).toVar();N(g.greaterThan(0),()=>{let e=L(l.greaterThan(y),p(0),y.sub(l).mul(.5).div(y)).mul(n(v)).mul(r.radius),i=D(o).pow(2).toVar(),h=t=>m(c.add(e.sub(c).mul(d.sub(t)).div(d.add(a))),u.add(s.mul(d.sub(t)))),C=_(t.y.negate().div(f).sub(s).div(S).add(.5).oneMinus()).mul(_(r.height.sub(t.y).div(f).sub(s).div(S).add(.5)));x.addAssign(b(h,p(S).div(i)).mul(g).mul(i).mul(C))})});let C=p(0).toVar(),w=lc/3,T=B(m(v,e.y)).toVar(),E=m(v,e.y).div(M(T,.001)).toVar();for(let e=0;e<3;e++){let t=(e+.5)*w,n=Math.tan(t),r=T.mul(Math.sin(t)).sub(h.mul(Math.cos(t))).max(0);C.addAssign(b(e=>m(c,u).add(E.mul(d.sub(e).mul(n))),p(w/Math.cos(t)**2)).mul(r).mul(2*Math.sin(t)*w))}return x.mul(S).mul(r.radius.mul(2).div(f)).add(C.mul(us))}air(e,t){let{u:n}=this,r=g(t.matrixWorld),i=g(t.projectionMatrixInverse),a=t=>tt(t,e.sample(t).r,i).z.negate(),o=P(()=>{let t=tt(j(),e.sample(j()).r,i),n=this.frame.mul(r.mul(z(0,0,0,1))).xyz.toVar(),a=this.frame.mul(r.mul(z(t,1))).xyz.sub(n).toVar(),o=B(a).toVar(),s=a.div(o).toVar(),c=M(B(s.xz),.001).toVar(),l=A(n.xz,s.xz).negate().div(c.mul(c)).toVar(),u=M(B(n.xz.add(s.xz.mul(l))),200).toVar(),d=e=>sn(e.sub(l).mul(c).div(u)),m=f(M(p((4*oc)**2).sub(u.mul(u)),0)).div(c).toVar(),h=d(M(l.sub(m),0)).toVar(),g=M(d(R(l.add(m),o)),h).toVar().sub(h).div(sc).toVar(),_=ir(tn(ne.xy).add(p(y.mod(1024)).mul(.618034))).toVar(),v=p(0).toVar();return H(sc,({i:e})=>{let t=h.add(p(e).add(_).mul(g)).toVar(),r=n.add(s.mul(l.add(u.mul(T(t)).div(c)))).toVar(),i=this.leaving(r),a=i.inward.mul(i.level).add(x(0,i.above.sub(i.below),0)),o=A(a,s).div(M(B(a),1e-6)),d=.5,f=p((1-d*d)/(4*Math.PI)).div(p(1.25).sub(o.mul(2*d)).pow(1.5)),m=B(r.xz).toVar(),y=L(m.lessThan(this.o.frame.apothem),0,et(m.negate().div(oc)));v.addAssign(i.all.mul(f).mul(y).mul(oi(t)))}),z(v.mul(g).mul(u).div(c),0,0,1)}),s=u(o(),void 0,void 0,{depthBuffer:!1,format:oa});return{node:P(()=>{let e=m(si(s,0)),t=j().mul(e).sub(.5).toVar(),r=b(t).toVar(),i=t.sub(r).toVar(),o=a(j()).toVar(),c=m(0).toVar();for(let[t,n]of[[0,0],[1,0],[0,1],[1,1]]){let l=r.add(m(t,n)).add(.5).div(e).toVar(),u=p(1).div(k(a(l).sub(o)).div(o).mul(100).add(1).pow(2)).add(1e-4),d=(t?i.x:i.x.oneMinus()).mul(n?i.y:i.y.oneMinus()).mul(u);c.addAssign(m(s.sample(l).r,1).mul(d))}return n.color.mul(n.light).mul(q.thrown).mul(n.haze).mul(c.x.div(c.y))})(),resize:e=>s.setResolutionScale(e/2),dispose:()=>s.dispose()}}},el=li(ea,1),tl=2*Math.PI/8,nl=class extends it{cells;rings;color;static get type(){return`HexMirrorNode`}constructor(e,t,n){super(),this.cells=e,this.rings=t,this.color=n}setup(t){let{reflectedLight:n}=t.context,r=O,i=F,a=re.sub(r).normalize().toVar(),o=A(i,a).clamp(.001,1).toVar(),s=ti.mul(ti).toVar(),c=x(0).toVar(),l=w(r.x,r.z).div(tl).floor().sub(1).toVar();return N(i.y.greaterThan(.5),()=>H(4,({i:t})=>{let n=l.add(p(t)).toVar(),u=x(I(n.mul(tl)),0,D(n.mul(tl))).toVar(),d=A(u,r).sub(el.apothem).toVar();N(d.greaterThan(1),()=>{let t=e(n.add(8)).mod(8).toVar(),l=u.mul(el.apothem).sub(r).toVar();H(this.rings,({i:e})=>{let n=l.add(x(0,p(e).add(.5).mul(el.cellH),0)).toVar(),r=n.length().toVar(),u=n.div(r).toVar(),f=A(i,u).toVar();N(f.greaterThan(0),()=>{let n=d.mul(el.cellW*el.cellH).div(r.mul(r).mul(r)).toVar(),l=s.mul(s).add(n.div(8*Math.PI)).toVar(),p=u.add(a).normalize().toVar(),m=A(i,p),h=m.mul(m).mul(l.sub(1)).add(1).toVar(),g=l.div(h.mul(h).mul(Math.PI)).mul(.5).div(V(f.mul(o).mul(2),f.add(o),s)),_=V(ie,x(1),A(a,p).oneMinus().clamp().pow(5)),v=this.cells.element(e.mul(8).add(t));c.addAssign(_.mul(g.mul(f).mul(n).mul(v)))})})})})),n.directSpecular.addAssign(c.mul(x(...this.color.toArray()))),null}},Z=[20,9,20],rl=Z[0]*Z[1]*Z[2],il=1633,al=64,Q=al+2+1,ol=ds*q.within/q.thrown,sl=4,cl=`
const SIDE = 16u;
const BANDS = 12u;
const WALLS = 1536u;
const PATCHES = ${il}u;
const UNITS = ${al}u;
const EMITTERS = ${Q}u;
const COVE = 3u;
const PROBES = vec3u(${Z.join(`, `)});
const RAYS = 256u;
const PI = 3.14159265;
const OUT = array<vec2f, 8>(${Array.from({length:8},(e,t)=>`vec2f(${Math.sin(t*Math.PI/4).toFixed(7)}, ${Math.cos(t*Math.PI/4).toFixed(7)})`).join(`, `)});
struct Lamp {
at: vec3f, inner: f32,
to: vec3f, outer: f32,
light: vec3f,
};
struct Place {
half: vec3f,
steep: f32,
apothem: f32, height: f32, ring: f32, hexagon: f32,
light: vec3f, column: f32,
lamps: array<Lamp, 2>,
albedo: array<vec4f, 7>,
};
@group(0) @binding(0) var<uniform> place: Place;
@group(0) @binding(1) var<storage, read> first: array<vec4f>;
@group(0) @binding(2) var<storage, read> lit: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> next: array<vec4f>;
struct Spot { at: vec3f, n: vec3f };
fn spot(tile: u32, q: vec2f) -> Spot {
if (tile < WALLS) {
let c = (vec2f(vec2u(tile % SIDE, tile / SIDE % SIDE)) + q) / f32(SIDE);
let wall = tile / (SIDE * SIDE);
let far = wall % 2u == 0u;
let axis = wall / 2u;
var at: vec3f;
var n = vec3f(0.0);
at[axis] = select(0.0, 1.0, far);
at[(axis + 1u) % 3u] = c.x;
at[(axis + 2u) % 3u] = c.y;
n[axis] = select(1.0, -1.0, far);
return Spot(vec3f(-place.half.x, 0.0, -place.half.z) + at * vec3f(2.0 * place.half.x, place.half.y, 2.0 * place.half.z), n);
}
let i = tile - WALLS;
if (i == 8u * BANDS) { return Spot(vec3f((q.x - 0.5) * 1.8 * place.apothem, place.height, (q.y - 0.5) * 1.8 * place.apothem), vec3f(0.0, 1.0, 0.0)); }
let out = OUT[i % 8u];
let p = out * place.apothem + vec2f(out.y, -out.x) * (2.0 * q.x - 1.0) * place.apothem * tan(PI / 8.0);
return Spot(vec3f(p.x, (f32(i / 8u) + q.y) / f32(BANDS) * place.height, p.y), vec3f(out.x, 0.0, out.y));
}
struct Hit { t: f32, tile: u32 };
fn tower(o: vec3f, d: vec3f, t: f32) -> Hit {
var enter = 0.0;
var leave = t;
var face = 9u;
for (var k = 0u; k < 9u; k++) {
var n = vec3f(0.0, 1.0, 0.0);
if (k < 8u) { n = vec3f(OUT[k].x, 0.0, OUT[k].y); }
let gap = select(place.apothem, place.height, k == 8u) - dot(n, o);
let dn = dot(n, d);
if (dn < -1e-6) {
if (gap / dn > enter) { enter = gap / dn; face = k; }
} else if (dn > 1e-6) { leave = min(leave, gap / dn); } else if (gap < 0.0) { leave = -1.0; }
}
if (face == 9u || enter >= leave) { return Hit(t, PATCHES); }
if (face == 8u) { return Hit(enter, PATCHES - 1u); }
let band = u32(clamp((o.y + enter * d.y) / place.height, 0.0, 0.999) * f32(BANDS));
return Hit(enter, WALLS + 8u * band + face);
}
fn meets(o: vec3f, d: vec3f) -> u32 {
let lo = vec3f(-place.half.x, 0.0, -place.half.z);
let hi = place.half;
let way = select(d, vec3f(1e-7), abs(d) < vec3f(1e-7));
let t = (select(lo, hi, way > vec3f(0.0)) - o) / way;
var axis = 0u;
if (t.y < t[axis]) { axis = 1u; }
if (t.z < t[axis]) { axis = 2u; }
let on = tower(o, d, t[axis]);
if (on.tile < PATCHES) { return on.tile; }
let c = clamp((o + t[axis] * way - lo) / (hi - lo), vec3f(0.0), vec3f(0.9999)) * f32(SIDE);
let wall = 2u * axis + select(1u, 0u, way[axis] > 0.0);
return wall * SIDE * SIDE + u32(c[(axis + 2u) % 3u]) * SIDE + u32(c[(axis + 1u) % 3u]);
}
fn ray(i: u32, turn: f32) -> vec3f {
let y = 1.0 - (2.0 * f32(i) + 1.0) / f32(RAYS);
let a = 2.39996323 * f32(i) + turn;
return vec3f(cos(a) * sqrt(1.0 - y * y), y, sin(a) * sqrt(1.0 - y * y));
}
fn cove(tile: u32) -> bool {
let c = vec2u(tile % SIDE, tile / SIDE % SIDE);
return tile / (SIDE * SIDE) == 2u && any(min(c, SIDE - 1u - c) < vec2u(COVE));
}
fn back(tile: u32, emitter: u32) -> vec3f {
let l = place.albedo[min(tile / (SIDE * SIDE), 6u)].rgb * lit[tile * EMITTERS + emitter].rgb / PI;
return select(l, l + 1.0, emitter == EMITTERS - 1u && cove(tile));
}
fn unit(s: Spot, i: u32) -> f32 {
let out = OUT[i % 8u];
let z = dot(s.at.xz, out);
if (z < place.apothem + 1.0) { return 0.0; }
let x = dot(s.at.xz, vec2f(out.y, -out.x));
let k = place.apothem / z;
let tall = place.hexagon - abs(x * k) / sqrt(3.0);
if (abs(x * k) > place.hexagon * sqrt(3.0) / 2.0) { return 0.0; }
const STEPS = 8;
let dt = 2.0 * tall / f32(STEPS) / (1.0 - k);
var sum = 0.0;
for (var j = 0; j < STEPS; j++) {
let y = (f32(i / 8u) + 0.5) * place.ring + tall * ((2.0 * f32(j) + 1.0) / f32(STEPS) - 1.0);
let to = vec3f(-s.at.x, (y - s.at.y) / (1.0 - k), -s.at.z);
let top = s.at.y + to.y;
if (top < 0.0 || top > place.height) { continue; }
let r2 = dot(to, to);
let steep = length(vec2f(x, to.y)) / z;
sum += max(0.0, 1.0 - steep / place.steep) * max(0.0, dot(s.n, to)) * length(to.xz) / (r2 * r2);
}
return sum * 2.0 * place.column * dt;
}
fn lamp(s: Spot, l: Lamp) -> vec3f {
let to = l.at - s.at;
let r = length(to);
let d = to / r;
let e = max(0.0, dot(s.n, d)) * smoothstep(l.outer, l.inner, -dot(d, l.to)) / (r * r);
if (e == 0.0 || tower(s.at + s.n, d, r).tile < PATCHES) { return vec3f(0.0); }
return l.light * e;
}
@compute @workgroup_size(8, 8) fn shine(@builtin(global_invocation_id) id: vec3u) {
if (id.x >= PATCHES || id.y >= EMITTERS) { return; }
var sum = vec3f(0.0);
for (var i = 0u; i < 16u; i++) {
let s = spot(id.x, (vec2f(vec2u(i % 4u, i / 4u)) + 0.5) / 4.0);
if (id.y < UNITS) { sum += place.light * unit(s, id.y); } else if (id.y < EMITTERS - 1u) { sum += lamp(s, place.lamps[id.y - UNITS]); }
}
next[id.x * EMITTERS + id.y] = vec4f(sum / 16.0, 0.0);
}
@compute @workgroup_size(8, 8) fn bounce(@builtin(global_invocation_id) id: vec3u) {
if (id.x >= PATCHES || id.y >= EMITTERS) { return; }
let s = spot(id.x, vec2f(0.5));
var sum = vec3f(0.0);
for (var i = 0u; i < RAYS; i++) { sum += back(meets(s.at + s.n, normalize(s.n * 1.001 + ray(i, f32(id.x)))), id.y); }
let at = id.x * EMITTERS + id.y;
next[at] = first[at] + vec4f(sum * PI / f32(RAYS), 0.0);
}
@compute @workgroup_size(8, 8) fn gather(@builtin(global_invocation_id) id: vec3u) {
if (id.x >= ${rl}u || id.y >= EMITTERS) { return; }
let cell = vec3f(vec3u(id.x % PROBES.x, id.x / PROBES.x % PROBES.y, id.x / (PROBES.x * PROBES.y))) + 0.5;
var at = vec3f(-place.half.x, 0.0, -place.half.z) + cell / vec3f(PROBES) * vec3f(2.0 * place.half.x, place.half.y, 2.0 * place.half.z);
var off = 1.0;
for (var k = 0u; k < 8u; k++) { off = max(off, dot(OUT[k], at.xz)); }
let clear = place.apothem + ${40 .toFixed(1)};
if (at.y < place.height + ${40 .toFixed(1)} && off < clear) { at = at * vec3f(clear / off, 1.0, clear / off); }
var sum: array<vec4f, 3>;
for (var i = 0u; i < RAYS; i++) {
let d = ray(i, 0.0);
let l = back(meets(at, d), id.y);
for (var c = 0; c < 3; c++) { sum[c] += l[c] * vec4f(d, 1.0); }
}
for (var c = 0u; c < 3u; c++) { next[3u * (id.x * EMITTERS + id.y) + c] = sum[c] / f32(RAYS); }
}
`,ll=`
const EMITTERS = ${Q}u;
const PROBES = vec3u(${Z.join(`, `)});
@group(0) @binding(0) var<uniform> levels: array<vec4f, ${Math.ceil(Q/4)}>;
@group(0) @binding(1) var<storage, read> transfer: array<vec4f>;
@group(0) @binding(2) var red: texture_storage_3d<rgba16float, write>;
@group(0) @binding(3) var green: texture_storage_3d<rgba16float, write>;
@group(0) @binding(4) var blue: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(4, 3, 4) fn add(@builtin(global_invocation_id) id: vec3u) {
var sum: array<vec4f, 3>;
let probe = id.x + PROBES.x * (id.y + PROBES.y * id.z);
for (var e = 0u; e < EMITTERS; e++) {
let v = levels[e / 4u][e % 4u];
if (v == 0.0) { continue; }
for (var c = 0u; c < 3u; c++) { sum[c] += v * transfer[3u * (probe * EMITTERS + e) + c]; }
}
textureStore(red, id, sum[0]);
textureStore(green, id, sum[1]);
textureStore(blue, id, sum[2]);
}
`,ul=class extends oo{probes;half=new G(1,1,1);mirror;cells=Array(al).fill(0);rings=g(0,`int`).setGroup(o);levels=new Float32Array(4*Math.ceil(Q/4));lamps=[];changed=!0;gpu;constructor(e){super(0xffffff,sl),this.mirror=new nl(le(this.cells,`float`).setGroup(o),this.rings,new ts(q.color)),this.probes=[0,1,2].map(()=>{let t=new ur(...Z);return t.format=la,t.type=K,t.generateMipmaps=!1,e.initTexture(t),t});let t=e.backend,n=t.device,r=n.createShaderModule({label:`bounce`,code:cl}),i=(e,t)=>n.createComputePipeline({label:t,layout:`auto`,compute:{module:e,entryPoint:t}}),a=i(n.createShaderModule({label:`bounce, a frame’s`,code:ll}),`add`),s=n.createBuffer({label:`levels`,size:this.levels.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),c=n.createBuffer({label:`transfer`,size:48*rl*Q,usage:GPUBufferUsage.STORAGE});this.gpu={dev:n,add:a,levels:s,transfer:c,solve:[`shine`,`bounce`,`gather`].map(e=>i(r,e)),place:n.createBuffer({label:`place`,size:256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),sum:n.createBindGroup({layout:a.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s}},{binding:1,resource:{buffer:c}},...this.probes.map((e,n)=>({binding:2+n,resource:t.get(e).texture.createView()}))]})}}stand({room:e,walls:t,frame:n,tower:r,lamps:i}){this.half.set(e.halfX,e.height,e.halfZ),this.lamps=i,this.rings.value=Math.round(n.height/n.cellH);let{dev:a,solve:o,place:s,transfer:c}=this.gpu,l=new Float32Array(s.size/4);l.set([e.halfX,e.height,e.halfZ,q.steep,n.apothem,n.height,n.cellH,ea.frame.hexCircumradius,...new ts(q.color).toArray(),q.radius]);let u=new G;i.forEach((e,t)=>{u.subVectors(e.target.position,e.position).normalize(),l.set([...e.position.toArray(),Math.cos(e.angle*(1-e.penumbra)),...u.toArray(),Math.cos(e.angle),...e.color.toArray()],12+12*t)}),[...t,r].forEach((e,t)=>l.set(e,36+4*t)),a.queue.writeBuffer(s,0,l);let d=[0,1,2].map(()=>a.createBuffer({label:`patches`,size:16*il*Q,usage:GPUBufferUsage.STORAGE})),[f,p,m]=d,h=a.createCommandEncoder({label:`bounce`}),g=(e,t,n)=>{let r=h.beginComputePass({label:o[e].label});r.setPipeline(o[e]),r.setBindGroup(0,a.createBindGroup({layout:o[e].getBindGroupLayout(0),entries:Object.entries({0:s,...n}).map(([e,t])=>({binding:+e,resource:{buffer:t}}))})),r.dispatchWorkgroups(Math.ceil(t/8),Math.ceil(Q/8)),r.end()};g(0,il,{3:f}),g(1,il,{1:f,2:f,3:p}),g(1,il,{1:f,2:p,3:m}),g(2,rl,{2:m,3:c}),a.queue.submit([h.finish()]);for(let e of d)e.destroy();this.changed=!0}cove(e){this.shine(Q-1,e)}unit(e,t){this.shine(e,t)}shine(e,t){let n=Math.fround(t);this.levels[e]!==n&&(this.levels[e]=n,this.changed=!0)}update(){if(this.lamps.forEach((e,t)=>this.shine(al+t,e.intensity)),!this.changed)return;this.changed=!1,this.cells.forEach((e,t)=>this.cells[t]=ol*this.levels[t]);let{dev:e,add:t,levels:n,sum:r}=this.gpu;e.queue.writeBuffer(n,0,this.levels);let i=e.createCommandEncoder({label:`bounce, a frame’s`}),a=i.beginComputePass({label:`add`});a.setPipeline(t),a.setBindGroup(0,r),a.dispatchWorkgroups(Z[0]/4,Z[1]/3,Z[2]/4),a.end(),e.queue.submit([i.finish()])}dispose(){for(let e of this.probes)e.dispose();for(let e of[this.gpu.place,this.gpu.levels,this.gpu.transfer])e.destroy()}},dl=class extends un{static get type(){return`HexBounceNode`}setup(e){let{probes:t,half:n}=this.light,{irradiance:r,lightingModel:i}=e.context,a=x(...Z),s=g(n).setGroup(o).mul(x(2,1,2)),c=O.add(F.mul(s.div(a)).mul(.5)).div(s).add(x(.5,0,.5)),l=t.map(e=>oe(e,c).level(p(0)).toVar()),u=e=>{let[t,n,r]=l.map(t=>{let n=t.w.max(1e-7),r=t.xyz.length().max(1e-7).toVar(),i=r.div(n).min(1).toVar(),a=t.xyz.dot(e).div(r).mul(.5).add(.5).max(0),o=i.oneMinus().div(i.add(1)).toVar(),s=i.mul(2).add(1).toVar();return n.mul(o.add(o.oneMinus().mul(s.add(1)).mul(a.pow(s))))});return x(t,n,r)},d=g(0).setGroup(o).onRenderUpdate(()=>this.light.intensity);return r.addAssign(u(F).mul(d).mul(Math.PI)),i.indirectRadiance(e=>u(e).mul(d),e),null}};ul.registerNode(dl);async function eu(e){if(!navigator.gpu)throw Error(`this browser has no WebGPU`);let t=new nr({antialias:!1});if(t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.toneMapping=6,t.dithering=!0,t.shadowMap.enabled=!0,await t.init(),!t.backend.isWebGPUBackend)throw Error(`this browser has no GPU to give to WebGPU`);return e.appendChild(t.domElement),t}var tu=class{renderer;backend;raiser;constructor(e){this.renderer=e,this.backend=e.backend,this.raiser=new ci(this.backend.device)}room(e,t,n){let r=(e,t,n,r)=>(this.backend.get(e).buffer=this.backend.device.createBuffer({size:t*n,usage:r}),Object.assign(e,{count:t}));e.setAttribute(`position`,r(new io(new Int16Array(4),4,!0),t,8,di)),e.setIndex(r(new io(new Uint32Array(1),1),n,4,na))}mesh(e,t){let{points:n,tri:r}=this.buffers(e);this.raiser.mesh(t,n,r),e.setDrawRange(0,t.tri)}buffers(e){return{points:this.backend.get(e.getAttribute(`position`)).buffer,tri:this.backend.get(e.getIndex()).buffer,count:e.drawRange.count}}mask(e,t,n){this.backend.get(e).texture||this.renderer.initTexture(e),this.raiser.mask(n,this.backend.get(e).texture,t)}send(){this.raiser.send()}},nu=E(`position`,`vec4`),ru=nu.xyz.mul(256),iu=P(()=>{let e=nu.w.mul(32767).round().toVar(),t=e.div(256).round().toVar(),n=m(t,e.sub(t.mul(256))).div(127).toVar(),r=n.x.abs().add(n.y.abs()).oneMinus().toVar(),i=r.negate().max(0).toVar();return x(n.x.sub(i.mul(n.x.lessThan(0).select(-1,1))),n.y.sub(i.mul(n.y.lessThan(0).select(-1,1))),r).normalize()})(),au=de(iu).toVarying(`surfaceNormal`).normalize();function ou(e){return e.positionNode=ru,e.normalNode=au,e}var su=class extends ss{reach;fresh=!0;constructor(e,t){super(new uo,e),this.reach=t,this.onAfterRender=()=>{this.fresh=!1}}show(e,t){let[n,r]=[this.geometry.getAttribute(`position`),this.geometry.getIndex()];(!n||!r||e.points>n.count||e.tri>r.count)&&(this.geometry.dispose(),this.geometry=new uo,this.geometry.boundingSphere=new sa(new G,this.reach),t.room(this.geometry,Math.ceil(1.2*e.points),Math.ceil(1.2*e.tri))),t.mesh(this.geometry,e),this.fresh=!0}},cu=.5,lu=2,uu=.02,du=-2,ed=4,td=`
struct Piece { key: vec4f, rim: vec4f, top: f32 };
@group(0) @binding(0) var<uniform> piece: Piece;
struct Point { @builtin(position) clip: vec4f, @location(0) @interpolate(linear, centroid) z: f32 };
@vertex fn from_above(@location(0) v: vec4f) -> Point {
let p = point_of(v);
let z = p.z - piece.key.w;
return Point(vec4f(p.x / REACH, -p.y / REACH, 0.5, 1.0), z);
}
@fragment fn height(v: Point) -> @location(0) vec4f { return vec4f(v.z, 0.0, 0.0, 1.0); }
`,nd=`
struct Piece { key: vec4f, rim: vec4f, top: f32 };
@group(0) @binding(0) var<uniform> piece: Piece;
@group(0) @binding(1) var relief: texture_2d<f32>;
@group(0) @binding(2) var taps: sampler;
@group(0) @binding(3) var into: texture_storage_2d_array<rgba8unorm, write>;
const PX = ${cu};
const LOW = ${du}.0;
const HIGH = 14.0;
fn drawn(p: vec2f) -> f32 { return textureSampleLevel(relief, taps, p / (2.0 * REACH) + 0.5, 0.0).r; }
fn past(p: vec2f) -> f32 {
let a = abs(p);
return max(a.y, 0.8660254 * a.x + 0.5 * a.y) - piece.rim.w;
}
fn at(p: vec2f) -> f32 {
let h = drawn(p);
return select(h, max(h, 0.0), past(p) > 0.0);
}
fn empty(p: vec2f) -> bool {
const NEAR = 3.0 * PX;
if (piece.rim.w > 0.0) { return past(p) > NEAR; }
return max(max(drawn(p + vec2f(NEAR, 0.0)), drawn(p - vec2f(NEAR, 0.0))), max(drawn(p + vec2f(0.0, NEAR)), drawn(p - vec2f(0.0, NEAR)))) < -5.0;
}
fn hidden(p: vec2f, lamp: vec3f) -> f32 {
let to = lamp - vec3f(p, 0.0);
let flat = length(to.xy);
if (to.z <= ${uu} * flat) { return HIGH; }
let fall = to.z / flat;
let way = to.xy / flat;
var z = LOW;
for (var s = 0.6 * PX; s < 100.0; s += PX) {
if (piece.top - s * fall <= z) { break; }
z = max(z, at(p + way * s) - s * fall);
}
return z;
}
fn sky(p: vec2f) -> f32 {
let z = max(at(p), -5.0);
var sum = 0.0;
for (var k = 0; k < 8; k++) {
let a = 0.7853982 * f32(k) + 0.39;
let way = vec2f(cos(a), sin(a));
var up = 0.0;
for (var s = 0.5 * pow(2.2, f32((3 * k) % 8) / 8.0); s < 12.0; s *= 2.2) { up = max(up, (at(p + way * s) - z) / s); }
sum += 1.0 / (1.0 + up * up);
}
return sum / 8.0;
}
@compute @workgroup_size(8, 8) fn shade(@builtin(global_invocation_id) id: vec3u) {
let size = textureDimensions(into);
if (any(id.xy >= size)) { return; }
let p = ((vec2f(id.xy) + 0.5) / vec2f(size) * 2.0 - 1.0) * REACH;
if (empty(p)) {
textureStore(into, id.xy, 0, vec4f(vec3f(0.0, LOW, LOW) - LOW, HIGH - LOW) / (HIGH - LOW));
return;
}
let heights = vec3f(at(p), hidden(p, piece.key.xyz), hidden(p, piece.rim.xyz));
textureStore(into, id.xy, 0, vec4f((heights - LOW) / (HIGH - LOW), sky(p)));
}
`,rd=`
@group(0) @binding(0) var fine: texture_2d_array<f32>;
@group(0) @binding(1) var into: texture_storage_2d_array<rgba8unorm, write>;
@compute @workgroup_size(8, 8) fn shrink(@builtin(global_invocation_id) id: vec3u) {
if (any(id.xy >= textureDimensions(into))) { return; }
let q = 2 * vec2i(id.xy);
textureStore(into, id.xy, 0, 0.25 * (textureLoad(fine, q, 0, 0) + textureLoad(fine, q + vec2i(1, 0), 0, 0) + textureLoad(fine, q + vec2i(0, 1), 0, 0) + textureLoad(fine, q + vec2i(1, 1), 0, 0)));
}
`,id=class{reach;edge;texture;size;dev;heights;drawn;draw;work;shrink;taps;told=[];steps=[];constructor(e,t,n,r){this.reach=t,this.edge=r;let i=e.backend,a=this.dev=i.device;this.size=8*Math.ceil(2*t/cu/8);let o=this.texture=new dt(this.size,this.size,n);o.type=rs,o.minFilter=as,o.magFilter=es,o.anisotropy=8,o.generateMipmaps=!0,o.mipmapsAutoUpdate=!1,e.initTexture(o);let s=i.get(o).texture,c=`const REACH = ${t.toFixed(3)};
`,l=e=>a.createShaderModule({label:`relief`,code:c+e});this.heights=a.createTexture({label:`relief heights`,size:[lu*this.size,lu*this.size],format:`r16float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.drawn=a.createTexture({label:`relief heights`,size:[lu*this.size,lu*this.size],format:`r16float`,sampleCount:4,usage:GPUTextureUsage.RENDER_ATTACHMENT|(GPUTextureUsage.TRANSIENT_ATTACHMENT??0)}),this.taps=a.createSampler({minFilter:`linear`,magFilter:`linear`});let u=l(ui+td),d={operation:`max`,srcFactor:`one`,dstFactor:`one`};this.draw=a.createRenderPipeline({label:`relief from above`,layout:`auto`,vertex:{module:u,buffers:[ta]},fragment:{module:u,targets:[{format:`r16float`,blend:{color:d,alpha:d}}]},primitive:{frontFace:`cw`,cullMode:`back`},multisample:{count:4}}),this.work=a.createComputePipeline({label:`relief`,layout:`auto`,compute:{module:l(nd)}}),this.shrink=a.createComputePipeline({label:`relief mipmaps`,layout:`auto`,compute:{module:l(rd)}});let f=Math.min(ed,s.mipLevelCount);for(let e=0;e<n;e++){let t=t=>s.createView({dimension:`2d-array`,baseArrayLayer:e,arrayLayerCount:1,baseMipLevel:t,mipLevelCount:1}),n=a.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),r=(e,...t)=>a.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((e,t)=>({binding:t,resource:e}))});this.told.push(n),this.steps.push({draw:r(this.draw,{buffer:n}),work:r(this.work,{buffer:n},this.heights.createView(),this.taps,t(0)),shrink:Array.from({length:f-1},(e,n)=>r(this.shrink,t(n),t(n+1)))})}}make(e,t){if(!e.length)return;let n=this.dev.createCommandEncoder({label:`relief`}),[r,i]=[this.drawn.createView(),this.heights.createView()];for(let{mesh:a,layer:o,plate:s,top:c,key:l,rim:u}of e){this.dev.queue.writeBuffer(this.told[o],0,new Float32Array([l.x,l.y,l.z,s,u.x,u.y,u.z,this.edge,c]));let{points:e,tri:d,count:f}=t.buffers(a.geometry),p=this.steps[o],m=n.beginRenderPass({label:`relief from above`,colorAttachments:[{view:r,resolveTarget:i,loadOp:`clear`,storeOp:`discard`,clearValue:[-10,0,0,0]}]});m.setPipeline(this.draw),m.setBindGroup(0,p.draw),m.setVertexBuffer(0,e),m.setIndexBuffer(d,`uint32`),m.drawIndexed(f),m.end();let h=n.beginComputePass({label:`relief`});h.setPipeline(this.work),h.setBindGroup(0,p.work),h.dispatchWorkgroups(this.size/8,this.size/8),h.setPipeline(this.shrink),p.shrink.forEach((e,t)=>{h.setBindGroup(0,e);let n=Math.ceil(this.size/8/2**(t+1));h.dispatchWorkgroups(n,n)}),h.end()}this.dev.queue.submit([n.finish()])}at=(t,n,r,i=n)=>{let a=n.div(2*this.reach).add(.5),o=C(this.texture,a).depth(e(t)),s=i.div(2*this.reach),c=P(()=>{let[n,i]=[ue(s).toVar(),h(s).toVar()],c=o.grad(n,i).toVar(),l=M(B(n),B(i)).mul(this.size).toVar();return N(l.lessThan(1),()=>{let n=a.mul(this.size).sub(.5).toVar(),i=ir(n).toVar(),[o,s]=[z(0).toVar(),p(0).toVar()];for(let[a,c]of[[0,0],[1,0],[0,1],[1,1]]){let l=C(this.texture).load(lr(b(n)).add(lr(a,c))).depth(e(t)).toVar(),u=k(l.r.mul(16).add(du).sub(r)),d=(a?i.x:i.x.oneMinus()).mul(c?i.y:i.y.oneMinus()).add(.01).mul(ee(.08,.25,u).oneMinus().mul(60).add(1)).toVar();o.addAssign(l.mul(d)),s.addAssign(d)}c.assign(V(o.div(s),c,l.mul(2).sub(1).clamp()))}),c})().toVar(),l=e=>e.mul(16).add(du),u=l(c.rgb);return{height:u.r,key:u.g,rim:u.b,sky:c.a,mean:l(o.level(e(3)).rgb).r}};dispose(){this.texture.dispose(),this.heights.destroy(),this.drawn.destroy();for(let e of this.told)e.destroy()}},ad=P(([e,t,n])=>{let r=n.z.div(M(B(n.xy),.001));return M(e,-1.5).sub(t).div(M(r.mul(cu),.13)).add(.5).clamp().mul(v(uu,r))}),od=(e,{height:t,sky:n,mean:r})=>{let i=p(1).div(M(n,.02)).sub(1).sqrt(),a=e.sub(t).div(M(r.mul(2).sub(t),.5)).clamp(),o=i.mul(a.oneMinus());return p(1).div(o.mul(o).add(1))},sd=e=>P((t,n)=>n.material.lampShade?.(e)??p(1))(),cd=.2,ld=.42,ud=.35,dd=.1,ef=.5,tf=e=>e?.userData.relief,nf=class extends or{printed;lampShade=()=>p(1);constructor(e,t){super(e),this.printed=t}static get type(){return`HexPlastic`}smooth(){return super.setupNormal()}lines(e){let t=(e,t,n)=>de(x(e,t,n)),n=t(0,0,1).toVar(),r=A(e,n).toVar(),i=k(r).greaterThan(.95).toVar(),a=L(i,t(Math.SQRT1_2,Math.SQRT1_2,0),at(n.sub(e.mul(r)).add(1e-5))).toVar(),[o,s]=[ri.x.add(ri.y).mul(Math.SQRT1_2/ld).toVar(),ri.z.div(cd).toVar()],c=L(i,o,s).toVar(),l=M(L(i,nt(o),nt(s)),.001).toVar(),u=L(i,p(dd),p(ud)),[d,f]=[c.sub(l.mul(.5)).toVar(),c.add(l.mul(.5)).toVar()],m=e=>ir(e).mul(ir(e).sub(1)),h=e=>b(e).add(ir(e).mul(2).sub(1).pow3().add(1).mul(.5)).div(3),g=m(f).sub(m(d)).div(l).toVar();return{across:a,tilt:g.mul(u),spread:h(f).sub(h(d)).div(l).sub(g.mul(g)).max(0).mul(u.mul(u))}}setupNormal(){let e=this.smooth();return this.printed?P(()=>{let{across:t,tilt:n}=this.lines(e);return at(e.add(t.mul(n)))})():e}setupLightingModel(){return new ut(!1,!1,!1,this.printed)}setupVariants(e){if(super.setupVariants(e),!this.printed)return;let t=this.smooth(),{across:n,spread:i}=this.lines(t);s.assign(f(ti.pow(4).add(i.mul(2))).min(1)),cn.assign(n),te.assign(r(t,n))}};function rf({color:t,roughness:n,light:r,relief:i}){let a=new nf({color:t,roughness:n,metalness:0,flatShading:!0},r?.part!==`frame`);if(!r)return a;let{column:o,part:s}=r;a.emissiveNode=o.onParts(sr,s);let c=o.inside(s).oneMinus();if(!i)return a.lampShade=()=>c,a.aoNode=c,a;let{maps:l,lamps:u}=i,f=g(0).onObjectUpdate(({object:e})=>tf(e).layer),p=g(0).onObjectUpdate(({object:e})=>tf(e).plate),m=g(new U).onObjectUpdate(({object:e},t)=>t.value.copy(tf(e).of.matrixWorld).invert()),h=m.mul(z(O,1)).xyz,_=h.z.sub(p),v=h.xy.add(m.mul(z(z(a.smooth(),0).mul(d).xyz,0)).xy.mul(ef));return a.lampShade=t=>P(()=>{let n=m.mul(z(on(u[t]),1)).xyz.sub(h).toVar(),r=n.xy.div(M(n.z,1)).toVar(),i=M(_.negate(),0).toVar(),p=l.at(f,v.add(r.mul(i)),_,h.xy),g=ad(M(_,0),t?p.rim:p.key,n).mul(c).toVar();s===`unit`&&N(i.greaterThan(.05),()=>{let t=R(o.opening(e(f).mul(2),h.xy.add(r.mul(i))),o.opening(e(f).mul(2),h.xy.add(r.mul(M(h.z.negate(),0)))));g.mulAssign(t.add(.2).div(.4).clamp())}),s===`facet`&&N(O.y.lessThan(cr.height),()=>{g.mulAssign(ar(O,u[t]))});let y=d.mul(z(on(u[t]).sub(O),0)).xyz.normalize();return g.mul(A(a.smooth(),y).div(ud/2).clamp())})(),a.aoNode=od(_,l.at(f,v,_,h.xy)).mul(c),a}var $=new se,af=new W,of=new W(1,0),sf=new W(0,1),cf,lf=P(({input:e,threshold:t,smoothWidth:n})=>{let r=c(e).toConst(),i=st(r.rgb).toConst(),a=ee(t,t.add(n),i).toConst();return V(z(0),r,a)}),uf=class extends ii{static get type(){return`BloomNode`}constructor(e,t=1,n=0,r=0){super(`vec4`),this.inputNode=e,this.strength=t.isNode?t:g(t),this.radius=n.isNode?n:g(n),this.threshold=r.isNode?r:g(r),this.smoothWidth=g(.01),this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this._resolutionScale=.5,this.highPassFn=lf,this._renderTargetsHorizontal=[],this._renderTargetsVertical=[],this._nMips=5,this._renderTargetBright=new ra(1,1,{depthBuffer:!1,type:K}),this._renderTargetBright.texture.name=`Unreal Bloom / Bright`,this._renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this._nMips;e++){let t=new ra(1,1,{depthBuffer:!1,type:K});t.texture.name=`Unreal Bloom / Horizontal `+e,t.texture.generateMipmaps=!1,this._renderTargetsHorizontal.push(t);let n=new ra(1,1,{depthBuffer:!1,type:K});n.texture.name=`Unreal Bloom / Vertical `+e,n.texture.generateMipmaps=!1,this._renderTargetsVertical.push(n)}this._compositeMaterial=null,this._highPassFilterMaterial=null,this._separableBlurMaterials=[],this._textureNodeBright=C(this._renderTargetBright.texture),this._textureNodeBlur0=C(this._renderTargetsVertical[0].texture),this._textureNodeBlur1=C(this._renderTargetsVertical[1].texture),this._textureNodeBlur2=C(this._renderTargetsVertical[2].texture),this._textureNodeBlur3=C(this._renderTargetsVertical[3].texture),this._textureNodeBlur4=C(this._renderTargetsVertical[4].texture),this._textureOutput=lt(this,this._renderTargetsHorizontal[0].texture),this.updateBeforeType=ni.FRAME}getTextureNode(){return this._textureOutput}setResolutionScale(e){return this._resolutionScale=e,this}getResolutionScale(){return this._resolutionScale}setSize(e,t){let n=Math.floor(e*this._resolutionScale),r=Math.floor(t*this._resolutionScale);this._renderTargetBright.setSize(n,r);for(let e=0;e<this._nMips;e++)this._renderTargetsHorizontal[e].setSize(n,r),this._renderTargetsVertical[e].setSize(n,r),this._separableBlurMaterials[e].invSize.value.set(1/n,1/r),n=Math.floor(n/2),r=Math.floor(r/2)}updateBefore(e){let{renderer:t}=e;cf=a.resetRendererState(t,cf);let n=t.getDrawingBufferSize(af);this.setSize(n.width,n.height),t.setRenderTarget(this._renderTargetBright),$.material=this._highPassFilterMaterial,$.name=`Bloom / High Pass`,$.render(t);let r=this._renderTargetBright;for(let e=0;e<this._nMips;e++)$.material=this._separableBlurMaterials[e],this._separableBlurMaterials[e].colorTexture.value=r.texture,this._separableBlurMaterials[e].direction.value=of,t.setRenderTarget(this._renderTargetsHorizontal[e]),$.name=`Bloom / Blur / Mip ${e} / Horizontal`,$.render(t),this._separableBlurMaterials[e].colorTexture.value=this._renderTargetsHorizontal[e].texture,this._separableBlurMaterials[e].direction.value=sf,t.setRenderTarget(this._renderTargetsVertical[e]),$.name=`Bloom / Blur / Mip ${e} / Vertical`,$.render(t),r=this._renderTargetsVertical[e];t.setRenderTarget(this._renderTargetsHorizontal[0]),$.material=this._compositeMaterial,$.name=`Bloom / Composite`,$.render(t),a.restoreRendererState(t,cf)}setup(e){let n=S(e.getSharedContext());this._highPassFilterMaterial=this._highPassFilterMaterial||new ct,this._highPassFilterMaterial.contextNode=n,this._highPassFilterMaterial.fragmentNode=this.highPassFn({input:this.inputNode,threshold:this.threshold,smoothWidth:this.smoothWidth}),this._highPassFilterMaterial.name=`Bloom_highPass`,this._highPassFilterMaterial.needsUpdate=!0;let r=[6,10,14,18,22];for(let e=0;e<this._nMips;e++)this._separableBlurMaterials.push(this._getSeparableBlurMaterial(n,r[e]));let i=t([1,.8,.6,.4,.2]),a=le(this.bloomTintColors),o=P(()=>{let e=df(i.element(0),this.radius).mul(z(a.element(0),1)).mul(this._textureNodeBlur0),t=df(i.element(1),this.radius).mul(z(a.element(1),1)).mul(this._textureNodeBlur1),n=df(i.element(2),this.radius).mul(z(a.element(2),1)).mul(this._textureNodeBlur2),r=df(i.element(3),this.radius).mul(z(a.element(3),1)).mul(this._textureNodeBlur3),o=df(i.element(4),this.radius).mul(z(a.element(4),1)).mul(this._textureNodeBlur4);return e.add(t).add(n).add(r).add(o).mul(this.strength)});return this._compositeMaterial=this._compositeMaterial||new ct,this._compositeMaterial.contextNode=n,this._compositeMaterial.fragmentNode=o(),this._compositeMaterial.name=`Bloom_comp`,this._compositeMaterial.needsUpdate=!0,this._textureOutput}dispose(){super.dispose();for(let e=0;e<this._renderTargetsHorizontal.length;e++)this._renderTargetsHorizontal[e].dispose();for(let e=0;e<this._renderTargetsVertical.length;e++)this._renderTargetsVertical[e].dispose();this._renderTargetBright.dispose(),this._highPassFilterMaterial!==null&&this._highPassFilterMaterial.dispose(),this._compositeMaterial!==null&&this._compositeMaterial.dispose();for(let e=0;e<this._separableBlurMaterials.length;e++)this._separableBlurMaterials[e].dispose()}_getSeparableBlurMaterial(n,r){let i=[],a=r/3;for(let e=0;e<r;e++)i.push(.39894*Math.exp(-.5*e*e/(a*a))/a);let o=i[0],s=[],c=[];for(let e=1;e<r;e+=2){let t=i[e],n=e+1<r?i[e+1]:0,a=t+n;s.push((e*t+(e+1)*n)/a),c.push(a)}let u=C(null),d=t(s),f=t(c),p=g(new W),m=g(new W(.5,.5)),h=j(),_=e=>u.sample(e),v=P(()=>{let t=_(h).rgb.mul(o).toVar();return H({start:e(0),end:e(s.length),type:`int`,condition:`<`},({i:e})=>{let n=f.element(e),r=m.mul(p).mul(d.element(e)),i=_(h.add(r)).rgb,a=_(h.sub(r)).rgb;t.addAssign(l(i,a).mul(n))}),z(t,1)}),y=new ct;return y.contextNode=n,y.fragmentNode=v(),y.name=`Bloom_separable`,y.needsUpdate=!0,y.colorTexture=u,y.direction=m,y.invSize=p,y}},df=P(({factor:e,radius:t})=>{let n=p(1.2).sub(e);return V(e,n,t)},{factor:`float`,radius:`float`,return:`float`}),ep=(e,t,n,r)=>new uf(rr(e),t,n,r),tp=[32e5,22e5,15e5,1e6],np=19.5,rp=3,ip=240,ap=64,op=9,sp=5,cp=.05,lp=e=>e.div(M(e.r,e.g,e.b).add(1)),up=e=>e.div(M(p(1).sub(M(e.r,e.g,e.b)),1/512)),dp=(e,t)=>{let[n,r]=[1,0];for(;e>0;e=Math.floor(e/t))r+=(n/=t)*(e%t);return r},em=new class extends ei{setup(){let{currentProjectionMatrix:e,previousProjectionMatrix:t,previousCameraViewMatrix:n,previousModelWorldMatrix:r}=this,i=z(ri,1),a=e.mul(en.mul(i)),o=t.mul(n.mul(r.mul(i)));return a.xy.div(a.w).sub(o.xy.div(o.w))}},tm=class extends ii{input;depths;motion;camera;frames=0;count=0;still=g(0);cap=g(1);jitter=g(new W);drawn=g(new W(1,1));full=g(new W(1,1));targets=[0,1].map(()=>new ra(1,1,{type:K,depthBuffer:!1}));before=C(this.targets[1].texture);material=new ct;quad=new se(this.material);now;shift=new U;straight=new U;state;constructor(e,t,n,r){super(`vec4`),this.input=e,this.depths=t,this.motion=n,this.camera=r,this.quad.name=`Resolve`,this.updateBeforeType=ni.FRAME,this.now=lt(this,this.targets[0].texture)}frame(e,t,n,r){this.frames=e?0:this.frames+1,this.still.value=+!e,this.cap.value=e?op:this.frames===1?sp:1e4,this.drawn.value.set(t,n);let i=this.count++%256+1,a=this.jitter.value.set(dp(i,2)-.5,dp(i,3)-.5),{projectionMatrix:o,projectionMatrixInverse:s}=this.camera;this.straight.copy(o),em.setProjectionMatrix(this.straight),o.premultiply(this.shift.makeTranslation(-2*a.x/t,2*a.y/n,0)),s.copy(o).invert(),r(),o.copy(this.straight),s.copy(o).invert(),em.setProjectionMatrix(null)}updateBefore({renderer:e}){let t=e;this.state=a.resetRendererState(t,this.state);let{x:n,y:r}=t.getDrawingBufferSize(this.full.value),[i,o]=this.targets;if(i.width!==n||i.height!==r){this.cap.value=0;for(let e of this.targets)e.setSize(n,r)}this.before.value=i.texture,this.now.value=o.texture,this.targets.reverse(),t.setRenderTarget(o),this.quad.render(t),a.restoreRendererState(t,this.state)}setup(e){for(let t of[this.input,this.depths,this.motion])t.build(e);return this.material.fragmentNode=this.resolve(),this.now}resolve=P(()=>{let e=j(),[t,n]=[this.drawn,this.full],r=e.mul(t),i=r.sub(this.jitter).sub(.5).round(),a=R(n.div(t),1.99),[o,s,c]=[x(0).toVar(),x(0).toVar(),x(0).toVar()],[l,u,d]=[x(1e3).toVar(),x(0).toVar(),p(0).toVar()],[f,h]=[p(1).toVar(),z(0).toVar()];for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++){let p=i.add(m(n,e)),g=lr(p.clamp(m(0),t.sub(1))).toConst(),_=lp(this.input.load(g).rgb.clamp(0,6e4)).toConst(),v=r.sub(p).sub(.5).sub(this.jitter).mul(a),y=v.dot(v),b=M(y.mul(.25).oneMinus(),0),x=y.oneMinus().mul(b).mul(b).mul(b).toConst();o.addAssign(_.mul(x)),d.addAssign(x),s.addAssign(_),c.addAssign(_.mul(_)),l.assign(R(l,_)),u.assign(M(u,_));let S=this.depths.load(g).r.toConst();N(S.lessThanEqual(f),()=>{f.assign(S),h.assign(this.motion.load(g))})}let g=d.greaterThan(.001).select(o.div(M(d,.001)).clamp(l,u),s.div(9)).toConst(),_=M(d.mul(a.x).mul(a.y),.02).toConst(),v=e.sub(h.xy.mul(m(.5,-.5))).toConst(),y=this.sharp(v,n).toVar(),b=v.greaterThanEqual(0).all().and(v.lessThanEqual(1).all()).and(h.z.lessThan(.5)).select(R(this.before.sample(v).a,this.cap),0).toConst();N(this.still.lessThan(.5),()=>{let e=s.div(9).toConst(),t=c.div(9).sub(e.mul(e)).max(0).sqrt().mul(1.1).toConst(),n=y.sub(e).toConst(),r=n.abs().div(t.add(1e-5)).toConst();y.assign(e.add(n.div(M(r.r,r.g,r.b).max(1))))});let S=b.add(_);return z(V(y,g,_.div(S)).clamp(0,1),S)});sharp(e,t){let n=e.mul(t),r=n.sub(.5).floor().add(.5).toConst(),i=n.sub(r).toConst(),a=i.mul(i.mul(i.mul(-.5).add(1)).sub(.5)).toConst(),o=i.mul(i).mul(i.mul(1.5).sub(2.5)).add(1).toConst(),s=i.mul(i.mul(i.mul(-1.5).add(2)).add(.5)).toConst(),c=i.mul(i).mul(i.mul(.5).sub(.5)).toConst(),l=o.add(s).toConst(),[u,d,f]=[r.sub(1).div(t).toConst(),r.add(s.div(l)).div(t).toConst(),r.add(2).div(t).toConst()],p=[[m(d.x,u.y),l.x.mul(a.y)],[m(u.x,d.y),a.x.mul(l.y)],[d,l.x.mul(l.y)],[m(f.x,d.y),c.x.mul(l.y)],[m(d.x,f.y),l.x.mul(c.y)]];return p.map(([e,t])=>this.before.sample(e).rgb.mul(t)).reduce((e,t)=>e.add(t)).div(p.map(([,e])=>e).reduce((e,t)=>e.add(t))).max(0)}dispose(){super.dispose();for(let e of this.targets)e.dispose();this.material.dispose()}};function nm(e,t,n,r){let i=ai(t,n,{samples:0}),a=g(0).onObjectUpdate(({object:e})=>+!!e.fresh);i.setMRT(rn({output:dr,motion:z(em,a,0)}));let[o,s,c]=[i.getTextureNode(`output`),i.getTextureNode(`motion`),i.getTextureNode(`depth`)],l=r(c),d=g(1),f=u(z(o.rgb.add(l.node.mul(d)),1),void 0,void 0,{depthBuffer:!1}),p=new tm(f,c,s,n),m=z(up(p.rgb),1),h=ep(m,1,.65,0),_=g(cp),v=new ln(e,z(V(m.rgb,h.rgb,_),1)),y={width:1,height:1},b={width:1,height:1},[x,S,C,w,T]=[0,0,0,-1,0],E=(e,t)=>{let n=t-T;T=t,!e||n>250||(S=Math.max(0,S+(n>np?1:-1)),C=n>np?0:C+1,S>=rp&&x<tp.length-1?[x,S,C]=[x+1,0,0]:C>=ip&&x>0&&([x,C]=[x-1,0]))},ee=e=>{if(w===e)return;w=e;let t=Math.min(1,Math.sqrt(tp[e]/(y.width*y.height)));i.setResolutionScale(t),f.setResolutionScale(t),l.resize(t),Object.assign(b,{width:Math.floor(y.width*t),height:Math.floor(y.height*t)})};return{resize(e,t){Object.assign(y,{width:e,height:t}),w=-1},set(e){d.value=+!!e.air,_.value=e.glare?cp:0},render(e,t){E(e,t),ee(e?x:0),p.frame(e,b.width,b.height,()=>v.render())},get settled(){return p.frames>=ap},dispose(){for(let e of[v,h,p,f,l,i])e.dispose()}}}var rm={BoxGeometry:is,BufferAttribute:io,BufferGeometry:uo,CircleGeometry:ao,Color:ts,DirectionalLight:lo,Group:eo,HemisphereLight:ia,Line:os,LineBasicNodeMaterial:ot,Matrix4:U,Mesh:ss,MeshBasicNodeMaterial:tr,MeshStandardNodeMaterial:or,MOUSE:so,PerspectiveCamera:da,Raycaster:no,Scene:aa,SpotLight:ca,Vector2:W,Vector3:G};export{ul as Bounce,q as COLUMN,dc as Column,cr as FEET,tu as Feed,su as LiveMesh,id as ReliefMaps,rm as THREE,ds as WALLS,eu as createRenderer,dn as feetShade,sd as lampShade,ad as lit,od as openSky,ou as packed,nm as picture,rf as plastic,iu as pointNormal,ru as pointPosition,au as surfaceNormal,ar as towerShadow,an as towerTop};