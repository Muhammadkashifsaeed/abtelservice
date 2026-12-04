import{n as e,r as t,t as n}from"./index-BvPN2xNO.js";import{D as r,E as i,M as a,_ as o,a as s,c,d as l,i as u,k as d,n as f,s as p,v as m,w as h,x as g,y as _}from"./useScene-WtSvg0n8.js";var v=t(e(),1),y=n(),b=[[.09,.05,2.1,.11],[-.05,.12,1.5,.16],[.17,-.08,.7,.21],[.03,.23,.5,.13]],x=(e,t,n)=>b.reduce((r,[i,a,o,s])=>r+Math.sin(e*i+t*a+n*s+o*4)*o,0),S=b.map(([e,t,n,r])=>`sin(p.x * ${e.toFixed(3)} + p.y * ${t.toFixed(3)} + time * ${r.toFixed(3)} + ${(n*4).toFixed(3)}) * ${n.toFixed(3)}`).join(` + `),C=300,w=170;function T({phases:e,accent:t,sectionRef:n}){let b=(0,v.useRef)(null),T=(0,v.useRef)([]);return s(b,({container:s})=>{let v=new i,y=new g(38,1,.1,300),b=new Float32Array(C*w*3);for(let e=0;e<w;e++)for(let t=0;t<C;t++)b.set([(t/299-.5)*130,0,28-e*.62],(e*C+t)*3);let E=new c;E.setAttribute(`position`,new p(b,3));let D=new r({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},scale:{value:1}},vertexShader:`
        uniform float time, scale;
        varying float vShade;
        varying float vFade;
        void main() {
          vec2 p = position.xz;
          float h = ${S};
          vec4 view = viewMatrix * vec4(p.x, h, p.y, 1.0);
          gl_Position = projectionMatrix * view;
          gl_PointSize = clamp(scale * 0.14 / -view.z, 1.0, 9.0);
          vShade = smoothstep(-3.5, 3.5, h);
          vFade = 1.0 - smoothstep(60.0, 100.0, -view.z);
        }`,fragmentShader:`
        varying float vShade;
        varying float vFade;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float a = 1.0 - smoothstep(0.36, 0.5, d);
          gl_FragColor = vec4(vec3(mix(0.28, 0.62, vShade)), a * vFade);
        }`}),O=new h(E,D);O.frustumCulled=!1,v.add(O);let k=new l(.11,.11,1,16).translate(0,.5,0),A=e.map(()=>{let e=new m(k,new _({color:t}));return e.userData.top=new a,v.add(e),e}),j=new l(.09,.09,1,12).translate(0,.5,0),M=A.slice(1).map(()=>new m(j,new _({color:`#0a0a0a`}))),N=A.map(()=>new m(new d(.34,24,16),new _({color:t})));v.add(...M,...N);let P=new a(0,1,0),F=new a,I=20;return{scene:v,camera:y,resize(e,t){I=Math.min(e/t*14,24)*(e<t?.7:1),D.uniforms.scale.value=t*Math.min(devicePixelRatio,1.75)},update(t){let r=u(n.current);D.uniforms.time.value=t,y.position.set(0,8.5+r*3,34-r*5),y.lookAt(0,3.5-r,-8),y.updateMatrixWorld(),A.forEach((n,i)=>{let a=e.length>1?i/(e.length-1):.5,c=(a-.5)*I*1.15,l=4-a*12,u=.08+a*.5,d=o.smootherstep(r,u,u+.2),p=x(c,l,t),m=Math.max(d*(2.4+a*6),.001);n.position.set(c,p,l),n.scale.y=m,n.visible=d>0;let{top:h}=n.userData;if(h.set(c,p+m,l),N[i].position.copy(h),N[i].visible=d>0,i>0){let e=M[i-1],t=A[i-1].userData.top;F.copy(h).sub(t),e.position.copy(t),e.scale.y=Math.max(F.length()*o.smoothstep(d,0,.8),.001),e.quaternion.setFromUnitVectors(P,F.normalize()),e.visible=d>0}T.current[i]&&f(T.current[i],h,y,s,d>.5)})}}},[e.length,t]),(0,y.jsx)(`div`,{ref:b,className:`scene`,"aria-hidden":`true`,children:e.map((e,t)=>(0,y.jsx)(`span`,{className:`scene-label is-solid`,ref:e=>{T.current[t]=e},children:(0,y.jsx)(`span`,{children:e.title})},t))})}export{T as default};