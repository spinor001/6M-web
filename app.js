function qf({source:i,paint:e,save:t,wear:n,rotate:r}){let s=N=>document.getElementById(N),a=s("studio"),o=s("monitor"),l=s("cameraFeed"),c=o.getContext("2d",{alpha:!1}),u=s("shootNote"),f,p=0,h="user",g=!1,y,m,d=0,_,b,v=s("camList"),E="",M="",x=[],S=()=>s("shootSource").value==="model";function C(){let N=!!y;s("shootSource").disabled=N,v.hidden=S()||x.length<2,v.disabled=N,s("flipCam").hidden=S()||!g||!M&&x.length<2,s("flipCam").disabled=N,s("flipCam").textContent=M==="user"?"\u5207\u6362\u540E\u7F6E":M==="environment"?"\u5207\u6362\u524D\u7F6E":"\u4E0B\u4E2A\u6444\u50CF\u5934",s("retryCam").hidden=S()||g||N,s("snap").textContent=S()?"\u4FDD\u5B58\u622A\u56FE":"\u62CD\u7167\u4FDD\u5B58",s("turntable").parentElement.hidden=!S(),s("toCloset").hidden=S()||!n(),s("toCloset").disabled=s("snap").disabled=!g||N,s("record").disabled=!g&&!N||!window.MediaRecorder||!o.captureStream,s("record").textContent=N?"\u505C\u6B62\u5F55\u50CF":"\u5F00\u59CB\u5F55\u50CF",s("record").classList.toggle("live",N)}function A(N){if(m=requestAnimationFrame(A),!g||N-d<32)return;S()&&(s("turntable").checked&&r(Math.min(60,N-d)*55e-5),e()),d=N;let B=S()?i:l;c.fillStyle="#1b242e",c.fillRect(0,0,o.width,o.height),(S()||l.readyState>=2)&&c.drawImage(B,0,0,o.width,o.height)}function P(){++p,g=!1,f?.getTracks().forEach(N=>N.stop()),f=null,l.srcObject=null,c.clearRect(0,0,o.width,o.height)}function H(){s("clip").pause(),s("clip").removeAttribute("src"),s("clip").load(),b&&URL.revokeObjectURL(b),b=null,s("result").hidden=!0,s("liveBox").hidden=!1}async function R(N,B){let X=[];try{X=(await navigator.mediaDevices.enumerateDevices()).filter(ie=>ie.kind==="videoinput"&&ie.deviceId)}catch{}N===p&&(x=X,v.replaceChildren(...x.map((ie,oe)=>new Option(ie.label||"\u6444\u50CF\u5934 "+(oe+1),ie.deviceId))),v.value=B.getSettings().deviceId||x.find(ie=>ie.label===B.label)?.deviceId||"",C())}async function F(N=!1){let B=v.value;P(),C();let X=p;s("retryCam").hidden=!0;let ie=i.width,oe=i.height;if(!S()){u.textContent="\u6B63\u5728\u8BF7\u6C42\u76F8\u673A\u6743\u9650\u2026";try{if(!navigator.mediaDevices?.getUserMedia)throw Error();let q=we=>navigator.mediaDevices.getUserMedia({video:{...we,width:{ideal:1920},height:{ideal:1080}},audio:!1}),ue=we=>({deviceId:{exact:we}}),Me=x[(x.findIndex(we=>we.deviceId===B)+1)%x.length],Pe;try{let we=N&&M?{facingMode:{exact:h}}:N&&Me?ue(Me.deviceId):E?ue(E):{facingMode:{ideal:h}};Pe=await q(we)}catch(we){if(X!==p||!["OverconstrainedError","NotFoundError"].includes(we.name))throw we;if(N&&Me&&Me.deviceId!==B)Pe=await q(ue(Me.deviceId));else if(E&&!N)E="",Pe=await q({facingMode:{ideal:h}});else throw we}if(X!==p||document.hidden){Pe.getTracks().forEach(we=>we.stop()),X===p&&C();return}f=Pe;let ye=Pe.getVideoTracks()[0],ce=ye.getSettings();if(N&&B&&B===ce.deviceId)throw new Error("same");if(M=ce.facingMode||"",(M==="environment"||M==="user")&&(h=M),E=ce.deviceId||"",l.srcObject=f,await l.play(),X!==p)return;ie=l.videoWidth,oe=l.videoHeight,ye.onended=()=>{X===p&&(O(),P(),C(),u.textContent="\u76F8\u673A\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")},R(X,ye)}catch(q){let ue=q.name==="NotAllowedError";if(!ue)try{ue=(await navigator.permissions.query({name:"camera"})).state==="denied"}catch{}X===p&&(P(),C(),u.textContent=ue?"\u8BF7\u5141\u8BB8\u76F8\u673A\u6743\u9650\u540E\u91CD\u65B0\u5F00\u542F\u3002":q.name==="NotReadableError"?"\u6444\u50CF\u5934\u6B63\u88AB\u5360\u7528\u6216\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002":N?"\u672A\u627E\u5230\u53E6\u4E00\u679A\u53EF\u7528\u955C\u5934\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u76F8\u673A\u3002":"\u65E0\u6CD5\u5F00\u542F\u76F8\u673A\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C HTTPS\u3002");return}}let xe=Math.min(1,1280/Math.max(ie,oe));o.width=2*Math.max(1,Math.round(ie*xe/2)),o.height=2*Math.max(1,Math.round(oe*xe/2)),S()||c.drawImage(l,0,0,o.width,o.height),g=!0,C(),u.textContent=window.MediaRecorder&&o.captureStream?"\u4EC5\u5728\u672C\u673A\u5904\u7406 \xB7 \u65E0\u58F0\u5F55\u50CF\uFF0C\u6700\u957F 60 \u79D2":"\u6B64\u6D4F\u89C8\u5668\u4EC5\u652F\u6301\u62CD\u7167"}function O(){y?.state==="recording"&&y.stop(),clearInterval(_)}function L(){if(y){O();return}let N=[],B=o.captureStream(30),X=performance.now(),ie;try{let oe=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp8","video/webm","video/mp4"].find(q=>MediaRecorder.isTypeSupported(q));ie=new MediaRecorder(B,{...oe?{mimeType:oe}:{},videoBitsPerSecond:25e5}),ie.ondataavailable=q=>{q.data.size&&N.push(q.data)},ie.onstop=()=>{if(clearInterval(_),B.getTracks().forEach(Me=>Me.stop()),y=null,C(),!a.open)return;if(!N.length){u.textContent="\u672A\u5F55\u5230\u753B\u9762\uFF0C\u8BF7\u91CD\u8BD5";return}let q=N[0].type||ie.mimeType,ue=new Blob(N,{type:q});P(),s("result").hidden=!1,s("liveBox").hidden=!0,b=URL.createObjectURL(ue),s("clip").src=b,s("saveVideo").onclick=()=>t(ue,"6M-"+Date.now()+(q.includes("mp4")?".mp4":".webm"))},ie.start(500),y=ie,C();let xe=()=>{let q=Math.floor((performance.now()-X)/1e3);u.textContent="\u25CF \u5F55\u50CF\u4E2D  "+q+" / 60 \u79D2",q>=60&&O()};_=setInterval(xe,250),xe()}catch{B.getTracks().forEach(oe=>oe.stop()),u.textContent="\u5F55\u50CF\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7F16\u7801\u652F\u6301"}}s("shoot").onclick=()=>{y||(s("shootSource").value="camera",E="",M="",h="user",x=[],a.showModal(),F(),m=requestAnimationFrame(A))},s("shootSource").onchange=()=>F(),s("retryCam").onclick=()=>{E="",h="user",F()},v.onchange=()=>{E=v.value,F()},s("flipCam").onclick=()=>{h=M==="user"?"environment":"user",F(!0)};function D(N){if(!g||y)return;if(S())return o.toBlob(N);if(l.readyState<2||!l.videoWidth){u.textContent="\u8BF7\u7B49\u5F85\u76F8\u673A\u753B\u9762\u7A33\u5B9A\u540E\u91CD\u8BD5";return}let B=document.createElement("canvas");B.width=l.videoWidth,B.height=l.videoHeight,B.getContext("2d").drawImage(l,0,0),B.toBlob(N,"image/png")}s("snap").onclick=()=>D(N=>{N&&t(N,"6M-"+Date.now()+".png")}),s("toCloset").onclick=()=>D(N=>{if(!N||!a.open)return;let B=new DataTransfer;B.items.add(new File([N],"camera.png",{type:"image/png"})),s("garment").files=B.files,s("garment").dispatchEvent(new Event("change")),a.close()}),s("record").onclick=L,s("reshoot").onclick=()=>{H(),s("saveVideo").onclick=null,F()},a.oncancel=N=>{y&&(N.preventDefault(),O())},s("endShoot").onclick=()=>y?O():a.close(),a.onclose=()=>{O(),cancelAnimationFrame(m),P(),H(),s("saveVideo").onclick=null},document.addEventListener("visibilitychange",()=>{document.hidden&&a.open&&!S()&&f&&(O(),P(),C(),u.textContent="\u76F8\u673A\u5DF2\u6682\u505C\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")}),window.addEventListener("pagehide",()=>{O(),P()})}var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,Ic=1,zd=2;var na=1,Hd=2,es=3,ki=0,sn=1,vt=2,cr=0,ts=1,Lc=2,Dc=3,Nc=4,Vd=5;var ur=100,Gd=101,Wd=102,Xd=103,qd=104,Zd=200,Yd=201,jd=202,Kd=203,Uc=204,Fc=205,Jd=206,Qd=207,$d=208,eh=209,th=210,nh=211,ih=212,rh=213,sh=214,oo=0,lo=1,co=2,Ur=3,uo=4,fo=5,ho=6,po=7,Oc=0,ah=1,oh=2,Jn=0,Bc=1,kc=2,zc=3,Hc=4,Vc=5,Gc=6,Wc=7,vc="attached",lh="detached",Xc=300,yi=301,zi=302,ia=303,ra=304,Fr=1e3,Mn=1001,Or=1002,Lt=1003,ns=1004;var sa=1005;var Zt=1006,Bo=1007;var vi=1008;var ln=1009,qc=1010,Zc=1011,is=1012,ko=1013,On=1014,xn=1015,Bn=1016,zo=1017,Ho=1018,fr=1020,Yc=35902,jc=35899,Kc=1021,Jc=1022,cn=1023,qn=1026,Qn=1027,Qc=1028,Vo=1029,Hi=1030,Go=1031;var Wo=1033,aa=33776,oa=33777,la=33778,ca=33779,Xo=35840,qo=35841,Zo=35842,Yo=35843,jo=36196,Ko=37492,Jo=37496,Qo=37488,$o=37489,ua=37490,el=37491,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,ul=37817,fl=37818,dl=37819,hl=37820,pl=37821,ml=36492,gl=36494,xl=36495,yl=36283,vl=36284,fa=36285,_l=36286;var ui=2300,Ri=2301,ro=2302,_c=2303,Mc=2400,Sc=2401,bc=2402,ch=2500;var uh=3200;var da=0,fh=1,kn="",bt="srgb",ws="srgb-linear",Ts="linear",St="srgb";var so=7680;var dh=519,hh=512,ph=513,mh=514,$c=515,gh=516,xh=517,eu=518,tu=519,yh=35044;var nu="300 es",Sn=2e3,Br=2001;function Zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yp.Float16Array=Float16Array);function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){let i=kr("canvas");return i.style.display="block",i}var Zf={},zr=null;function iu(...i){let e="THREE."+i.shift();zr?zr("log",e,...i):console.log(e,...i)}function _h(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=_h(i);let e="THREE."+i.shift();if(zr)zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=_h(i);let e="THREE."+i.shift();if(zr)zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Xn(...i){let e=i.join(" ");e in Zf||(Zf[e]=!0,Ze(...i))}function Mh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Sh={[oo]:oo,[co]:ho,[uo]:uo,[Ur]:fo,[lo]:lo,[ho]:co,[po]:po,[fo]:Ur},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Ms=Math.PI/180,Hr=180/Math.PI;function _i(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function ru(i,e){return(i%e+e)%e}function Kp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ss(i,e,t){return(1-t)*i+t*e}function Qp(i,e,t,n){return Ss(i,e,1-Math.exp(-t*n))}function $p(i,e=1){return e-Math.abs(ru(i,e*2)-e)}function em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function tm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function nm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function im(i,e){return i+Math.random()*(e-i)}function rm(i){return i*(.5-Math.random())}function sm(i){i!==void 0&&(Yf=i);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function am(i){return i*Ms}function om(i){return i*Hr}function lm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ha(i){return Math.pow(2,Math.floor(Math.log2(i)))}function um(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),p=a((e-n)/2),h=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*p,o*c);break;case"YZY":i.set(l*p,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*p,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*h,o*c);break;case"YXY":i.set(l*h,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*h,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function su(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ah(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=su(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pt={DEG2RAD:Ms,RAD2DEG:Hr,generateUUID:_i,clamp:it,euclideanModulo:ru,mapLinear:Kp,inverseLerp:Jp,lerp:Ss,damp:Qp,pingpong:$p,smoothstep:em,smootherstep:tm,randInt:nm,randFloat:im,randFloatSpread:rm,seededRandom:sm,degToRad:am,radToDeg:om,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:ha,setQuaternionFromProperEuler:um,normalize:Ah,denormalize:bh},de=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[a+0],h=s[a+1],g=s[a+2],y=s[a+3];if(f!==y||l!==p||c!==h||u!==g){let m=l*p+c*h+u*g+f*y;m<0&&(p=-p,h=-h,g=-g,y=-y,m=-m);let d=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);d=Math.sin(d*_)/b,o=Math.sin(o*_)/b,l=l*d+p*o,c=c*d+h*o,u=u*d+g*o,f=f*d+y*o}else{l=l*d+p*o,c=c*d+h*o,u=u*d+g*o,f=f*d+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],p=s[a+1],h=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*h-c*p,e[t+1]=l*g+u*p+c*f-o*h,e[t+2]=c*g+u*h+o*p-l*f,e[t+3]=u*g-o*f-l*p-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),p=l(n/2),h=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f+p*h*g;break;case"YZX":this._x=p*u*f+c*h*g,this._y=c*h*f+p*u*g,this._z=c*u*g-p*h*f,this._w=c*u*f-p*h*g;break;case"XZY":this._x=p*u*f-c*h*g,this._y=c*h*f-p*u*g,this._z=c*u*g+p*h*f,this._w=c*u*f+p*h*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+o+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new G,jf=new Ut,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],h=n[5],g=n[8],y=r[0],m=r[3],d=r[6],_=r[1],b=r[4],v=r[7],E=r[2],M=r[5],x=r[8];return s[0]=a*y+o*_+l*E,s[3]=a*m+o*b+l*M,s[6]=a*d+o*v+l*x,s[1]=c*y+u*_+f*E,s[4]=c*m+u*b+f*M,s[7]=c*d+u*v+f*x,s[2]=p*y+h*_+g*E,s[5]=p*m+h*b+g*M,s[8]=p*d+h*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*s,h=c*s-a*l,g=t*f+n*p+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=h*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(e,t)),this}rotate(e){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-e)),this}translate(e,t){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new $e,Kf=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fm(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===St&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(r.r=Nr(r.r),r.g=Nr(r.g),r.b=Nr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kn?Ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:e,whitePoint:n,transfer:Ts,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var ct=fm();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Vr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mr===void 0&&(Mr=kr("canvas")),Mr.width=e.width,Mr.height=e.height;let r=Mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ci(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,fi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=_i(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zl(r[a].image)):s.push(Zl(r[a]))}else s=Zl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var hm=0,Yl=new G,Yt=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,r=Mn,s=Zt,a=vi,o=cn,l=ln,c=i.DEFAULT_ANISOTROPY,u=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=_i(),this.name="",this.source=new fi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fr:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Or:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fr:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Or:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Xc;Yt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=it(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],h=l[5],g=l[9],y=l[2],m=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(h+1)/2,E=(d+1)/2,M=(u+p)/4,x=(f+y)/4,S=(g+m)/4;return b>v&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=M/n,s=x/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=M/r,s=S/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=x/s,r=S/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-y)/_,this.z=(p-u)/_,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Yt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fi(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,f,p,h,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,p,h,g,y,m)}set(e,t,n,r,s,a,o,l,c,u,f,p,h,g,y,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),s=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=a*u,h=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+g*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=g+h*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,h=l*f,g=c*u,y=c*f;t[0]=p+y*o,t[4]=g*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-g,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,h=l*f,g=c*u,y=c*f;t[0]=p-y*o,t[4]=-a*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=a*u,t[9]=y-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,h=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=g*c-h,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=h*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,h=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-p*f,t[8]=g*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=a*l,h=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=a*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ai.crossVectors(n,dn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ai.crossVectors(n,dn)),Ai.normalize(),Ra.crossVectors(dn,Ai),r[0]=Ai.x,r[4]=Ra.x,r[8]=dn.x,r[1]=Ai.y,r[5]=Ra.y,r[9]=dn.y,r[2]=Ai.z,r[6]=Ra.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],h=n[13],g=n[2],y=n[6],m=n[10],d=n[14],_=n[3],b=n[7],v=n[11],E=n[15],M=r[0],x=r[4],S=r[8],C=r[12],A=r[1],P=r[5],H=r[9],R=r[13],F=r[2],O=r[6],L=r[10],D=r[14],N=r[3],B=r[7],X=r[11],ie=r[15];return s[0]=a*M+o*A+l*F+c*N,s[4]=a*x+o*P+l*O+c*B,s[8]=a*S+o*H+l*L+c*X,s[12]=a*C+o*R+l*D+c*ie,s[1]=u*M+f*A+p*F+h*N,s[5]=u*x+f*P+p*O+h*B,s[9]=u*S+f*H+p*L+h*X,s[13]=u*C+f*R+p*D+h*ie,s[2]=g*M+y*A+m*F+d*N,s[6]=g*x+y*P+m*O+d*B,s[10]=g*S+y*H+m*L+d*X,s[14]=g*C+y*R+m*D+d*ie,s[3]=_*M+b*A+v*F+E*N,s[7]=_*x+b*P+v*O+E*B,s[11]=_*S+b*H+v*L+E*X,s[15]=_*C+b*R+v*D+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],h=e[14],g=e[3],y=e[7],m=e[11],d=e[15],_=l*h-c*p,b=o*h-c*f,v=o*p-l*f,E=a*h-c*u,M=a*p-l*u,x=a*f-o*u;return t*(y*_-m*b+d*v)-n*(g*_-m*E+d*M)+r*(g*b-y*E+d*x)-s*(g*v-y*M+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],h=e[11],g=e[12],y=e[13],m=e[14],d=e[15],_=t*o-n*a,b=t*l-r*a,v=t*c-s*a,E=n*l-r*o,M=n*c-s*o,x=r*c-s*l,S=u*y-f*g,C=u*m-p*g,A=u*d-h*g,P=f*m-p*y,H=f*d-h*y,R=p*d-h*m,F=_*R-b*H+v*P+E*A-M*C+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return e[0]=(o*R-l*H+c*P)*O,e[1]=(r*H-n*R-s*P)*O,e[2]=(y*x-m*M+d*E)*O,e[3]=(p*M-f*x-h*E)*O,e[4]=(l*A-a*R-c*C)*O,e[5]=(t*R-r*A+s*C)*O,e[6]=(m*v-g*x-d*b)*O,e[7]=(u*x-p*v+h*b)*O,e[8]=(a*H-o*A+c*S)*O,e[9]=(n*A-t*H-s*S)*O,e[10]=(g*M-y*v+d*_)*O,e[11]=(f*v-u*M-h*_)*O,e[12]=(o*C-a*P-l*S)*O,e[13]=(t*P-n*C+r*S)*O,e[14]=(y*b-g*E-m*_)*O,e[15]=(u*E-f*b+p*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,p=s*c,h=s*u,g=s*f,y=a*u,m=a*f,d=o*f,_=l*c,b=l*u,v=l*f,E=n.x,M=n.y,x=n.z;return r[0]=(1-(y+d))*E,r[1]=(h+v)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(h-v)*M,r[5]=(1-(p+d))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+b)*x,r[9]=(m-_)*x,r[10]=(1-(p+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),l=Sr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Rn.copy(this);let c=1/a,u=1/o,f=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Sn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),h=(n+r)/(n-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===Sn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Br)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Sn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),h=-(n+r)/(n-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===Sn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===Br)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Sr=new G,Rn=new nt,pm=new G(0,0,0),mm=new G(1,1,1),Ai=new G,Ra=new G,dn=new G,Qf=new nt,$f=new Ut,Nn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $f.setFromEuler(this),this.setFromQuaternion($f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,ed=new G,br=new Ut,ri=new nt,Pa=new G,ds=new G,xm=new G,ym=new Ut,td=new G(1,0,0),nd=new G(0,1,0),id=new G(0,0,1),rd={type:"added"},vm={type:"removed"},Ar={type:"childadded",child:null},jl={type:"childremoved",child:null},Kl=!0,Jl=!0,$t=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new Nn,n=new Ut,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new $e}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(td,e)}rotateY(e){return this.rotateOnAxis(nd,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,t){return ed.copy(e).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(td,e)}translateY(e){return this.translateOnAxis(nd,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ds,Pa,this.up):ri.lookAt(Pa,ds,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),br.setFromRotationMatrix(ri),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,xm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),h=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=e}};$t.DEFAULT_UP=new G(0,1,0);var Wt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),d=this._getHandJoint(c,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;c.inputState.pinching&&p>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Ql(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ct.workingColorSpace){if(e=ru(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ql(a,s,e+1/3),this.g=Ql(a,s,e),this.b=Ql(a,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=wh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ct.workingToColorSpace(Qt.copy(this),e),Math.round(it(Qt.r*255,0,255))*65536+Math.round(it(Qt.g*255,0,255))*256+Math.round(it(Qt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(Qt.copy(this),t);let n=Qt.r,r=Qt.g,s=Qt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=bt){ct.workingToColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,r=Qt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pn),e.getHSL(ji),Pn.s===0&&(Pn.h=ji.h),ji.s===0&&(ji.h=Pn.h);let n=Ss(Pn.h,ji.h,t),r=Ss(Pn.s,ji.s,t),s=Ss(Pn.l,ji.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new Ge;Ge.NAMES=wh;var Pi=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new G,si=new G,$l=new G,ai=new G,wr=new G,Tr=new G,sd=new G,ec=new G,tc=new G,nc=new G,ic=new gt,rc=new gt,sc=new gt,Cs=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){In.subVectors(r,t),si.subVectors(n,t),$l.subVectors(e,t);let a=In.dot(In),o=In.dot(si),l=In.dot($l),c=si.dot(si),u=si.dot($l),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return ic.setScalar(0),rc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ic,s.x),a.addScaledVector(rc,s.y),a.addScaledVector(sc,s.z),a}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),si.subVectors(e,t),In.cross(si).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),si.subVectors(this.a,this.b),In.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;wr.subVectors(r,n),Tr.subVectors(s,n),ec.subVectors(e,n);let l=wr.dot(ec),c=Tr.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,r);let u=wr.dot(tc),f=Tr.dot(tc);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(wr,a);nc.subVectors(e,s);let h=wr.dot(nc),g=Tr.dot(nc);if(g>=0&&h<=g)return t.copy(s);let y=h*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Tr,o);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return sd.subVectors(s,r),o=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(sd,o);let d=1/(m+y+p);return a=y*d,o=p*d,t.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hs),La.subVectors(this.max,hs),Er.subVectors(e.a,hs),Cr.subVectors(e.b,hs),Rr.subVectors(e.c,hs),!ac(Mm,Er,Cr,Rr,La)))return!1;wi.subVectors(Cr,Er),Ti.subVectors(Rr,Cr),Ki.subVectors(Er,Rr);let t=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-Ki.z,Ki.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,Ki.z,0,-Ki.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-Ki.y,Ki.x,0];return ac(t,Er,Cr,Rr,La)?(Da.crossVectors(wi,Ti),t=[Da.x,Da.y,Da.z],ac(t,Er,Cr,Rr,La)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new G,new G,new G,new G,new G,new G,new G,new G],Ln=new G,Ia=new di,Er=new G,Cr=new G,Rr=new G,wi=new G,Ti=new G,Ki=new G,hs=new G,La=new G,Da=new G,Ji=new G,Mm=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ji.fromArray(i,s);let o=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ot=new G,Na=new de,Sm=0,Et=class extends Dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?su(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ah(e,this.array)}};var tr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},bm=new di,ps=new G,oc=new G,hi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ps,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(oc)),this.expandByPoint(ps.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,_n=new nt,lc=new $t,Pr=new G,hn=new di,ms=new di,Gn=new G,Ua=new G,Fa=new G,yt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zp(e)?Rs:tr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ua.addVectors(this.boundingBox.min,hn.min),Fa.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Ua.addVectors(hn.min,ms.min),Fa.addVectors(hn.max,ms.max),hn.expandByPoint(Ua),hn.expandByPoint(Fa)):(hn.expandByPoint(ms.min),hn.expandByPoint(ms.max))}hn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Gn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gn.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(e,c),Gn.add(Pr)),r=Math.max(r,n.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let u=new G,f=new G,p=new G,h=new de,g=new de,y=new de,m=new G,d=new G;function _(C,A,P){c[C]=c[A]=c[P]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),p.fromBufferAttribute(n,P),h.fromBufferAttribute(s,C),g.fromBufferAttribute(s,A),y.fromBufferAttribute(s,P),f.sub(u),p.sub(u),g.sub(h),y.sub(h);let H=1/(g.x*y.y-y.x*g.y);isFinite(H)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(H),d.copy(p).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(H),o[C].add(m),o[A].add(m),o[P].add(m),l[C].add(d),l[A].add(d),l[P].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,A=b.length;C<A;++C){let P=b[C],H=P.start,R=P.count;for(let F=H,O=Math.min(e.count,H+R);F<O;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new G,E=new G,M=new G,x=new G;function S(C){M.fromBufferAttribute(r,C),x.copy(M);let A=o[C];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,A);let H=E.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,H)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);let r=new G,s=new G,a=new G,o=new G,l=new G,c=new G,u=new G,f=new G;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),h=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?h=l[y]*o.data.stride+o.offset:h=l[y]*u;for(let d=0;d<u;d++)p[g++]=c[h++]}return new Et(p,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],h=e(p,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new G,wm=new G,Tm=new $e,rn=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=cc.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(cc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Tm.getNormalMatrix(e),r=this.coplanarPoint(cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Em=0,Zn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=ts,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var li=new G,uc=new G,Oa=new G,Ba=new G,pi=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(uc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Ba.dot(this.direction),l=-Ba.dot(Oa),c=Ba.lengthSq(),u=Math.abs(1-a*a),f,p,h,g;if(u>0)if(f=a*l-o,p=a*o-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let y=1/u;f*=y,p*=y,h=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),h=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),h=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uc).addScaledVector(Oa,p),h}intersectSphere(e,t){if(e.radius<0)return null;li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,p=e.y-a.y,h=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,d=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(u),x,S,C,A,P,H,R,F,O,L,D,N;if(v>=E&&v>=M?(C=l,H=f,O=g,N=d,l>=0?(x=c,S=u,A=p,P=h,R=y,F=m,L=_,D=b):(x=u,S=c,A=h,P=p,R=m,F=y,L=b,D=_)):E>=M?(C=c,H=p,O=y,N=_,c>=0?(x=u,S=l,A=h,P=f,R=m,F=g,L=b,D=d):(x=l,S=u,A=f,P=h,R=g,F=m,L=d,D=b)):(C=u,H=h,O=m,N=b,u>=0?(x=l,S=c,A=f,P=p,R=g,F=y,L=d,D=_):(x=c,S=l,A=p,P=f,R=y,F=g,L=_,D=d)),C===0)return null;let B=x/C,X=S/C,ie=1/C,oe=A-B*H,xe=P-X*H,q=R-B*O,ue=F-X*O,Me=L-B*N,Pe=D-X*N,ye=Me*ue-Pe*q,ce=oe*Pe-xe*Me,we=q*xe-ue*oe;if(r){if(ye<0||ce<0||we<0)return null}else if((ye<0||ce<0||we<0)&&(ye>0||ce>0||we>0))return null;let me=ye+ce+we;if(me===0)return null;let Oe=ie*(ye*H+ce*O+we*N);return(me>0?Oe<0:Oe>0)?null:this.at(Oe/me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new nt,Qi=new pi,ka=new hi,od=new G,za=new G,Ha=new G,Va=new G,ld=new G,cd=new G,ud=new G,Ga=new de,Wa=new de,Xa=new de,fc=new gt,qa=new gt,fd=new G,Za=new G,Ct=class extends $t{constructor(e=new yt,t=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){qa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(fc.fromBufferAttribute(a[c],t),o?qa.addScaledVector(fc,f):qa.addScaledVector(fc.sub(n),f))}n.add(qa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(ka.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(ka,od)===null||Qi.origin.distanceToSquared(od)>(e.far-e.near)**2))&&(ad.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(ad),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=a[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,E=b;v<E;v+=3){let M=o.getX(v),x=o.getX(v+1),S=o.getX(v+2);r=Ya(this,d,e,n,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(o.count,h.start+h.count);for(let m=g,d=y;m<d;m+=3){let _=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);r=Ya(this,a,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let m=p[g],d=a[m.materialIndex],_=Math.max(m.start,h.start),b=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,E=b;v<E;v+=3){let M=v,x=v+1,S=v+2;r=Ya(this,d,e,n,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=g,d=y;m<d;m+=3){let _=m,b=m+1,v=m+2;r=Ya(this,a,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Cm(i,e,t,n,r,s,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===ki,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function Ya(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,za),i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",c,Va);let u=Cm(i,e,t,n,za,Ha,Va,fd);if(u){let f=new G;Cs.getBarycoord(fd,za,Ha,Va,f),r&&(i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",l,Wa),i.getVertexAttribute("uv",c,Xa),u.uv=new de().addScaledVector(Ga,f.x).addScaledVector(Wa,f.y).addScaledVector(Xa,f.z)),s&&(i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",l,Wa),i.getVertexAttribute("uv1",c,Xa),u.uv1=new de().addScaledVector(Ga,f.x).addScaledVector(Wa,f.y).addScaledVector(Xa,f.z)),a&&(i.getVertexAttribute("normal",o,ld),i.getVertexAttribute("normal",l,cd),i.getVertexAttribute("normal",c,ud),u.normal=new G().addScaledVector(ld,f.x).addScaledVector(cd,f.y).addScaledVector(ud,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new G,materialIndex:0};Cs.getNormal(za,Ha,Va,p.normal),u.face=p,u.barycoord=f}return u}var gs=new gt,dd=new gt,hd=new gt,pd=new gt,xs=new gt,ja=new G,dc=new hi,md=new nt,hc=new pi,Ps=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vc,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(r),e.ray.intersectsSphere(dc)!==!1&&(md.copy(r).invert(),hc.copy(e.ray).applyMatrix4(md),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(xs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,xs),n.x=xs.x,n.y=xs.y,n.z=xs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;dd.fromBufferAttribute(r.attributes.skinIndex,e),hd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gs.copy(t),t.set(0,0,0,0)):(gs.set(t.x,t.y,t.z,1),t.set(0,0,0)),gs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=hd.getComponent(s);if(a!==0){let o=dd.getComponent(s);pd.copy(gs).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(pd,a)}}return t.isVector4&&(t.w=gs.w),t.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends $t{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends Yt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Lt,u=Lt,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gd=new nt,Rm=new nt,Ls=class i{constructor(e=[],t=[]){this.uuid=_i(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Rm;gd.multiplyMatrices(o,t[s]),gd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Is(t,e,e,cn,xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ze("Skeleton: No bone found with UUID:",s),a=new Xr),this.bones.push(a),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}};var $i=new hi,Pm=new de(.5,.5),Ka=new G,Ii=class{constructor(e=new rn,t=new rn,n=new rn,r=new rn,s=new rn,a=new rn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Sn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],h=s[7],g=s[8],y=s[9],m=s[10],d=s[11],_=s[12],b=s[13],v=s[14],E=s[15];if(r[0].setComponents(c-a,h-u,d-g,E-_).normalize(),r[1].setComponents(c+a,h+u,d+g,E+_).normalize(),r[2].setComponents(c+o,h+f,d+y,E+b).normalize(),r[3].setComponents(c-o,h-f,d-y,E-b).normalize(),n)r[4].setComponents(l,p,m,v).normalize(),r[5].setComponents(c-l,h-p,d-m,E-v).normalize();else if(r[4].setComponents(c-l,h-p,d-m,E-v).normalize(),t===Sn)r[5].setComponents(c+l,h+p,d+m,E+v).normalize();else if(t===Br)r[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=Pm.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ka.x=r.normal.x>0?e.max.x:e.min.x,Ka.y=r.normal.y>0?e.max.y:e.min.y,Ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new nt,xo=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];xd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ii),n[r].setFromProjectionMatrix(xd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ii),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var nr=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new G,vo=new G,yd=new nt,ys=new pi,Ja=new hi,pc=new G,vd=new G,_o=class extends $t{constructor(e=new yt,t=new nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)yo.fromBufferAttribute(t,r-1),vo.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=yo.distanceTo(vo);e.setAttribute("lineDistance",new et(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Ja.radius+=s,e.ray.intersectsSphere(Ja)===!1)return;yd.copy(r).invert(),ys.copy(e.ray).applyMatrix4(yd);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=h,m=g-1;y<m;y+=c){let d=u.getX(y),_=u.getX(y+1),b=Qa(this,e,ys,l,d,_,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(h),d=Qa(this,e,ys,l,y,m,g-1);d&&t.push(d)}}else{let h=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let y=h,m=g-1;y<m;y+=c){let d=Qa(this,e,ys,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=Qa(this,e,ys,l,g-1,h,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qa(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(yo.fromBufferAttribute(o,r),vo.fromBufferAttribute(o,s),t.distanceSqToSegment(yo,vo,pc,vd)>n)return;pc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(pc);if(!(c<e.near||c>e.far))return{distance:c,point:vd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new G,Md=new G,qr=class extends _o{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_d.fromBufferAttribute(t,r),Md.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_d.distanceTo(Md);e.setAttribute("lineDistance",new et(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Li=class extends Yt{constructor(e=[],t,n,r,s,a,o,l,c,u,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Ds=class extends Yt{constructor(e=[],t=yi,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fn=class extends Yt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Yt{constructor(e,t,n=On,r,s,a,o=Lt,l=Lt,c,u=qn,f=1){if(u!==qn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ns=class extends mi{constructor(e,t=On,n=yi,r,s,a=Lt,o=Lt,l,c=qn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Us=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class i extends yt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function g(y,m,d,_,b,v,E,M,x,S,C){let A=v/x,P=E/S,H=v/2,R=E/2,F=M/2,O=x+1,L=S+1,D=0,N=0,B=new G;for(let X=0;X<L;X++){let ie=X*P-R;for(let oe=0;oe<O;oe++){let xe=oe*A-H;B[y]=xe*_,B[m]=ie*b,B[d]=F,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[d]=M>0?1:-1,u.push(B.x,B.y,B.z),f.push(oe/x),f.push(1-X/S),D+=1}}for(let X=0;X<S;X++)for(let ie=0;ie<x;ie++){let oe=p+ie+O*X,xe=p+ie+O*(X+1),q=p+(ie+1)+O*(X+1),ue=p+(ie+1)+O*X;l.push(oe,xe,ue),l.push(xe,q,ue),N+=6}o.addGroup(h,N,C),h+=N,p+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],p=n[r+1]-u,h=(a-u)/p;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new de:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],s=[],a=[],o=new G,l=new nt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new G)}s[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(it(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(o,g))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(it(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends gn{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,h=c-this.aY;l=p*u-h*f+this.aX,c=p*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mo=class extends Zr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,h=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,h*=u,r(a,o,p,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Sd=new G,bd=new G,mc=new au,gc=new au,xc=new au,Yn=class extends gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(bd.subVectors(r[0],r[1]).add(r[0]),c=bd);let f=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Sd.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),h),y=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),mc.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,y,m),gc.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,y,m),xc.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),gc.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),xc.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(mc.calc(l),gc.calc(l),xc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new G().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Im(i,e){let t=1-i;return t*t*e}function Lm(i,e){return 2*(1-i)*i*e}function Dm(i,e){return i*i*e}function bs(i,e,t,n){return Im(i,e)+Lm(i,t)+Dm(i,n)}function Nm(i,e){let t=1-i;return t*t*t*e}function Um(i,e){let t=1-i;return 3*t*t*i*e}function Fm(i,e){return 3*(1-i)*i*i*e}function Om(i,e){return i*i*i*e}function As(i,e,t,n,r){return Nm(i,e)+Um(i,t)+Fm(i,n)+Om(i,r)}var Fs=class extends gn{constructor(e=new de,t=new de,n=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends gn{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(As(e,r.x,s.x,a.x,o.x),As(e,r.y,s.y,a.y,o.y),As(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Os=class extends gn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends gn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends gn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(e,r.x,s.x,a.x),bs(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends gn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(bs(e,r.x,s.x,a.x),bs(e,r.y,s.y,a.y),bs(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(Ad(o,l.x,c.x,u.x,f.x),Ad(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},Ao=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:Yn,CubicBezierCurve:Fs,CubicBezierCurve3:So,EllipseCurve:Zr,LineCurve:Os,LineCurve3:bo,QuadraticBezierCurve:Bs,QuadraticBezierCurve3:ks,SplineCurve:zs}),wo=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ao[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ao[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Hs=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Os(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Bs(this.currentPoint.clone(),new de(e,t),new de(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Fs(this.currentPoint.clone(),new de(e,t),new de(n,r),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Zr(e,t,n,r,s,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ir=class extends Hs{constructor(e){super(e),this.uuid=_i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Hs().fromJSON(r))}return this}};function Bm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Th(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=Gm(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let p=t;p<r;p+=t){let h=i[p],g=i[p+1];h<o&&(o=h),g<l&&(l=g),h>u&&(u=h),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Vs(s,a,t,o,l,c,0),a}function Th(i,e,t,n,r){let s;if(r===e0(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=wd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=wd(a/n|0,i[a],i[a+1],s);return s&&Yr(s,s.next)&&(Ws(s),s=s.next),s}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Ym(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?zm(i,n,r,s):km(i)){e.push(l.i,i.i,c.i),Ws(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Hm(rr(i),e),Vs(i,e,t,n,r,s,2)):a===2&&Vm(i,e,t,n,r,s):Vs(rr(i),e,t,n,r,s,1);break}}}function km(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),f=Math.min(o,l,c),p=Math.max(r,s,a),h=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&vs(r,o,s,l,a,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function zm(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Dt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,p=a.y,h=Math.min(o,l,c),g=Math.min(u,f,p),y=Math.max(o,l,c),m=Math.max(u,f,p),d=Ac(h,g,e,t,n),_=Ac(y,m,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=d&&v&&v.z<=_;){if(b.x>=h&&b.x<=y&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&vs(o,u,l,f,c,p,b.x,b.y)&&Dt(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=h&&v.x<=y&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&vs(o,u,l,f,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=d;){if(b.x>=h&&b.x<=y&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&vs(o,u,l,f,c,p,b.x,b.y)&&Dt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=y&&v.y>=g&&v.y<=m&&v!==r&&v!==a&&vs(o,u,l,f,c,p,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hm(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Yr(n,r)&&Ch(n,t,t.next,r)&&Gs(n,r)&&Gs(r,n)&&(e.push(n.i,t.i,r.i),Ws(t),Ws(t.next),t=i=r),t=t.next}while(t!==i);return rr(t)}function Vm(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jm(a,o)){let l=Rh(a,o);a=rr(a,a.next),l=rr(l,l.next),Vs(a,e,t,n,r,s,0),Vs(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Gm(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Th(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Km(c))}r.sort(Wm);for(let s=0;s<r.length;s++)t=Xm(r[s],t);return t}function Wm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Xm(i,e){let t=qm(i,e);if(!t)return e;let n=Rh(t,i);return rr(n,n.next),rr(t,t.next)}function qm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Yr(i,t))return t;do{if(Yr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Eh(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Gs(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Zm(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Zm(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function Ym(i,e,t,n){let r=i;do r.z===0&&(r.z=Ac(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,jm(r)}function jm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Ac(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Km(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Eh(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function vs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Eh(i,e,t,n,r,s,a,o)}function Jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Qm(i,e)&&(Gs(i,e)&&Gs(e,i)&&$m(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||Yr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yr(i,e){return i.x===e.x&&i.y===e.y}function Ch(i,e,t,n){let r=eo(Dt(i,e,t)),s=eo(Dt(i,e,n)),a=eo(Dt(t,n,i)),o=eo(Dt(t,n,e));return!!(r!==s&&a!==o||r===0&&$a(i,t,e)||s===0&&$a(i,n,e)||a===0&&$a(t,i,n)||o===0&&$a(t,e,n))}function $a(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function eo(i){return i>0?1:i<0?-1:0}function Qm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gs(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function $m(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rh(i,e){let t=wc(i.i,i.x,i.y),n=wc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function wd(i,e,t,n){let r=wc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e0(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Tc=class{static triangulate(e,t,n=2){return Bm(e,t,n)}},er=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Td(e),Ed(n,e);let a=e.length;t.forEach(Td);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Ed(n,t[l]);let o=Tc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Td(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ed(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jr=class i extends yt{constructor(e=new ir([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new et(r,3)),this.setAttribute("uv",new et(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:t0,b,v=!1,E,M,x,S;if(d){b=d.getSpacedPoints(u),v=!0,p=!1;let te=d.isCatmullRomCurve3?d.closed:!1;E=d.computeFrenetFrames(u,te),M=new G,x=new G,S=new G}p||(m=0,h=0,g=0,y=0);let C=o.extractPoints(c),A=C.shape,P=C.holes;!er.isClockWise(A)&&(A=A.reverse());for(let te=0,le=P.length;te<le;te++){let fe=P[te];er.isClockWise(fe)&&(P[te]=fe.reverse())}function R(te){let fe=10000000000000001e-36,Ie=te[0];for(let ve=1;ve<=te.length;ve++){let qe=ve%te.length,Te=te[qe],J=Te.x-Ie.x,se=Te.y-Ie.y,be=J*J+se*se,V=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(Ie.x),Math.abs(Ie.y)),lt=fe*V*V;if(be<=lt){te.splice(qe,1),ve--;continue}Ie=Te}}R(A),P.forEach(R);let F=P.length,O=A;for(let te=0;te<F;te++){let le=P[te];A=A.concat(le)}function L(te,le,fe){return le||je("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(le,fe)}let D=A.length;function N(te,le,fe){let Ie,ve,qe,Te=te.x-le.x,J=te.y-le.y,se=fe.x-te.x,be=fe.y-te.y,V=Te*Te+J*J,lt=Te*be-J*se;if(Math.abs(lt)>Number.EPSILON){let ze=Math.sqrt(V),ut=Math.sqrt(se*se+be*be),ge=le.x-J/ze,Pt=le.y+Te/ze,We=fe.x-be/ut,Ke=fe.y+se/ut,I=((We-ge)*be-(Ke-Pt)*se)/(Te*be-J*se);Ie=ge+Te*I-te.x,ve=Pt+J*I-te.y;let w=Ie*Ie+ve*ve;if(w<=2)return new de(Ie,ve);qe=Math.sqrt(w/2)}else{let ze=!1;Te>Number.EPSILON?se>Number.EPSILON&&(ze=!0):Te<-Number.EPSILON?se<-Number.EPSILON&&(ze=!0):Math.sign(J)===Math.sign(be)&&(ze=!0),ze?(Ie=-J,ve=Te,qe=Math.sqrt(V)):(Ie=Te,ve=J,qe=Math.sqrt(V/2))}return new de(Ie/qe,ve/qe)}let B=[];for(let te=0,le=O.length,fe=le-1,Ie=te+1;te<le;te++,fe++,Ie++)fe===le&&(fe=0),Ie===le&&(Ie=0),B[te]=N(O[te],O[fe],O[Ie]);let X=[],ie,oe=B.concat();for(let te=0,le=F;te<le;te++){let fe=P[te];ie=[];for(let Ie=0,ve=fe.length,qe=ve-1,Te=Ie+1;Ie<ve;Ie++,qe++,Te++)qe===ve&&(qe=0),Te===ve&&(Te=0),ie[Ie]=N(fe[Ie],fe[qe],fe[Te]);X.push(ie),oe=oe.concat(ie)}let xe;if(m===0)xe=er.triangulateShape(O,P);else{let te=[],le=[];for(let fe=0;fe<m;fe++){let Ie=fe/m,ve=h*Math.cos(Ie*Math.PI/2),qe=g*Math.sin(Ie*Math.PI/2)+y;for(let Te=0,J=O.length;Te<J;Te++){let se=L(O[Te],B[Te],qe);ce(se.x,se.y,-ve),Ie===0&&te.push(se)}for(let Te=0,J=F;Te<J;Te++){let se=P[Te];ie=X[Te];let be=[];for(let V=0,lt=se.length;V<lt;V++){let ze=L(se[V],ie[V],qe);ce(ze.x,ze.y,-ve),Ie===0&&be.push(ze)}Ie===0&&le.push(be)}}xe=er.triangulateShape(te,le)}let q=xe.length,ue=g+y;for(let te=0;te<D;te++){let le=p?L(A[te],oe[te],ue):A[te];v?(x.copy(E.normals[0]).multiplyScalar(le.x),M.copy(E.binormals[0]).multiplyScalar(le.y),S.copy(b[0]).add(x).add(M),ce(S.x,S.y,S.z)):ce(le.x,le.y,0)}for(let te=1;te<=u;te++)for(let le=0;le<D;le++){let fe=p?L(A[le],oe[le],ue):A[le];v?(x.copy(E.normals[te]).multiplyScalar(fe.x),M.copy(E.binormals[te]).multiplyScalar(fe.y),S.copy(b[te]).add(x).add(M),ce(S.x,S.y,S.z)):ce(fe.x,fe.y,f/u*te)}for(let te=m-1;te>=0;te--){let le=te/m,fe=h*Math.cos(le*Math.PI/2),Ie=g*Math.sin(le*Math.PI/2)+y;for(let ve=0,qe=O.length;ve<qe;ve++){let Te=L(O[ve],B[ve],Ie);ce(Te.x,Te.y,f+fe)}for(let ve=0,qe=P.length;ve<qe;ve++){let Te=P[ve];ie=X[ve];for(let J=0,se=Te.length;J<se;J++){let be=L(Te[J],ie[J],Ie);v?ce(be.x,be.y+b[u-1].y,b[u-1].x+fe):ce(be.x,be.y,f+fe)}}}Me(),Pe();function Me(){let te=r.length/3;if(p){let le=0,fe=D*le;for(let Ie=0;Ie<q;Ie++){let ve=xe[Ie];we(ve[2]+fe,ve[1]+fe,ve[0]+fe)}le=u+m*2,fe=D*le;for(let Ie=0;Ie<q;Ie++){let ve=xe[Ie];we(ve[0]+fe,ve[1]+fe,ve[2]+fe)}}else{for(let le=0;le<q;le++){let fe=xe[le];we(fe[2],fe[1],fe[0])}for(let le=0;le<q;le++){let fe=xe[le];we(fe[0]+D*u,fe[1]+D*u,fe[2]+D*u)}}n.addGroup(te,r.length/3-te,0)}function Pe(){let te=r.length/3,le=0;ye(O,le),le+=O.length;for(let fe=0,Ie=P.length;fe<Ie;fe++){let ve=P[fe];ye(ve,le),le+=ve.length}n.addGroup(te,r.length/3-te,1)}function ye(te,le){let fe=te.length;for(;--fe>=0;){let Ie=fe,ve=fe-1;ve<0&&(ve=te.length-1);for(let qe=0,Te=u+m*2;qe<Te;qe++){let J=D*qe,se=D*(qe+1),be=le+Ie+J,V=le+ve+J,lt=le+ve+se,ze=le+Ie+se;me(be,V,lt,ze)}}}function ce(te,le,fe){l.push(te),l.push(le),l.push(fe)}function we(te,le,fe){Oe(te),Oe(le),Oe(fe);let Ie=r.length/3,ve=_.generateTopUV(n,r,Ie-3,Ie-2,Ie-1);Xe(ve[0]),Xe(ve[1]),Xe(ve[2])}function me(te,le,fe,Ie){Oe(te),Oe(le),Oe(Ie),Oe(le),Oe(fe),Oe(Ie);let ve=r.length/3,qe=_.generateSideWallUV(n,r,ve-6,ve-3,ve-2,ve-1);Xe(qe[0]),Xe(qe[1]),Xe(qe[3]),Xe(qe[1]),Xe(qe[2]),Xe(qe[3])}function Oe(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function Xe(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ao[r.type]().fromJSON(r)),new i(n,e.options)}},t0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new de(s,a),new de(o,l),new de(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],p=e[r*3],h=e[r*3+1],g=e[r*3+2],y=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-f),new de(p,1-g),new de(y,1-d)]:[new de(o,1-l),new de(u,1-f),new de(h,1-g),new de(m,1-d)]}};function n0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xs=class i extends yt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,f=new G,p=new de,h=new G,g=new G,y=new G,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-m,h.z=d*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(g)}for(let _=0;_<=t;_++){let b=n+_*u*r,v=Math.sin(b),E=Math.cos(b);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*E,a.push(f.x,f.y,f.z),p.x=_/t,p.y=M/(e.length-1),o.push(p.x,p.y);let x=l[3*M+0]*v,S=l[3*M+1],C=l[3*M+0]*E;c.push(x,S,C)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,E=v,M=v+e.length,x=v+e.length+1,S=v+1;s.push(E,M,S),s.push(x,S,M)}this.setIndex(s),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var sr=class i extends yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,p=t/l,h=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let _=d*p-a;for(let b=0;b<c;b++){let v=b*f-s;g.push(v,-_,0),y.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let b=_+c*d,v=_+c*(d+1),E=_+1+c*(d+1),M=_+1+c*d;h.push(b,v,M),h.push(v,E,M)}this.setIndex(h),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ni=class i extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new G,p=new G,h=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let _=[],b=d/n,v=a+b*o,E=e*Math.cos(v),M=Math.sqrt(e*e-E*E),x=0;d===0&&a===0?x=.5/t:d===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=r+C*s;f.x=-M*Math.cos(A),f.y=E,f.z=M*Math.sin(A),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),m.push(C+x,1-b),_.push(c++)}u.push(_)}for(let d=0;d<n;d++)for(let _=0;_<t;_++){let b=u[d][_+1],v=u[d][_],E=u[d+1][_],M=u[d+1][_+1];(d!==0||a>0)&&h.push(b,v,M),(d!==n-1||l<Math.PI)&&h.push(v,E,M)}this.setIndex(h),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kr=class i extends yt{constructor(e=new ks(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,c=new de,u=new G,f=[],p=[],h=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(p,3)),this.setAttribute("uv",new et(h,2));function y(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),_(),d()}function m(b){u=e.getPointAt(b/t,u);let v=a.normals[b],E=a.binormals[b];for(let M=0;M<=r;M++){let x=M/r*Math.PI*2,S=Math.sin(x),C=-Math.cos(x);l.x=C*v.x+S*E.x,l.y=C*v.y+S*E.y,l.z=C*v.z+S*E.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function d(){for(let b=1;b<=t;b++)for(let v=1;v<=r;v++){let E=(r+1)*(b-1)+(v-1),M=(r+1)*b+(v-1),x=(r+1)*b+v,S=(r+1)*(b-1)+v;g.push(E,M,S),g.push(M,x,S)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=r;v++)c.x=b/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ao[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Cd(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Cd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function en(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Cd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function i0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ou(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ph={clone:dr,merge:en},r0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[n].value=new de().fromArray(r.value);break;case"v3":this.uniforms[n].value=new G().fromArray(r.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},To=class extends jn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xt=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qs=class extends Zn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Eo=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ci(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _s(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function a0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Rd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function o0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Ui=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends Ui{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sc:s=e,o=2*t-n;break;case bc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:a=e,l=2*n-t;break;case bc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),y=g*g,m=y*g,d=-p*m+2*p*y-p*g,_=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*g+1,b=(-1-h)*m+(1.5+h)*y+.5*g,v=h*m-h*y;for(let E=0;E!==o;++E)s[E]=d*a[u+E]+_*a[c+E]+b*a[l+E]+v*a[f+E];return s}},Po=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*u;return s}},Io=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lo=class extends Ui{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),y=1-g;for(let m=0;m!==o;++m)s[m]=a[c+m]*y+a[l+m]*g;return s}let p=o*2,h=e-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],d=h*p+g*2,_=f[d],b=f[d+1],v=e*p+g*2,E=u[v],M=u[v+1],x=c0(n,t,_,E,r);s[g]=Ih(x,y,b,M,m)}return s}};function Ih(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function l0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function c0(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Ih(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=l0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var on=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ci(t,this.TimeBufferType),this.values=Ci(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ci(e.times,Array),values:Ci(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),_s(e.settings)&&(n.settings={inTangents:Ci(e.settings.inTangents,Array),outTangents:Ci(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ui:t=this.InterpolantFactoryMethodDiscrete;break;case Ri:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ui;case this.InterpolantFactoryMethodLinear:return Ri;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;_s(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;_s(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&jp(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ro,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,p=f-n,h=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[h+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,p=a*n;for(let h=0;h!==n;++h)t[p+h]=t[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,_s(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=Ri;var gi=class extends on{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=ui;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};Zs.prototype.ValueTypeName="color";var Fi=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};Fi.prototype.ValueTypeName="number";var Do=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Ut.slerpFlat(s,0,a,c-o,a,c,l);return s}},Kn=class extends on{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};Kn.prototype.ValueTypeName="quaternion";Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends on{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=ui;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends on{constructor(e,t,n,r){super(e,t,n,r)}};Ys.prototype.ValueTypeName="vector";var ar=class{constructor(e="",t=-1,n=[],r=ch){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=_i(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(f0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(on.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=a0(l);l=Rd(l,1,u),c=Rd(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Fi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let f=u[1],p=r[f];p||(r[f]=p=[]),p.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function u0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fi;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return Zs;case"quaternion":return Kn;case"bool":case"boolean":return gi;case"string":return xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function f0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u0(i.type);if(i.times===void 0){let n=[],r=[];o0(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),_s(i.settings)&&(t.settings={inTangents:Ci(i.settings.inTangents,Float32Array),outTangents:Ci(i.settings.outTangents,Float32Array)}),t}var ao={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ld(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var No=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let h=c[f],g=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lh=new No,Jr=class{constructor(e){this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=new WeakMap,Uo=class extends Jr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ir.get(a);f===void 0&&(f=[],Ir.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=kr("img");function l(){u(),t&&t(this);let f=Ir.get(this)||[];for(let p=0;p<f.length;p++){let h=f[p];h.onLoad&&h.onLoad(this)}Ir.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),ao.remove(`image:${e}`);let p=Ir.get(this)||[];for(let h=0;h<p.length;h++){let g=p[h];g.onError&&g.onError(f)}Ir.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ao.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var js=class extends Jr{constructor(e){super(e)}load(e,t,n,r){let s=new Yt,a=new Uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ks=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},or=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yc=new nt,Dd=new G,Nd=new G,Fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new G,no=new Ut,Wn=new G,Js=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(to,no,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,Wn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ei=new G,Ud=new de,Fd=new de,pn=class extends Js{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-e/Ei.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var lr=class extends Js{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Fo{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lr=-90,Dr=1,Qr=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Lr,Dr,e,t);r.layers=this.layers,this.add(r);let s=new pn(Lr,Dr,e,t);s.layers=this.layers,this.add(s);let a=new pn(Lr,Dr,e,t);a.layers=this.layers,this.add(a);let o=new pn(Lr,Dr,e,t);o.layers=this.layers,this.add(o);let l=new pn(Lr,Dr,e,t);l.layers=this.layers,this.add(l);let c=new pn(Lr,Dr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oo=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",d0=new RegExp("["+lu+"]","g"),cu="[^"+lu+"]",h0="[^"+lu.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",cu),m0=/(WCOD+)?/.source.replace("WCOD",h0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),y0=new RegExp("^"+p0+m0+g0+x0+"$"),v0=["material","materials","bones","map"],io=["__proto__","constructor","prototype"],Cc=class{constructor(e,t,n){let r=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);v0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(io.includes(n)||io.includes(t.objectIndex)||io.includes(r)||io.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Cc;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var Od=new nt,$s=class{constructor(e,t,n=0,r=1/0){this.ray=new pi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return Rc(e,this,n,t),n.sort(Bd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Rc(e[r],this,n,t);return n.sort(Bd),n}};function Bd(i,e){return i.distance-e.distance}function Rc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Rc(s[a],e,t,!0)}}var $r=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var ea=class extends qr{constructor(e=10,t=10,n=4473924,r=8947848){n=new Ge(n),r=new Ge(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,h=0,g=-o;p<=t;p++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let y=p===s?n:r;y.toArray(c,h),h+=3,y.toArray(c,h),h+=3,y.toArray(c,h),h+=3,y.toArray(c,h),h+=3}let u=new yt;u.setAttribute("position",new et(l,3)),u.setAttribute("color",new et(c,3));let f=new nr({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ta=class extends Dn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function uu(i,e,t,n){let r=_0(n);switch(t){case Kc:return i*e;case Qc:return i*e/r.components*r.byteLength;case Vo:return i*e/r.components*r.byteLength;case Hi:return i*e*2/r.components*r.byteLength;case Go:return i*e*2/r.components*r.byteLength;case Jc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case Wo:return i*e*4/r.components*r.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:case Yo:return Math.max(i,16)*Math.max(e,8)/4;case Xo:case Zo:return Math.max(i,8)*Math.max(e,8)/2;case jo:case Ko:case Qo:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jo:case ua:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(i){switch(i){case ln:case qc:return{byteLength:1,components:1};case is:case Zc:case Bn:return{byteLength:2,components:1};case zo:case Ho:return{byteLength:2,components:4};case On:case ko:case xn:return{byteLength:4,components:1};case Yc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ep(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function M0(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,p=u.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(r);let h=0;for(let g=1;g<p.length;g++){let y=p[h],m=p[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++h,p[h]=m)}p.length=h+1;for(let g=0,y=p.length;g<y;g++){let m=p[g];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,U0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,F0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,q0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,hg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,vg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ig=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ax=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,px=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Px=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Fx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,qx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Kx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$x=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,at={alphahash_fragment:S0,alphahash_pars_fragment:b0,alphamap_fragment:A0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:E0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:F0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Z0,displacementmap_vertex:Y0,emissivemap_fragment:j0,emissivemap_pars_fragment:K0,colorspace_fragment:J0,colorspace_pars_fragment:Q0,envmap_fragment:$0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:hg,envmap_vertex:ig,fog_vertex:rg,fog_pars_vertex:sg,fog_fragment:ag,fog_pars_fragment:og,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:yg,lights_physical_pars_fragment:vg,lights_fragment_begin:_g,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Eg,map_fragment:Cg,map_pars_fragment:Rg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ng,morphcolor_vertex:Ug,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:kg,normal_fragment_maps:zg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Gg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:Yg,opaque_fragment:jg,packing:Kg,premultiplied_alpha_fragment:Jg,project_vertex:Qg,dithering_fragment:$g,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:nx,shadowmap_pars_fragment:ix,shadowmap_pars_vertex:rx,shadowmap_vertex:sx,shadowmask_pars_fragment:ax,skinbase_vertex:ox,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:hx,tonemapping_pars_fragment:px,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:yx,uv_vertex:vx,worldpos_vertex:_x,background_vert:Mx,background_frag:Sx,backgroundCube_vert:bx,backgroundCube_frag:Ax,cube_vert:wx,cube_frag:Tx,depth_vert:Ex,depth_frag:Cx,distance_vert:Rx,distance_frag:Px,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Nx,meshbasic_vert:Ux,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:kx,meshmatcap_frag:zx,meshnormal_vert:Hx,meshnormal_frag:Vx,meshphong_vert:Gx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Zx,meshtoon_frag:Yx,points_vert:jx,points_frag:Kx,shadow_vert:Jx,shadow_frag:Qx,sprite_vert:$x,sprite_frag:e1},ga=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ds(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Di(5,5,5),s=new jn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:cr});s.uniforms.tEquirect.value=t;let a=new Ct(r,s),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=Zt),new Qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Ct(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(i,e,t){return new ga(i,{minFilter:vi,generateMipmaps:e,type:Bn,colorSpace:ws,depthBuffer:t})}function ss(i,e,t){return new jn({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:sn,blending:cr,depthTest:!1,depthWrite:!1})}function Dh(i){return ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nh(i){return ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t1=256,Uh=256,n1=512,hu=class{constructor(e){this._cubeMapGenerator=new bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(ha(6/s),16),t1),o=Math.min(2*a,Uh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Al(a,!1,!1),n.texture.minFilter=Zt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i1());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===yi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ha(r),Uh),n1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i1(){return ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ei={basic:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:en([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:en([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:en([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:en([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:en([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:en([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:en([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:en([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:en([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:en([Ne.common,Ne.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:en([Ne.lights,Ne.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ei.physical={uniforms:en([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ml={r:0,b:0,g:0},r1=new nt,tp=new $e;tp.set(-1,0,0,0,1,0,0,0,1);function s1(i,e,t,n,r,s){let a=new Ge(0),o=r===!0?0:1,l,c,u=null,f=0,p=null,h=new WeakMap,g=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===yi||x===zi||x===ia||x===ra)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=e.get(M)}return M}function m(E){let M=E.background,x=h.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},h.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new hu(i)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function d(E){let M=!1,x=y(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let x=y(M);x&&x.isCubeTexture?(c===void 0&&(c=new Ct(new Di(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:dr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tp),c.material.toneMapped=ct.getTransfer(x.colorSpace)!==St,(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ct(new sr(2,2),new jn({name:"BackgroundMaterial",uniforms:dr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,M){E.getRGB(Ml,ou(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,M,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:d,addToRenderList:_,dispose:v}}function a1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(P,H,R,F,O){let L=!1,D=f(P,F,R,H);s!==D&&(s=D,c(s.object)),L=h(P,F,R,O),L&&g(P,F,R,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(P,H,R,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,H,R,F){let O=F.wireframe===!0,L=n[H.id];L===void 0&&(L={},n[H.id]=L);let D=P.isInstancedMesh===!0?P.id:0,N=L[D];N===void 0&&(N={},L[D]=N);let B=N[R.id];B===void 0&&(B={},N[R.id]=B);let X=B[O];return X===void 0&&(X=p(l()),B[O]=X),X}function p(P){let H=[],R=[],F=[];for(let O=0;O<t;O++)H[O]=0,R[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:R,attributeDivisors:F,object:P,attributes:{},index:null}}function h(P,H,R,F){let O=s.attributes,L=H.attributes,D=0,N=R.getAttributes();for(let B in N)if(N[B].location>=0){let ie=O[B],oe=L[B];if(oe===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(oe=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(oe=P.instanceColor)),ie===void 0||ie.attribute!==oe||oe&&ie.data!==oe.data)return!0;D++}return s.attributesNum!==D||s.index!==F}function g(P,H,R,F){let O={},L=H.attributes,D=0,N=R.getAttributes();for(let B in N)if(N[B].location>=0){let ie=L[B];ie===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(ie=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(ie=P.instanceColor));let oe={};oe.attribute=ie,ie&&ie.data&&(oe.data=ie.data),O[B]=oe,D++}s.attributes=O,s.attributesNum=D,s.index=F}function y(){let P=s.newAttributes;for(let H=0,R=P.length;H<R;H++)P[H]=0}function m(P){d(P,0)}function d(P,H){let R=s.newAttributes,F=s.enabledAttributes,O=s.attributeDivisors;R[P]=1,F[P]===0&&(i.enableVertexAttribArray(P),F[P]=1),O[P]!==H&&(i.vertexAttribDivisor(P,H),O[P]=H)}function _(){let P=s.newAttributes,H=s.enabledAttributes;for(let R=0,F=H.length;R<F;R++)H[R]!==P[R]&&(i.disableVertexAttribArray(R),H[R]=0)}function b(P,H,R,F,O,L,D){D===!0?i.vertexAttribIPointer(P,H,R,O,L):i.vertexAttribPointer(P,H,R,F,O,L)}function v(P,H,R,F){y();let O=F.attributes,L=R.getAttributes(),D=H.defaultAttributeValues;for(let N in L){let B=L[N];if(B.location>=0){let X=O[N];if(X===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),X!==void 0){let ie=X.normalized,oe=X.itemSize,xe=e.get(X);if(xe===void 0)continue;let q=xe.buffer,ue=xe.type,Me=xe.bytesPerElement,Pe=ue===i.INT||ue===i.UNSIGNED_INT||X.gpuType===ko;if(X.isInterleavedBufferAttribute){let ye=X.data,ce=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,we=X.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let me=0;me<B.locationSize;me++)d(B.location+me,ye.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);i.bindBuffer(i.ARRAY_BUFFER,q);for(let me=0;me<B.locationSize;me++)b(B.location+me,oe/B.locationSize,ue,ie,ce*Me,(we+oe/B.locationSize*me)*Me,Pe)}else{if(X.isInstancedBufferAttribute){for(let ye=0;ye<B.locationSize;ye++)d(B.location+ye,X.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ye=0;ye<B.locationSize;ye++)m(B.location+ye);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ye=0;ye<B.locationSize;ye++)b(B.location+ye,oe/B.locationSize,ue,ie,oe*Me,oe/B.locationSize*ye*Me,Pe)}}else if(D!==void 0){let ie=D[N];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(B.location,ie);break;case 3:i.vertexAttrib3fv(B.location,ie);break;case 4:i.vertexAttrib4fv(B.location,ie);break;default:i.vertexAttrib1fv(B.location,ie)}}}}_()}function E(){C();for(let P in n){let H=n[P];for(let R in H){let F=H[R];for(let O in F){let L=F[O];for(let D in L)u(L[D].object),delete L[D];delete F[O]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let H=n[P.id];for(let R in H){let F=H[R];for(let O in F){let L=F[O];for(let D in L)u(L[D].object),delete L[D];delete F[O]}}delete n[P.id]}function x(P){for(let H in n){let R=n[H];for(let F in R){let O=R[F];if(O[P.id]===void 0)continue;let L=O[P.id];for(let D in L)u(L[D].object),delete L[D];delete O[P.id]}}}function S(P){for(let H in n){let R=n[H],F=P.isInstancedMesh===!0?P.id:0,O=R[F];if(O!==void 0){for(let L in O){let D=O[L];for(let N in D)u(D[N].object),delete D[N];delete O[L]}delete R[F],Object.keys(R).length===0&&delete n[H]}}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function o1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let h=0;h<u;h++)p+=c[h];t.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function l1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ln&&x!==xn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:E,samples:M}}function c1(i){let e=this,t=null,n=0,r=!1,s=!1,a=new rn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||n!==0||r;return r=p,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let _=s?0:n,b=_*4,v=d.clippingState||null;l.value=v,v=u(g,p,b,h);for(let E=0;E!==b;++E)v[E]=t[E];d.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,h,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let d=h+y*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,v=h;b!==y;++b,v+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Fh=256,u1=3,f1=20,np=256,ip=16,d1=3,h1=new G,p1=new Ge,wl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=h1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(p1));let m=new Qr(n,r,u);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=h,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fh,ha(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===zi?this._setSize(e.image.length===0?Fh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),n=Math.log2(e)-u1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m1(),this._integrationMaterial=g1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ip);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d1)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(np*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function m1(){return ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function g1(){return ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x1(){return ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function y1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(p,h=!1){return p==null?null:h?a(p):s(p)}function s(p){if(p&&p.isTexture){let h=p.mapping;if(h===ia||h===ra)if(e.has(p)){let g=e.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new ga(g.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",c),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let h=p.mapping,g=h===ia||h===ra,y=h===yi||h===zi;if(g||y){let m=t.get(p),d=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return n===null&&(n=new wl(i)),m=g?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),m.texture;if(m!==void 0)return m.texture;{let _=p.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new wl(i)),m=g?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,t.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function o(p,h){return h===ia?p.mapping=yi:h===ra&&(p.mapping=zi),p}function l(p){let h=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&h++;return h===g}function c(p){let h=p.target;h.removeEventListener("dispose",c);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function u(p){let h=p.target;h.removeEventListener("dispose",u);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function v1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Xn("WebGLRenderer: "+n+" extension not supported."),r}}}function _1(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,b=m.count>=65535?Rs:tr,v=new b(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let x=y.array;d=y.version;for(let S=0,C=0;S<_;S+=3){let A=x[S+0],P=x[S+1],H=x[S+2];E[C++]=A,E[C++]=P,E[C++]=P,E[C++]=H,E[C++]=H,E[C++]=A}}else{d=m.version;for(let x=0,S=0;x<_;x+=3){let C=x+0,A=x+1,P=x+2;E[S++]=C,E[S++]=A,E[S++]=A,E[S++]=P,E[S++]=P,E[S++]=C}}v.version=d;let M=s.get(g);M&&e.remove(M),s.set(g,v)}function p(g){let y=s.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return s.get(g)}function h(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:p,dispose:h}}function M1(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function c(f,p,h){h!==0&&(i.drawElementsInstanced(n,p,s,f*a,h),t.update(p,n,h))}function u(f,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,h);let y=0;for(let m=0;m<h;m++)y+=p[m];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function b1(i,e,t){let n=new WeakMap,r=new gt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;h===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*f),x=new Es(M,v,E,f);x.type=xn,x.needsUpdate=!0;let S=b*4;for(let A=0;A<f;A++){let P=m[A],H=d[A],R=_[A],F=v*E*4*A;for(let O=0;O<P.count;O++){let L=O*S;h===!0&&(r.fromBufferAttribute(P,O),M[F+L+0]=r.x,M[F+L+1]=r.y,M[F+L+2]=r.z,M[F+L+3]=0),g===!0&&(r.fromBufferAttribute(H,O),M[F+L+4]=r.x,M[F+L+5]=r.y,M[F+L+6]=r.z,M[F+L+7]=0),y===!0&&(r.fromBufferAttribute(R,O),M[F+L+8]=r.x,M[F+L+9]=r.y,M[F+L+10]=r.z,M[F+L+11]=R.itemSize===4?r.w:1)}}p={count:f,texture:x,size:new de(v,E)},n.set(o,p),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let y=0;y<c.length;y++)h+=c[y];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function A1(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,p=e.get(c,f);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return p}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var w1={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function T1(i,e,t,n,r,s){let a=new mn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new yt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let f=new To({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Ct(u,f),h=new lr(-1,1,1,-1,0,1),g=null,y=null,m=!1,d,_=null,b=[],v=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(M,x)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let x=a.width,S=a.height;b.length>0&&o===null&&(o=new mn(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new mi(x,S),s===!0&&(c.format=Qn,c.type=fr)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(x,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Jn&&b.length===0)return!1;if(_=x,x!==null){let S=x.width,C=x.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return v===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=Jn,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=d,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let C=a,A=o;for(let P=0;P<b.length;P++){let H=b[P];H.enabled!==!1&&(H.render(M,A,C,S),H.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,f.defines={},ct.getTransfer(g)===St&&(f.defines.SRGB_TRANSFER="");let P=w1[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(p,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var rp=new Yt,sp=new mi(1,1),ap=new Ns(1),op=new Es,lp=new go,cp=new Ds,Oh=[],Bh=[],kh=new Float32Array(16),zh=new Float32Array(9),Hh=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=Bh[e];t===void 0&&(t=new Int32Array(e),Bh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function I1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;Hh.set(n),i.uniformMatrix2fv(this.addr,!1,Hh),zt(t,n)}}function L1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),zt(t,n)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(kt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),zt(t,n)}}function N1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function B1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Cl(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function V1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Cl(sp):s=rp,t.setTexture2D(e||s,r)}function G1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lp,r)}function W1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Cl(ap):s=cp,t.setTextureCube(e||s,r)}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||op,r)}function q1(i){switch(i){case 5126:return E1;case 35664:return C1;case 35665:return R1;case 35666:return P1;case 35674:return I1;case 35675:return L1;case 35676:return D1;case 5124:case 35670:return N1;case 35667:case 35671:return U1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return k1;case 36295:return z1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return W1;case 36289:case 36303:case 36311:case 36292:return X1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function Y1(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function K1(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function J1(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q1(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $1(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ey(i,e){i.uniform1iv(this.addr,e)}function ty(i,e){i.uniform2iv(this.addr,e)}function ny(i,e){i.uniform3iv(this.addr,e)}function iy(i,e){i.uniform4iv(this.addr,e)}function ry(i,e){i.uniform1uiv(this.addr,e)}function sy(i,e){i.uniform2uiv(this.addr,e)}function ay(i,e){i.uniform3uiv(this.addr,e)}function oy(i,e){i.uniform4uiv(this.addr,e)}function ly(i,e,t){let n=this.cache,r=e.length,s=El(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(sp):a=rp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function cy(i,e,t){let n=this.cache,r=e.length,s=El(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||lp,s[a])}function uy(i,e,t){let n=this.cache,r=e.length,s=El(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl(ap):a=cp;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function fy(i,e,t){let n=this.cache,r=e.length,s=El(t,r);kt(n,s)||(i.uniform1iv(this.addr,s),zt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||op,s[a])}function dy(i){switch(i){case 5126:return Z1;case 35664:return Y1;case 35665:return j1;case 35666:return K1;case 35674:return J1;case 35675:return Q1;case 35676:return $1;case 5124:case 35670:return ey;case 35667:case 35671:return ty;case 35668:case 35672:return ny;case 35669:case 35673:return iy;case 5125:return ry;case 36294:return sy;case 36295:return ay;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ly;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return uy;case 36289:case 36303:case 36311:case 36292:return fy}}var pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q1(t.type)}},mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dy(t.type)}},gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},fu=/(\w+)(\])?(\[|\.)?/g;function Vh(i,e){i.seq.push(e),i.map[e.id]=e}function hy(i,e,t){let n=i.name,r=n.length;for(fu.lastIndex=0;;){let s=fu.exec(n),a=fu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Vh(t,c===void 0?new pu(o,i,e):new mu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new gu(o),Vh(t,f)),t=f}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hy(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function Gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var py=37297,my=0;function gy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wh=new $e;function xy(i){ct._getMatrix(Wh,ct.workingColorSpace,i);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Ts:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+gy(i.getShaderSource(e),o)}else return s}function yy(i,e){let t=xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vy={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Hc]:"ACESFilmic",[Gc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function _y(i,e){let t=vy[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new G;function My(){ct.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function by(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ay(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function qh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xu(i){return i.replace(wy,Ty)}function Ty(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xu(t)}var Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Ey,Cy)}function Cy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function jh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ry={[na]:"SHADOWMAP_TYPE_PCF",[es]:"SHADOWMAP_TYPE_VSM"};function Py(i){return Ry[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iy={[zi]:"ENVMAP_MODE_REFRACTION"};function Ly(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[ah]:"ENVMAP_BLENDING_MIX",[oh]:"ENVMAP_BLENDING_ADD"};function Ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[i.combine]||"ENVMAP_BLENDING_NONE"}function Uy(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Py(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ly(t),f=Ny(t),p=Sy(t),h=by(s),g=r.createProgram(),y,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ma).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(y=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?at.tonemapping_pars_fragment:"",t.toneMapping!==Jn?_y("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,yy("linearToOutputTexel",t.outputColorSpace),My(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=xu(a),a=qh(a,t),a=Zh(a,t),o=xu(o),o=qh(o,t),o=Zh(o,t),a=Yh(a),o=Yh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=d+y+a,b=d+m+o,v=Gh(r,r.VERTEX_SHADER,_),E=Gh(r,r.FRAGMENT_SHADER,b);r.attachShader(g,v),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(A){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",H=r.getShaderInfoLog(v)||"",R=r.getShaderInfoLog(E)||"",F=P.trim(),O=H.trim(),L=R.trim(),D=!0,N=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,v,E);else{let B=Xh(r,v,"vertex"),X=Xh(r,E,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+B+`
`+X)}else F!==""?Ze("WebGLProgram: Program Info Log:",F):(O===""||L==="")&&(N=!1);N&&(A.diagnostics={runnable:D,programLog:F,vertexShader:{log:O,prefix:y},fragmentShader:{log:L,prefix:m}})}r.deleteShader(v),r.deleteShader(E),x=new rs(r,g),S=Ay(r,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(g,py)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=my++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var Fy=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vu(e),t.set(e,n)),n}},vu=class{constructor(e){this.id=Fy++,this.code=e,this.usedTimes=0}};function Oy(i){return i===Hi||i===ua||i===fa}function By(i,e,t,n,r,s){let a=new Gr,o=new yu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,C,A,P,H){let R=A.fog,F=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=e.get(x.envMap||O,L),N=p[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let X=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=X!==void 0?X.length:0,oe=0;F.morphAttributes.position!==void 0&&(oe=1),F.morphAttributes.normal!==void 0&&(oe=2),F.morphAttributes.color!==void 0&&(oe=3);let xe,q,ue,Me;if(N){let De=ei[N];xe=De.vertexShader,q=De.fragmentShader}else{xe=x.vertexShader,q=x.fragmentShader;let De=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,De,st),ue=De.id,Me=st.id}let Pe=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),ce=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,me=!!x.map,Oe=!!x.matcap,Xe=!!D,te=Xe&&D.isPMREMTexture===!0,le=!!x.aoMap,fe=!!x.lightMap,Ie=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,qe=!!x.displacementMap,Te=!!x.emissiveMap,J=!!x.metalnessMap,se=!!x.roughnessMap,be=x.anisotropy>0,V=x.clearcoat>0,lt=x.diffuseRoughness>0,ze=x.dispersion>0,ut=x.retroreflectivity>0,ge=x.iridescence>0,Pt=x.sheen>0,We=x.transmission>0,Ke=be&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,Z=V&&!!x.clearcoatRoughnessMap,U=lt&&!!x.diffuseRoughnessMap,k=ge&&!!x.iridescenceMap,Q=ge&&!!x.iridescenceThicknessMap,ee=Pt&&!!x.sheenColorMap,j=Pt&&!!x.sheenRoughnessMap,$=!!x.specularMap,ae=!!x.specularColorMap,_e=!!x.specularIntensityMap,z=We&&!!x.transmissionMap,re=We&&!!x.thicknessMap,he=!!x.gradientMap,Se=!!x.alphaMap,Re=x.alphaTest>0,Le=!!x.alphaHash,Je=!!x.extensions,pe=Jn;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(pe=i.toneMapping);let rt=te?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ve={shaderID:N,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:q,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:ce,instancingColor:ce&&P.instanceColor!==null,instancingMorph:ce&&P.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:me,matcap:Oe,envMap:Xe,envMapMode:Xe&&D.mapping,envMapPMREM:te,envMapMaxLod:te?rt.length-1:null,envMapSize:te?rt[0].width:null,aoMap:le,lightMap:fe,bumpMap:Ie,normalMap:ve,displacementMap:qe,emissiveMap:Te,normalMapObjectSpace:ve&&x.normalMapType===fh,normalMapTangentSpace:ve&&x.normalMapType===da,packedNormalMap:ve&&x.normalMapType===da&&Oy(x.normalMap.format),metalnessMap:J,roughnessMap:se,anisotropy:be,anisotropyMap:Ke,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:lt,diffuseRoughnessMap:U,dispersion:ze,retroreflection:ut,iridescence:ge,iridescenceMap:k,iridescenceThicknessMap:Q,sheen:Pt,sheenColorMap:ee,sheenRoughnessMap:j,specularMap:$,specularColorMap:ae,specularIntensityMap:_e,transmission:We,transmissionMap:z,thicknessMap:re,gradientMap:he,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Re,alphaHash:Le,combine:x.combine,mapUv:me&&h(x.map.channel),aoMapUv:le&&h(x.aoMap.channel),lightMapUv:fe&&h(x.lightMap.channel),bumpMapUv:Ie&&h(x.bumpMap.channel),normalMapUv:ve&&h(x.normalMap.channel),displacementMapUv:qe&&h(x.displacementMap.channel),emissiveMapUv:Te&&h(x.emissiveMap.channel),metalnessMapUv:J&&h(x.metalnessMap.channel),roughnessMapUv:se&&h(x.roughnessMap.channel),anisotropyMapUv:Ke&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:k&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&h(x.sheenRoughnessMap.channel),specularMapUv:$&&h(x.specularMap.channel),specularColorMapUv:ae&&h(x.specularColorMap.channel),specularIntensityMapUv:_e&&h(x.specularIntensityMap.channel),transmissionMapUv:z&&h(x.transmissionMap.channel),thicknessMapUv:re&&h(x.thicknessMap.channel),alphaMapUv:Se&&h(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||be),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(me||Se),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(De=>De.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:me&&x.map.isVideoTexture===!0&&ct.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&ct.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vt,flipSided:x.side===sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)S.push(C),S.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(S,x),d(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function d(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let S=p[x.type],C;if(S){let A=ei[S];C=Ph.clone(A.uniforms)}else C=x.uniforms;return C}function b(x,S){let C=u.get(S);return C!==void 0?++C.usedTimes:(C=new Uy(i,S,x,r),c.push(C),u.set(S,C)),C}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function ky(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function zy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(p){let h=0;return p.isInstancedMesh&&(h+=2),p.isSkinnedMesh&&(h+=1),h}function o(p,h,g,y,m,d){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:h,material:g,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:d},i[e]=_):(_.id=p.id,_.object=p,_.geometry=h,_.material=g,_.materialVariant=a(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=m,_.group=d),e++,_}function l(p,h,g,y,m,d,_){_.reversedDepth===!0&&(m=-m);let b=o(p,h,g,y,m,d);g.transmission>0?n.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(p,h,g,y,m,d){let _=o(p,h,g,y,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function u(p,h){t.length>1&&t.sort(p||zy),n.length>1&&n.sort(h||Kh),r.length>1&&r.sort(h||Kh)}function f(){for(let p=e,h=i.length;p<h;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function Hy(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new Jh,i.set(n,[a])):r>=s.length?(a=new Jh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ge};break;case"SpotLight":t={position:new G,direction:new G,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Gy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wy=0;function Xy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qy(i){let e=new Vy,t=Gy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new G,s=new nt,a=new nt;function o(c){let u=0,f=0,p=0,h=0,g=0,y=0,m=0,d=0,_=0,b=0,v=0,E=0,M=0,x=0,S=0,C=0;c.sort(Xy);for(let P=0,H=c.length;P<H;P++){let R=c[P],F=R.color,O=R.intensity,L=R.distance,D=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Hi?D=R.shadow.map.texture:D=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=F.r*O,f+=F.g*O,p+=F.b*O;else if(R.isSunLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,X=t.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=D;let ie=B.getViewportCount();for(let oe=0;oe<ie;oe++)n.sunShadowMatrix[y+oe]=B.getMatrix(oe),n.sunShadowCascade[y+oe]=B._cascadeData[oe];y+=ie,g++}n.sun[h]=N,h++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let B=R.shadow,X=t.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=N,m++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(F).multiplyScalar(O),N.distance=L,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[_]=N;let B=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,B.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=B.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=D,x++}_++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(F).multiplyScalar(O),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=N,b++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let B=R.shadow,X=t.get(R);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,n.pointShadow[d]=X,n.pointShadowMap[d]=D,n.pointShadowMatrix[d]=R.shadow.matrix,M++}n.point[d]=N,d++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(O),N.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[v]=N,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let A=n.hash;(A.sunLength!==h||A.directionalLength!==m||A.pointLength!==d||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==v||A.numSunShadows!==g||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=d,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=h,A.directionalLength=m,A.pointLength=d,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=v,A.numSunShadows=g,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Wy++)}function l(c,u){let f=0,p=0,h=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),f++}else if(v.isDirectionalLight){let E=n.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),p++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),g++}else if(v.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),a.identity(),s.copy(v.matrixWorld),s.premultiply(d),a.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(d),h++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function Qh(i){let e=new qy(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Qh(i),e.set(r,[o])):s>=a.length?(o=new Qh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ky=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Jy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],$h=new nt,pa=new G,du=new G;function Qy(i,e,t){let n=new Ii,r=new de,s=new de,a=new gt,o=new Eo,l=new Co,c={},u=t.maxTextureSize,f={[ki]:sn,[sn]:ki,[vt]:vt},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Yy,fragmentShader:jy}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ct(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let d=this.type;this.render=function(M,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Hd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(cr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let R=d!==this.type;R&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=M.length;F<O;F++){let L=M[F],D=L.shadow;if(D===void 0){Ze("WebGLShadowMap:",L,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let N=D.getFrameExtents();r.multiply(N),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/N.x),r.x=s.x*N.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/N.y),r.y=s.y*N.y,D.mapSize.y=s.y));let B=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=B,D.map===null||R===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===es){if(L.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new mn(r.x,r.y,{format:Hi,type:Bn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),D.map.texture.name=L.name+".shadowMap",D.map.depthTexture=new mi(r.x,r.y,xn),D.map.depthTexture.name=L.name+".shadowMapDepth",D.map.depthTexture.format=qn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Lt,D.map.depthTexture.magFilter=Lt}else L.isPointLight?(D.map=new ga(r.x),D.map.depthTexture=new Ns(r.x,On)):(D.map=new mn(r.x,r.y),D.map.depthTexture=new mi(r.x,r.y,On)),D.map.depthTexture.name=L.name+".shadowMap",D.map.depthTexture.format=qn,this.type===na?(D.map.depthTexture.compareFunction=B?eu:$c,D.map.depthTexture.minFilter=Zt,D.map.depthTexture.magFilter=Zt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Lt,D.map.depthTexture.magFilter=Lt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);let X=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();L.isPointLight!==!0&&D.updateMatrices(L,S);let ie=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let oe=0;oe<X;oe++){let xe=D.getCamera(oe);if(L.isPointLight){let q=D.camera,ue=D.matrix,Me=L.distance||q.far;Me!==q.far&&(q.far=Me,q.updateProjectionMatrix()),pa.setFromMatrixPosition(L.matrixWorld),q.position.copy(pa),du.copy(q.position),du.add(Ky[oe]),q.up.copy(Jy[oe]),q.lookAt(du),q.updateMatrixWorld(),ue.makeTranslation(-pa.x,-pa.y,-pa.z),$h.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix($h,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(D.map),i.clear());let q=D.getViewport(oe);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),H.viewport(a)}n=D.getFrustum(oe),v(x,S,xe,L,ie,this.type)}D.isPointLightShadow!==!0&&this.type===es&&_(D,S),D.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(C,A,P)};function _(M,x){let S=e.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new mn(r.x,r.y,{format:Hi,type:Bn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,p,y,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,h,y,null)}function b(M,x,S,C){let A=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=A.uuid,R=x.uuid,F=c[H];F===void 0&&(F={},c[H]=F);let O=F[R];O===void 0&&(O=A.clone(),F[R]=O,x.addEventListener("dispose",E)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,C===es?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=S}return A}function v(M,x,S,C,A,P){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===es)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let F=e.update(M),O=M.material;if(Array.isArray(O)){let L=F.groups;for(let D=0,N=L.length;D<N;D++){let B=L[D],X=O[B.materialIndex];if(X&&X.visible){let ie=b(M,X,C,P);M.onBeforeShadow(i,M,x,S,F,ie,B),i.renderBufferDirect(S,null,F,ie,M,B),M.onAfterShadow(i,M,x,S,F,ie,B)}}}else if(O.visible){let L=b(M,O,C,P);M.onBeforeShadow(i,M,x,S,F,L,null),i.renderBufferDirect(S,null,F,L,M,null),M.onAfterShadow(i,M,x,S,F,L,null)}}let R=M.children;for(let F=0,O=R.length;F<O;F++)v(R[F],x,S,C,A,P)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let C=c[S],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function $y(i,e){function t(){let z=!1,re=new gt,he=null,Se=new gt(0,0,0,0);return{setMask:function(Re){he!==Re&&!z&&(i.colorMask(Re,Re,Re,Re),he=Re)},setLocked:function(Re){z=Re},setClear:function(Re,Le,Je,pe,rt){rt===!0&&(Re*=pe,Le*=pe,Je*=pe),re.set(Re,Le,Je,pe),Se.equals(re)===!1&&(i.clearColor(Re,Le,Je,pe),Se.copy(re))},reset:function(){z=!1,he=null,Se.set(-1,0,0,0)}}}function n(){let z=!1,re=!1,he=null,Se=null,Re=null;return{setReversed:function(Le){if(re!==Le){let Je=e.get("EXT_clip_control");Le?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),re=Le;let pe=Re;Re=null,this.setClear(pe)}},getReversed:function(){return re},setTest:function(Le){Le?ye(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Le){he!==Le&&!z&&(i.depthMask(Le),he=Le)},setFunc:function(Le){if(re&&(Le=Sh[Le]),Se!==Le){switch(Le){case oo:i.depthFunc(i.NEVER);break;case lo:i.depthFunc(i.ALWAYS);break;case co:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Le}},setLocked:function(Le){z=Le},setClear:function(Le){Re!==Le&&(Re=Le,re&&(Le=1-Le),i.clearDepth(Le))},reset:function(){z=!1,he=null,Se=null,Re=null,re=!1}}}function r(){let z=!1,re=null,he=null,Se=null,Re=null,Le=null,Je=null,pe=null,rt=null;return{setTest:function(Ve){z||(Ve?ye(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Ve){re!==Ve&&!z&&(i.stencilMask(Ve),re=Ve)},setFunc:function(Ve,De,st){(he!==Ve||Se!==De||Re!==st)&&(i.stencilFunc(Ve,De,st),he=Ve,Se=De,Re=st)},setOp:function(Ve,De,st){(Le!==Ve||Je!==De||pe!==st)&&(i.stencilOp(Ve,De,st),Le=Ve,Je=De,pe=st)},setLocked:function(Ve){z=Ve},setClear:function(Ve){rt!==Ve&&(i.clearStencil(Ve),rt=Ve)},reset:function(){z=!1,re=null,he=null,Se=null,Re=null,Le=null,Je=null,pe=null,rt=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},f={},p={},h=new WeakMap,g=[],y=null,m=!1,d=null,_=null,b=null,v=null,E=null,M=null,x=null,S=new Ge(0,0,0),C=0,A=!1,P=null,H=null,R=null,F=null,O=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,N=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),D=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),D=N>=2);let X=null,ie={},oe=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),q=new gt().fromArray(oe),ue=new gt().fromArray(xe);function Me(z,re,he,Se){let Re=new Uint8Array(4),Le=i.createTexture();i.bindTexture(z,Le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<he;Je++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(re+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Le}let Pe={};Pe[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(Ur),ve(!1),qe(Ic),ye(i.CULL_FACE),fe(cr);function ye(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function ce(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function we(z,re){return z===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===re&&p[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),p[i.DRAW_FRAMEBUFFER]=re,p[i.READ_FRAMEBUFFER]=re,!0):p[z]===re?!1:(i.bindFramebuffer(z,re),p[z]=re,!0)}function me(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),p[z]||null}function Oe(z,re){let he=g,Se=!1;if(z){he=h.get(re),he===void 0&&(he=[],h.set(re,he));let Re=z.textures;if(he.length!==Re.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Je=Re.length;Le<Je;Le++)he[Le]=i.COLOR_ATTACHMENT0+Le;he.length=Re.length,Se=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Se=!0);Se&&i.drawBuffers(he)}function Xe(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let te={[ur]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};te[Xd]=i.MIN,te[qd]=i.MAX;let le={[Zd]:i.ZERO,[Yd]:i.ONE,[jd]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[th]:i.SRC_ALPHA_SATURATE,[$d]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[eh]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[nh]:i.CONSTANT_COLOR,[ih]:i.ONE_MINUS_CONSTANT_COLOR,[rh]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(z,re,he,Se,Re,Le,Je,pe,rt,Ve){if(z===cr){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),z!==Vd){if(z!==d||Ve!==A){if((_!==ur||E!==ur)&&(i.blendEquation(i.FUNC_ADD),_=ur,E=ur),Ve)switch(z){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",z);break}else switch(z){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dc:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",z);break}b=null,v=null,M=null,x=null,S.set(0,0,0),C=0,d=z,A=Ve}return}Re=Re||re,Le=Le||he,Je=Je||Se,(re!==_||Re!==E)&&(i.blendEquationSeparate(te[re],te[Re]),_=re,E=Re),(he!==b||Se!==v||Le!==M||Je!==x)&&(i.blendFuncSeparate(le[he],le[Se],le[Le],le[Je]),b=he,v=Se,M=Le,x=Je),(pe.equals(S)===!1||rt!==C)&&(i.blendColor(pe.r,pe.g,pe.b,rt),S.copy(pe),C=rt),d=z,A=!1}function Ie(z,re){z.side===vt?ce(i.CULL_FACE):ye(i.CULL_FACE);let he=z.side===sn;re&&(he=!he),ve(he),z.blending===ts&&z.transparent===!1?fe(cr):fe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Se=z.stencilWrite;o.setTest(Se),Se&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),J(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function qe(z){z!==kd?(ye(i.CULL_FACE),z!==H&&(z===Ic?i.cullFace(i.BACK):z===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),H=z}function Te(z){z!==R&&(D&&i.lineWidth(z),R=z)}function J(z,re,he){z?(ye(i.POLYGON_OFFSET_FILL),(F!==re||O!==he)&&(F=re,O=he,a.getReversed()&&(re=-re,he=-he),i.polygonOffset(re,he))):ce(i.POLYGON_OFFSET_FILL)}function se(z){z?ye(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function be(z){z===void 0&&(z=i.TEXTURE0+L-1),X!==z&&(i.activeTexture(z),X=z)}function V(z,re,he){he===void 0&&(X===null?he=i.TEXTURE0+L-1:he=X);let Se=ie[he];Se===void 0&&(Se={type:void 0,texture:void 0},ie[he]=Se),(Se.type!==z||Se.texture!==re)&&(X!==he&&(i.activeTexture(he),X=he),i.bindTexture(z,re||Pe[z]),Se.type=z,Se.texture=re)}function lt(){let z=ie[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function ge(){try{i.texSubImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){je("WebGLState:",z)}}function w(){try{i.texStorage3D(...arguments)}catch(z){je("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){je("WebGLState:",z)}}function U(){try{i.texImage3D(...arguments)}catch(z){je("WebGLState:",z)}}function k(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function Q(z,re){f[z]!==re&&(i.pixelStorei(z,re),f[z]=re)}function ee(z){q.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),q.copy(z))}function j(z){ue.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ue.copy(z))}function $(z,re){let he=c.get(re);he===void 0&&(he=new WeakMap,c.set(re,he));let Se=he.get(z);Se===void 0&&(Se=i.getUniformBlockIndex(re,z.name),i.uniformBlockBinding(re,Se,Se),he.set(z,Se))}function ae(z,re,he){let Re=c.get(re).get(z);l[Re]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,he),l[Re]=he)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,ie={},p={},l={},h=new WeakMap,g=[],y=null,m=!1,d=null,_=null,b=null,v=null,E=null,M=null,x=null,S=new Ge(0,0,0),C=0,A=!1,P=null,H=null,R=null,F=null,O=null,q.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ye,disable:ce,bindFramebuffer:we,getBoundFramebuffer:me,drawBuffers:Oe,useProgram:Xe,setBlending:fe,setMaterial:Ie,setFlipSided:ve,setCullFace:qe,setLineWidth:Te,setPolygonOffset:J,setScissorTest:se,activeTexture:be,bindTexture:V,unbindTexture:lt,compressedTexImage2D:ze,compressedTexImage3D:ut,texImage2D:Z,texImage3D:U,pixelStorei:Q,getParameter:k,updateUBOMapping:$,uniformBlockBinding:ae,texStorage2D:I,texStorage3D:w,texSubImage2D:ge,texSubImage3D:Pt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ke,scissor:ee,viewport:j,reset:_e}}function ev(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,u=new WeakMap,f=new Set,p,h=new WeakMap,g=new Set,y=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(I,w){return m?new OffscreenCanvas(I,w):kr("canvas")}function _(I,w,Z){let U=1,k=Ke(I);if((k.width>Z||k.height>Z)&&(U=Z/Math.max(k.width,k.height)),U<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(U*k.width),ee=Math.floor(U*k.height);p===void 0&&(p=d(Q,ee));let j=w?d(Q,ee):p;return j.width=Q,j.height=ee,j.getContext("2d").drawImage(I,0,0,Q,ee),Ze("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+Q+"x"+ee+")."),j}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),I;return I}function b(I){return I.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,w,Z,U,k,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee;U&&(ee=e.get("EXT_texture_norm16"),ee||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(Z===i.FLOAT&&(j=i.R32F),Z===i.HALF_FLOAT&&(j=i.R16F),Z===i.UNSIGNED_BYTE&&(j=i.R8),Z===i.UNSIGNED_SHORT&&ee&&(j=ee.R16_EXT),Z===i.SHORT&&ee&&(j=ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.R8UI),Z===i.UNSIGNED_SHORT&&(j=i.R16UI),Z===i.UNSIGNED_INT&&(j=i.R32UI),Z===i.BYTE&&(j=i.R8I),Z===i.SHORT&&(j=i.R16I),Z===i.INT&&(j=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(j=i.RG32F),Z===i.HALF_FLOAT&&(j=i.RG16F),Z===i.UNSIGNED_BYTE&&(j=i.RG8),Z===i.UNSIGNED_SHORT&&ee&&(j=ee.RG16_EXT),Z===i.SHORT&&ee&&(j=ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RG8UI),Z===i.UNSIGNED_SHORT&&(j=i.RG16UI),Z===i.UNSIGNED_INT&&(j=i.RG32UI),Z===i.BYTE&&(j=i.RG8I),Z===i.SHORT&&(j=i.RG16I),Z===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGB16UI),Z===i.UNSIGNED_INT&&(j=i.RGB32UI),Z===i.BYTE&&(j=i.RGB8I),Z===i.SHORT&&(j=i.RGB16I),Z===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),Z===i.UNSIGNED_INT&&(j=i.RGBA32UI),Z===i.BYTE&&(j=i.RGBA8I),Z===i.SHORT&&(j=i.RGBA16I),Z===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&ee&&(j=ee.RGB16_EXT),Z===i.SHORT&&ee&&(j=ee.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let $=Q?Ts:ct.getTransfer(k);Z===i.FLOAT&&(j=i.RGBA32F),Z===i.HALF_FLOAT&&(j=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(j=$===St?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ee&&(j=ee.RGBA16_EXT),Z===i.SHORT&&ee&&(j=ee.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(I,w){let Z;return I?w===null||w===On||w===fr?Z=i.DEPTH24_STENCIL8:w===xn?Z=i.DEPTH32F_STENCIL8:w===is&&(Z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===On||w===fr?Z=i.DEPTH_COMPONENT24:w===xn?Z=i.DEPTH_COMPONENT32F:w===is&&(Z=i.DEPTH_COMPONENT16),Z}function S(I,w){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Lt&&I.minFilter!==Zt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function C(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),y.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function P(I){R(I.target)}function H(I){F(I.target)}function R(I){I.removeEventListener("dispose",P),A(I),L(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function F(I){I.removeEventListener("dispose",H),A(I),N(I)}function O(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):R(w))}g.clear(),f.clear()}function L(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Z=I.source,U=h.get(Z);if(U){let k=U[w.__cacheKey];k.usedTimes--,k.usedTimes===0&&D(I),Object.keys(U).length===0&&h.delete(Z)}n.remove(I)}function D(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let Z=I.source,U=h.get(Z);delete U[w.__cacheKey],a.memory.textures--}function N(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&R(Z),I.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(w.__webglFramebuffer[k]))for(let Q=0;Q<w.__webglFramebuffer[k].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[k][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[k]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[k])}else{if(Array.isArray(w.__webglFramebuffer))for(let k=0;k<w.__webglFramebuffer.length;k++)i.deleteFramebuffer(w.__webglFramebuffer[k]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let k=0;k<w.__webglColorRenderbuffer.length;k++)w.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[k]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let U=I.textures;for(let k=0,Q=U.length;k<Q;k++){let ee=n.get(U[k]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(U[k])}n.remove(I)}let B=0;function X(){B=0}function ie(){return B}function oe(I){B=I}function xe(){let I=B;return I>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,I}function q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ue(I,w){let Z=n.get(I);if(I.isVideoTexture&&Pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let U=I.image;if(U===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(Z,I,w);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function Me(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){fe(Z,I,w);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function Pe(I,w){let Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){fe(Z,I,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function ye(I,w){let Z=n.get(I);if(I.version>0&&Z.__version!==I.version){Ie(Z,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let ce={[Fr]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[Or]:i.MIRRORED_REPEAT},we={[Lt]:i.NEAREST,[ns]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},me={[hh]:i.NEVER,[tu]:i.ALWAYS,[ph]:i.LESS,[$c]:i.LEQUAL,[mh]:i.EQUAL,[eu]:i.GEQUAL,[gh]:i.GREATER,[xh]:i.NOTEQUAL};function Oe(I,w){let Z=w.magFilter,U=w.minFilter;if(w.type===xn&&w.format!==qn&&w.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((Z!==Lt||U!==Lt&&U!==ns)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Lt,U=U!==Lt&&U!==Zt&&w.mipmaps.length>0?ns:Lt),i.texParameteri(I,i.TEXTURE_WRAP_S,ce[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ce[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ce[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,we[Z]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,we[U]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,me[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Lt||w.minFilter!==sa&&w.minFilter!==vi||w.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Xe(I,w){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",P),C(w));let U=w.source,k=h.get(U);k===void 0&&(k={},h.set(U,k));let Q=q(w);if(Q!==I.__cacheKey){k[Q]===void 0&&(k[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),k[Q].usedTimes++;let ee=k[I.__cacheKey];ee!==void 0&&(k[I.__cacheKey].usedTimes--,ee.usedTimes===0&&D(w)),I.__cacheKey=Q,I.__webglTexture=k[Q].texture}return Z}function te(I,w,Z){return Math.floor(Math.floor(I/Z)/w)}function le(I,w,Z,U){let Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,U,w.data);else{Q.sort((_e,z)=>_e.start-z.start);let ee=0;for(let _e=1;_e<Q.length;_e++){let z=Q[ee],re=Q[_e],he=z.start+z.count,Se=te(re.start,w.width,4),Re=te(z.start,w.width,4);re.start<=he+1&&Se===Re&&te(re.start+re.count-1,w.width,4)===Se?z.count=Math.max(z.count,re.start+re.count-z.start):(++ee,Q[ee]=re)}Q.length=ee+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let _e=0,z=Q.length;_e<z;_e++){let re=Q[_e],he=Math.floor(re.start/4),Se=Math.ceil(re.count/4),Re=he%w.width,Le=Math.floor(he/w.width),Je=Se,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,Re,Le,Je,pe,Z,U,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function fe(I,w,Z){let U=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(U=i.TEXTURE_3D);let k=Xe(I,w),Q=w.source;t.bindTexture(U,I.__webglTexture,i.TEXTURE0+Z);let ee=n.get(Q);if(Q.version!==ee.__version||k===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pe=ct.getPrimaries(ct.workingColorSpace),rt=w.colorSpace===kn?null:ct.getPrimaries(w.colorSpace),Ve=w.colorSpace===kn||pe===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let $=_(w.image,!1,r.maxTextureSize);$=We(w,$);let ae=s.convert(w.format,w.colorSpace),_e=s.convert(w.type),z=M(w.internalFormat,ae,_e,w.normalized,w.colorSpace,w.isVideoTexture);Oe(U,w);let re,he=w.mipmaps,Se=w.isVideoTexture!==!0,Re=ee.__version===void 0||k===!0,Le=Q.dataReady,Je=S(w,$);if(w.isDepthTexture)z=x(w.format===Qn,w.type),Re&&(Se?t.texStorage2D(i.TEXTURE_2D,1,z,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,z,$.width,$.height,0,ae,_e,null));else if(w.isDataTexture)if(he.length>0){Se&&Re&&t.texStorage2D(i.TEXTURE_2D,Je,z,he[0].width,he[0].height);for(let pe=0,rt=he.length;pe<rt;pe++)re=he[pe],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,ae,_e,re.data):t.texImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,ae,_e,re.data);w.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(i.TEXTURE_2D,Je,z,$.width,$.height),Le&&le(w,$,ae,_e)):t.texImage2D(i.TEXTURE_2D,0,z,$.width,$.height,0,ae,_e,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,z,he[0].width,he[0].height,$.depth);for(let pe=0,rt=he.length;pe<rt;pe++)if(re=he[pe],w.format!==cn)if(ae!==null)if(Se){if(Le)if(w.layerUpdates.size>0){let Ve=uu(re.width,re.height,w.format,w.type);for(let De of w.layerUpdates){let st=re.data.subarray(De*Ve/re.data.BYTES_PER_ELEMENT,(De+1)*Ve/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,De,re.width,re.height,1,ae,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,$.depth,ae,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,z,re.width,re.height,$.depth,0,re.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,re.width,re.height,$.depth,ae,_e,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,z,re.width,re.height,$.depth,0,ae,_e,re.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Se&&Re&&t.texStorage2D(i.TEXTURE_2D,Je,z,he[0].width,he[0].height);for(let pe=0,rt=he.length;pe<rt;pe++)re=he[pe],w.format!==cn?ae!==null?Se?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,ae,re.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,re.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Le&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,re.width,re.height,ae,_e,re.data):t.texImage2D(i.TEXTURE_2D,pe,z,re.width,re.height,0,ae,_e,re.data)}else if(w.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,z,$.width,$.height,$.depth),Le)if(w.layerUpdates.size>0){let pe=uu($.width,$.height,w.format,w.type);for(let rt of w.layerUpdates){let Ve=$.data.subarray(rt*pe/$.data.BYTES_PER_ELEMENT,(rt+1)*pe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,$.width,$.height,1,ae,_e,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ae,_e,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,$.width,$.height,$.depth,0,ae,_e,$.data);else if(w.isData3DTexture)Se?(Re&&t.texStorage3D(i.TEXTURE_3D,Je,z,$.width,$.height,$.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ae,_e,$.data)):t.texImage3D(i.TEXTURE_3D,0,z,$.width,$.height,$.depth,0,ae,_e,$.data);else if(w.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(i.TEXTURE_2D,Je,z,$.width,$.height);else{let pe=$.width,rt=$.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,z,pe,rt,0,ae,_e,null),pe>>=1,rt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==pe){pe.appendChild($),f.add(w),pe.onpaint=st=>{let Ft=st.changedElements;for(let En of f)Ft.includes(En.image)&&(En.needsUpdate=!0)},pe.requestPaint();return}let rt;try{rt=pe.getElementImageDefaultSize($)}catch(st){if(st.name!=="InvalidStateError")throw st;pe.requestPaint();return}let Ve=Math.ceil(rt.width),De=Math.ceil(rt.height);if(Ve===0||De===0)return;(Re||I.__width!==Ve||I.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,De,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ve,I.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Ve,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(Se&&Re){let pe=Ke(he[0]);t.texStorage2D(i.TEXTURE_2D,Je,z,pe.width,pe.height)}for(let pe=0,rt=he.length;pe<rt;pe++)re=he[pe],Se?Le&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ae,_e,re):t.texImage2D(i.TEXTURE_2D,pe,z,ae,_e,re);w.generateMipmaps=!1}else if(Se){if(Re){let pe=Ke($);t.texStorage2D(i.TEXTURE_2D,Je,z,pe.width,pe.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,_e,$)}else t.texImage2D(i.TEXTURE_2D,0,z,ae,_e,$);b(w)&&w.mipmapsAutoUpdate===!0&&v(U),ee.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Ie(I,w,Z){if(w.image.length!==6)return;let U=Xe(I,w),k=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);let Q=n.get(k);if(k.version!==Q.__version||U===!0){t.activeTexture(i.TEXTURE0+Z);let ee=ct.getPrimaries(ct.workingColorSpace),j=w.colorSpace===kn?null:ct.getPrimaries(w.colorSpace),$=w.colorSpace===kn||ee===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ae=w.isCompressedTexture||w.image[0].isCompressedTexture,_e=w.image[0]&&w.image[0].isDataTexture,z=[];for(let De=0;De<6;De++)!ae&&!_e?z[De]=_(w.image[De],!0,r.maxCubemapSize):z[De]=_e?w.image[De].image:w.image[De],z[De]=We(w,z[De]);let re=z[0],he=s.convert(w.format,w.colorSpace),Se=s.convert(w.type),Re=M(w.internalFormat,he,Se,w.normalized,w.colorSpace),Le=w.isVideoTexture!==!0,Je=Q.__version===void 0||U===!0,pe=k.dataReady,rt=S(w,re);Oe(i.TEXTURE_CUBE_MAP,w);let Ve;if(w.isDepthTexture){if(Re=x(w.format===Qn,w.type),Je)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,re.width,re.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Re,re.width,re.height,0,he,Se,null)}else if(ae){Le&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Re,re.width,re.height);for(let De=0;De<6;De++){Ve=z[De].mipmaps;for(let st=0;st<Ve.length;st++){let Ft=Ve[st];w.format!==cn?he!==null?Le?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,Ft.width,Ft.height,he,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,Re,Ft.width,Ft.height,0,Ft.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,0,0,Ft.width,Ft.height,he,Se,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st,Re,Ft.width,Ft.height,0,he,Se,Ft.data)}}}else{if(Ve=w.mipmaps,Le&&Je){Ve.length>0&&rt++;let De=Ke(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Re,De.width,De.height)}for(let De=0;De<6;De++)if(_e){Le?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,z[De].width,z[De].height,he,Se,z[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Re,z[De].width,z[De].height,0,he,Se,z[De].data);for(let st=0;st<Ve.length;st++){let En=Ve[st].image[De].image;Le?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,En.width,En.height,he,Se,En.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,Re,En.width,En.height,0,he,Se,En.data)}}else{Le?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,he,Se,z[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Re,he,Se,z[De]);for(let st=0;st<Ve.length;st++){let Ft=Ve[st];Le?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,0,0,he,Se,Ft.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,st+1,Re,he,Se,Ft.image[De])}}}b(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Q.__version=k.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ve(I,w,Z,U,k,Q){let ee=s.convert(Z.format,Z.colorSpace),j=s.convert(Z.type),$=M(Z.internalFormat,ee,j,Z.normalized,Z.colorSpace),ae=n.get(w),_e=n.get(Z);if(_e.__renderTarget=w,!ae.__hasExternalTextures){let z=Math.max(1,w.width>>Q),re=Math.max(1,w.height>>Q);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,Q,$,z,re,w.depth,0,ee,j,null):t.texImage2D(k,Q,$,z,re,0,ee,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,k,_e.__webglTexture,0,ut(w)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,k,_e.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let U=w.depthTexture,k=U&&U.isDepthTexture?U.type:null,Q=x(w.stencilBuffer,k),ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),Q,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,I)}else{let U=w.textures;for(let k=0;k<U.length;k++){let Q=U[k],ee=s.convert(Q.format,Q.colorSpace),j=s.convert(Q.type),$=M(Q.internalFormat,ee,j,Q.normalized,Q.colorSpace);ge(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut(w),$,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut(w),$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(I,w,Z){let U=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(w.depthTexture);k.__renderTarget=w;let Q=U?w.depthTexture.image[0]:w.depthTexture.image;(!k.__webglTexture||Q.width!==w.width||Q.height!==w.height)&&(Q.width=w.width,Q.height=w.height,w.depthTexture.needsUpdate=!0),U?ye(w.depthTexture,0):ue(w.depthTexture,0);let ee=k.__webglTexture,j=ut(w),$=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,ae=w.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===qn)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,$,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ae,$,ee,0);else if(w.depthTexture.format===Qn)ge(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,$,ee,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ae,$,ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(I){let w=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let U=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),U){let k=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,U.removeEventListener("dispose",k)};U.addEventListener("dispose",k),w.__depthDisposeCallback=k}w.__boundDepthTexture=U}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let U=0;U<6;U++)Te(w.__webglFramebuffer[U],I,U);else I.texture.mipmaps.length>0?Te(w.__webglFramebuffer[0],I,0):Te(w.__webglFramebuffer,I,0);else if(Z){w.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[U]),w.__webglDepthbuffer[U]===void 0)w.__webglDepthbuffer[U]=i.createRenderbuffer(),qe(w.__webglDepthbuffer[U],I,!1);else{let k=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,Q)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qe(w.__webglDepthbuffer,I,!1);else{let k=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(I,w,Z){let U=n.get(I);w!==void 0&&ve(U.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&J(I)}function be(I){let w=I.texture,Z=n.get(I),U=n.get(w);I.addEventListener("dispose",H),C(I);let k=I.textures,Q=I.isWebGLCubeRenderTarget===!0,ee=k.length>1;if(ee||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=w.version,a.memory.textures++),Q){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let $=0;$<w.mipmaps.length;$++)Z.__webglFramebuffer[j][$]=i.createFramebuffer()}else Z.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)Z.__webglFramebuffer[j]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ee)for(let j=0,$=k.length;j<$;j++){let ae=n.get(k[j]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<k.length;j++){let $=k[j];Z.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let ae=s.convert($.format,$.colorSpace),_e=s.convert($.type),z=M($.internalFormat,ae,_e,$.normalized,$.colorSpace,I.isXRRenderTarget===!0),re=ut(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ve(Z.__webglFramebuffer[j][$],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else ve(Z.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ee){for(let j=0,$=k.length;j<$;j++){let ae=k[j],_e=n.get(ae),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,_e.__webglTexture),Oe(z,ae),ve(Z.__webglFramebuffer,I,ae,i.COLOR_ATTACHMENT0+j,z,0),b(ae)&&v(z)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,U.__webglTexture),Oe(j,w),w.mipmaps.length>0)for(let $=0;$<w.mipmaps.length;$++)ve(Z.__webglFramebuffer[$],I,w,i.COLOR_ATTACHMENT0,j,$);else ve(Z.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,j,0);b(w)?v(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&J(I)}function V(I){let w=I.textures;for(let Z=0,U=w.length;Z<U;Z++){let k=w[Z];if(b(k)&&k.mipmapsAutoUpdate===!0){let Q=E(I),ee=n.get(k).__webglTexture;t.bindTexture(Q,ee),v(Q),t.unbindTexture()}}}let lt=[];function ze(I){if(I.samples>0){if(ge(I)===!1){let w=I.textures,Z=I.width,U=I.height,k=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=n.get(I),j=w.length>1;if(j)for(let ae=0;ae<w.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let ae=0;ae<w.length;ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let _e=n.get(w[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,Z,U,0,0,Z,U,k,i.NEAREST),l===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&lt.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ae=0;ae<w.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ae]);let _e=n.get(w[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ut(I){return Math.min(r.maxSamples,I.samples)}function ge(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pt(I){let w=a.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function We(I,w){let Z=I.colorSpace,U=I.format,k=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ws&&Z!==kn&&(ct.getTransfer(Z)===St?(U!==cn||k!==ln)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",Z)),w}function Ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=X,this.getTextureUnits=ie,this.setTextureUnits=oe,this.setTexture2D=ue,this.setTexture2DArray=Me,this.setTexture3D=Pe,this.setTextureCube=ye,this.rebindTextures=se,this.setupRenderTarget=be,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ge,this.dispose=O}function tv(i,e){function t(n,r=kn){let s,a=ct.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return i.BYTE;if(n===Zc)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Kc)return i.ALPHA;if(n===Jc)return i.RGB;if(n===cn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Qc)return i.RED;if(n===Vo)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Go)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Zo||n===Yo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Ko||n===Jo||n===Qo||n===$o||n===ua||n===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jo||n===Ko)return a===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Jo)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return s.COMPRESSED_R11_EAC;if(n===$o)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return s.COMPRESSED_RG11_EAC;if(n===el)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===ul||n===fl||n===dl||n===hl||n===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ul)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ml)return a===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===vl||n===fa||n===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Us(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jn({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new sr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mu=class extends Dn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,h=null,g=null,y=typeof XRWebGLBinding<"u",m=new _u,d={},_=t.getContextAttributes(),b=null,v=null,E=[],M=[],x=new de,S=null,C=null,A=new pn;A.viewport=new gt;let P=new pn;P.viewport=new gt;let H=[A,P],R=new Oo,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=E[q];return ue===void 0&&(ue=new Wr,E[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=E[q];return ue===void 0&&(ue=new Wr,E[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=E[q];return ue===void 0&&(ue=new Wr,E[q]=ue),ue.getHandSpace()};function L(q){let ue=M.indexOf(q.inputSource);if(ue===-1)return;let Me=E[ue];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||a),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",N);for(let q=0;q<E.length;q++){let ue=M[q];ue!==null&&(M[q]=null,E[q].disconnect(ue))}F=null,O=null,m.reset();for(let q in d)delete d[q];if(e.setRenderTarget(b),h=null,p=null,f=null,r=null,v=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",D),r.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Pe=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?Qn:qn,Pe=_.stencil?fr:On);let ce={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(ce),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new mn(p.textureWidth,p.textureHeight,{format:cn,type:ln,depthTexture:new mi(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new mn(h.framebufferWidth,h.framebufferHeight,{format:cn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),xe.setContext(r),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(q){for(let ue=0;ue<q.removed.length;ue++){let Me=q.removed[ue],Pe=M.indexOf(Me);Pe>=0&&(M[Pe]=null,E[Pe].disconnect(Me))}for(let ue=0;ue<q.added.length;ue++){let Me=q.added[ue],Pe=M.indexOf(Me);if(Pe===-1){for(let ce=0;ce<E.length;ce++)if(ce>=M.length){M.push(Me),Pe=ce;break}else if(M[ce]===null){M[ce]=Me,Pe=ce;break}if(Pe===-1)break}let ye=E[Pe];ye&&ye.connect(Me)}}function B(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ue=q.near,Me=q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),R.near=P.near=A.near=ue,R.far=P.far=A.far=Me,(F!==R.near||O!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,O=R.far),R.layers.mask=q.layers.mask|6,A.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let Pe=q.parent,ye=R.cameras;B(R,Pe);for(let ce=0;ce<ye.length;ce++)B(ye[ce],Pe);R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),X(q,R,Pe)};function X(q,ue,Me){Me===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(q){return d[q]};let ie=null;function oe(q,ue){if(u=ue.getViewerPose(c||a),g=ue,u!==null){let Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Pe=!1;Me.length!==R.cameras.length&&(R.cameras.length=0,Pe=!0);for(let me=0;me<Me.length;me++){let Oe=Me[me],Xe=null;if(h!==null)Xe=h.getViewport(Oe);else{let le=f.getViewSubImage(p,Oe);Xe=le.viewport,me===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let te=H[me];te===void 0&&(te=new pn,te.layers.enable(me),te.viewport=new gt,H[me]=te),te.matrix.fromArray(Oe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Oe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),me===0&&(R.matrix.copy(te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Pe===!0&&R.cameras.push(te)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let me=f.getDepthInformation(Me[0]);me&&me.isValid&&me.texture&&m.init(me,r.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let me=0;me<Me.length;me++){let Oe=Me[me].camera;if(Oe){let Xe=d[Oe];Xe||(Xe=new Us,d[Oe]=Xe);let te=f.getCameraImage(Oe);Xe.sourceTexture=te}}}}for(let Me=0;Me<E.length;Me++){let Pe=M[Me],ye=E[Me];Pe!==null&&ye!==void 0&&ye.update(Pe,ue,c||a)}ie&&ie(q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let xe=new ep;xe.setAnimationLoop(oe),this.setAnimationLoop=function(q){ie=q},this.dispose=function(){}}},rv=new nt,up=new $e;up.set(-1,0,0,0,1,0,0,0,1);function sv(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,ou(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,b,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(m,d):d.isMeshLambertMaterial?(s(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),y(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,_,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===sn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===sn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(up),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===sn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function av(i,e,t,n){let r={},s={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,r[_.id])}function o(_,b){let v=r[_.id];v===void 0&&(g(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(_,E);let M=e.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let b=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=r[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=v.length;M<x;M++){let S=v[M];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)u(S[C],M,C,E);else u(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,v,E){if(p(_,b,v,E)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let C=0;C<x.length;C++){let A=x[C],P=y(A,!0);f(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function p(_,b,v,E){let M=_.value,x=b+"_"+v;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let S=E[x],C=!1;for(let A=0;A<M.length;A++)h(M[A],S,A)===!0&&(C=!0);return C}return h(M,E,x)}function h(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let E=b[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function g(_){let b=_.uniforms,v=0,E=16;for(let x=0,S=b.length;x<S;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let A=0,P=C.length;A<P;A++){let H=C[A],R=Array.isArray(H.value)?H.value:[H.value],F=Array.isArray(b[x])||Array.isArray(H.value),O=v;for(let D=0,N=R.length;D<N;D++){let B=R[D],X=y(B,F),ie=v%E,oe=ie%X.boundary,xe=ie+oe;v+=oe,xe!==0&&E-xe<X.storage&&(v+=E-xe),D===0&&(O=v),v+=X.storage}let L=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new L((v-O)/Float32Array.BYTES_PER_ELEMENT),H.__offset=O}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:d}}var ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function lv(){return $n===null&&($n=new Is(ov,16,16,Hi,Bn),$n.name="DFG_LUT",$n.minFilter=Zt,$n.magFilter=Zt,$n.wrapS=Mn,$n.wrapT=Mn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Tl=class{constructor(e={}){let{canvas:t=vh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=ln}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=h,m=new Set([Wo,Go,Vo]),d=new Set([ln,On,is,fr,zo,Ho]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,H=null,R=null,F=null,O=null;this._outputColorSpace=bt;let L=0,D=0,N=null,B=-1,X=null,ie=new gt,oe=new gt,xe=null,q=new Ge(0),ue=0,Me=t.width,Pe=t.height,ye=1,ce=null,we=null,me=new gt(0,0,Me,Pe),Oe=new gt(0,0,Me,Pe),Xe=!1,te=new Ii,le=new xo,fe=!1,Ie=!1,ve=new nt,qe=new G,Te=new gt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function be(){return N===null?ye:1}let V=n;function lt(T,W){return t.getContext(T,W)}let ze,ut,ge,Pt,We,Ke,I,w,Z,U,k,Q,ee,j,$,ae,_e,z,re,he,Se,Re,Le;try{let T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){let W="webgl2";if(V=lt(W,T),V===null)throw lt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je("WebGLRenderer: "+T.message),T}function Je(){ze=new v1(V),ze.init(),Se=new tv(V,ze),ut=new l1(V,ze,e,Se),ge=new $y(V,ze),ut.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),R=V.createFramebuffer(),F=V.createFramebuffer(),O=V.createFramebuffer(),Pt=new S1(V),We=new ky,Ke=new ev(V,ze,ge,We,ut,Se,Pt),I=new y1(A),w=new M0(V),Re=new a1(V,w),Z=new _1(V,w,Pt,Re),U=new A1(V,Z,w,Re,Pt),z=new b1(V,ut,Ke),$=new c1(We),k=new By(A,I,ze,ut,Re,$),Q=new sv(A,We),ee=new Hy,j=new Zy(ze),_e=new s1(A,I,ge,U,g,l),ae=new Qy(A,U,ut),Le=new av(V,Pt,ut,ge),re=new o1(V,ze,Pt),he=new M1(V,ze,Pt),Pt.programs=k.programs,A.capabilities=ut,A.extensions=ze,A.properties=We,A.renderLists=ee,A.shadowMap=ae,A.state=ge,A.info=Pt}y!==ln&&(C=new T1(y,t.width,t.height,o,r,s));let pe=new Mu(A,V);this.xr=pe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(T){T===void 0||T===ye||(ye=T,this.setSize(Me,Pe,!1))},this.getSize=function(T){return T.set(Me,Pe)},this.setSize=function(T,W,ne=!0){if(pe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Pe=W,t.width=Math.floor(T*ye),t.height=Math.floor(W*ye),ne===!0&&(t.style.width=T+"px",t.style.height=W+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(Me*ye,Pe*ye).floor()},this.setDrawingBufferSize=function(T,W,ne){Me=T,Pe=W,ye=ne,t.width=Math.floor(T*ne),t.height=Math.floor(W*ne),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(y===ln){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,W,ne,Y){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,W,ne,Y),ge.viewport(ie.copy(me).multiplyScalar(be()).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,W,ne,Y){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,W,ne,Y),ge.scissor(oe.copy(Oe).multiplyScalar(be()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){ge.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){we=T},this.getClearColor=function(T){return T.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,ne=!0){let Y=0;if(T){let K=!1;if(N!==null){let Ee=N.texture.format;K=m.has(Ee)}if(K){let Ee=N.texture.type,Be=d.has(Ee),Ce=_e.getClearColor(),Fe=_e.getClearAlpha(),Ye=Ce.r,Qe=Ce.g,ht=Ce.b;Be?(_[0]=Ye,_[1]=Qe,_[2]=ht,_[3]=Fe,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Ye,b[1]=Qe,b[2]=ht,b[3]=Fe,V.clearBufferiv(V.COLOR,0,b))}else Y|=V.COLOR_BUFFER_BIT}W&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",De,!1),C!==null&&C.dispose(),_e.dispose(),ee.dispose(),j.dispose(),Ke.dispose(),We.dispose(),I.dispose(),U.dispose(),Z.dispose(),Re.dispose(),Le.dispose(),k.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ff),pe.removeEventListener("sessionend",Of),qi.stop()};function rt(T){T.preventDefault(),iu("WebGLRenderer: Context Lost."),P=!0}function Ve(){iu("WebGLRenderer: Context Restored."),P=!1;let T=Pt.autoReset,W=ae.enabled,ne=ae.autoUpdate,Y=ae.needsUpdate,K=ae.type;Je(),Pt.autoReset=T,ae.enabled=W,ae.autoUpdate=ne,ae.needsUpdate=Y,ae.type=K}function De(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function st(T){let W=T.target;W.removeEventListener("dispose",st),Ft(W)}function Ft(T){En(T),We.remove(T)}function En(T){let W=We.get(T).programs;W!==void 0&&(W.forEach(function(ne){k.releaseProgram(ne)}),(T.isShaderMaterial||T.isNodeMaterial)&&k.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,ne,Y,K,Ee){W===null&&(W=J);let Be=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ce=Wp(T,W,ne,Y,K);ge.setMaterial(Y,Be);let Fe=ne.index,Ye=1;if(Y.wireframe===!0){if(Fe=Z.getWireframeAttribute(ne),Fe===void 0)return;Ye=2}let Qe=ne.drawRange,ht=ne.attributes.position,He=Qe.start*Ye,ft=(Qe.start+Qe.count)*Ye;Ee!==null&&(He=Math.max(He,Ee.start*Ye),ft=Math.min(ft,(Ee.start+Ee.count)*Ye)),Fe!==null?(He=Math.max(He,0),ft=Math.min(ft,Fe.count)):ht!=null&&(He=Math.max(He,0),ft=Math.min(ft,ht.count));let Nt=ft-He;if(Nt<0||Nt===1/0)return;Re.setup(K,Y,Ce,ne,Fe);let Tt,wt=re;if(Fe!==null&&(Tt=w.get(Fe),wt=he,wt.setIndex(Tt)),K.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*be()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(K.isLine){let jt=Y.linewidth;jt===void 0&&(jt=1),ge.setLineWidth(jt*be()),K.isLineSegments?wt.setMode(V.LINES):K.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else K.isPoints?wt.setMode(V.POINTS):K.isSprite&&wt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))wt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let jt=K._multiDrawStarts,ke=K._multiDrawCounts,nn=K._multiDrawCount,xt=Fe?w.get(Fe).bytesPerElement:1,Zi=We.get(Y).currentProgram.getUniforms();for(let Kt=0;Kt<nn;Kt++)Zi.setValue(V,"_gl_DrawID",Kt),wt.render(jt[Kt]/xt,ke[Kt])}else if(K.isInstancedMesh)wt.renderInstances(He,Nt,K.count);else if(ne.isInstancedBufferGeometry){let jt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ke=Math.min(ne.instanceCount,jt);wt.renderInstances(He,Nt,ke)}else wt.render(He,Nt)};function Uf(T,W,ne,Y){H!==null&&T.isNodeMaterial&&H.setObject(Y,T),fe===!0&&$.setState(T,ne,!1),T.transparent===!0&&T.side===vt&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,fs(T,W,Y),T.side=ki,T.needsUpdate=!0,fs(T,W,Y),T.side=vt):fs(T,W,Y)}this.compile=function(T,W,ne=null){ne===null&&(ne=T),H!==null&&H.renderStart(T,W,ne),M=j.get(ne),M.init(W),S.push(M),ne.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),T!==ne&&T.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),Ie=this.localClippingEnabled,fe=$.init(this.clippingPlanes,Ie),fe===!0&&$.setGlobalState(this.clippingPlanes,W),H!==null&&ae.render(M.state.shadowsArray,ne,W);let Y=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Be=0;Be<Ee.length;Be++){let Ce=Ee[Be];Uf(Ce,ne,W,K),Y.add(Ce)}else Uf(Ee,ne,W,K),Y.add(Ee)}),M=S.pop(),H!==null&&H.renderEnd(),Y},this.compileAsync=function(T,W,ne=null){let Y=this.compile(T,W,ne);return new Promise(K=>{function Ee(){if(Y.forEach(function(Be){let Fe=We.get(Be).currentProgram;(Fe===void 0||Fe.isReady())&&Y.delete(Be)}),Y.size===0){K(T);return}setTimeout(Ee,10)}ze.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Gl=null;function Vp(T){Gl&&Gl(T)}function Ff(){qi.stop()}function Of(){qi.start()}let qi=new ep;qi.setAnimationLoop(Vp),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){Gl=T,pe.setAnimationLoop(T),T===null?qi.stop():qi.start()},pe.addEventListener("sessionstart",Ff),pe.addEventListener("sessionend",Of),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;H!==null&&H.renderStart(T,W);let ne=pe.enabled===!0&&pe.isPresenting===!0,Y=C!==null&&(N===null||ne)&&C.begin(A,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,W,N),M=j.get(T,S.length),M.init(W),M.state.textureUnits=Ke.getTextureUnits(),S.push(M),ve.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?le.setFromArrayCamera(W):te.setFromProjectionMatrix(ve,Sn,W.reversedDepth),Ie=this.localClippingEnabled,fe=$.init(this.clippingPlanes,Ie),E=ee.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Be=A.xr.getDepthSensingMesh();Be!==null&&Wl(Be,W,-1/0,A.sortObjects)}Wl(T,W,0,A.sortObjects),E.finish(),H!==null&&H.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(ce,we),se=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,se&&_e.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),fe===!0&&$.beginShadows();let K=M.state.shadowsArray;if(ae.render(K,T,W),fe===!0&&$.endShadows(),(Y&&C.hasRenderPass())===!1){let Be=E.opaque,Ce=E.transmissive;if(M.setupLights(),W.isArrayCamera){let Fe=W.cameras;if(Ce.length>0)for(let Ye=0,Qe=Fe.length;Ye<Qe;Ye++){let ht=Fe[Ye];kf(Be,Ce,T,ht)}se&&_e.render(T);for(let Ye=0,Qe=Fe.length;Ye<Qe;Ye++){let ht=Fe[Ye];Bf(E,T,ht,ht.viewport)}}else Ce.length>0&&kf(Be,Ce,T,W),se&&_e.render(T),Bf(E,T,W)}N!==null&&D===0&&(Ke.updateMultisampleRenderTarget(N),Ke.updateRenderTargetMipmap(N)),Y&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,W),Re.resetDefaultState(),B=-1,X=null,S.pop(),S.length>0?(M=S[S.length-1],Ke.setTextureUnits(M.state.textureUnits),fe===!0&&$.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,H!==null&&H.renderEnd()};function Wl(T,W,ne,Y){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)ne=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Be=W.isArrayCamera?le:te;if(!T.frustumCulled||T.intersectsFrustum(Be)){Y&&Te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ve);let Ce=U.update(T),Fe=T.material;Fe.visible&&E.push(T,Ce,Fe,ne,Te.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){let Be=W.isArrayCamera?le:te;if(!T.frustumCulled||T.intersectsFrustum(Be)){let Ce=U.update(T),Fe=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Te.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Te.copy(Ce.boundingSphere.center)),Te.applyMatrix4(T.matrixWorld).applyMatrix4(ve)),Array.isArray(Fe)){let Ye=Ce.groups;for(let Qe=0,ht=Ye.length;Qe<ht;Qe++){let He=Ye[Qe],ft=Fe[He.materialIndex];ft&&ft.visible&&E.push(T,Ce,ft,ne,Te.z,He,W)}}else Fe.visible&&E.push(T,Ce,Fe,ne,Te.z,null,W)}}}let Ee=T.children;for(let Be=0,Ce=Ee.length;Be<Ce;Be++)Wl(Ee[Be],W,ne,Y)}function Bf(T,W,ne,Y){let{opaque:K,transmissive:Ee,transparent:Be}=T;M.setupLightsView(ne),fe===!0&&$.setGlobalState(A.clippingPlanes,ne),Y&&ge.viewport(ie.copy(Y)),K.length>0&&Ea(K,W,ne),Ee.length>0&&Ea(Ee,W,ne),Be.length>0&&Ea(Be,W,ne),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function kf(T,W,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let He=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new mn(1,1,{generateMipmaps:!0,type:He?Bn:ln,minFilter:vi,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let Ee=M.state.transmissionRenderTarget[Y.id],Be=Y.viewport||ie;Ee.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);let Ce=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Ye=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(q),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),se&&_e.render(ne);let Qe=A.toneMapping;A.toneMapping=Jn;let ht=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),fe===!0&&$.setGlobalState(A.clippingPlanes,Y),Ea(T,ne,Y),Ke.updateMultisampleRenderTarget(Ee),Ke.updateRenderTargetMipmap(Ee),ze.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ft=0,Nt=W.length;ft<Nt;ft++){let Tt=W[ft],{object:wt,geometry:jt,material:ke,group:nn}=Tt;if(ke.side===vt&&wt.layers.test(Y.layers)){let xt=ke.side;ke.side=sn,ke.needsUpdate=!0,zf(wt,ne,Y,jt,ke,nn),ke.side=xt,ke.needsUpdate=!0,He=!0}}He===!0&&(Ke.updateMultisampleRenderTarget(Ee),Ke.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Ce,Fe,Ye),A.setClearColor(q,ue),ht!==void 0&&(Y.viewport=ht),A.toneMapping=Qe}function Ea(T,W,ne){let Y=W.isScene===!0?W.overrideMaterial:null;for(let K=0,Ee=T.length;K<Ee;K++){let Be=T[K],{object:Ce,geometry:Fe,group:Ye}=Be,Qe=Be.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),Ce.layers.test(ne.layers)&&zf(Ce,W,ne,Fe,Qe,Ye)}}function zf(T,W,ne,Y,K,Ee){H!==null&&K.isNodeMaterial&&H.setObject(T,K),T.onBeforeRender(A,W,ne,Y,K,Ee),T.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,W,ne,Y,T,Ee),K.transparent===!0&&K.side===vt&&K.forceSinglePass===!1?(K.side=sn,K.needsUpdate=!0,A.renderBufferDirect(ne,W,Y,K,T,Ee),K.side=ki,K.needsUpdate=!0,A.renderBufferDirect(ne,W,Y,K,T,Ee),K.side=vt):A.renderBufferDirect(ne,W,Y,K,T,Ee),T.onAfterRender(A,W,ne,Y,K,Ee)}function Hf(T){let W=0;for(let ne of T)ne.texture!==null&&W++;return W}function fs(T,W,ne){W.isScene!==!0&&(W=J);let Y=We.get(T),K=M.state.lights,Ee=M.state.shadowsArray,Be=K.state.version,Ce=k.getParameters(T,K.state,Ee,W,ne,M.state.lightProbeGridArray),Fe=k.getProgramCacheKey(Ce),Ye=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,Y.fog=W.fog;let Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=I.get(T.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",st),Ye=new Map,Y.programs=Ye,Y.programVariants=new Map);let ht=Ye.get(Fe);if(ht!==void 0){if(Y.currentProgram===ht&&Y.lightsStateVersion===Be)return Gf(T,Ce),ht}else Ce.uniforms=k.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,ne,Ce),T.onBeforeCompile(Ce,A),ht=k.acquireProgram(Ce,Fe),Ye.set(Fe,ht),Y.uniforms=Ce.uniforms;let He=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=$.uniform),Gf(T,Ce),Y.needsLights=qp(T),Y.lightsStateVersion=Be,Y.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.sunLights.value=K.state.sun,He.sunLightShadows.value=K.state.sunShadow,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.sunShadowMatrix.value=K.state.sunShadowMatrix,He.sunShadowCascade.value=K.state.sunShadowCascade,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=Hf(M.state.lightProbeGridArray),Y.currentProgram=ht,Y.uniformsList=null,ht}function Gp(T,W,ne,Y,K){let Ee=We.get(T),Be=Ee.currentProgram.id+","+Y+","+K,Ce=Ee.programVariants.get(Be);return Ce===void 0?(Ce=fs(T,W,ne),Ee.programVariants.set(Be,Ce)):(Ee.currentProgram=Ce,Ee.uniformsList=null,Ee.outputColorSpace=Y,Ee.toneMapping=K),Ce}function Vf(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=rs.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Gf(T,W){let ne=We.get(T);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function Wp(T,W,ne,Y,K){W.isScene!==!0&&(W=J),Ke.resetTextureUnits();let Ee=W.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?W.environment:null,Ce=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ct.workingColorSpace,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ye=I.get(Y.envMap||Be,Fe),Qe=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ht=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),He=!!ne.morphAttributes.position,ft=!!ne.morphAttributes.normal,Nt=!!ne.morphAttributes.color,Tt=Jn;Y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Tt=A.toneMapping);let wt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,jt=wt!==void 0?wt.length:0,ke=We.get(Y),nn=M.state.lights;if(fe===!0&&(Ie===!0||T!==X)){let It=T===X&&Y.id===B;$.setState(Y,T,It)}let xt=!1,Zi=!1;Y.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==nn.state.version||K.isBatchedMesh&&ke.batching===!1||!K.isBatchedMesh&&ke.batching===!0||K.isBatchedMesh&&ke.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&ke.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&ke.instancing===!1||!K.isInstancedMesh&&ke.instancing===!0||K.isSkinnedMesh&&ke.skinning===!1||!K.isSkinnedMesh&&ke.skinning===!0||K.isInstancedMesh&&ke.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ke.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ke.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ke.instancingMorph===!1&&K.morphTexture!==null||ke.envMap!==Ye||Y.fog===!0&&ke.fog!==Ee||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==$.numPlanes||ke.numIntersection!==$.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==ht||ke.morphTargets!==He||ke.morphNormals!==ft||ke.morphColors!==Nt||ke.morphTargetsCount!==jt||ke.numLightProbeGrids!==Hf(M.state.lightProbeGridArray)?xt=!0:(ke.outputColorSpace!==Ce||ke.toneMapping!==Tt)&&(Zi=!0):(xt=!0,ke.__version=Y.version);let Kt=ke.currentProgram;(xt===!0||Zi===!0)&&(Kt=Zi===!0?Gp(Y,W,K,Ce,Tt):fs(Y,W,K),H&&Y.isNodeMaterial&&H.onUpdateProgram(Y,Kt,ke));let Ca=!1,bi=!1,Yi=!1,mt=Kt.getUniforms(),Gt=ke.uniforms;if(ge.useProgram(Kt.program)&&(Ca=!0,bi=!0,Yi=!0),Y.id!==B&&(B=Y.id,bi=!0),Ca||X!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(V,"projectionMatrix",T.projectionMatrix),mt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Bt=mt.map.cameraPosition;Bt!==void 0&&Bt.setValue(V,qe.setFromMatrixPosition(T.matrixWorld)),ut.logarithmicDepthBuffer&&mt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&mt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),X!==T&&(X=T,bi=!0,Yi=!0)}if(ke.needsLights&&(nn.state.sunShadowMap.length>0&&mt.setValue(V,"sunShadowMap",nn.state.sunShadowMap,Ke),nn.state.directionalShadowMap.length>0&&mt.setValue(V,"directionalShadowMap",nn.state.directionalShadowMap,Ke),nn.state.spotShadowMap.length>0&&mt.setValue(V,"spotShadowMap",nn.state.spotShadowMap,Ke),nn.state.pointShadowMap.length>0&&mt.setValue(V,"pointShadowMap",nn.state.pointShadowMap,Ke)),K.isSkinnedMesh){mt.setOptional(V,K,"bindMatrix"),mt.setOptional(V,K,"bindMatrixInverse");let It=K.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(V,"boneTexture",It.boneTexture,Ke))}K.isBatchedMesh&&(mt.setOptional(V,K,"batchingTexture"),mt.setValue(V,"batchingTexture",K._matricesTexture,Ke),mt.setOptional(V,K,"batchingIdTexture"),mt.setValue(V,"batchingIdTexture",K._indirectTexture,Ke),mt.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&mt.setValue(V,"batchingColorTexture",K._colorsTexture,Ke));let Cn=ne.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&z.update(K,ne,Kt),(bi||ke.receiveShadow!==K.receiveShadow)&&(ke.receiveShadow=K.receiveShadow,mt.setValue(V,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&W.environment!==null&&(Gt.envMapIntensity.value=W.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=lv()),bi){if(mt.setValue(V,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&Xp(Gt,Yi),Ee&&Y.fog===!0&&Q.refreshFogUniforms(Gt,Ee),Q.refreshMaterialUniforms(Gt,Y,ye,Pe,M.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.numLightProbeGrids>0){let It=v,Bt=0;for(let Vn of M.state.lightProbeGridArray)Vn.texture!==null&&(It.textures[Bt]=Vn.texture,It.min[Bt]=Vn.boundingBox.min,It.max[Bt]=Vn.boundingBox.max,It.resolution[Bt]=Vn.resolution,It.intensity[Bt]=Vn.intensity,Bt++);for(let Vn in It)It[Vn].length=Bt;Gt.probesSH.value=It.textures,Gt.probesMin.value=It.min,Gt.probesMax.value=It.max,Gt.probesResolution.value=It.resolution,Gt.probesIntensity.value=It.intensity}rs.upload(V,Vf(ke),Gt,Ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(rs.upload(V,Vf(ke),Gt,Ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&mt.setValue(V,"center",K.center),mt.setValue(V,"modelViewMatrix",K.modelViewMatrix),mt.setValue(V,"normalMatrix",K.normalMatrix),mt.setValue(V,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let It=Y.uniformsGroups;for(let Bt=0,Vn=It.length;Bt<Vn;Bt++){let Xf=It[Bt];Le.update(Xf,Kt),Le.bind(Xf,Kt)}}return Kt}function Xp(T,W){T.ambientLightColor.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function qp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,W,ne){let Y=We.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),We.get(T.texture).__webglTexture=W,We.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let ne=We.get(T);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,ne=0){N=T,L=W,D=ne;let Y=null,K=!1,Ee=!1;if(T){let Ce=We.get(T);if(Ce.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(V.FRAMEBUFFER,Ce.__webglFramebuffer),ie.copy(T.viewport),oe.copy(T.scissor),xe=T.scissorTest,ge.viewport(ie),ge.scissor(oe),ge.setScissorTest(xe),B=-1;return}else if(Ce.__webglFramebuffer===void 0)Ke.setupRenderTarget(T);else if(Ce.__hasExternalTextures)Ke.rebindTextures(T,We.get(T.texture).__webglTexture,We.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qe=T.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(T)}}let Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ee=!0);let Ye=We.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?Y=Ye[W][ne]:Y=Ye[W],K=!0):T.samples>0&&Ke.useMultisampledRTT(T)===!1?Y=We.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?Y=Ye[ne]:Y=Ye,ie.copy(T.viewport),oe.copy(T.scissor),xe=T.scissorTest}else ie.copy(me).multiplyScalar(ye).round(),oe.copy(Oe).multiplyScalar(ye).round(),xe=Xe;if(ne!==0&&(Y=R),ge.bindFramebuffer(V.FRAMEBUFFER,Y)&&ge.drawBuffers(T,Y),ge.viewport(ie),ge.scissor(oe),ge.setScissorTest(xe),K){let Ce=We.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ce.__webglTexture,ne)}else if(Ee){let Ce=W;for(let Fe=0;Fe<T.textures.length;Fe++){let Ye=We.get(T.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,ne,Ce)}}else if(T!==null&&ne!==0){let Ce=We.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,ne)}B=-1};function Wf(T){let W=We.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=ut.textureFormatReadable(T.format),W.__typeReadable=ut.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,ne,Y,K,Ee,Be,Ce=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ye=ge.getBoundFramebuffer(V.READ_FRAMEBUFFER);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Fe);try{let Qe=T.textures[Ce],ht=Qe.format,He=Qe.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let ft=Wf(Qe);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-Y&&ne>=0&&ne<=T.height-K&&V.readPixels(W,ne,Y,K,Se.convert(ht),Se.convert(He),Ee)}finally{ge.bindFramebuffer(V.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,W,ne,Y,K,Ee,Be,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=We.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Fe=Fe[Be]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(W>=0&&W<=T.width-Y&&ne>=0&&ne<=T.height-K){let Ye=ge.getBoundFramebuffer(V.READ_FRAMEBUFFER);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Fe);let Qe=T.textures[Ce],ht=Qe.format,He=Qe.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let ft=Wf(Qe);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Nt),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),V.readPixels(W,ne,Y,K,Se.convert(ht),Se.convert(He),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(V.READ_FRAMEBUFFER,Ye);let Tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Mh(V,Tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Nt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Nt),V.deleteSync(Tt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,ne=0){let Y=Math.pow(2,-ne),K=Math.floor(T.image.width*Y),Ee=Math.floor(T.image.height*Y),Be=W!==null?W.x:0,Ce=W!==null?W.y:0;Ke.setTexture2D(T,0),ge.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Be,Ce,K,Ee),ge.unbindTexture()},this.copyTextureToTexture=function(T,W,ne=null,Y=null,K=0,Ee=0){let Be,Ce,Fe,Ye,Qe,ht,He,ft,Nt,Tt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(ne!==null)Be=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Fe=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,Qe=ne.min.y,ht=ne.isBox3?ne.min.z:0;else{let mt=Math.pow(2,-K);Be=Math.floor(T.width*mt),Ce=Math.floor(T.height*mt),T.isDataArrayTexture?Fe=Tt.depth:T.isData3DTexture?Fe=Math.floor(Tt.depth*mt):Fe=1,Ye=0,Qe=0,ht=0}Y!==null?(He=Y.x,ft=Y.y,Nt=Y.z):(He=0,ft=0,Nt=0);let wt=Se.convert(W.format),jt=Se.convert(W.type),ke;W.isData3DTexture?(Ke.setTexture3D(W,0),ke=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ke.setTexture2DArray(W,0),ke=V.TEXTURE_2D_ARRAY):(Ke.setTexture2D(W,0),ke=V.TEXTURE_2D),ge.activeTexture(V.TEXTURE0),ge.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),ge.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ge.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let nn=ge.getParameter(V.UNPACK_ROW_LENGTH),xt=ge.getParameter(V.UNPACK_IMAGE_HEIGHT),Zi=ge.getParameter(V.UNPACK_SKIP_PIXELS),Kt=ge.getParameter(V.UNPACK_SKIP_ROWS),Ca=ge.getParameter(V.UNPACK_SKIP_IMAGES);ge.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),ge.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),ge.pixelStorei(V.UNPACK_SKIP_PIXELS,Ye),ge.pixelStorei(V.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);let bi=T.isDataArrayTexture||T.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let mt=We.get(T),Gt=We.get(W),Cn=We.get(mt.__renderTarget),It=We.get(Gt.__renderTarget);ge.bindFramebuffer(V.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Bt=0;Bt<Fe;Bt++)bi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(T).__webglTexture,K,ht+Bt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(W).__webglTexture,Ee,Nt+Bt)),V.blitFramebuffer(Ye,Qe,Ye+Be,Qe+Ce,He,ft,He+Be,ft+Ce,V.DEPTH_BUFFER_BIT,V.NEAREST);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||We.has(T)){let mt=We.get(T),Gt=We.get(W);ge.bindFramebuffer(V.READ_FRAMEBUFFER,F),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let Cn=0;Cn<Fe;Cn++)bi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.__webglTexture,K,ht+Cn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mt.__webglTexture,K),Yi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,Ee,Nt+Cn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gt.__webglTexture,Ee),K!==0?V.blitFramebuffer(Ye,Qe,Ye+Be,Qe+Ce,He,ft,He+Be,ft+Ce,V.COLOR_BUFFER_BIT,V.NEAREST):Yi?V.copyTexSubImage3D(ke,Ee,He,ft,Nt+Cn,Ye,Qe,Be,Ce):V.copyTexSubImage2D(ke,Ee,He,ft,Ye,Qe,Be,Ce);ge.bindFramebuffer(V.READ_FRAMEBUFFER,null),ge.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Yi?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(ke,Ee,He,ft,Nt,Be,Ce,Fe,wt,jt,Tt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,Ee,He,ft,Nt,Tt.width,Tt.height,Fe,wt,Tt.data):V.texSubImage3D(ke,Ee,He,ft,Nt,Be,Ce,Fe,wt,jt,Tt):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ee,He,ft,Be,Ce,wt,jt,Tt.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ee,He,ft,Tt.width,Tt.height,wt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,Ee,He,ft,Be,Ce,wt,jt,Tt);ge.pixelStorei(V.UNPACK_ROW_LENGTH,nn),ge.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xt),ge.pixelStorei(V.UNPACK_SKIP_PIXELS,Zi),ge.pixelStorei(V.UNPACK_SKIP_ROWS,Kt),ge.pixelStorei(V.UNPACK_SKIP_IMAGES,Ca),Ee===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(ke),ge.unbindTexture()},this.initRenderTarget=function(T){We.get(T).__webglFramebuffer===void 0&&Ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ke.setTextureCube(T,0):T.isData3DTexture?Ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ke.setTexture2DArray(T,0):Ke.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){L=0,D=0,N=null,ge.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var fp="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";var cv=Uint8Array.from(atob(fp),i=>i.charCodeAt(0)),hr=new Int8Array(await new Response(new Blob([cv]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),xa=()=>({width:0,beauty:0,age:0,cut:"none",hairLength:50,bangs:35,volume:55,line:0,dye:"#392b29",target:85}),zn=(i,e,t)=>pt.smoothstep(i,e,t),Hn=i=>Math.exp(-i*i),dp=[],hp=[],bu=[],Rl=0;for(let i=0;i<hr.length/3;i++){let[e,t,n]=hr.subarray(3*i,3*i+3);n>hr[3*Rl+2]&&(Rl=i),!(e<0||n<10)&&(e>36&&Math.abs(t+73)<6&&dp.push(i),e>45&&Math.abs(t+19)<6&&hp.push(i),e>10&&t>-83&&t<38&&n>45&&bu.push(i))}function pp(i,e,t){let n=i.geo.attributes.position.array;function r(u,f){let p=i.rev[u]*3,h=i.rev[f]*3;return Math.hypot(n[p]-n[h],n[p+1]-n[h+1],n[p+2]-n[h+2])}let s=u=>Math.max(...u.map(f=>r(f,e[f]))),a=100*s(dp)/Math.max(.001,s(hp)),o=bu.reduce((u,f)=>u+Math.abs(r(f,Rl)-r(e[f],Rl)),0)/bu.length,l=Math.max(0,100-o*5e3),c=Math.max(0,100-2*Math.abs(a-t));return{value:(.55*l+.45*c).toFixed(1),balance:Math.round(l),ratio:Math.round(a),match:Math.round(c)}}function mp(i,e){let t=JSON.stringify(e);if(i.lookKey===t||(i.lookKey=t,i.delta=null,i.tint=null,!e||!e.width&&!e.age&&!e.beauty&&e.cut==="none"))return;let n=i.delta=new Float32Array(hr.length),r=i.tint=new Float32Array(i.count*4),s=e.age/100,a=Math.max(0,s),o=e.beauty/100;for(let l=0;l<i.count;l++){let c=3*i.map[l],u=hr[c],f=Math.abs(u),p=hr[c+1]+290,h=hr[c+2]+40;if(!u&&p===290&&h===40)continue;let g=zn(f,12,49)*zn(h,36,78)*zn(p,178,207),y=g*Hn((p-249)/40),m=g*Hn((p-215)/33),d=e.width/100,_=Hn((f-38)/20)*Hn((p-267)/20)*zn(h,70,100),b=Hn((f-20+(p-245)*.36)/4)*Hn((p-244)/18)*zn(h,96,113),v=Hn((p-342)/13)*Hn(u/42)*zn(h,85,110),E=Hn((p-286)/5)*Hn((f-32)/16)*zn(h,80,106),M=a*(b*.85+E*.55+v*(.5+.5*Math.cos(.56*p+.002*u*u))*.65);if(n[c]=Math.sign(u)*(.01*d*(y+.4*m)-.007*o*m+.003*s*m),n[c+1]=(.004*o-.007*s)*y+.002*o*_,n[c+2]=.005*d*y+(.003*o-.004*s)*_-.002*M,r[4*l+3]=M*.33,e.cut==="none")continue;let x=e.cut==="part",S=e.cut==="fringe",C=e.cut==="crop",A=zn(h,28,110),P=zn(p,312,400),H=249+63*zn(h,-36,14)+A*(60-e.line-(S?14:0)+4*Math.cos(.1*u)+(x?.12*u:0)),R=zn(p,H-5,H+5);if(!R)continue;let F=Math.sin(.29*u+.085*(p+h)+(x?.13*p:0)),O=x?Hn((u+26+.24*(p-370))/7)*P:0,L=(.001+e.volume*36e-6*(C?.35:1)*(.35+.65*P))*(1-.5*O+.09*F),D=R*L;n[c]+=D*(u/88+(x?.65*P:0)),n[c+1]+=D*((p-308)/100-(S?1.15*A:0)),n[c+2]+=D*((h-26)/99-(e.cut==="back"?.72*P:0)),r[4*l]=R,r[4*l+1]=1+.22*F-.32*O+.13*Math.sin(.47*u-.12*h)}}function gp(i,e,t){if(!i.tint)return null;let n=i.tint,r=new Ge(e.dye),s=new Float32Array(i.stride);for(let a=0;a<i.count;a++){let o=4*a,l=n[o],c=(1-l)*(1-n[o+3]),u=l*n[o+1];s[3*a]=t.r*c+r.r*u,s[3*a+1]=t.g*c+r.g*u,s[3*a+2]=t.b*c+r.b*u}return new Et(s,3)}var Au={expressions:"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",skin:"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",mirror:"eNrtXHeQVWWWP9+993UkdZMkiAQRRDFgAEzIMsoIiIqDICzs6KKiouIY11jiKAw6q2NA1xEMQxBGbEUHQXpERdHRFRXEErRVgoBAt910ot8NZ3/nfPc1lmvtf7tulV+feve9L58cvktR3dGQAwcOHDhw4MCBAwcOHDhw4MCBAwcOHDhw4MCBAwcOHDhw4MCBAwcOHDhw4MCBAwcOHDhw4ODnhR4fOx44cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHDhw4cODAgQMHPzfUuP+///89LDS7iLkr72dp7aVD+HuuQk+HtGcfdUJPHXrapD37qS16sugpSnsSaokeMswBH6W7rqN87k0fY87x6ZxPaSAPQTtCy8N3qL3/289selrMzGfQj0dPJx9jwBrPpv8TfPbzgROH/jd8jqdh6H8z5dhwehtcPRU976Y9Q+l99JyFnlVpz9n0OnrGoqcs7bmQlqHnIvT8Je25hBai5yr0PJZK52R6gi8CFnm07398lkKiHgnvDvwlLH3tiX/ib7muEtp+6rlOR29WnkfgQ/ijTxZckd3bQWK58YTbogUNw7kxiyQPfEc6bqgdxiO2UjaUR7Kiiksw1sS5tbm5rVQbqtJ2S20dETsLcBbwS7aAp0wAnCKW8QLlj+iCYDnAY5VXy2QP8KjiV4Gh3a9AZVnUrMe9KEMD8f0u2kfj+0N8Zzzp/yKOeQB42IS1AQ301qBdhLUtsE+NsVQOx+9q3hz3wYoi+kPs0aHoz8eqrdSFt2NdB8wKsKoYGDZyJc7czTfSLP43nNXAVs/zsCbmxUKFJ7QIN4qV10LFYPoA+pBBxJsLJpfzCYm1xClePT8bC71XegfR3SzUNcTCNzaRatBUelpp3ErbeQhPoLnQrid5PC3iKXSf2o2cJDLOciG+86mObzBzkhjt6caj1vRwIhI6HxjGwKYefBdsDV0H/GfzBDM0XmuMYm/Ax4THgw8L4qmgYm5cgnnneML1l2NPqTnHWxKLVHoa0blC0CD7vowzzsRpsrtg8EVyBFo+tVH+JOBAA7dXHdjPt5hZWLk2vkX1LaAvzF/jYebxRKiYZDLgZnkySzXhA3MMetfh6dN75pRkjXkpfidO+HnvU747XuJdx1eYRxKhRqSVAZVvwK5fx2n3gaIqeFFD99DtOGUAdhtDK9R+VmOnfBqtWsf8O3N/Ipp3GT9Ol/MjNFV1+Snl6aNoPUAn0Gl4ZrH/saB2Ld+pUroXa86GNlhvwjzT3Jk0QjOLUpnfhhm71VqFkhbo3a9W2oD5Id+np7yg+lyAX2eZVQkkr1aQUbsQz+PB1/vUSM9g3VT+CrMPou8wowdk9ThN0nlPs0hesH3WTEoWQCq/TRYasVIP53wKn/NcIvolO/c1C/hc+KMh/D5oslZcQCvJKPcEz9HY8UUuZWvNsqtPFZBZD/Tkq1VKz1EY24DfJRTovlmc9iKdgTmtaBkNRs87NIjfoksSoS8PFi1S3Q68t8MmZUXI3YzYZAl9RB8nclIBLaK/skSqbsCqGJw11BFak0/VPAYW0lo94U7TPdliWuPsWu6QNKGnGDhU8+JkimnkRclVWDWErE0ksHKRhNh7QE3q//6G3jv4HrrpB3Yj+ptPNfwMT6U54Pc0egj+4Hb0XsrWA92JHQ8F5xPuiF87YENB6qlWk/B2OJeDolbUn9enn0peqljswBlf4XMarPc67PY8Wbm86o2Mu6luyN4ZEl4In8Sf/R7xYgvV8iB+DPr3hPK5BKMb1R8EKvVtwPpEk6gmGtX+6/3Z0drEyjHiQ6H/m5Md3B2t1bqiLXSwCZwtIh/PRlC8kdrxe2k24FEQFGrEjvn4sIysB97Nl/P9AbSTXubRVKY6sCnpBR3bCm29Fv6zlo3yuFRtuZGPC2cGhkZG4i1f8mVsdCQ+pYjm+14aaUdH/wmuvg3vfj7kWuaNi1/whI48Gh2zWsc/sNd2rwv8zNfecXGs8cBG0wI6KSgl8Zz7uA3oEU++D65yCLQty4fjpNt8GZ0RNTTbXkbt8x5/WpRttta2eNbhzKNhCS1JpHwCZq7FyGmUaL5SCNrEuueBoy1UlmIvxXResCAswJxfqe1mlf9FysWLvTmK/1XeQ/E1oGhbnMtrYtXTrFp6lrvSXha/+r3isj05wdRgfKGf8NXRbL9QJVzPk6Il/rgoBB5NqsvLNV6IBzBpTM4HZeuUymPoVHpLaRusIwvUuzThrAuUBub10OEZkPPp4G4WKwWXANZVDN2phM8OkeXcqhxI9JxzguXhqOB8ep7Xhgnvwgqj2UAI7Mdz4E31bFZ3bFKFZxt4/AAeemCykfvRZsjhM55NI6EfhuZxZ80ZRphFPBGZD+sJl9GC9Feivkbi+5pYIsa5fnmaz5xJR9En0AqRfD+aBTW7GTr0FbN6rULwqIgOhlWIBRdQ3zTHmAnsr4fMHkQ2Z62jGJIMKKN881SvPbokKvNreWy02G8DfYx5pG+jVMTf8sM8jXpi1pNRH8/i1wT99ujD+BjvAM5NvC5u0EwkP80fR/r7khVxxJP8QM/IclUk/R2x93geTL+nW/la2hXd4B1LM1Q+4qHq+Wby+I/wdzeo7YYseIjW1lIrSKyBc9VyveZNnnrlRvWhonftVJ9nczbNtvKoG+KU5FODkXteG13hfQFBCSUZxfSteAz40Vq9RD083FLawy9DvmPh1fOpe5ChJZHs/pXpgHUZU0JVoLokrlKJz6PfAoeDo4T/JrmfjwoD9rlOxqKQrWc/HrnOJuVzLioLRbfCI5WZMcnz0IqJyTPG5rKHaW4SsuQjcuou9GXUStqTRHCx2EfNWbQatG/Bil7K2YzyZyGeO6Nh/ilKe8wPpHpzjBnB4u2X8jhawqNofeolJVNh7BLDwy/R+Ca+owjnz04kjl1nVoajg03cje6NA+qMuTv4POSUkl98jedEzRZfxlmFZC05g1x+MWiy2d9SMzaZyVcZsfcENJWC34xIUkhCk/j4jmlckmjYwMIvseYxXEbCgd8gHxDqRqoeFiKSjuBX6Gz2zR+AbUC9zFxuTGbzckSDi2kVet6IC+h1X3C/nB5hsem24KKsHknlvJM7pzqdh5h1MPYeQmtYapTn8NwMjy41ypn0HjRFNLicZWaEWuUhvoa2pLXGa/g+H1gu5QKy2b+HM4rpdrpXo6P1RqM1WtRxBfbpjfZnmDeRXmJbwXSCdxVtaEyjbj+cIE+bGfWnvhr7XlD//SLWbOZhGq0KQaWHDPhrtYHt6WrxOyuAwUDouZw0UL1vBhqXwdiR0CGZ36A+8DW+mi7ku+DjGiDXLdwDdK8Ahe2b76BW8XDEdtFGyd4k30iQNTWhfuaUvkDl2KgxvwaeuxKRXtrtYDnlLJEg4e3cRWvHKxUXL61s6/mHraI0EslfyU9WcLnIdOBvOrxXoe4RpJ4rqzz10t714EMlMKlMT5oA+WXomzRv8UhqrFr8Lk754aGG3afWf5TqRvvmak/GiqBZD0P2wpc6RIVd6lP9lCZDErUe4ktIKLkRUv0dAFzniGaiHkL0SLx07hfIiWpgP9ugeV1oLPKe6fwdP4zzikC7Rx1Ua8p0rnilXpgZ8uPgX8hz+VLqpfjkpRTnp/iNMHb3lYk8bzT/Cn80ReMHcvNmmlsD92LsX8c5bDYA44A68m58fNqJfUuQWctIBCvpqNnxTrR6Y36D1jQ5ii8zZ/MwvtH8SaMmdIG/gVcuMTWas4oUJDfZgtmHw+cdgt1LqbWuLQDeopES6+VXE/XmL6m74ujTeEQDQ3fw3Xh+lwR6IipUI9HqLN7Kn6H9PeKqh/VWV3vzGyRV6EmqT69QvnrwfPonxO1KnVOJPE1mrsT3G8C3SOu9DGQznUSGNYg2Ek1e4WLFYbKpZcml9mpc8eE72vNe8GUPOCIrDJOpw4j4ZqPcqMWnDd+TximPdoBvAY1KNaufsfz/O+Q+Xe53cI7RCrkFLCVf8+UsdK8KmH3PRnU2L/Ufc2gDMou20BKfcjona5/D9y5oGuIRdGs7DUWec67GTvHBq/mfMVIBr/UO6qWX+NeQuVB2NLRb7iV2ATvRvzbCW1oObzAc9n4oRpbx6fymntEfOdOm5GEaQB+rRuxMMR2vGWIrelZjk0SYUco18eTvsNz9yP5yT/C0WksAHathoa0IO/XV6PUhn6gc6QB6S+lL+Jdi4DWDpSJor5Z5KWqXEsjpNNByQGIV8NzCgSatWzxo6zy+QjmVxdp+yAQk68iCr43wuI18LPyAnNOA/K6A7uQzQO0rLFp1EzRhAi/G2nF6d5NHz5I8RcereR28/ysa32bzfMxZj50mpBVoOerLDFkbYcVBpGKzSV9zVNtfwT+cdaT+/rJ5lh0R29mPX73SeCRny0hXHc9Ff+vXDHX6mc6tNjZ/MeptmO+QvC06jKxfybLNwarYWn6uunjSPyvqqjcqtkeyk0hXrNGobdQf1KnNBZrLf+SvDHM3eyUkGeBe/JLKcrVv6xW5G5qMamWJPx4Z5JG09wf3f+BP8Hlob06e8S+KbL7E/IBvIyP8YmTjVnF619kGWU6x5oYbNesRji3zR0VVil9rHemPKu8TJfuY4O9hSXrrWKTRRHS7lu3dn/ydEawMpeY5Oegf5c7c4cd6s1QWDgvKw/OC/coL4ULXaJufD83cGPpqbZbzQscffckmhkPzD9Tig0n6NqPVPb039pCrWX63TCNjQIdFiUYm+J7g1fDXgfByaCRzV/hR8x3v6Eh27IloaOgFX3KPQjo9EonnU6uUwuWQ3mt+WWg0rg7UG9ePk0ew7gma610cC55zvWnxo97U+G31+VLvHJTmBt+q7axXWXpUFpwfXiIVI01uvqmdnFZ/EtcT6I7Vg0JkXh5qtrVYPwi0lapMJEN6gUdA/vamqFCrXKuTg7Q2PQW7vYn2RmRKm9jeKtXAR/nK6aMzG7N2HXN//DZ0XGZF1lYr9u9gxfvYzPps38zmbJ9Mz1BGFyOLv0C5V66nVXB3+sbP2UI1+F6X3sdUhW1R3e8JRbatgvrwdqpJo6ihx/F5k05JKc/A429SqVbqDMmmGthiUsM9EWfq0uzqsB/Zk/TdnrG52Yys7a3WnOGWzKys7N4FOHwUyvhm6sE565S/UwPRmXcwNjSo4Q+Uun8JNqp+dWk+o0JvIQvVaxtkMNYWP1I8D6fP03rrrrSeXKe5no1sskMLHS1ie0uXp16lkkp5l95JB9jpCD3vW10ncdvm/PmpVGfSzVrTiae3elOhfLF1Zah3HVNje89ts54WdBrygtXJNM9PM8nOOGsbHwLNPsdswOJx9Dqw2ZNcqBjP58nN2e2fm2U/yLyb3Iyc3dAteldVzblbsiVkqyPRwQuU+iI9pYkXpn4v1vuKa/gBmpZiai1Y6ifZY0Yq9dwbirXKr1qtbq3+d0Rc7YJfLVWP5B4nTO1U7obqgY8hOXss7Ok5nXGp8E9n3ILoNJ2sZsutTmV6M2kzB5spbE/fGUhOLtHWo2L17H3oUz6ChM8xqgroUFoL3oqYsA/t3cicKtM3Gt2Q+xp6kGYktsa0Ofo+zSU5vUcRWgaiNQ6VfC5OzAGGohV3mTeTB3TNbfTviOjMG1CvzUP7N9q7N41ndl293vhJ/9OoUR7UWw2h5KLmN2YMSgwkZt/LDPJq00hVgYq7t1cR+2Q5ad+vsN4DB3SIJ73fxl095EvQowswciFN07uYR5LJZn5iI5JI5vOkUO+w7OpbUcUvwVEXms9w/CnemvTV0wy9QbdWdMCX7NH3OXV6h5WhraJ3WD85jptvSBLPxLFnNHrt4xYpVQlyovfSOC1ZXL3y00Od3Rn5VAfMljqjr9aTmBNbT1+Byg0JIOjZotKyWeJA/92oc+rfrFzlprlJb+T6+lZTl0X2XmSvPq/gR5FjGo0dORvpRFafajlprjBLU4n51AdjZ3grY2srI7w58TRvWWwpfEhn3QTdEG34h+IxiRbxkRplT/JNeufUhf4SWW1t4JPNmkSizXytt/ant3rnwpMavYlcCiwmID4Y+gQUSISV6j7nuy71X+TeZE8/FHFS7ub28w0w3WvoVESvFuDRh80ZjUA1BVoXe3r3YchqUzH66tU+RfZ71aJ6Kk8lN20td6rQLKn0eyOrMtSZivkTyln5OGTMNr59hH3K+WJ6EnMuVp/l01y27zri9M1PqfL0eprIZTyGXuScJ5Xq5jv1DfmaWSEW+qsiq9MSJWPvxLg9vUQXaeZUhare1sExVlrOSg58nb4B+hoR8j59a7c/kiz5P6CLR8Y2rpQHn2dzUapvhnlUmMsjrkpjj0HlUQ1vO4A6Y7xfuCnoiwxrPnKGK6MDucmf/Sl6QyJvHuUNYGGaBYSpb2+H83bj3E7mWzCnk749eowuw8dq4gY9bRD0ZAHqFuHSVtW1nrFg90EwAHitCxp4UPh+MBDnh570r0PN2z9s4Yu2beSZkEebVP6b6U/qld5AnCulT6U+a/apGVBUp3X/VrZSGcdTJC/NtAhj3qZvqPqCz03NGtGgsSxGfbaIf5WZFW7AiVdH9/vjtJLNp1cxZ0r0lH8t+Ps+MrfjcML3Yb1WYFZmYzLuXzQ5+GVDHDkeOPhlw38BNICJeQ==",joints:[[[1857,.0276762954890728],[1858,.013156934641301632],[1859,.0405847504734993],[1860,.025514669716358185],[1861,.00465953117236495],[3371,.003118241438642144],[4151,.013315267860889435],[4152,.04956856369972229],[4156,.03621049225330353],[5507,.0389256626367569],[5508,.08006499707698822],[5618,.0035755904391407967],[5619,.03671111911535263],[7985,.0276762954890728],[7986,.013156934641301632],[7987,.0405847504734993],[7988,.025514669716358185],[7989,.00465953117236495],[9499,.003118241438642144],[10279,.013315267860889435],[10280,.04956856369972229],[10284,.03621049225330353],[11635,.0389256626367569],[11636,.08006499707698822],[11746,.0035755904391407967],[11747,.03671111911535263],[12358,.09389910846948624],[12417,.017192324623465538],[12418,.05141729488968849],[12423,.03752554580569267],[12449,.05380149558186531]],[[731,.007344434503465891],[732,.017546046525239944],[733,.016032053157687187],[734,.018273696303367615],[735,.006701301783323288],[736,.0068340785801410675],[737,.005878398660570383],[1843,.005339819006621838],[1847,.003810408292338252],[1912,.007697137072682381],[1915,.007175997365266085],[2297,.016163667663931847],[2298,.01792682521045208],[2299,.018347766250371933],[2300,.01746850088238716],[2506,.008087098598480225],[2510,.009095072746276855],[2511,.007751254830509424],[2512,.010348305106163025],[2513,.006829244550317526],[2514,.008954962715506554],[2515,.015175426378846169],[2516,.018736323341727257],[2517,.005871423985809088],[2519,.005794808734208345],[2615,.019157791510224342],[2616,.01517540030181408],[2668,.005075579043477774],[2670,.009970031678676605],[2671,.011541244573891163],[2681,.003586868289858103],[2682,.0050336518324911594],[2683,.00639229454100132],[3060,.005967487581074238],[3061,.007953844964504242],[3062,.007477170322090387],[3065,.006565561518073082],[3415,.0038516600616276264],[3417,.005931174848228693],[3418,.0055165779776871204],[3419,.007383603602647781],[3450,.005182549357414246],[3451,.0061472211964428425],[3552,.0036849568132311106],[3553,.007203001994639635],[3554,.01271014753729105],[3559,.01097344234585762],[4122,.011664888821542263],[4125,.006291541270911694],[4166,.011155850253999233],[4167,.01266203448176384],[4172,.004102177917957306],[4173,.006934397388249636],[6859,.007344434503465891],[6860,.017546046525239944],[6861,.016032053157687187],[6862,.018273696303367615],[6863,.006701301783323288],[6864,.0068340785801410675],[6865,.005878398660570383],[7971,.005339819006621838],[7975,.003810408292338252],[8040,.007697137072682381],[8043,.007175997365266085],[8425,.016163667663931847],[8426,.01792682521045208],[8427,.018347766250371933],[8428,.01746850088238716],[8634,.008087098598480225],[8638,.009095072746276855],[8639,.007751254830509424],[8640,.010348305106163025],[8641,.006829244550317526],[8642,.008954962715506554],[8643,.015175426378846169],[8644,.018736323341727257],[8645,.005871423985809088],[8647,.005794808734208345],[8743,.019157791510224342],[8744,.01517540030181408],[8796,.005075579043477774],[8798,.009970031678676605],[8799,.011541244573891163],[8809,.003586868289858103],[8810,.0050336518324911594],[8811,.00639229454100132],[9188,.005967487581074238],[9189,.007953844964504242],[9190,.007477170322090387],[9193,.006565561518073082],[9543,.0038516600616276264],[9545,.005931174848228693],[9546,.0055165779776871204],[9547,.007383603602647781],[9578,.005182549357414246],[9579,.0061472211964428425],[9680,.0036849568132311106],[9681,.007203001994639635],[9682,.01271014753729105],[9687,.01097344234585762],[10250,.011664888821542263],[10253,.006291541270911694],[10294,.011155850253999233],[10295,.01266203448176384],[10300,.004102177917957306],[10301,.006934397388249636],[12424,.01104763988405466]],[[17053,.5],[17080,.5]],[[17439,.5],[17466,.5]]]};var bn=17821,uv=G,fv=nt,xp=["\u9888\u90E8","\u5934\u90E8","\u5DE6\u773C","\u53F3\u773C","\u4E0B\u988C"],wu=[-1,0,1,1,1],dv=["Neck","Head","Eye_L","Eye_R","Jaw"],Pl=()=>[...Array(15).fill(0),100,0,0,0,0],va=()=>({offset:new Float32Array(bn*3),weights:new Map,pose:Pl(),keys:[],curve:"linear",bound:!1,physics:"off",frequency:4,damping:20,kick:12,gravity:9.8,bounce:45,height:65,impulses:[]});async function hv(i){let e=Uint8Array.from(atob(Au[i]),r=>r.charCodeAt(0)),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();if(i==="expressions")return new Int8Array(t);if(i==="skin")return new Uint8Array(t);let n=0;return Uint16Array.from(new Int16Array(t),r=>n+=r)}var[ya,_a,pv]=await Promise.all(["skin","mirror","expressions"].map(hv));function pr(i,e,t){let n=i.keys;if(!n.length)return i.pose.slice();let r=n.findIndex(l=>l.frame>=e);if(r<0)return n.at(-1).pose.slice();let s=n[r];if(!r||s.frame===e)return s.pose.slice();let a=n[r-1],o=(t[e]-t[a.frame])/(t[s.frame]-t[a.frame]);return i.curve==="step"&&(o=0),i.curve==="smooth"&&(o=o*o*(3-2*o)),a.pose.map((l,c)=>l+(s.pose[c]-l)*o)}function mv(i,e,t){let n=i.damping/100,r=2*Math.PI*i.frequency,s=r*Math.sqrt(1-n*n),a=0;for(let o of i.impulses){let l=e-t[o.frame];l>=0&&(a+=o.kick*.001*r/s*Math.exp(-n*r*l)*Math.sin(s*l))}return pt.clamp(a,-.025,.025)}function gv(i,e){let t=i.height*.001,n=Math.sqrt(2*t/i.gravity);if(e<n)return t-.5*i.gravity*e*e;e-=n;let r=i.gravity*n*i.bounce*.01;for(;r>.002;){if(n=2*r/i.gravity,e<n)return Math.max(0,r*e-.5*i.gravity*e*e);e-=n,r*=i.bounce*.01}return 0}function xv(i,e){let t=Au.joints.map(a=>{let o=new uv;for(let[l,c]of a){let u=e[l]*3;o.x+=c*i[u],o.y+=c*i[u+1],o.z+=c*i[u+2]}return o}),n=t[2].clone().sub(t[3]).normalize(),r=t[2].clone().lerp(t[3],.5).sub(t[1]);r.applyAxisAngle(n,-.71).normalize();let s=n.cross(r).normalize();return t.push(t[1].clone().addScaledVector(r,.045).addScaledVector(s,.017)),t}function Tu(i,e){let[t,n,r]=i.slice(e*3,e*3+3).map(pt.degToRad);return new Ut().setFromEuler(new Nn(t,n,r,"YXZ"))}var os=class{constructor(e,t,n,r,s){if(this.geo=t,this.pts=r,this.photo=s,this.frames=s?t.attributes.position.array.slice():n,this.count=t.attributes.position.count,this.map=Uint16Array.from({length:bn},(a,o)=>o),this.rev=new Uint16Array(bn),this.map.length!==this.count)throw Error("\u6A21\u578B\u62D3\u6251\u4E0E\u7ED1\u5B9A\u4E0D\u4E00\u81F4");this.map.forEach((a,o)=>this.rev[a]=o),this.stride=this.count*3,this.floor=1/0;for(let a=1;a<this.stride;a+=3)this.floor=Math.min(this.floor,this.frames[a]);this.scratch=new Float32Array(this.stride),this.rest=new Float32Array(this.stride),this.baseWeights=new Float32Array(bn*5);for(let a=0;a<bn;a++){let o=ya[a]/255,l=ya[bn+a]/255,c=ya[bn*2+a]/255,u=Math.max(0,1-o-l-c),f=Math.min(u,ya[3*bn+a]/255);this.baseWeights.set([o,u-f,l,c,f],a*5)}}adjacent(){if(this.neighbors)return this.neighbors;let e=Array.from({length:bn},()=>new Set),t=this.geo.index.array;for(let n=0;n<t.length;n+=3)for(let r=0;r<3;r++){let s=this.map[t[n+r]],a=this.map[t[n+(r+1)%3]];e[s].add(a),e[a].add(s)}return this.neighbors=e}weight(e,t,n){let r=e.weights.get(t);return r?r[n]:this.baseWeights[t*5+n]}brush(e,t,n,r,s,a,o,l){let c=this.geo.attributes.position.array,u=this.geo.attributes.normal.array,f=n==="smooth"?this.adjacent():null,p=new Map;for(let h=0;h<bn;h++){let g=this.rev[h]*3,y=((c[g]-t.x)**2+(c[g+1]-t.y)**2+(c[g+2]-t.z)**2)/(r*r);if(y>=1)continue;let m=(1-y)**2*s,d=(_,b)=>{if(p.get(_)?.fall>=m)return;let v=this.rev[_]*3,E=[0,0,0];for(let M=0;M<3;M++)if(n==="grab")E[M]=l[M]*m*(M===0?b:1);else if(f){let x=0;for(let S of f[_])x+=c[3*this.rev[S]+M]-c[v+M];E[M]=x*m/(f[_].size||1)}else E[M]=u[v+M]*m*(n==="dent"?-.002:.002);p.set(_,{fall:m,delta:E})};d(h,1),a&&d(_a[h],-1)}for(let[h,{delta:g,fall:y}]of p)if(n==="weight"){let m=Array.from({length:5},(_,b)=>this.weight(e,h,b)*(1-y));m[o]+=y;let d=m.reduce((_,b)=>_+b,0);e.weights.set(h,m.map(_=>_/d))}else for(let m=0;m<3;m++)e.offset[h*3+m]=pt.clamp(e.offset[h*3+m]+g[m],-.05,.05);return p.size}evaluate(e,t,n=this.scratch){let r=pr(e,t,this.pts),s=r[15]/100,a=this.photo?0:t*this.stride,o=this.frames,l=this.rest;mp(this,e.look);for(let y=0;y<this.count;y++){let m=3*this.map[y],d=y*3;for(let _=0;_<3;_++){let b=d+_,v=o[a+b];l[b]=(s===1?v:o[b]+s*(v-o[b]))+e.offset[m+_]+(this.delta?.[m+_]||0)}}for(let y=0;y<4;y++){let m=r[16+y]/5e5;if(m)for(let d=0;d<this.count;d++){let _=3*(y*bn+this.map[d]);for(let b=0;b<3;b++)l[d*3+b]+=m*pv[_+b]}}let c=xv(l,this.rev),u=c.map((y,m)=>{let d=new fv().makeRotationFromQuaternion(Tu(r,m));return d.setPosition(y.clone().sub(y.clone().applyMatrix4(d))),d});for(let y=1;y<5;y++)u[y].premultiply(u[wu[y]]);this.pivots=c,this.centers=c.map((y,m)=>y.clone().applyMatrix4(u[m]));let f=e.bound&&r.slice(0,15).some(y=>y!==0),p=this.pts[t],h=e.physics==="spring"?mv(e,p,this.pts):0,g=1/0;f||n.set(l);for(let y=0;y<this.count;y++){let m=y*3,d=this.map[y];if(f){let _=l[m],b=l[m+1],v=l[m+2],E=0,M=0,x=0;for(let S=0;S<5;S++){let C=this.weight(e,d,S);if(!C)continue;let A=u[S].elements;E+=C*(A[0]*_+A[4]*b+A[8]*v+A[12]),M+=C*(A[1]*_+A[5]*b+A[9]*v+A[13]),x+=C*(A[2]*_+A[6]*b+A[10]*v+A[14])}n[m]=E,n[m+1]=M,n[m+2]=x}h&&(n[m+2]+=h*ya[4*bn+d]/255),g=Math.min(g,n[m+1])}if(e.physics==="drop"){let y=this.floor-g+gv(e,p);for(let m=1;m<this.stride;m+=3)n[m]+=y;this.centers.forEach(m=>m.y+=y)}return n}skinned(e,t,n){this.evaluate(e,t);let r=this.pivots.map((u,f)=>{let p=new Xr;return p.name=dv[f],p.position.copy(u),f&&p.position.sub(this.pivots[wu[f]]),p});for(let u=1;u<5;u++)r[wu[u]].add(r[u]);let s=this.geo.clone();s.attributes.position.array.set(this.rest),s.computeVertexNormals(),s.computeBoundingSphere(),s.deleteAttribute("color");let a=[],o=[];for(let u of this.map){let f=[0,1,2,3,4].sort((h,g)=>this.weight(e,u,g)-this.weight(e,u,h)).slice(0,4),p=f.reduce((h,g)=>h+this.weight(e,u,g),0);for(let h of f)a.push(h),o.push(this.weight(e,u,h)/p)}s.setAttribute("skinIndex",new tr(a,4)),s.setAttribute("skinWeight",new et(o,4));let l=new Ps(s,n.clone());l.name="GNM",l.add(r[0]),l.updateMatrixWorld(!0),l.bind(new Ls(r));let c=pr(e,t,this.pts);if(r.forEach((u,f)=>u.quaternion.copy(Tu(c,f))),l.updateMatrixWorld(!0),e.keys.length){let u=[...this.pts,this.end],f=u.map((h,g)=>pr(e,Math.min(g,this.pts.length-1),this.pts)),p=r.map((h,g)=>new Kn(h.name+".quaternion",u,f.flatMap(y=>Tu(y,g).toArray()),e.curve==="step"?ui:Ri));l.animations=[new ar("Pose",this.end,p)]}return l}};var Ma=G,{PI:Vi,sin:Ht,cos:qt,abs:yv,pow:Sa}=Math;function ba([,i,e,t]){let n=e.clone().lerp(t,.5),r=e.clone().sub(t).normalize(),s=r.clone().cross(n.clone().sub(i)).normalize().applyAxisAngle(r,-.78);return new nt().makeBasis(r,s.clone().cross(r),s).setPosition(n)}var mr=["bob","wave","long","pony"];function vv(i,e){let t=[],n=[],r=[],s=[],a=new Ge(i.dye),{cut:o}=i,l=e?0:i.volume*.01,c=o==="crop",u=o==="fringe",f=o==="bob",p=o==="pony",h=o==="wave",g=mr.includes(o),y=772,m=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;function d(S,C,A,P,H=19){let R=new Yn(S.map(N=>new Ma(...N))),F=n.length/3,O=8,L,D=Array.from({length:O},()=>.76+.43*m());for(let N=0;N<=H;N++){let B=N/H,X=R.getPoint(B),ie=R.getTangent(B);if(!L){let q=new Ma(X.x,X.y-10,X.z+78).normalize();L=ie.clone().cross(q),L.lengthSq()<.01&&L.set(1,0,0)}L.addScaledVector(ie,-L.dot(ie)).normalize();let oe=L.clone().cross(ie),xe=Sa(Math.max(0,Ht(Vi*Sa(B,1.36))),.32)*(.99-.19*B)+.008;for(let q=0;q<O;q++){let ue=q*2*Vi/O,Me=X.clone().addScaledVector(L,xe*C*qt(ue)).addScaledVector(oe,xe*A*Ht(ue));t.push(qt(ue)*.5+.5,B),n.push(Me.x*.001,Me.y*.001,Me.z*.001);let Pe=P*D[q]*(.55+.62*Ht(Vi*B)+.38*Sa(Math.max(0,qt(11*B+1)),6));if(r.push(a.r*Pe,a.g*Pe,a.b*Pe),N){let ye=F+N*O+q,ce=F+N*O+(q+1)%O;s.push(ye-O,ce-O,ye,ce-O,ce,ye)}}}}let _=e?113:116+l*(c?5:21),b=o==="part"?-.33:.015,v=c?85:89+l*4;function E(S){let C=Math.max(0,qt(S));return 6+Sa(C,1.6)*(58-i.line)-(qt(S)<0?77*-qt(S):0)}let M=(S,C=0)=>[S.x*(v+C),5+S.y*(_-5+C),-78+S.z*(108+C)];for(let S=0;S<=24;S++)for(let C=0;C<=112;C++){let A=2*Vi*C/112,P=S/24,H=Math.acos((E(A)-5)/(_-5))*P,R=M(new Ma(Ht(A)*Ht(H),qt(H),qt(A)*Ht(H)),P>.93?-2:0);n.push(...R.map(O=>O*.001)),r.push(a.r*.6,a.g*.6,a.b*.6),t.push(C/112,P);let F=n.length/3-1;C&&S&&s.push(F-114,F-113,F,F-114,F,F-1)}for(let S of[-1,1]){for(let C=0;C<69;C++){let A=(C+m()*.6)/69,P=S*Vi*A,H=Math.max(0,qt(P)),R=Math.acos((E(P)-5)/(_-5)),F=.91-1.92*A,O=new Ma(b,qt(F),Ht(F)).normalize(),L=[];for(let D=0;D<=8;D++){let N=D/8,B=P+S*.12*Ht(N*Vi),X=R-N**5*(.035+.054*m()),ie=new Ma(Ht(B)*Ht(X),qt(X),qt(B)*Ht(X)),oe=O.clone().lerp(ie,N).normalize();if(o==="back"||c||p){let q=X*N;oe.set(Ht(B)*Ht(q),qt(q),qt(B)*Ht(q))}let xe=Ht(N*Vi)*(c?1.7:5+l*7)-1-6*N**9;L.push(M(oe,xe))}d(L,c?5:8,c?1.4:2.6,.75+.54*m(),16)}if(!e&&!c&&!p&&o!=="back")for(let C=0;C<24;C++){let A=(C+m())/24,P=b*80,H;if(u){let R=S*(A*73);H=[[R*.36,_-5,-60],[R*.6,_-14,-10],[R*.81,81,22-34*A*A],[R,44,36-41*A*A],[R+S*9,21-i.line+m()*17,30-34*A*A]]}else{let R=(g?64:55)+A*23-i.line;H=[[P,_-5,-49-A*28],[P+S*10,_-17,-14-A*18],[P+S*25,R+13,24-A*22],[S*(57+A*22),R-15,16-A*36],[S*(82+A*10),26-45*A,-6-A*39],[S*(87+A*7),g?-43-62*A:3,-21-A*55]]}d(H,C%5===0?2:7,2.7,.78+m()*.64,19)}if(g&&i.bangs>0&&!e)for(let C=0;C<22;C++){let A=(C+m())/22,P=S*68*A,H=52-i.bangs*.31+m()*9-i.line*.5,R=[[b*80,_-6,-39],[P*.53,_-20,-2],[P*.85,84,21-26*A*A],[P,56,34-34*A*A],[P+S*10,H-9*A,30-33*A*A]];d(R,1+i.bangs*.044,1.6,.78+m()*.54,15)}if(g&&!p){for(let C=0;C<39;C++){let A=C/38,P=A*1.66,H=qt(P),R=(f?138:h?273:306)+(i.hairLength-50)*(f?.59:1.35)+m()*30,F=S*(91+m()*18+l*8),O=22-206*A,L=h?11+m()*7:2,D=[[S*68,66,O*.65-20],[F*.91,12,O*.84-10],[F,-65,O],[F+S*L,-R*.5,O+9],[F-S*L,-R*.71,O+23],[F+S*L*.66,-R*.88,O+H*48],[F*(.87+m()*.15),-R+m()*8,O+H*61]];f&&(D.splice(3,3,[F,-R*.73,O+4]),D.at(-1)[0]*=.88),A>.61&&D.forEach((N,B)=>{B>1&&(N[0]*=(1-A)/.39,N[2]=-162-(A-.61)*79)}),C<11&&D.forEach((N,B)=>{B>2&&(N[2]+=(f?30:87)*Math.sin(1.93*(B-2)/(D.length-3))+L*Math.cos(B*2+C*.25),N[0]-=S*(1-C/11)*(f?13:29)*Ht((B-2)*.53))}),d(D,7+m()*5,3+m()*3,.59+m()*.75,24)}for(let C=0;C<20;C++){let A=C/20,P=24-A*32,H=(f?127:h?269:288)+(i.hairLength-50)*(f?.56:1.3)-m()*44;d([[S*62,74,-16],[S*(79+A*10),34,P-10],[S*(76+A*24),-44,P],[S*(73+A*39),-H*.56,P+42],[S*(57+A*35),-H*.79,P+88],[S*(52+A*52),-H,P+99]],1+m()*2.8,1.3,.92+m()*.58,18)}for(let C=0;C<8;C++){let A=66+m()*15;d([[b*80,_-7,-38],[S*52,91,15],[S*A,43,15],[S*(A+12),-17,9],[S*(A+5),-80-m()*50,20]],2+m()*3,2,.95+m()*.55)}}}if(p)for(let S=0;S<47;S++){let C=2*Vi*S/47,A=12+m()*25,P=qt(C)*A,H=Ht(C)*A;d([[0,63,-140],[P*.58,83+H*.42,-180],[P,65,-223+H],[P*1.24,0,-233+H],[P*1.12,-86,-214+H],[P*.65,-172-m()*61-(i.hairLength-50)*2,-197+H]],10,7,.72+m()*.55,24)}let x=new yt;return x.setIndex(s),x.setAttribute("uv",new et(t,2)),x.setAttribute("position",new et(n,3)),x.setAttribute("color",new et(r,3)),x.computeVertexNormals(),x}function _v(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createImageData(i.width,i.height);for(let n=0;n<256;n++)for(let r=0;r<128;r++){let s=r+2*Ht(.03*n+.07*r),a=217+33*qt(s*1.97)+21*Ht(s*4.71)+11*qt(s*.39)-28*Sa(yv(2*n/255-1),4);t.data.set([a,a,a,255],4*(n*128+r))}return e.putImageData(t,0,0),new Fn(i)}function Il(){let i=new Ct(new yt,new Xt({map:_v(),vertexColors:!0,side:vt,roughness:.78}));i.name="Hair",i.visible=!1;let e;function t(n,r,s=!1){if(i.visible=!!n&&n.cut!=="none",!i.visible)return;let a={hairLength:50,bangs:35,...n},o=[n.cut,n.volume,n.line,n.dye,a.hairLength,a.bangs,s].join("/");o!==e&&(i.geometry.dispose(),i.geometry=vv(a,s),e=o),r.decompose(i.position,i.quaternion,i.scale)}return{mesh:i,apply:t}}function Gi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}async function yp(i){if(!/^image\/(jpeg|png|webp|avif|bmp)$/.test(i.type)||i.size>25*1024*1024)throw Error("\u8BF7\u9009\u62E9 25 MB \u5185\u7684 JPG\u3001PNG\u3001WebP\u3001AVIF \u6216 BMP \u56FE\u7247");let e=await createImageBitmap(i),t=Math.min(1,1024/Math.max(e.width,e.height)),n=Gi(Math.max(1,Math.round(e.width*t)),Math.max(1,Math.round(e.height*t)));return n.getContext("2d").drawImage(e,0,0,n.width,n.height),e.close(),n}function Eu(i,e,t=!1){let n=i.width,r=i.height,s=n*r,a=i.getContext("2d").getImageData(0,0,n,r).data,o=new Uint8Array(s).fill(255);if(!e)return o;let l=[];for(let d=0;d<n;d++)l.push(d,s-1-d);for(let d=0;d<r;d++)l.push(n*d,n*(d+1)-1);if(!t&&l.some(d=>a[4*d+3]<180))return o;let c=new Map;for(let d of l){let _=4*d,b=(a[_]>>5)*64+(a[_+1]>>5)*8+(a[_+2]>>5),v=c.get(b)||[0,0,0,0];v[0]++;for(let E=0;E<3;E++)v[E+1]+=a[_+E];c.set(b,v)}let u=[...c.values()].sort((d,_)=>_[0]-d[0]),f=u.filter(d=>d[0]>=u[0][0]*.28).slice(0,4).map(d=>d.slice(1).map(_=>_/d[0])),p=new Uint32Array(s),h=new Uint8Array(s),g=0,y=0;function m(d){if(h[d])return;h[d]=1;let _=d*4,b=1/0;for(let v of f)b=Math.min(b,Math.max(Math.abs(a[_]-v[0]),Math.abs(a[_+1]-v[1]),Math.abs(a[_+2]-v[2])));a[_+3]<10&&(b=0),b<=e?(o[d]=0,p[y++]=d):b<e+10&&(o[d]=Math.round(25.5*(b-e)))}for(l.forEach(m);g<y;){let d=p[g++];d>=n&&m(d-n),d+n<s&&m(d+n),d%n&&m(d-1),d%n!==n-1&&m(d+1)}return y>s*.992&&o.fill(255),o}function Ll(i,e){let{src:t,mask:n}=i,r=t.width,s=t.height;(e.width!==r||e.height!==s)&&(e.width=r,e.height=s);let a=e.getContext("2d"),o=t.getContext("2d").getImageData(0,0,r,s);for(let l=0;l<n.length;l++)o.data[l*4+3]*=n[l]/255;a.putImageData(o,0,0)}function Cu(i){let{src:e}=i,t=e.width,n=e.height,r=Gi(t,n);Ll(i,r);let s=r.getContext("2d").getImageData(0,0,t,n).data,a=t,o=-1,l=n,c=-1;for(let f=0;f<t*n;f++)if(s[f*4+3]>90){let p=f%t,h=Math.floor(f/t);a=Math.min(a,p),o=Math.max(o,p),l=Math.min(l,h),c=Math.max(c,h)}if(o<a)return null;let u=Gi(o-a+1,c-l+1);return u.getContext("2d").drawImage(r,-a,-l),u}function vp(i,e,t){let n=null,r=()=>document.getElementById("maskMode").value;function s(a){let o=e();if(!o||!n)return;let l=i.width,c=i.height,u=i.getBoundingClientRect(),f=(a.clientX-u.left)*l/u.width,p=(a.clientY-u.top)*c/u.height,h=+document.getElementById("brushSize").value*l/u.width,g=Math.max(1,Math.ceil(Math.hypot(n.x-f,n.y-p)/h*2));for(let y=1;y<=g;y++){let m=n.x+(f-n.x)*y/g,d=n.y+(p-n.y)*y/g;for(let _=Math.max(0,Math.floor(d-h));_<=Math.min(c-1,d+h);_++){let b=Math.sqrt(Math.max(0,h**2-(d-_)**2));o.mask.fill(r()==="erase"?0:255,_*l+Math.max(0,Math.floor(m-b)),_*l+Math.min(l,Math.ceil(m+b)))}}n={x:f,y:p},Ll(o,i)}i.onpointerdown=a=>{let o=e();if(!o)return;a.preventDefault(),i.setPointerCapture(a.pointerId),o.prev=o.mask.slice();let l=i.getBoundingClientRect();n={x:(a.clientX-l.left)*i.width/l.width,y:(a.clientY-l.top)*i.height/l.height},s(a)},i.onpointermove=s,i.onlostpointercapture=()=>{n&&(n=null,t())}}var Dl={keep:"AAAAAIACAAAAAAAAAAAAAAAAAAAAAAAAAAAAYPr/rxoAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////////////H//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8D///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8pAAD49////////////////////////////////////////////////5////j/////////////////////////////////////////////B/Dz////////////////////////fwQA//8DAP7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////////////////////////////////////////////////////////wAAAACAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAGD6/68aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////x///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////A////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////KQAA+Pf///////////////////////////////////////////////+f///4/////////////////////////////////////////////wfw8////////////////////////38EAP//AwD+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////////////////////////////////8/AOT/AP8fgP/////A/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////x8=",ring:[2623,2314,2313,2311,752,750,751,748,1927,1925,1926,4148,4117,4140,4141,4306,4302,4300,4301,4296,4337,4335,4334,3501,3499,3495,3496,3530,12373,9658,9624,9623,9627,9629,10462,10463,10465,10424,10429,10428,10430,10434,10269,10268,10245,10276,8054,8053,8055,6876,6879,6878,6880,8439,8441,8442,8751,8668,8667,6379,6380,6377,6375,6373,6370,6368,6364,6367,6362,6360,6358,6356,6357,6355,6353,6349,6350,6169,6167,6885,8321,8320,8322,9492,9494,7994,7993,10277,12415,4149,1865,1866,3366,3364,2194,2192,2193,757,39,41,222,221,225,227,229,228,230,232,234,239,236,240,242,245,247,249,252,251,2539,2540],blend:[[39,255],[41,255],[221,255],[222,255],[225,255],[227,255],[228,255],[229,255],[230,255],[231,229],[232,255],[233,227],[234,255],[235,226],[236,255],[237,228],[238,227],[239,255],[240,255],[241,230],[242,255],[243,233],[245,255],[247,255],[249,255],[251,255],[252,255],[718,4],[720,10],[721,22],[723,46],[724,57],[725,39],[726,28],[727,35],[728,16],[729,66],[730,76],[731,56],[732,88],[733,96],[734,79],[735,114],[736,122],[737,107],[738,141],[739,148],[740,134],[741,167],[742,174],[743,160],[744,193],[745,200],[746,186],[747,219],[748,255],[749,212],[750,255],[751,255],[752,255],[756,228],[757,255],[758,224],[759,202],[760,205],[761,199],[762,176],[763,178],[764,174],[765,151],[766,153],[767,149],[768,126],[769,127],[770,124],[771,102],[772,103],[773,100],[774,78],[775,79],[776,76],[777,54],[778,55],[779,53],[780,31],[781,32],[782,29],[783,7],[784,9],[785,6],[1847,12],[1848,12],[1849,35],[1850,35],[1851,59],[1852,58],[1853,83],[1854,82],[1855,108],[1856,107],[1857,134],[1858,133],[1859,161],[1860,160],[1861,188],[1862,188],[1863,215],[1864,215],[1865,255],[1866,255],[1887,1],[1892,7],[1893,13],[1895,23],[1896,29],[1897,14],[1898,40],[1899,47],[1900,32],[1901,78],[1902,89],[1903,66],[1904,60],[1905,67],[1906,51],[1907,96],[1908,106],[1909,86],[1910,116],[1911,125],[1912,106],[1913,139],[1914,147],[1915,130],[1916,163],[1917,171],[1918,156],[1919,189],[1920,196],[1921,181],[1922,214],[1923,221],[1924,207],[1925,255],[1926,255],[1927,255],[2165,10],[2166,9],[2167,11],[2168,33],[2169,32],[2170,34],[2171,56],[2172,56],[2173,57],[2174,80],[2175,79],[2176,81],[2177,105],[2178,104],[2179,105],[2180,130],[2181,129],[2182,131],[2183,156],[2184,154],[2185,157],[2186,183],[2187,181],[2188,184],[2189,210],[2190,207],[2191,212],[2192,255],[2193,255],[2194,255],[2293,24],[2294,4],[2295,13],[2297,46],[2298,36],[2299,71],[2300,63],[2301,100],[2302,93],[2303,127],[2304,120],[2305,153],[2306,146],[2307,179],[2308,173],[2309,205],[2310,198],[2311,255],[2312,223],[2313,255],[2314,255],[2515,16],[2516,18],[2517,17],[2518,47],[2519,50],[2520,45],[2521,75],[2522,80],[2523,72],[2524,102],[2525,107],[2526,99],[2527,129],[2528,134],[2529,125],[2530,155],[2531,160],[2532,151],[2533,180],[2534,186],[2535,176],[2536,205],[2537,211],[2538,201],[2539,255],[2540,255],[2541,226],[2615,26],[2616,56],[2617,86],[2618,113],[2619,140],[2620,166],[2621,192],[2622,217],[2623,255],[2652,114],[2653,138],[2654,139],[2655,115],[2656,90],[2657,89],[2658,186],[2659,187],[2660,164],[2661,163],[2662,210],[2663,208],[2678,66],[2679,65],[2680,41],[2681,41],[2682,17],[2683,17],[2870,17],[2871,17],[2872,42],[2873,42],[2874,67],[2875,67],[2876,92],[2877,93],[2878,116],[2879,118],[2880,141],[2881,143],[2882,165],[2883,167],[2884,189],[2885,191],[2886,212],[2887,215],[3066,17],[3067,17],[3068,43],[3069,44],[3070,69],[3071,70],[3072,94],[3073,96],[3074,120],[3075,122],[3076,145],[3077,148],[3078,170],[3079,173],[3080,194],[3081,197],[3082,218],[3083,222],[3182,218],[3183,214],[3184,191],[3185,193],[3186,221],[3187,196],[3188,212],[3189,209],[3190,187],[3191,189],[3192,169],[3193,167],[3194,143],[3195,145],[3196,172],[3197,147],[3198,165],[3199,164],[3200,140],[3201,142],[3202,121],[3203,120],[3204,96],[3205,97],[3206,123],[3207,99],[3208,118],[3209,116],[3210,92],[3211,94],[3212,73],[3213,72],[3214,48],[3215,50],[3216,75],[3217,51],[3218,70],[3219,68],[3220,44],[3221,46],[3222,24],[3223,1],[3224,3],[3225,26],[3226,5],[3227,28],[3228,21],[3231,22],[3364,255],[3365,213],[3366,255],[3367,214],[3368,186],[3369,159],[3370,187],[3371,160],[3372,132],[3373,106],[3374,133],[3375,107],[3376,58],[3377,81],[3378,58],[3379,82],[3380,11],[3381,34],[3382,12],[3383,35],[3414,43],[3415,19],[3416,42],[3417,18],[3420,91],[3421,66],[3422,89],[3423,65],[3454,207],[3455,206],[3456,185],[3457,185],[3458,163],[3459,162],[3460,139],[3461,138],[3462,115],[3463,114],[3471,22],[3472,20],[3473,0],[3474,24],[3476,5],[3477,28],[3479,49],[3480,78],[3481,77],[3482,48],[3483,51],[3484,79],[3485,53],[3486,80],[3487,108],[3488,108],[3489,139],[3490,139],[3491,109],[3492,140],[3493,110],[3494,142],[3495,255],[3496,255],[3499,255],[3501,255],[3523,47],[3524,77],[3526,19],[3528,108],[3529,139],[3530,255],[3532,127],[3533,124],[3534,144],[3535,154],[3536,129],[3537,160],[3538,100],[3539,98],[3540,101],[3541,164],[3542,187],[3543,195],[3544,173],[3545,203],[3546,183],[3547,116],[3548,135],[3549,94],[3550,179],[3551,156],[3552,41],[3553,17],[3555,89],[3556,65],[3557,59],[3558,35],[3559,11],[3560,108],[3561,83],[3590,15],[3591,10],[3592,36],[3593,32],[3855,3],[3856,8],[3858,13],[3860,2],[3861,16],[3863,7],[3864,1],[3866,7],[3867,20],[3868,21],[3870,6],[3871,20],[3899,5],[3901,18],[3958,34],[3959,37],[3960,52],[3961,55],[3962,38],[3963,57],[3964,38],[3965,57],[3971,30],[3972,49],[3973,45],[3974,26],[3975,33],[3976,53],[4110,21],[4111,41],[4115,228],[4116,203],[4117,255],[4118,211],[4140,255],[4141,255],[4142,206],[4143,184],[4144,162],[4145,138],[4148,255],[4149,255],[4150,215],[4151,189],[4152,161],[4153,218],[4154,226],[4155,113],[4156,134],[4158,113],[4159,138],[4160,89],[4161,185],[4162,162],[4163,207],[4171,65],[4172,40],[4173,17],[4231,5],[4232,19],[4250,36],[4251,55],[4271,75],[4272,71],[4273,77],[4274,78],[4276,71],[4277,96],[4278,93],[4279,67],[4280,74],[4281,99],[4282,77],[4283,101],[4284,125],[4285,122],[4286,128],[4287,158],[4288,155],[4289,161],[4290,129],[4291,161],[4292,193],[4293,190],[4294,196],[4295,228],[4296,255],[4297,220],[4298,192],[4299,212],[4300,255],[4301,255],[4302,255],[4306,255],[4320,56],[4321,83],[4322,59],[4323,86],[4324,89],[4325,63],[4326,112],[4327,115],[4328,144],[4329,147],[4330,119],[4331,151],[4332,177],[4333,181],[4334,255],[4335,255],[4336,185],[4337,255],[6167,255],[6169,255],[6349,255],[6350,255],[6353,255],[6355,255],[6356,255],[6357,255],[6358,255],[6359,228],[6360,255],[6361,226],[6362,255],[6363,226],[6364,255],[6365,228],[6366,226],[6367,255],[6368,255],[6369,230],[6370,255],[6371,233],[6373,255],[6375,255],[6377,255],[6379,255],[6380,255],[6846,4],[6848,10],[6849,23],[6851,46],[6852,57],[6853,40],[6854,28],[6855,35],[6856,16],[6857,66],[6858,76],[6859,56],[6860,88],[6861,96],[6862,79],[6863,114],[6864,122],[6865,107],[6866,141],[6867,148],[6868,134],[6869,167],[6870,174],[6871,160],[6872,193],[6873,200],[6874,186],[6875,218],[6876,255],[6877,211],[6878,255],[6879,255],[6880,255],[6884,227],[6885,255],[6886,224],[6887,202],[6888,204],[6889,199],[6890,176],[6891,178],[6892,174],[6893,151],[6894,152],[6895,149],[6896,126],[6897,127],[6898,124],[6899,101],[6900,102],[6901,100],[6902,77],[6903,78],[6904,76],[6905,54],[6906,55],[6907,53],[6908,30],[6909,31],[6910,29],[6911,7],[6912,8],[6913,6],[7975,12],[7976,12],[7977,35],[7978,35],[7979,59],[7980,58],[7981,83],[7982,82],[7983,108],[7984,107],[7985,134],[7986,133],[7987,161],[7988,160],[7989,188],[7990,188],[7991,215],[7992,215],[7993,255],[7994,255],[8015,1],[8020,7],[8021,13],[8023,23],[8024,29],[8025,14],[8026,40],[8027,47],[8028,32],[8029,78],[8030,89],[8031,66],[8032,60],[8033,67],[8034,51],[8035,96],[8036,106],[8037,86],[8038,116],[8039,125],[8040,106],[8041,139],[8042,147],[8043,130],[8044,163],[8045,171],[8046,155],[8047,188],[8048,196],[8049,181],[8050,214],[8051,221],[8052,207],[8053,255],[8054,255],[8055,255],[8293,10],[8294,9],[8295,11],[8296,33],[8297,32],[8298,34],[8299,56],[8300,56],[8301,57],[8302,80],[8303,79],[8304,81],[8305,105],[8306,104],[8307,105],[8308,130],[8309,128],[8310,131],[8311,156],[8312,154],[8313,157],[8314,182],[8315,180],[8316,184],[8317,209],[8318,207],[8319,212],[8320,255],[8321,255],[8322,255],[8421,24],[8422,4],[8423,13],[8425,46],[8426,36],[8427,71],[8428,63],[8429,100],[8430,92],[8431,127],[8432,119],[8433,153],[8434,146],[8435,179],[8436,172],[8437,205],[8438,198],[8439,255],[8440,223],[8441,255],[8442,255],[8643,16],[8644,18],[8645,17],[8646,47],[8647,50],[8648,45],[8649,75],[8650,79],[8651,72],[8652,102],[8653,107],[8654,99],[8655,128],[8656,133],[8657,125],[8658,155],[8659,160],[8660,151],[8661,180],[8662,185],[8663,176],[8664,205],[8665,211],[8666,201],[8667,255],[8668,255],[8669,226],[8743,26],[8744,56],[8745,85],[8746,113],[8747,139],[8748,166],[8749,191],[8750,217],[8751,255],[8780,114],[8781,138],[8782,139],[8783,115],[8784,90],[8785,89],[8786,186],[8787,187],[8788,163],[8789,162],[8790,209],[8791,207],[8806,66],[8807,65],[8808,41],[8809,40],[8810,17],[8811,17],[8998,17],[8999,17],[9e3,42],[9001,42],[9002,66],[9003,67],[9004,91],[9005,93],[9006,116],[9007,118],[9008,141],[9009,143],[9010,165],[9011,167],[9012,189],[9013,191],[9014,212],[9015,214],[9194,17],[9195,17],[9196,42],[9197,43],[9198,68],[9199,70],[9200,94],[9201,96],[9202,120],[9203,122],[9204,145],[9205,148],[9206,170],[9207,173],[9208,194],[9209,197],[9210,218],[9211,221],[9310,217],[9311,214],[9312,191],[9313,193],[9314,221],[9315,196],[9316,211],[9317,209],[9318,186],[9319,188],[9320,169],[9321,167],[9322,143],[9323,145],[9324,171],[9325,147],[9326,165],[9327,164],[9328,140],[9329,142],[9330,121],[9331,119],[9332,95],[9333,97],[9334,123],[9335,99],[9336,118],[9337,116],[9338,92],[9339,94],[9340,73],[9341,71],[9342,48],[9343,49],[9344,75],[9345,51],[9346,70],[9347,68],[9348,44],[9349,46],[9350,24],[9351,1],[9352,3],[9353,26],[9354,4],[9355,28],[9356,21],[9359,22],[9492,255],[9493,213],[9494,255],[9495,214],[9496,186],[9497,158],[9498,187],[9499,159],[9500,132],[9501,106],[9502,133],[9503,107],[9504,57],[9505,81],[9506,58],[9507,82],[9508,11],[9509,34],[9510,12],[9511,35],[9542,42],[9543,19],[9544,41],[9545,18],[9548,90],[9549,66],[9550,89],[9551,65],[9582,207],[9583,206],[9584,185],[9585,184],[9586,162],[9587,162],[9588,139],[9589,138],[9590,115],[9591,114],[9599,22],[9600,20],[9602,24],[9604,5],[9605,28],[9607,49],[9608,78],[9609,77],[9610,48],[9611,50],[9612,79],[9613,53],[9614,80],[9615,108],[9616,108],[9617,139],[9618,139],[9619,109],[9620,140],[9621,110],[9622,142],[9623,255],[9624,255],[9627,255],[9629,255],[9651,47],[9652,77],[9654,19],[9656,108],[9657,138],[9658,255],[9660,127],[9661,124],[9662,144],[9663,154],[9664,129],[9665,160],[9666,100],[9667,98],[9668,101],[9669,164],[9670,186],[9671,195],[9672,173],[9673,203],[9674,183],[9675,116],[9676,135],[9677,94],[9678,179],[9679,156],[9680,40],[9681,17],[9683,89],[9684,65],[9685,59],[9686,35],[9687,11],[9688,108],[9689,83],[9718,15],[9719,10],[9720,36],[9721,32],[9983,3],[9984,8],[9986,12],[9988,2],[9989,16],[9991,7],[9992,1],[9994,7],[9995,20],[9996,21],[9998,6],[9999,20],[10027,5],[10029,18],[10086,34],[10087,37],[10088,52],[10089,55],[10090,38],[10091,57],[10092,38],[10093,57],[10099,30],[10100,49],[10101,45],[10102,25],[10103,33],[10104,53],[10238,21],[10239,41],[10243,228],[10244,203],[10245,255],[10246,210],[10268,255],[10269,255],[10270,206],[10271,184],[10272,161],[10273,137],[10276,255],[10277,255],[10278,215],[10279,189],[10280,161],[10281,218],[10282,226],[10283,113],[10284,134],[10286,113],[10287,138],[10288,89],[10289,185],[10290,162],[10291,206],[10299,64],[10300,40],[10301,17],[10359,5],[10360,19],[10378,36],[10379,55],[10399,75],[10400,71],[10401,77],[10402,78],[10404,71],[10405,96],[10406,93],[10407,67],[10408,74],[10409,99],[10410,77],[10411,101],[10412,125],[10413,122],[10414,128],[10415,158],[10416,155],[10417,160],[10418,129],[10419,161],[10420,193],[10421,189],[10422,196],[10423,228],[10424,255],[10425,220],[10426,192],[10427,212],[10428,255],[10429,255],[10430,255],[10434,255],[10448,56],[10449,83],[10450,59],[10451,85],[10452,89],[10453,63],[10454,112],[10455,115],[10456,144],[10457,147],[10458,118],[10459,151],[10460,177],[10461,181],[10462,255],[10463,255],[10464,185],[10465,255],[12340,19],[12341,77],[12343,47],[12370,139],[12373,255],[12374,108],[12415,255],[12416,215],[12417,189],[12418,161],[12419,83],[12420,35],[12421,59],[12422,108],[12423,134],[12424,11]]};var{smoothstep:Wi,clamp:_p}=pt,Mv=atob(Dl.keep),Ru=i=>Mv.charCodeAt(i>>3)&1<<(i&7),Mp=new Uint8Array(17821);for(let[i,e]of Dl.blend)Mp[i]=e;function Sp({person:i,photo:e,still:t,origin:n,triangles:r}){let s=new os(i,e,null,[0],!0);s.evaluate(va(),0);let a=ba(s.centers).invert(),[o,l,c]=n,u=t.naturalWidth,f=t.naturalHeight,p=Math.hypot(u,f)*Math.sqrt(3)/2,h=Gi(u,f),g=h.getContext("2d");g.drawImage(t,0,0);let y=g.getImageData(0,0,u,f).data;function m(ce,we){let me=4*(_p(Math.floor(ce*u),0,u-1)+u*_p(Math.floor((1-we)*f),0,f-1));return new Ge().setRGB(y[me]/255,y[me+1]/255,y[me+2]/255,bt)}let d=i==="lin",_=d?.039:.047,b=d?.044:.052,v=[],E=[],M=[],x=[],S=[],C=[],A=[],P=Dl.ring,H=P.length,R=new G;for(let ce=0;ce<17821;ce++){R.fromBufferAttribute(e.attributes.position,s.rev[ce]);let we=.5+p*(o+R.x)/(c-R.z)/u,me=.5-p*(l-R.y)/(c-R.z)/f;R.applyMatrix4(a);let Oe=Math.abs(R.x);Oe>.024&&Oe<.049&&R.y<-.025&&R.y>-.047&&R.z>-.005&&A.push(m(we,me));let Xe=Wi(R.z,-.046,-.012)*Wi(R.y,-.102,-.076)*Wi(.075-Oe,0,.022)*Wi(Math.min(we,me,1-we,1-me),0,.04);M.push(Xe),E.push(we,me);let te=Math.atan2(R.x,R.z+.072),le=Wi(Mp[ce]/255,0,1);R.x=pt.lerp(R.x,_*Math.sin(te),le),R.z=pt.lerp(R.z,-.072+b*Math.cos(te),le),R.y=pt.lerp(R.y,-.138,le*.44),v.push(...R.toArray())}let F=new Ge;for(let ce of["r","g","b"]){let we=A.map(me=>me[ce]).sort((me,Oe)=>me-Oe);F[ce]=we[Math.floor(we.length*.56)]??.47}let O=new Fn(h);O.colorSpace=bt;let L=new Xt({map:O,roughness:.94,vertexColors:!0,side:vt}),D=new Xt({roughness:.94,vertexColors:!0,side:vt}),N=new Xt({color:13028822,roughness:.8,side:vt});for(let ce=0;ce<17821;ce++){let we=M[ce],me=m(E[2*ce],E[2*ce+1]),Oe=v[ce*3+1],Xe=.62+.38*Wi(Oe,-.122,-.083);for(let te of["r","g","b"])x.push(we*.98+(1-we)*Xe*F[te]/Math.max(.025,me[te]))}for(let ce=0;ce<r.length;ce+=3){let we=r[ce],me=r[ce+1],Oe=r[ce+2];Ru(we)&&Ru(me)&&Ru(Oe)&&(M[we]+M[me]+M[Oe]>.01?S:C).push(we,me,Oe)}let B=P.map((ce,we)=>1.457-2*Math.PI*we/H),X=[[-.139,_,b],[-.148,_-.001,b-.002],[-.157,_,b-.002],[-.164,_+.004,b],[-.171,_+.014,b+.003],[-.18,.092,.063],[-.191,.133,.073],[-.201,.169,.079],[-.218,.196,.086],[-.252,.189,.089],[-.32,.146,.09],[-.39,.14,.088],[-.52,.117,.078],[-.62,.125,.08],[-.71,.146,.084]],ie=[],oe=P;for(let[ce,[we,me,Oe]]of X.entries()){let Xe=[];for(let te=0;te<H;te++){let le=ce?v.length/3:P[te],fe=B[te],Ie=me*Math.sin(fe),ve=Oe*Math.cos(fe)-.072,qe=ce>3&&ce<9?.006*Math.cos(29*Ie)*Math.max(0,Math.cos(fe)):0;if(Xe.push(le),!ce){v.splice(le*3,3,Ie,we,ve);continue}v.push(Ie,we-qe,ve),E.push(.5,.5),x.push(1,1,1),ie.push([le,Ie,Wi(ce,3,8)])}if(ce)for(let te=0;te<H;te++){let le=(te+1)%H;C.push(oe[te],oe[le],Xe[te],Xe[te],oe[le],Xe[le])}oe=Xe}let xe=new yt,q=new et(v,3);xe.setAttribute("position",q),xe.setIndex(S.concat(C)),xe.computeVertexNormals();let ue=Array.from(xe.attributes.normal.array),Me=new Map,Pe=new Set(S);for(let ce=0;ce<C.length;ce++){let we=C[ce],me=we;Pe.has(we)&&(Me.has(we)||(Me.set(we,v.length/3),v.push(...v.slice(we*3,we*3+3)),E.push(.5,.5),ue.push(...ue.slice(we*3,we*3+3)),x.push(1,1,1)),me=Me.get(we),C[ce]=me);let Oe=v[me*3+1],Xe=.62+.38*Wi(Math.abs(Oe+.122),0,.075);x[me*3]=F.r*Xe,x[me*3+1]=F.g*Xe,x[me*3+2]=F.b*Xe}for(let[ce,we,me]of[["position",v,3],["normal",ue,3],["uv",E,2],["color",x,3]])xe.setAttribute(ce,new et(we,me));xe.setIndex(S.concat(C)),xe.addGroup(0,S.length,0),xe.addGroup(S.length,C.length,1);let ye=new Ct(xe,[L,D]);return ye.name="Portrait",ye.position.set(0,.75,.072),{m:ye,skin:F,model:N,real:[L,D],resize(ce){let we=xe.attributes.position;for(let[me,Oe,Xe]of ie)we.setX(me,Oe*(1+Xe*(ce-1)));we.needsUpdate=!0,xe.boundingSphere=null},dispose(){xe.dispose(),N.dispose(),L.dispose(),D.dispose(),O.dispose()}}}function bp(i){let e=new js().load("lin/dress.webp",i);e.colorSpace=bt,e.anisotropy=4;let t=[],n=[],r=[];function s(l,c,u=64){let f=t.length/3;for(let p=0;p<=(l.length-1)*6;p++){let h=Math.min(l.length-2,Math.floor(p/6)),g=p/6-h,y=l[h].map((m,d)=>pt.lerp(m,l[h+1][d],g));for(let m=0;m<=u;m++){let d=2*Math.PI*m/u,[_,b,v,E,M]=c(y,Math.sin(d),Math.cos(d),d);t.push(_,b,v),n.push(E/1024,1-M/1536);let x=f+p*(u+1)+m;m<u&&p&&r.push(x-u-1,x,x+1,x+1,x-u,x-u-1)}}}s([[55,194,.584,.192,.108],[140,179,.511,.197,.113],[245,163,.435,.17,.121],[404,143,.3,.143,.103],[455,144,.26,.148,.105],[650,190,.109,.19,.129],[1e3,278,-.17,.254,.17],[1420,417,-.52,.35,.235],[1500,424,-.59,.364,.245]],([l,c,u,f,p],h,g,y)=>{let m=Math.max(0,1-Math.abs(h)*1.65)*Math.max(0,(245-l)/198)*(g>0?1:.28),d=Math.max(0,(l-455)/1045),_=d*(.012*Math.sin(y*18)+.005*Math.cos(y*29));return[h*(f+_),u-.134*m-.019*Math.abs(h)**3*(1-d)+.005*d*Math.cos(y*18),g*(p+_),512+h*c,l+166*m-108*d*Math.abs(h)**3]},96);for(let l of[-1,1])s([[68,.173,.563,.035,.061,244,13],[100,.187,.528,.072,.101,247,29],[181,.22,.45,.075,.093,254,45],[237,.24,.362,.081,.091,275,58]],([c,u,f,p,h,g,y],m,d)=>[l*u+m*p,f+.018*m*l,d*h,512+l*g+m*y,c-m*l*18],36);let a=new yt;a.setAttribute("position",new et(t,3)),a.setAttribute("uv",new et(n,2)),a.setIndex(r),a.computeVertexNormals();let o=new Ct(a,new Xt({map:e,roughness:.65,side:vt}));return o.name="Jade",o}var tt=i=>document.getElementById(i),Nl={top:"\u4E0A\u8863",pants:"\u4E0B\u88C5",dress:"\u8FDE\u8863\u88D9",hat:"\u5E3D\u5B50",shoes:"\u978B\u5C65",glasses:"\u773C\u955C"},Aa=()=>({wide:100,tall:100,offsetX:0,offsetY:0,twist:0,pair:!1,flip:!1}),ls=i=>new Xt({color:i,roughness:.78,side:vt});function Pu(i,e,t,n=0,r=0,s=0){let a=new Ct(e,t);return i.add(a),a.position.set(n,r,s),a}function An(i,e,t,n=1){let r=[],s=[],a=[];for(let[c,[u,f,p,h=0,g=0]]of t.entries())for(let y=0;y<=36;y++){let m=2*Math.PI*y/36;r.push(n*h+f*Math.sin(m),u,g+p*Math.cos(m)),s.push(y/36,c/(t.length-1));let d=r.length/3-1;c&&y&&a.push(d-36-2,d-1,d,d-36-2,d,d-36-1)}let l=new yt;return l.setIndex(a),l.setAttribute("position",new et(r,3)),l.setAttribute("uv",new et(s,2)),l.computeVertexNormals(),Pu(i,l,e)}function Sv(){let i=new Wt,e={};for(let g of["top","pants","shoes","body","arms","hands","legs"])e[g]=new Wt,i.add(e[g]),e[g].name=g;let{top:t,pants:n,shoes:r,body:s,arms:a,hands:o,legs:l}=e,c=ls(3758950),u=ls(2572105),f=ls(2699839),p=ls(12946800),h=ls(3681840);An(t,c,[[.591,.065,.061],[.569,.127,.075],[.536,.218,.094],[.462,.204,.116],[.32,.176,.102],[.15,.164,.094],[.021,.19,.113],[.005,.19,.111]]),An(t,u,[[.598,.064,.063],[.58,.096,.074],[.572,.118,.08]]),An(t,u,[[.033,.19,.114],[.005,.19,.114]]),An(n,f,[[.105,.154,.093],[.029,.18,.107],[-.062,.18,.105],[-.121,.157,.085]]);for(let g of[-1,1])An(l,p,[[.056,.058,.079,.056],[-.106,.064,.078,.078],[-.39,.048,.046,.105],[-.51,.051,.055,.108],[-.69,.032,.034,.115],[-.816,.031,.034,.118]],g),An(a,p,[[.538,.012,.012,.164],[.534,.041,.045,.173],[.518,.057,.067,.191],[.48,.064,.073,.206],[.36,.052,.059,.242],[.237,.041,.046,.251],[.169,.044,.05,.254],[.005,.027,.032,.263]],g),An(o,p,[[.018,.024,.032,.263],[-.041,.031,.043,.264],[-.067,.026,.045,.267],[-.114,.017,.031,.265],[-.129,.006,.012,.26]],g),An(t,c,[[.544,.043,.069,.17],[.51,.073,.094,.203],[.46,.074,.09,.219],[.334,.067,.076,.241]],g),An(t,u,[[.354,.069,.079,.239],[.327,.068,.078,.241]],g),An(n,f,[[.021,.091,.104,.088],[-.103,.094,.103,.09],[-.22,.082,.085,.1],[-.39,.064,.068,.108],[-.465,.067,.07,.109],[-.61,.054,.062,.115],[-.765,.052,.052,.119]],g),An(r,h,[[-.774,.041,.054,.119],[-.795,.053,.085,.119,.025],[-.813,.058,.135,.119,.056],[-.85,.058,.14,.119,.061]],g),An(r,u,[[-.833,.059,.141,.119,.061],[-.855,.059,.141,.119,.061],[-.86,0,0,.119,.061]],g);return{root:i,sections:e,skin:p,jersey:c}}function bv(i,e){let t=Cu(e);if(!t)return null;let n=new Fn(t);n.colorSpace=bt;let r=new Xt({map:n,alphaTest:.32,side:vt,roughness:.83}),s=new Wt;s.name=i+"-fitted";let a=t.width/t.height,o=pt.clamp,[l,c,u,f,p]={top:[o(.59*a,.39,.72),.59,.59,.151,.091],dress:[o(1.16*a,.406,.78),1.16,.59,.147,.086],pants:[.409,.879,.106,.131,.066],shoes:[e.pair?.388:.165,.144,-.722,.218,.046],hat:[.246,o(.246/a,.098,.212),.81+o(.246/a,.098,.212),.164,.102],glasses:[.164,.164/a,.75+.082/a,.123,.034]}[i];if(i==="top"||i==="dress"){let F=t.getContext("2d").getImageData(0,0,t.width,t.height).data,O=[];for(let D=Math.floor(t.height*.36);D<Math.floor(t.height*.68);D+=3){let N=Math.floor(t.width/2),B=N;for(;N>0&&F[4*(D*t.width+N)+3]>90;)N--;for(;B<t.width&&F[4*(D*t.width+B)+3]>90;)B++;O.push((B-N)/t.width)}let L=O.sort((D,N)=>D-N)[Math.floor(O.length*.5)];L>.38&&(l=o((i==="dress"?.354:.386)/L,.39,.78))}let h=80,g=96,y=Gi(h,g),m=y.getContext("2d");m.drawImage(t,0,0,h,g);let d=m.getImageData(0,0,h,g).data,_=(F,O)=>F>=0&&F<h&&O>=0&&O<g&&d[4*(O*h+F)+3]>120,b=new sr(l,c,h,g),v=b.attributes.position,E=[],M=[],x=[],S=[0,0,0],C=0,A=i==="shoes"?.06:i==="glasses"?.115:i==="hat"?-.01:0;for(let F=0;F<v.count;F++){let O=v.getX(F)*2/l,L=.5-v.getY(F)/c,D=i==="top"||i==="dress"?1-.07*Math.sin(Math.PI*L):1,N=.003*Math.cos(O*17+L)*Math.sin(L*Math.PI),B=v.getX(F)*D,X=v.getY(F),ie=i==="pants"?.047*Math.pow(Math.abs(O)*2-1,2):p*O*O,oe=f-ie+N;v.setXYZ(F,B,X,oe-f),x.push(B,X,oe-f,B,X,A*2-oe-f)}for(let F=0;F<g;F++)for(let O=0;O<h;O++){if(!_(O,F))continue;let L=F*(h+1)+O,D=L+h+1;for(let B=0;B<3;B++)S[B]+=d[4*(F*h+O)+B];C++,E.push(2*L+1,2*L+3,2*D+1,2*L+3,2*D+3,2*D+1);let N=(B,X)=>M.push(2*B,2*X,2*X+1,2*B,2*X+1,2*B+1);_(O,F-1)||N(L,L+1),_(O,F+1)||N(D+1,D),_(O-1,F)||N(D,L),_(O+1,F)||N(L+1,D+1)}let P=new yt;P.setAttribute("position",new et(x,3)),P.setIndex([...E,...M]),P.computeVertexNormals();let H=ls(new Ge().setRGB(...S.map(F=>F/Math.max(1,C)/255),bt));b.computeVertexNormals();let R=i==="shoes"&&!e.pair;for(let F of R?[-1,1]:[1]){let O=Pu(s,b,r,R?F*.119:0,0,0);O.scale.x=F;let L=Pu(s,P,H,O.position.x,0,0);L.scale.x=F}return s.userData.anchor=[u,c,f],s}function Av(i,e,t){let[n,r,s]=i.userData.anchor;i.scale.set((e.flip?-1:1)*e.wide/100*t,e.tall/100,1),i.position.set(e.offsetX*.001,n-r*i.scale.y*.5+e.offsetY*.001,s),i.rotation.z=e.twist*Math.PI/180}function wv(i){if(i){i.removeFromParent();for(let e of i.children)e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose()}}var Ap=new Promise(i=>{try{let e=indexedDB.open("GNMCloset",1);e.onupgradeneeded=()=>e.result.createObjectStore("items"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});function wp({scene:i,portrait:e,redraw:t,notify:n}){let{root:r,sections:s,skin:a,jersey:o}=Sv(),l=Il(),c,u=!0,f,p=bp(t);r.add(p);function h(L){tt("wearCut").value=L,tt("wearBangs").value=0,tt("wearLength").value=72,tt("wearDye").value="#372424",A()}tt("tryWave").onclick=()=>h("wave"),tt("tryLong").onclick=()=>h("long"),tt("tryDress").onclick=()=>{u=!u,A()};let g={},y={},m=tt("dressTools"),d=tt("maskPad");i.add(r),r.add(l.mesh),r.visible=!1;let _,b,v="top",E=!0,M=0;tt("wearCut").innerHTML=tt("cut").innerHTML;let x=()=>g[v];function S(L){try{g[L]?localStorage.setItem("wear-fit-"+L,JSON.stringify(Object.fromEntries(Object.keys(Aa()).map(D=>[D,g[L][D]])))):localStorage.removeItem("wear-fit-"+L)}catch{}}function C(L=v){let D=g[L];S(L);let N=D?{...D,src:void 0,prev:void 0,image:D.src.getContext("2d").getImageData(0,0,D.src.width,D.src.height)}:null;Ap.then(B=>{if(!B){n("\u5F53\u524D\u6D4F\u89C8\u5668\u4EC5\u672C\u6B21\u4FDD\u7559\u8BD5\u8863\u56FE\u7247");return}let X=B.transaction("items","readwrite");X.onabort=()=>n("\u8863\u6A71\u4FDD\u5B58\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u5F53\u524D\u9884\u89C8"),N?X.objectStore("items").put(N,L):X.objectStore("items").delete(L)}).catch(()=>n("\u65E0\u6CD5\u4FDD\u5B58\u5230\u672C\u673A"))}function A(){if(!_)return;let L=+tt("buildWidth").value/100;_.m.material=E?_.real:_.model,a.color.copy(E?_.skin:new Ge(13028822)),_.resize(L),p.visible=u,p.scale.x=L,tt("tryDress").setAttribute("aria-pressed",u);for(let N of["top","pants","dress"])y[N]&&(y[N].visible=!u&&(N==="dress"||!y.dress));for(let[N,B]of Object.entries(s))B.scale.x=L;s.top.visible=!u&&!(y.top||y.dress),s.pants.visible=!u&&!(y.pants||y.dress),s.shoes.visible=!y.shoes,s.legs.visible=u||!!(y.pants||y.dress);for(let[N,B]of Object.entries(y))B&&Av(B,g[N],["hat","glasses"].includes(N)?1:L);let D={cut:tt("wearCut").value,volume:c?.volume??55,line:c?.line??0,dye:tt("wearDye").value,hairLength:+tt("wearLength").value,bangs:+tt("wearBangs").value};tt("wearLocks").hidden=!mr.includes(D.cut);for(let N of["wearLength","wearBangs"])tt(N).parentNode.querySelector("output").textContent=tt(N).value+"%";l.apply(D,new nt().makeTranslation(0,.75,.072),!!y.hat),t()}function P(L=v){wv(y[L]),y[L]=g[L]?bv(L,g[L]):null,y[L]?r.add(y[L]):g[L]&&n("\u6CA1\u6709\u53EF\u89C1\u533A\u57DF\uFF0C\u8BF7\u6062\u590D\u524D\u666F\u6216\u8C03\u4F4E\u53BB\u5E95\u5F3A\u5EA6"),A()}function H(){for(let D of m.querySelectorAll("[data-slot]"))D.classList.toggle("active",D.dataset.slot===v),D.classList.toggle("filled",!!g[D.dataset.slot]);let L=x();if(tt("adjust").hidden=!L,tt("pick").textContent=(L?"\u66F4\u6362":"\u4E0A\u4F20")+Nl[v]+"\u56FE\u7247",tt("pairLabel").hidden=v!=="shoes",tt("dressNote").hidden=!y.dress||!["top","pants"].includes(v),!!L){Ll(L,d),tt("undoMask").disabled=!L.prev;for(let D of["threshold",...Object.keys(Aa())]){let N=tt(D);N.type==="checkbox"?N.checked=L[D]:(N.value=L[D],N.parentNode.querySelector("output").textContent=N.value+N.dataset.unit)}}}function R(){P(),H(),C()}for(let[L,D]of Object.entries(Nl)){let N=document.createElement("button");N.dataset.slot=L,N.textContent=D,N.onclick=()=>{v=L,H()},tt("slots").append(N)}for(let L of Object.keys(Aa())){let D=tt(L);D.oninput=()=>{let N=x();N&&(D.type==="checkbox"?N[L]=D.checked:(N[L]=+D.value,D.parentNode.querySelector("output").textContent=D.value+D.dataset.unit),S(v),L==="pair"?P():A())},D.onchange=()=>C()}tt("pick").onclick=()=>tt("garment").click();async function F(L){if(!L)return;let D=v,N=++M;try{let B=await yp(L);if(N!==M)return;let X=32,ie=Eu(B,X);if(!Cu({src:B,mask:ie}))throw Error("\u56FE\u7247\u5B8C\u5168\u900F\u660E\uFF0C\u8BF7\u9009\u62E9\u5305\u542B\u5546\u54C1\u7684\u56FE\u7247");["top","dress","pants"].includes(D)&&(u=!1),g[D]={src:B,mask:ie,threshold:X,...Aa()},P(D),H(),C(D),n(Nl[D]+"\u5DF2\u9002\u914D\uFF0C\u53EF\u62D6\u52A8\u6ED1\u5757\u5FAE\u8C03")}catch(B){n(B.message||"\u65E0\u6CD5\u6253\u5F00\u56FE\u7247")}}tt("garment").onchange=L=>{F(L.target.files[0]),L.target.value=""},m.ondragover=L=>L.preventDefault(),m.ondrop=L=>{L.preventDefault(),F(L.dataTransfer.files[0])},tt("threshold").oninput=L=>{L.target.parentNode.querySelector("output").textContent=L.target.value},tt("threshold").onchange=L=>{let D=x();D.prev=D.mask.slice(),D.threshold=+L.target.value,D.mask=Eu(D.src,D.threshold,!0),R()},tt("undoMask").onclick=()=>{let L=x();L.prev&&([L.mask,L.prev]=[L.prev,L.mask],R())},tt("resetFit").onclick=()=>{Object.assign(x(),Aa()),R()},tt("removeItem").onclick=()=>{M++,delete g[v],R()},tt("clearCloset").onclick=()=>{M++;for(let L of Object.keys(g))delete g[L],P(L),C(L);H()},vp(d,x,R),tt("faceType").onchange=()=>{E=tt("faceType").value==="real",A()},tt("wearLength").oninput=tt("wearBangs").oninput=A,tt("wearCut").onchange=A,tt("wearDye").oninput=A,tt("buildWidth").oninput=L=>{tt("widthText").textContent=L.target.value+"%",A()},tt("shirtColor").oninput=L=>{o.color.set(L.target.value),t()},Ap.then(L=>{if(!L)return;let D=L.transaction("items").objectStore("items");for(let N of Object.keys(Nl)){let B=D.get(N);B.onsuccess=()=>{if(!B.result||g[N]||M)return;let{image:X,...ie}=B.result;try{Object.assign(ie,JSON.parse(localStorage.getItem("wear-fit-"+N)))}catch{}["top","dress","pants"].includes(N)&&(u=!1),ie.src=Gi(X.width,X.height),ie.src.getContext("2d").putImageData(X,0,0),g[N]=ie,P(N),H()}}});function O(L){let D=e();if(D.person!==b&&(_&&(_.m.removeFromParent(),_.dispose()),b=D.person,_=Sp(D),r.add(_.m)),c||h("wave"),L&&f&&JSON.stringify(L)!==f)for(let[N,B]of Object.entries({cut:"wearCut",hairLength:"wearLength",bangs:"wearBangs",dye:"wearDye"}))tt(B).value=L[N];f=JSON.stringify(L),c=L,r.visible=!0,H(),A()}return{root:r,enter:O}}var Tv=G,Ul=pt.clamp,Fl=(i,e,t)=>pt.smoothstep(i,e,t);function Tp(i,e){let t=i.pts,n=t.map((s,a)=>{let o=i.evaluate(e,a),l=E=>new Tv().fromArray(o,i.rev[E]*3),[,c,u,f]=i.centers,p=u.clone().sub(f).normalize(),h=u.clone().lerp(f,.5).sub(c),g=p.clone().cross(h).normalize().applyAxisAngle(p,-.78),y=g.clone().cross(p),m=new Ut().setFromRotationMatrix(new nt().makeBasis(p,y,g)),d=E=>l(E(604)).distanceTo(l(E(4926)))*1e3,_=l(4573),b=l(10701),v=l(12282).distanceTo(l(12271))*1e3;return{time:s,q:m,left:d(E=>_a[E]),right:d(E=>E),smile:Fl(_.distanceTo(b)*1e3,43,64),asym:Ul(_.sub(b).dot(y)*100,-.5,.5),open:Math.sqrt(Fl(v,3.5,41))}}),r=n.map((s,a)=>{let o=n[a-1]||s,l=n[a+1]||s,c=(f,p)=>s[f]+p*(o[f]+l[f]-2*s[f]);return{q:s.q.clone().slerp(o.q.clone().slerp(l.q,.5),.38),smile:c("smile",.2),open:c("open",.11),asym:c("asym",.2),left:1-Fl(c("left",.075),4.25,6.6),right:1-Fl(c("right",.075),4.25,6.6)}});for(let s of[-1,1]){let a=0,o=0,l=0,c=0;for(let[u,f]of r.entries()){let p=r[u-1]||f,h=u?t[u]-t[u-1]:.04,g=p.q.clone().invert().multiply(f.q),y=Ul(2*(s*g.z+.65*g.x-.55*s*g.y)/h,-4,4),m=.065*f.smile+.035*f.open-.115*y,d=Math.ceil(h*120),_=h/d;for(let b=0;b<d;b++)o+=_*(300*(m-a)-21*o),a+=o*_,c+=_*((145+s*10)*(a-l)-12*c),l+=c*_;f[s>0?"earR":"earL"]={root:Ul(a,-.12,.32),flex:Ul(3.4*(l-a),-1,1)}}}return r}var Du=G,Rt=Math.PI,{sin:ot,cos:tn,sqrt:Ol,abs:gr,exp:Ev}=Math,wn=pt.smoothstep,cs=pt.clamp,un=(i,e=0,t=.46)=>new Xt({color:i,metalness:e,roughness:t});function Ep(i,e,t=0,n=0,r=0){return i.add(e),e.position.set(t,n,r),e}var Tn=(i,...e)=>Ep(i,new Wt,...e),an=(i,e,t,...n)=>Ep(i,new Ct(e,t),...n),Cv=new Ni(1,28,18),Rv=new Ni(1,12,8);function yr(i,e,t,n,r,s,a,o){let l=an(i,Math.max(s,a,o)<6?Rv:Cv,e,t,n,r);return l.scale.set(s,a,o),l}function vr(i,e,t,...n){let r=new Yn(n.map(s=>new Du(...s)));return an(i,new Kr(r,Math.max(10,n.length+5),t,6,!1),e)}function xr(i,e,t,n=0,r=0,s=0){return an(i,new Xs(t.map(([a,o])=>new de(a,o)),48),e,n,r,s)}function ni(i,e,t){let n=new yt,r=[],s=[],a=[];for(let o=0;o<=e;o++)for(let l=0;l<=i;l++){let c=l/i,u=o/e,f=o*(i+1)+l;r.push(...t(c,u)),s.push(c,u),l&&o&&a.push(f-i-2,f-i-1,f,f-i-2,f,f-1)}return n.setIndex(a),n.setAttribute("position",new et(r,3)),n.setAttribute("uv",new et(s,2)),n.computeVertexNormals(),n}function Nu(i,e,t,n=.55){let r=document.createElement("canvas");r.width=i,r.height=e;let s=r.getContext("2d"),a=s.createImageData(i,e),o=1701,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296-.5;for(let u=0;u<e;u++)for(let f=0;f<i;f++){let p=t((f+.5)/i,1-(u+.5)/e,l());a.data.set([...p,255],(u*i+f)*4)}s.putImageData(a,0,0);let c=un(16777215,0,n);return c.map=new Fn(r),c.map.colorSpace=bt,c}var Iu=(i,e)=>ot(.25*i+.17*e)+ot(.12*i-.31*e)+.56*ot(.54*i+.28*e)+.28*tn(i-e),Xi=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),Cp=[255,233,216],Rp=[162,78,47],yn=(i,e)=>Ev(-i*i-e*e);function Lu(i){return 107*Ol(Math.max(0,1-(i/104)**2))*(1+.065*yn((i+38)/32,0)-.035*yn((i-31)/34,0))}function us(i,e){let t=99*Ol(Math.max(0,1-(e/104)**2-(i/(Lu(e)||1))**2*(1-(e/104)**2))),n=gr(i);return t+wn(t,0,32)*(17*yn((n-11)/26,(e+36)/21)+6*yn((n-56)/25,(e+33)/26)-6*yn((n-51)/23,e/23))}function Pv(i){let e=Nu(768,384,(n,r,s)=>{let a=104*ot((r-.5)*Rt),o=Lu(a)*ot((n-.5)*2*Rt),l=gr(o),c=Iu(o,a),u=((l-66)/28)**2+((a+4)/39)**2,f=gr(n-.5)<.25?1-u:ot(.07*o)+ot(.1*a)-1.25-3*wn(l,70,98),p=Math.max(f,1-((o-34)/25)**2-((a-100)/14)**2),h=wn(p+.087*c+s*.12,-.07,.07),g=gr(n-.5)<.23?yn((l-65)/16,(a+33)/10):0,y=gr(n-.5)<.2?yn((l-13)/21,(a+46-4*(l/26)**2)/5):0,m=Xi(Xi(Xi(Cp,Rp,h),[255,111,96],.94*g),[206,93,68],.38*y),d=gr(n-.5)<.25?.32*yn((l-50)/26,a/28)+.26*yn(o/35,(a-62)/20)+.18*yn(o/16,(a+34)/7)+.2*yn((l-87)/23,(a-42)/21):0;return m.map(_=>_*(1-d)+Math.round(s*(2+10*h)))}),t=ni(112,72,(n,r)=>{let s=104*ot((r-.5)*Rt),a=2*Rt*(n-.5),o=Lu(s)*ot(a);return[o,s,tn(a)>0?us(o,s):98*tn(a)*ot(r*Rt)]});an(i,t,e)}function Iv(i,e,t,n){let r=Tn(i,50,90,0),s=(l,c,u=0)=>{let f=.42+1.74*c,p=(23-20*c)*Ol(Math.min(1,Math.max(0,(1-c)*24)))+u;return[47*(tn(.42)-tn(f))+p*tn(f)*tn(l),54*(ot(f)-ot(.42))-p*ot(f)*tn(l),-19*c+p*ot(l)]},a=ni(32,46,(l,c)=>s(-l*Rt*2,c));an(r,a,e);for(let l of[.31,.55,.74,.89]){let c=Array.from({length:25},(u,f)=>s(f*Rt/12,l,.05));vr(r,n,.47,...c)}let o=Tn(r);o.rotation.z=-.49,o.rotation.x=-.18,xr(o,t,[[24,-7],[25,-6],[25,1],[24,3],[21,3]]),xr(o,e,[[24,-8],[26,-7],[26,-5],[24,-4]])}function Lv(){let i=Nu(256,384,(n,r,s)=>{let a=2*Rt*n,o=tn(a),l=r*206,c=Iu(o*27,l),u=ot(o*4+l*.06)+ot(l*.165-o*2)+.44*c+.24*Iu(o*50,l*2),f=wn(u+s*.32,.67,.92),p=-.24+.4*ot(7*r+2),h=ot(a)>0?wn(p-o,.045,.105)*wn(ot(a),.06,.16):0,g=Xi(Cp,Rp,f*wn(o-p,-.03,.12)),y=.25+.52*r+.13*ot(12*r)-.35*yn((o-p+.19)/.14,0),m=Xi([137,37,25],[255,154,123],y);return Xi(g,m,h).map(d=>d*(.78+.22*wn(r,.02,.29))+Math.round(s*13))});i.side=vt;let e=(n,r,s)=>{let a=n*Rt*2,o=Math.pow(Math.max(0,ot(Rt*r)),.42),l=tn(a),c=(25+17*r)*o,u=ot(6*r+.6),f=ot(a)>0?6*yn((l+.24-.4*ot(7*r+2))/.135,0):0;return[47*ot(2.17*r)+5*ot(9*r)+c*l+34*r*r*s,-211*r+8*o*l+5*s*r*r,14+21*u+o*(14*ot(a)+20*l*l+18*l*u+f)+24*r*r*s]},t=ni(44,54,(n,r)=>e(n,r,0));return t.morphAttributes.position=[-1,1].map(n=>ni(44,54,(r,s)=>e(r,s,n)).attributes.position),{geo:t,fabric:i}}function Dv(i){return Nu(192,192,(e,t,n)=>{let r=2*e-1,s=2*t-1,a=Math.hypot(r,s),o=Math.atan2(s,r);if(Math.hypot(r+.23*i,s-.41)<.18||Math.hypot(r-.14*i,s-.28)<.054)return[255,255,254];let l=.14*ot(73*o+2*a)+.095*ot(121*o-4*a)+n*.13,c=cs((.48-.81*s+l)*wn(a,.45,.76)*(1-wn(a,.8,.95)),0,1),u=Xi([48,22,15],[255,162,52],c);return Xi([22,14,15],u,wn(a,.48,.53))},.25)}function Nv(i,e,t,n,r,s){let a=Tn(i,53,-2,81);a.rotation.y=.35,a.scale.set(1,1,.61),yr(a,n,0,0,-4,25.2,25.4,22);let o=r(Tn(a),"Gaze"+s);yr(o,un(16774639),0,0,0,24,24,24);let l=ni(48,14,(u,f)=>{let p=-2*Rt*u,h=f*18.7;return[h*tn(p),h*ot(p),Ol(24.4**2-h*h)]});for(let u=0;u<l.attributes.position.count;u++){let f=l.attributes.position;l.attributes.uv.setXY(u,.5+f.getX(u)/37.4,.5+f.getY(u)/37.4)}l.computeVertexNormals(),an(o,l,t);let c=[];for(let u of[1,-1]){let f=r(Tn(a),(u>0?"Upper":"Lower")+s);c.push(f);let p=(y,m,d)=>[d*ot(y),d*tn(y)*ot(m),d*tn(y)*tn(m)],h=ni(36,12,(y,m)=>p((y-.5)*Rt,u*m*1.65,24.95)),g=un(u>0?10178871:10900532);g.roughness=.76,g.side=vt,an(f,h,g),vr(f,n,u>0?1.25:.6,...Array.from({length:19},(y,m)=>p((m/18-.5)*Rt,0,25.1))),u>0&&vr(f,n,.9,[20,0,15],[23,0,11],[26,1,6],[28,3,4])}return{globe:o,lids:c}}function Uv(i,e,t){let n=Tn(i,0,62,79);n.rotation.x=-.63;let r=new ir;r.moveTo(0,-23);for(let[o,l,c,u,f,p]of[[7,-10,15,-12,21,-6],[41,-10,39,20,16,15],[10,23,-10,23,-16,15],[-39,20,-41,-10,-21,-6],[-15,-12,-7,-10,0,-23]])r.bezierCurveTo(o,l,c,u,f,p);an(n,new jr(r,{steps:1,depth:3,bevelSize:1,bevelThickness:1,bevelSegments:2}),t);let s=new Yn(r.getPoints(10).map(o=>new Du(o.x,o.y,4)),!0);an(n,new Kr(s,96,1.2,8,!0),e);for(let o of[-1,1])vr(n,e,1.15,[21*o,-6,4],[19*o,0,4],[23*o,3,4],[25*o,1,4],[24*o,0,4]);yr(n,e,0,4,6,8,8,6);let a=ni(24,18,(o,l)=>{let c=2*o-1,u=ot(o*Rt)**.48;return[17*c,8*c*c+6*u*tn(2*Rt*l),10-6*u*ot(2*Rt*l)]});an(n,a,e)}function Fv(i,e,t){let n=Tn(i,0,-31,110),r=new ir;r.moveTo(0,-7),r.bezierCurveTo(3,-3,17,1,14,6),r.bezierCurveTo(12,10,6,5,0,5),r.bezierCurveTo(-6,5,-12,10,-14,6),r.bezierCurveTo(-17,1,-3,-3,0,-7),an(n,new jr(r,{depth:2,bevelSize:1.8,bevelThickness:2,bevelSegments:5}),e);for(let c of[-1,1])yr(n,un(11358267),c*8,.4,3.7,4.3,1.3,1).rotation.z=c*.47;vr(i,un(9062713),.65,[0,-36,112],[0,-39,110],[0,-43,108]);function s(c,u,f,p){let h=2*c-1,g=h*(26+4*p),y=ot(Rt*c),m=-43-4*ot(Rt*gr(h))+(3+6*p)*h*h-(1.9+18*f)*y*u;return[g,m,us(g,m)+1.85]}let a=ni(32,8,(c,u)=>s(c,1-u,0,0));a.morphAttributes.position=[[1,0],[0,1]].map(([c,u])=>ni(32,8,(f,p)=>s(f,1-p,c,u)).attributes.position);let o=[];for(let c=0;c<=8;c++)for(let u=0;u<=32;u++){let f=wn(ot(Rt*u/32)-c*.18,.28,.66);o.push(.08+.61*f,.013+.13*f,.01+.14*f)}a.setAttribute("color",new et(o,3));let l=un(16777215,0,.75);return l.vertexColors=!0,t(an(i,a,l),"Mouth","morphTargetInfluences")}function Uu(){let i=new Wt;i.name="Lucky",i.scale.setScalar(.001);let e=[],t=[];function n(M,x,S="quaternion"){return M.name=x,e.push([M,S]),M}let r=n(Tn(i,0,8),"Face"),s=un(16760165,.52,.31),a=un(8736813,.49,.32),o=un(12264735,.29,.29),l=un(16749951,.03,.38),c=un(3741969),u=new Un({color:16776434}),f=un(16759964);f.emissive.set(16741201),f.emissiveIntensity=.85,Pv(r),Uv(r,s,o);let p=Fv(r,l,n),h=un(13741463,.12,.6);xr(i,a,[[27,-119],[27,-93],[33,-90],[33,-80]]);for(let M=0;M<3;M++)xr(i,M===1?c:s,[[26,0],[29,1],[29,3],[26,4]],0,-100-M*7);xr(i,s,[[0,-154],[46,-154],[49,-152],[50,-149],[49,-146],[46,-145],[44,-122],[44,-117],[40,-114],[25,-114]]),xr(i,o,[[48,-149],[50,-147],[50,-137],[48,-124],[45,-118],[41,-118]]);let g=Lv();for(let M of[-1,1]){let C=function(N,B,...X){let ie=new Yn(X.map(([oe,xe])=>new Du(oe,xe,0)));vr(x,N,B,...ie.getPoints(22).map(({x:oe,y:xe})=>[oe,xe,us(oe,xe)+.1]))},x=Tn(r);x.scale.x=M;let S=M>0?"R":"L";Iv(x,s,o,a),C(h,.33,[48,86],[39,69],[29,49],[23,24],[22,1],[24,-12],[20,-21]),C(h,.34,[94,-32],[83,-41],[59,-46],[45,-52],[38,-69],[22,-98]),C(s,.95,[91,-35],[84,-40],[72,-44]),C(u,.55,[88,-37.5],[83,-40.5],[75,-43.4]);let A=n(Tn(x,92,49,-4),"Ear"+S),P=n(an(A,g.geo,M>0?g.fabric.clone():g.fabric),"Silk"+S,"morphTargetInfluences"),H=Tn(x,88,44,40);H.rotation.y=.63,yr(H,a,0,0,0,22,24,13);let R=xr(H,s,[[0,7],[17,7],[17,14],[16,17],[14,18],[13,17],[0,17]]);R.rotation.x=Rt/2,an(H,new Di(9,9,2),o,0,0,17);let{globe:F,lids:O}=Nv(x,M,Dv(M),c,n,S),L=n(Tn(x,52,33,us(52,33)+3.6),"Brow"+S);L.rotation.y=.54;let D=ni(20,10,(N,B)=>{let X=2.8*ot(Rt*N)**.55;return[(N-.5)*34,3*ot(Rt*N)-4*N+X*tn(B*2*Rt),-3*(2*N-1)**2-X*ot(B*2*Rt)]});an(L,D,un(6631453)),t.push({sign:M,ear:A,ribbon:P,globe:F,lids:O,brow:L});for(let N=0;N<3;N++){let B=60+N*5,X=-33+N*.4;yr(x,f,B,X,us(B,X)+.5,1.5,3.9,1.6).rotation.z=.43}for(let[N,B]of[[0,0],[4,0],[-4,0],[2,4],[-2,4],[2,-4],[-2,-4]]){let X=57+N,ie=-60+B;yr(x,a,X,ie,us(X,ie),1.3,1.3,1.3)}vr(i,u,1.35,[M*18,-133,46.4],[M*25,-133,43],[M*32,-133,38])}let y,m,d;function _(){y=null}function b(M,x,S,C){(!y||m!==M||d!==x)&&(y=Tp(M,x),m=M,d=x);let A=y[C];r.quaternion.copy(A.q),r.rotateZ(S.tilt*Rt/180);let P=cs(S.grin*.006+A.smile*.78,0,1);p.morphTargetInfluences[0]=A.open,p.morphTargetInfluences[1]=P;for(let{sign:H,ear:R,ribbon:F,globe:O,lids:L,brow:D}of t){let N=H>0?A.earR:A.earL,B=H>0?A.right:A.left,X=1-(1-S.blink*.01)*(1-B)*(1-.13*A.smile),ie=(S.swing??100)*.01,oe=-H*.66*r.quaternion.z;L[0].rotation.x=-1.16+1.27*X,L[1].rotation.x=.83-.73*X-.13*P*(1-X),O.rotation.set(-.015+.04*A.open,-.165-.026*P-.17*H*A.q.y,0),D.rotation.set(0,.54,.13*P-.16*A.open+H*.12*A.asym),R.rotation.set(-.05+ie*N.root*.44,.05*N.flex*ie,cs(S.ear*Rt/180+(N.root+oe)*ie,-.175,1.42)),F.morphTargetInfluences[0]=cs(-N.flex*ie,0,1),F.morphTargetInfluences[1]=cs(N.flex*ie,0,1)}}let v=e.map(([M,x])=>M[x].clone?.()??M[x].slice());function E(M,x,S,C,A){b(M,x,S,C);let P=M.pts[C+1];if(P===void 0||!(A>M.pts[C]))return;let H=cs((A-M.pts[C])/(P-M.pts[C]),0,1);e.forEach(([R,F],O)=>{F==="quaternion"?v[O].copy(R[F]):v[O].splice(0,2,...R[F])}),b(M,x,S,C+1),e.forEach(([R,F],O)=>{if(F==="quaternion")R[F].slerp(v[O],1-H);else for(let L=0;L<2;L++)R[F][L]=pt.lerp(v[O][L],R[F][L],H)})}return{root:i,update:b,sample:E,tracks:e,invalidate:_}}var Ae=i=>document.getElementById(i),At=(i,e)=>Ae(i).hidden=!e,Mi=(i,e)=>i.classList.toggle("active",e),Fu=["pitch","yaw","roll","mix","blink","smile","brows","pucker"],Ou=["frequency","damping","kick","height","gravity","bounce"],Pp=new Promise(i=>{try{let e=indexedDB.open("GNMStudioEdits",1);e.onupgradeneeded=()=>e.result.createObjectStore("models"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function Ov(){let i=await Pp;return i?new Promise(e=>{let t=i.transaction("models").objectStore("models").getAll();t.onsuccess=()=>e(new Map(t.result.map(n=>[n.key,n.state]))),t.onerror=()=>e(new Map)}):new Map}async function Ip({scene:i,model:e,camera:t,canvas:n,play:r,seek:s,frame:a,time:o,redraw:l,resize:c,notify:u,solid:f,portrait:p,viewMaterial:h}){let g=await Ov(),y=new Map,m,d,_,b,v="view",E="raise",M=!1,x=1,S=!0,C=null,A,P,H=Il();i.add(H.mesh);let R=()=>v==="wear",F=new or(16774635,16767935,1.12);F.visible=!1,i.add(F);let O={tilt:10,ear:0,swing:100,blink:0,grin:40},L={tilt:"tilt",ear:"ear",swing:"swing",lambBlink:"blink",grin:"grin"};function D(U){d.sheep={...O,...d.sheep,...U}}let N=!1,B=null,X,ie,oe=f.clone();oe.color.set(16777215),oe.vertexColors=!0;let xe=()=>v==="sculpt"||v==="rig"&&M&&d.bound,q=new Wt,ue=new qr(new yt,new nr({color:7726288,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}));ue.renderOrder=9,q.add(ue);let Me=xp.map(()=>{let U=new Ct(new Ni(.004,12,8),new Un({depthTest:!1,depthWrite:!1,transparent:!0}));return U.renderOrder=10,q.add(U),U}),Pe=new ea(.54,18,7265224,4284524);Pe.material.transparent=!0,Pe.material.opacity=.65,Pe.visible=q.visible=!1,i.add(Pe,q);let ye=new Un({vertexColors:!0,side:vt}),ce=[2181518,5038546,16765784,16737601].map(U=>new Ge(U)),we=Array.from({length:256},(U,k)=>{let Q=k/85,ee=Math.min(2,Math.floor(Q));return ce[ee].clone().lerp(ce[ee+1],Q-ee)});function me(){b.undo.push(structuredClone(d)),b.undo.length>18&&b.undo.shift(),b.redo=[]}async function Oe(){let U=_,k=d;g.set(U,k);let Q=await Pp,ee=j=>{_===U&&(Ae("saved").textContent=j)};if(!Q){ee("\u4EC5\u672C\u6B21\u4F1A\u8BDD");return}try{let j=Q.transaction("models","readwrite");j.objectStore("models").put({key:U,state:k},U),j.oncomplete=()=>ee("\u5DF2\u4FDD\u5B58\u5230\u672C\u673A"),j.onabort=()=>ee("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}catch{ee("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}}function Xe(U){let k=pr(d,U,m.pts);for(let[ee,j]of Fu.entries()){let $=Ae(j);if(ee<3){let[ae,_e]=x===4?[[-3,16],[-5,5],[-4,4]][ee]:x===2||x===3?[-30,30]:[[-45,45],[-65,65],[-45,45]][ee];$.min=ae,$.max=_e}$.value=k[ee>=3?12+ee:x*3+ee]??0,le($)}let Q=d.keys.some(ee=>ee.frame===U);Ae("keyAdd").textContent=Q?"\u66F4\u65B0\u5173\u952E\u5E27":"\u6DFB\u52A0\u5173\u952E\u5E27",Ae("keyDel").disabled=Ae("keyMove").disabled=!Q,Ae("keyFrame").value=U+1,document.querySelectorAll("[data-frame]").forEach(ee=>ee.classList.toggle("selected",+ee.dataset.frame===U)),document.querySelectorAll("#keyList button").forEach(ee=>Mi(ee,+ee.dataset.frame===U))}function te(U=a()){if(!m)return;if(H.mesh.visible=!1,P&&(P.root.visible=R()),R()){e.visible=Pe.visible=q.visible=!1,F.visible=!0,A&&(A.root.visible=!1),l();return}if(e.visible=v!=="sheep",F.visible=!e.visible,A&&(A.root.visible=!e.visible),!e.visible){A??=Uu(),A.root.parent||i.add(A.root),A.sample(m,d,d.sheep||O,U,o()),q.visible=Pe.visible=!1,l();return}A?.invalidate();let k=m.geo,Q=k.attributes.position,ee=N?{...d,look:null}:d;m.evaluate(ee,U,Q.array),Q.needsUpdate=!0,k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingBox=null,H.apply(ee.look,ba(m.centers));let j=v==="rig"&&M&&d.bound;if((X!==m.tint||ie!==f.color.getHex())&&(B=gp(m,ee.look,f.color),X=m.tint,ie=f.color.getHex()),v==="look"){let $=pp(m,_a,(d.look||xa()).target);Ae("ratingValue").textContent=$.value,Ae("metrics").textContent="\u5747\u8861 "+$.balance+" \xB7 \u8F6E\u5ED3 "+$.match+" \xB7 \u5BBD\u5EA6\u6BD4 "+$.ratio+"%"}if(j){k.attributes.color===B&&k.deleteAttribute("color"),k.attributes.color||k.setAttribute("color",new Et(new Float32Array(Q.count*3),3));let $=k.attributes.color;for(let ae=0;ae<Q.count;ae++){let _e=we[Math.round(255*m.weight(d,m.map[ae],x))];$.setXYZ(ae,_e.r,_e.g,_e.b)}$.needsUpdate=!0}if(j||(B?k.setAttribute("color",B):k.deleteAttribute("color")),e.material=j?ye:B&&h()===f?oe:h(),q.visible=d.bound&&S&&!j&&(v==="rig"||v==="keys"),q.visible){let $=m.centers;ue.geometry.setFromPoints([$[0],$[1],$[1],$[2],$[1],$[3],$[1],$[4]]),ue.geometry.computeBoundingSphere(),Me.forEach((ae,_e)=>{ae.position.copy($[_e]),ae.material.color.set(_e===x?16759909:7599829),ae.scale.setScalar(_e===x?1.45:1)})}Pe.visible=d.physics==="drop",Pe.position.y=m.floor-1e-4,(v==="rig"||v==="keys")&&Xe(U),l()}function le(U){U.parentElement.querySelector("output").textContent=U.value+U.dataset.unit}function fe(U){r(!1),s(m.pts[U])}function Ie(){Ae("markers").replaceChildren(),Ae("keyList").replaceChildren();function U(k,Q){let ee=document.createElement("button");if(ee.dataset.frame=k.frame,ee.title=(Q?"\u51B2\u51FB":"\u5173\u952E\u5E27")+" \xB7 \u7B2C "+(k.frame+1)+" \u5E27",ee.setAttribute("aria-label",ee.title),ee.style.left=100*m.pts[k.frame]/m.end+"%",Q&&(ee.className="hit"),ee.onclick=()=>fe(k.frame),Ae("markers").append(ee),!Q){let j=document.createElement("button");j.dataset.frame=k.frame,j.textContent="\u25C6 "+(k.frame+1),j.onclick=ee.onclick,Ae("keyList").append(j)}}d.keys.forEach(k=>U(k,!1)),d.physics==="spring"&&d.impulses.forEach(k=>U(k,!0))}function ve(){let U=v!=="view",k=v==="sculpt",Q=v==="rig",ee=v==="keys",j=v==="physics",$=Q&&M&&d.bound;document.body.classList.toggle("editing",U),document.body.classList.toggle("timeline",m.photo&&(v==="sheep"||ee||j||d.keys.length>0||d.physics!=="off")),document.body.classList.toggle("brushing",xe()),xe()||At("ring",!1);for(let _e of Ae("toolbox").children)Mi(_e,_e.dataset.tool===v),_e.dataset.tool===v&&(Ae("toolName").textContent=_e.textContent.trim());document.body.classList.toggle("trying",R()),At("dressTools",R()),R()&&(P??=wp({scene:i,portrait:p,redraw:l,notify:u}),Pt(),P.enter(d.look));let ae=v==="sheep";if(ae&&(A??=Uu()),document.body.classList.toggle("lamb",ae),At("sheepTools",ae),At("lambPlay",ae),ae)for(let[_e,z]of Object.entries(L))Ae(_e).value=d.sheep?.[z]??O[z],le(Ae(_e));At("clearEdit",!ae),At("lookTools",v==="look"),v==="look"&&Pt(),At("editor",U),At("brushTools",k||$),At("brushType",k),At("symLabel",k),At("clearSculpt",k),At("rigTools",Q||ee),At("bind",Q),At("bound",d.bound||ee),At("boneMode",Q),At("rotations",!$),At("weightInfo",$),At("mixLabel",!m.photo),At("keyTools",ee),At("physicsTools",j),At("spring",d.physics==="spring"),At("drop",d.physics==="drop"),At("simPlay",d.physics!=="off"),Ae("skinExport").disabled=ae||!d.bound,Ae("bind").textContent=d.bound?"\u5DF2\u7ED1\u5B9A \xB7 \u89E3\u9664\u7ED1\u5B9A":"\u81EA\u52A8\u7ED1\u5B9A 5 \u6839\u9AA8\u9ABC",Mi(Ae("bind"),d.bound),Mi(Ae("poseMode"),!M),Mi(Ae("weightMode"),M),Mi(Ae("showBones"),S),Ae("showBones").textContent=S?"\u9690\u85CF\u9AA8\u67B6":"\u663E\u793A\u9AA8\u67B6";for(let _e of Ae("simMode").children)Mi(_e,_e.dataset.sim===d.physics);for(let _e of Ou)Ae(_e).value=d[_e],le(Ae(_e));Ae("curve").value=d.curve,Ae("joint").value=x,Ae("keyFrame").max=m.pts.length,Ae("undo").disabled=!b.undo.length,Ae("redo").disabled=!b.redo.length,Ae("guide").textContent=ae?"\u5C0F\u7F8A\u8DDF\u968F\u5F53\u524D\u5934\u50CF\u8F6C\u5934\u3001\u7728\u773C\u548C\u5F20\u5634\u3002\u53EF\u901A\u8FC7\u52A8\u753B\u5173\u952E\u5E27\u81EA\u5B9A\u4E49\u52A8\u4F5C\uFF0C\u6216\u5BFC\u51FA\u5C0F\u7F8A\u52A8\u753B GLB\u3002":v==="look"?"\u53C2\u6570\u4F5C\u7528\u4E8E\u6240\u6709\u5E27\u3002\u53D1\u675F\u4F1A\u8DDF\u968F\u5934\u90E8\u8FD0\u52A8\uFF0C\u5E74\u9F84\u6ED1\u5757\u8868\u793A\u6548\u679C\u5F3A\u5EA6\u3002\u957F\u6309\u5BF9\u6BD4\u53EF\u6682\u65F6\u9690\u85CF\u9020\u578B\u3002":k?"\u5DE6\u952E\u6D82\u62B9\uFF0CAlt \u62D6\u52A8\u65CB\u8F6C\u3002\u96D5\u523B\u504F\u79FB\u5E94\u7528\u4E8E\u6B64\u6A21\u578B\u7684\u6240\u6709\u5E27\u3002":$?"\u5728\u8868\u9762\u6D82\u62B9\u589E\u52A0\u6240\u9009\u9AA8\u9ABC\u7684\u5F71\u54CD\uFF0C\u5176\u4ED6\u6743\u91CD\u81EA\u52A8\u5F52\u4E00\u5316\u3002":Q?"\u81EA\u52A8\u6620\u5C04\u9888\u90E8\u3001\u5934\u90E8\u3001\u53CC\u773C\u53CA\u4F30\u7B97\u7684\u4E0B\u988C\u3002\u6A59\u8272\u4E3A\u5F53\u524D\u9AA8\u9ABC\uFF0C\u53EF\u70B9\u51FB\u5207\u6362\u3002":ee?"\u5728\u65F6\u95F4\u8F74\u5B9A\u4F4D\uFF0C\u8C03\u6574\u59FF\u6001\u5E76\u6DFB\u52A0\u9996\u4E2A\u5173\u952E\u5E27\u3002\u4E4B\u540E\u8C03\u6574\u4F1A\u81EA\u52A8\u63D2\u5165\u6216\u66F4\u65B0\u5173\u952E\u5E27\u3002":d.physics==="drop"?"\u6CBF\u7AD6\u76F4\u65B9\u5411\u81EA\u7531\u843D\u4F53\uFF0C\u6700\u4F4E\u70B9\u78B0\u649E\u5730\u9762\u540E\u53CD\u5F39\u3002":d.physics==="spring"?"\u5728\u5F53\u524D\u5E27\u65BD\u52A0\u51B2\u51FB\uFF0C\u9762\u988A\u6309\u963B\u5C3C\u5F39\u7C27\u6A21\u578B\u56DE\u5F39\u3002\u84DD\u70B9\u6807\u8BB0\u51B2\u51FB\u65F6\u523B\u3002":"\u9009\u62E9\u4E00\u79CD\u4EFF\u771F\uFF0C\u7ED3\u679C\u53EF\u9010\u5E27\u67E5\u770B\u6216\u70D8\u7119\u4E3A\u52A8\u753B GLB\u3002",Ae("hint").textContent=xe()?"\u5DE6\u952E\u6D82\u62B9 \xB7 Alt \u62D6\u52A8\u65CB\u8F6C \xB7 Ctrl+Z \u64A4\u9500":"\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB",Ie(),c(),te()}function qe(){ve(),Oe()}function Te(U){r(!1),me(),U(),qe()}function J(U){let k=U?b.redo:b.undo,Q=U?b.undo:b.redo;k.length&&(r(!1),Q.push(d),d=k.pop(),M=!1,qe())}Ae("undo").onclick=()=>J(!1),Ae("redo").onclick=()=>J(!0),window.addEventListener("keydown",U=>{(U.ctrlKey||U.metaKey)&&U.code==="KeyZ"&&!C&&!R()&&U.target.type!=="number"&&(U.preventDefault(),J(U.shiftKey))}),Ae("clearEdit").onclick=()=>Te(()=>{d=va(),M=!1}),Ae("clearSculpt").onclick=()=>Te(()=>d.offset.fill(0)),Ae("resetWeight").onclick=()=>Te(()=>d.weights.clear()),Ae("bind").onclick=()=>Te(()=>{d.bound=!d.bound,M=!1}),Ae("poseMode").onclick=()=>{M=!1,ve()},Ae("weightMode").onclick=()=>{r(!1),M=!0,ve()},Ae("showBones").onclick=()=>{S=!S,ve()};function se(U){x=U,Ae("joint").value=U,te()}Ae("joint").onchange=()=>{se(+Ae("joint").value),Ae("joint").blur()};for(let U of Ae("toolbox").children)U.onclick=()=>{let k=R();N=!1,r(!1),v=U.dataset.tool,R()!==k&&Ae("reset").click(),v==="look"&&Ae("modes").firstElementChild.click(),M=!1,v==="keys"&&!d.bound&&(me(),d.bound=!0,Oe()),ve(),document.querySelector("aside").scrollTop=0};for(let U of Ae("brushType").children)U.onclick=()=>{E=U.dataset.brush;for(let k of Ae("brushType").children)Mi(k,k===U)};for(let U of["radius","pressure"])Ae(U).oninput=()=>le(Ae(U)),le(Ae(U));function be(U,k){d.keys=d.keys.filter(Q=>Q.frame!==U),d.keys.push({frame:U,pose:k}),d.keys.sort((Q,ee)=>Q.frame-ee.frame)}function V(U){d.keys.length?be(a(),U):d.pose=U}for(let U of[...Fu,...Ou]){let k=Ae(U),Q=!1;k.oninput=()=>{if(r(!1),Q||(me(),Q=!0),Ou.includes(U))d[U]=+k.value;else{let ee=pr(d,a(),m.pts),j=Fu.indexOf(U);ee[j>=3?12+j:x*3+j]=+k.value,d.bound=!0,V(ee)}le(k),U==="height"&&c(),te()},k.onchange=()=>{Q&&(Q=!1,qe())}}Ae("zero").onclick=()=>Te(()=>V(Pl())),Ae("keyAdd").onclick=()=>Te(()=>{d.bound=!0,be(a(),pr(d,a(),m.pts))}),Ae("keyDel").onclick=()=>Te(()=>{d.keys=d.keys.filter(U=>U.frame!==a()),d.keys.length||(d.pose=Pl())}),Ae("curve").onchange=()=>Te(()=>d.curve=Ae("curve").value),Ae("keyMove").onclick=()=>{let U=+Ae("keyFrame").value-1;if(!Number.isInteger(U)||U<0||U>=m.pts.length||d.keys.some(k=>k.frame===U))return u("\u8BF7\u8F93\u5165\u8303\u56F4\u5185\u672A\u5360\u7528\u7684\u5E27\u53F7");Te(()=>{d.keys.find(k=>k.frame===a()).frame=U,d.keys.sort((k,Q)=>k.frame-Q.frame)}),fe(U)},Ae("keyPrev").onclick=()=>fe(d.keys.filter(U=>U.frame<a()).at(-1)?.frame??0),Ae("keyNext").onclick=()=>fe(d.keys.find(U=>U.frame>a())?.frame??m.pts.length-1);for(let U of Ae("simMode").children)U.onclick=()=>{Te(()=>{d.physics=U.dataset.sim,d.physics==="spring"&&!d.impulses.length&&d.impulses.push({frame:0,kick:d.kick})}),fe(0)};Ae("impulse").onclick=()=>{a()===m.pts.length-1&&fe(0),Te(()=>{d.impulses=d.impulses.filter(U=>U.frame!==a()),d.impulses.push({frame:a(),kick:d.kick})}),r(!0)},Ae("clearHits").onclick=()=>Te(()=>d.impulses=[]),Ae("simPlay").onclick=()=>{fe(0),r(!0)};for(let[U,k]of Object.entries(L)){let Q=Ae(U),ee=!1;Q.oninput=()=>{ee||(me(),ee=!0),D({[k]:+Q.value}),le(Q),te()},Q.onchange=()=>{ee&&(ee=!1,qe())}}let lt={cute:{tilt:18,ear:7,blink:0,grin:80},laugh:{tilt:-6,ear:24,blink:90,grin:100},listen:{tilt:0,ear:65,blink:0,grin:20}};for(let U of document.querySelectorAll("[data-lamb]"))U.onclick=()=>Te(()=>D(lt[U.dataset.lamb]));Ae("lambReset").onclick=()=>Te(()=>delete d.sheep),Ae("lambPlay").onclick=()=>{fe(0),r(!0)};let ze={slim:{width:-75},full:{width:75},pretty:{beauty:78},young:{age:-85},old:{age:90}},ut=["#201c21","#654031","#bb7942","#ead5af","#a73645","#6652aa"],ge=U=>d.look={...xa(),...d.look,...U};function Pt(){let U={...xa(),...d.look};for(let k in U){let Q=Ae(k);Q.value=U[k],Q.type==="range"&&le(Q)}At("lengthRow",mr.includes(U.cut)),At("bangsRow",mr.includes(U.cut)),At("hairOptions",U.cut!=="none");for(let k of document.querySelectorAll("[data-dye]"))Mi(k,k.dataset.dye===U.dye)}for(let U of document.querySelectorAll("[data-preset]"))U.onclick=()=>Te(()=>ge(ze[U.dataset.preset]));for(let U of ut){let k=document.createElement("button");k.dataset.dye=U,k.title=U,k.style.background=U,k.onclick=()=>Te(()=>ge({dye:U})),Ae("dyes").insertBefore(k,Ae("dye"))}for(let U of Object.keys(xa())){let k=Ae(U),Q=!1;if(U==="cut"){k.onchange=()=>Te(()=>ge({cut:k.value}));continue}k.oninput=()=>{Q||(r(!1),me(),Q=!0),ge({[U]:U==="dye"?k.value:+k.value}),k.type==="range"&&le(k),U==="hairLength"&&c(),te()},k.onchange=()=>{Q&&(Q=!1,qe())}}Ae("repair").onclick=()=>Te(()=>ge({cut:"part",line:6,volume:65})),Ae("shuffleLook").onclick=()=>Te(()=>{let U=k=>k[Math.floor(Math.random()*k.length)];ge({cut:U(["crop","back","fringe","part",...mr]),dye:U(ut),width:U([-50,0,50]),beauty:U([20,60,90]),age:U([-60,0,60])})}),Ae("resetLook").onclick=()=>Te(()=>delete d.look),Ae("compareLook").onpointerdown=U=>{U.target.setPointerCapture(U.pointerId),N=!0,te()},Ae("compareLook").onlostpointercapture=()=>{N=!1,te()};let We=new $s,Ke=new de,I=Ae("ring");function w(U){let k=n.getBoundingClientRect(),Q=U.clientX-k.left,ee=U.clientY-k.top;if(Ke.set(Q/k.width*2-1,1-2*ee/k.height),We.setFromCamera(Ke,t),xe()){let j=2*+Ae("radius").value*.001*k.height*t.zoom/(t.top-t.bottom);Object.assign(I.style,{left:Q+"px",top:ee+"px",height:j+"px",width:j+"px"}),At("ring",!U.altKey)}}function Z(U,k){let Q=+Ae("pressure").value/100;m.brush(d,U,M?"weight":E,+Ae("radius").value*.001,Q,!M&&Ae("sym").checked,x,k),te()}n.addEventListener("pointerdown",U=>{if(U.button!==0||U.altKey||C)return;if(w(U),q.visible){let Q=We.intersectObjects(Me,!1)[0];if(Q){U.stopImmediatePropagation(),se(Me.indexOf(Q.object));return}}if(!xe())return;let k=We.intersectObject(e,!1)[0];k&&(U.stopImmediatePropagation(),U.preventDefault(),r(!1),n.setPointerCapture(U.pointerId),me(),C={id:U.pointerId,point:k.point,plane:new rn().setFromNormalAndCoplanarPoint(We.ray.direction,k.point)},(E!=="grab"||M)&&Z(k.point))},!0),n.addEventListener("pointermove",U=>{if(xe()&&(w(U),!(!C||C.id!==U.pointerId)))if(U.stopImmediatePropagation(),E==="grab"&&!M){let k=We.ray.intersectPlane(C.plane,new G);if(!k)return;Z(C.point,k.clone().sub(C.point).toArray()),C.point=k}else{let k=We.intersectObject(e,!1)[0];k&&Z(k.point)}},!0),n.addEventListener("pointerleave",()=>At("ring",!1));for(let U of["pointerup","lostpointercapture","pointercancel"])n.addEventListener(U,k=>{C?.id===k.pointerId&&(C=null,k.stopImmediatePropagation(),qe())},!0);return{attach(U,k,Q,ee,j,$){N=!1,_=U+(k?"-photo":"-motion"),d=g.get(_)||va(),y.has(_)||y.set(_,{undo:[],redo:[]}),b=y.get(_),x=1;for(let ae of[d.pose,...d.keys.map(_e=>_e.pose)]){for(;ae.length<20;)ae.push(0);ae[12]=pt.clamp(ae[12],-3,16),ae[13]=pt.clamp(ae[13],-5,5),ae[14]=pt.clamp(ae[14],-4,4)}m=new os(U,Q,ee,j,k),m.end=$,M=!1,Ae("saved").textContent=g.has(_)?"\u5DF2\u6062\u590D\u7F16\u8F91":"\u672A\u4FEE\u6539",v==="keys"&&!d.bound&&(v="view"),ve()},render:te,colors:()=>B,sheep:()=>v==="sheep"?A.root:null,lambClip(){let U=A.tracks.map(()=>[]);for(let k=0;k<m.pts.length;k++)A.update(m,d,d.sheep||O,k),A.tracks.forEach(([Q,ee],j)=>U[j].push(...Q[ee].toArray?.()??Q[ee]));return te(),new ar("Lucky",m.end,A.tracks.map(([k,Q],ee)=>{let j=Q==="quaternion"?Kn:Fi;return new j(k.name+"."+Q,[...m.pts,m.end],[...U[ee],...U[ee].slice(-U[ee].length/m.pts.length)])}))},painting:xe,allowPlay:()=>!R()&&(!m.photo||document.body.classList.contains("timeline")),wear:()=>R()?P.root:null,hair:()=>H.mesh.visible?H.mesh:null,padding:()=>v==="sheep"||R()?0:(d?.physics==="drop"?d.height*.001:0)+(d?.look&&d.look.cut!=="none"?.035:0),extraLength:()=>!R()&&v!=="sheep"&&["long","wave","pony"].includes(d.look?.cut)?Math.max(.02,(d.look.cut==="long"?.115:d.look.cut==="wave"?.068:.035)+((d.look.hairLength??50)-50)*.0014):0,bake(){let U=new Float32Array(m.stride*m.pts.length),k=H.mesh.visible?{mesh:H.mesh,translations:[],rotations:[]}:null;for(let Q=0;Q<m.pts.length;Q++)if(m.evaluate(d,Q,U.subarray(Q*m.stride,(Q+1)*m.stride)),k){let ee=ba(m.centers);k.translations.push(...new G().setFromMatrixPosition(ee).toArray()),k.rotations.push(...new Ut().setFromRotationMatrix(ee).toArray())}return te(),{all:U,piece:k}},skin(){let U=m.skinned(d,a(),e.material===ye?h():e.material);return H.mesh.visible&&U.skeleton.bones[1].attach(H.mesh.clone()),U}}}var Lp={type:"change"},ku={type:"start"},Np={type:"end"},Bl=new pi,Dp=new rn,Bv=Math.cos(70*pt.DEG2RAD),Vt=new G,fn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,kl=class extends ta{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new Ut,this._lastTargetPosition=new G,this._quat=new Ut().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $r,this._sphericalDelta=new $r,this._scale=1,this._panOffset=new G,this._rotateStart=new de,this._rotateEnd=new de,this._rotateDelta=new de,this._panStart=new de,this._panEnd=new de,this._panDelta=new de,this._dollyStart=new de,this._dollyEnd=new de,this._dollyDelta=new de,this._dollyDirection=new G,this._mouse=new de,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zv.bind(this),this._onPointerDown=kv.bind(this),this._onPointerUp=Hv.bind(this),this._onContextMenu=Yv.bind(this),this._onMouseWheel=Wv.bind(this),this._onKeyDown=Xv.bind(this),this._onTouchStart=qv.bind(this),this._onTouchMove=Zv.bind(this),this._onMouseDown=Vv.bind(this),this._onMouseMove=Gv.bind(this),this._interceptControlDown=jv.bind(this),this._interceptControlUp=Kv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Lp),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=fn:n>Math.PI&&(n-=fn),r<-Math.PI?r+=fn:r>Math.PI&&(r-=fn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Vt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new G(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new G(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Bl.origin.copy(this.object.position),Bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bl.direction))<Bv?this.object.lookAt(this.target):(Dp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bl.intersectPlane(Dp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(Lp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?fn/60*this.autoRotateSpeed*e:fn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Vt.copy(r).sub(this.target);let s=Vt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-fn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(fn*this._rotateDelta.x/t.clientHeight),this._rotateUp(fn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new de,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function kv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Np),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Vv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(ku)}function Gv(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Wv(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Np))}function Xv(i){this.enabled!==!1&&this._handleKeyDown(i)}function qv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(ku)}function Zv(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function Yv(i){this.enabled!==!1&&i.preventDefault()}function jv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Up={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},ii=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Wu(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new rf(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let s=new Gu,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](s));s.setPlugins(a),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,r,s,t)})}},dt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},zu="KHR_mesh_quantization",vn={};vn[Lt]=dt.NEAREST;vn[ns]=dt.NEAREST_MIPMAP_NEAREST;vn[sa]=dt.NEAREST_MIPMAP_LINEAR;vn[Zt]=dt.LINEAR;vn[Bo]=dt.LINEAR_MIPMAP_NEAREST;vn[vi]=dt.LINEAR_MIPMAP_LINEAR;vn[Mn]=dt.CLAMP_TO_EDGE;vn[Fr]=dt.REPEAT;vn[Or]=dt.MIRRORED_REPEAT;var Fp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Jv=new Ge,Op=12,Qv=1179937895,$v=2,Bp=8,e_=1313821514,t_=5130562;function Si(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function n_(i){return new TextEncoder().encode(i).buffer}function i_(i){return Si(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function r_(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<i.itemSize;s++){let a;i.itemSize>4?a=i.array[r*i.itemSize+s]:(s===0?a=i.getX(r):s===1?a=i.getY(r):s===2?a=i.getZ(r):s===3&&(a=i.getW(r)),i.normalized===!0&&(a=pt.normalize(a,i.array))),n.min[s]=Math.min(n.min[s],a),n.max[s]=Math.max(n.max[s],a)}return n}function kp(i){return Math.ceil(i/4)*4}function Hu(i,e=0){let t=kp(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function Vu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function s_(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var Gu=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,l=r.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),u=Object.keys(o),f=Object.keys(l);if(u.length>0&&(a.extensionsUsed=u),f.length>0&&(a.extensionsRequired=f),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let p=new FileReader;p.readAsArrayBuffer(c),p.onloadend=function(){let h=Hu(p.result),g=new DataView(new ArrayBuffer(Bp));g.setUint32(0,h.byteLength,!0),g.setUint32(4,t_,!0);let y=Hu(n_(JSON.stringify(a)),32),m=new DataView(new ArrayBuffer(Bp));m.setUint32(0,y.byteLength,!0),m.setUint32(4,e_,!0);let d=new ArrayBuffer(Op),_=new DataView(d);_.setUint32(0,Qv,!0),_.setUint32(4,$v,!0);let b=Op+m.byteLength+y.byteLength+g.byteLength+h.byteLength;_.setUint32(8,b,!0);let v=new Blob([d,m,y,g,h],{type:"application/octet-stream"}),E=new FileReader;E.readAsArrayBuffer(v),E.onloadend=function(){t(E.result)}}}else if(a.buffers&&a.buffers.length>0){let p=new FileReader;p.readAsDataURL(c),p.onloadend=function(){let h=p.result;a.buffers[0].uri=h,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in s.gltfExtensions)t.extensions[a]=s.gltfExtensions[a],r[a]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new G;for(let r=0,s=e.count;r<s;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new G;for(let s=0,a=n.count;s<a;s++)r.fromBufferAttribute(n,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(h){return h.colorSpace===bt?function(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}:function(y){return y}}e instanceof Li&&(e=await this.decompressTextureAsync(e)),t instanceof Li&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,a=Math.max(r?r.width:0,s?s.width:0),o=Math.max(r?r.height:0,s?s.height:0),l=Vu();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let u=c.getImageData(0,0,a,o);if(r){c.drawImage(r,0,0,a,o);let h=n(e),g=c.getImageData(0,0,a,o).data;for(let y=2;y<g.length;y+=4)u.data[y]=h(g[y]/256)*256}if(s){c.drawImage(s,0,0,a,o);let h=n(t),g=c.getImageData(0,0,a,o).data;for(let y=1;y<g.length;y+=4)u.data[y]=h(g[y]/256)*256}c.putImageData(u,0,0);let p=(e||t).clone();return p.source=new fi(l),p.colorSpace=kn,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async buildNormalMapTextureAsync(e,t,n){e instanceof Li&&(e=await this.decompressTextureAsync(e));let r=e.image,s=Vu();s.width=r.width,s.height=r.height;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0,s.width,s.height);let o=a.getImageData(0,0,s.width,s.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),n&&(l[u+1]=255-l[u+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new fi(s),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,s){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case dt.BYTE:case dt.UNSIGNED_BYTE:o=1;break;case dt.SHORT:case dt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;s===dt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=kp(r*l),u=new DataView(new ArrayBuffer(c)),f=0;for(let g=n;g<n+r;g++){for(let y=0;y<e.itemSize;y++){let m;e.itemSize>4?m=e.array[g*e.itemSize+y]:(y===0?m=e.getX(g):y===1?m=e.getY(g):y===2?m=e.getZ(g):y===3&&(m=e.getW(g)),e.normalized===!0&&(m=pt.normalize(m,e.array))),t===dt.FLOAT?u.setFloat32(f,m,!0):t===dt.INT?u.setInt32(f,m,!0):t===dt.UNSIGNED_INT?u.setUint32(f,m,!0):t===dt.SHORT?u.setInt16(f,m,!0):t===dt.UNSIGNED_SHORT?u.setUint16(f,m,!0):t===dt.BYTE?u.setInt8(f,m):t===dt.UNSIGNED_BYTE&&u.setUint8(f,m),f+=o}f%l!==0&&(f+=l-f%l)}let p={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(p.target=s),s===dt.ARRAY_BUFFER&&(p.byteStride=l),this.byteOffset+=c,a.bufferViews.push(p),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let a=Hu(s.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,r(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,r){let s=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=dt.FLOAT;else if(e.array.constructor===Int32Array)o=dt.INT;else if(e.array.constructor===Uint32Array)o=dt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=dt.SHORT;else if(e.array.constructor===Uint16Array)o=dt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=dt.BYTE;else if(e.array.constructor===Uint8Array)o=dt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let l=r_(e,n,r),c;t!==void 0&&(c=e===t.index?dt.ELEMENT_ARRAY_BUFFER:dt.ARRAY_BUFFER);let u=this.processBufferView(e,o,n,r,c),f={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:r,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(f.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(f)-1}processImage(e,t,n,r="image/png"){if(e!==null){let s=this,a=s.cache,o=s.json,l=s.options,c=s.pending;a.images.has(e)||a.images.set(e,{});let u=a.images.get(e),f=r+":flipY/"+n.toString();if(u[f]!==void 0)return u[f];o.images||(o.images=[]);let p={mimeType:r},h=Vu();h.width=Math.min(e.width,l.maxTextureSize),h.height=Math.min(e.height,l.maxTextureSize);let g=h.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,h.height),g.scale(1,-1)),e.data!==void 0){t!==cn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let m=new Uint8ClampedArray(e.height*e.width*4);for(let d=0;d<m.length;d+=4)m[d+0]=e.data[d+0],m[d+1]=e.data[d+1],m[d+2]=e.data[d+2],m[d+3]=e.data[d+3];g.putImageData(new ImageData(m,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,h.width,h.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(s_(h,r).then(m=>s.processBufferViewImage(m)).then(m=>{p.bufferView=m})):p.uri=Vr.getDataURL(h,r);let y=o.images.push(p)-1;return u[f]=y,y}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:vn[e.magFilter],minFilter:vn[e.minFilter],wrapS:vn[e.wrapS],wrapT:vn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof Li&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=s.textures.push(l)-1;return r.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,r=this.json,s=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+s:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Si(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),f={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(f,u),o.pbrMetallicRoughness.metallicRoughnessTexture=f}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),o.emissiveTexture=p}}if(e.normalMap){let u=e.normalScale,f=u.x<0,p=s?u.y<0:u.y>0,h=e.normalMap;if(f||p){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let y=n.normalMaps.get(e.normalMap),m=`${f}:${p}`;y[m]===void 0&&(y[m]=await this.buildNormalMapTextureAsync(e.normalMap,f,p)),h=y[m]}let g={index:await this.processTextureAsync(h),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(g.scale=Math.abs(u.x)),this.applyTextureTransform(g,e.normalMap),o.normalTexture=g}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===vt&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=r.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,E=e.material.length;v<E;v++)r.push(e.material[v].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let a=e.geometry,o;e.isLineSegments?o=dt.LINES:e.isLineLoop?o=dt.LINE_LOOP:e.isLine?o=dt.LINE_STRIP:e.isPoints?o=dt.POINTS:o=e.material.wireframe?dt.LINES:dt.TRIANGLES;let l={},c={},u=[],f=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},h=a.getAttribute("normal");h!==void 0&&!this.isNormalizedNormalAttribute(h)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(h)));let g=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;let E=a.attributes[v];if(v=p[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(E))){c[v]=t.attributes.get(this.getUID(E));continue}g=null;let x=E.array;v==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=ii.Utils.toTypedBufferAttribute(E,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=ii.Utils.toTypedBufferAttribute(E,Float32Array));let S=this.processAccessor(g||E,a);S!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,E),c[v]=S,t.attributes.set(this.getUID(E),S))}if(h!==void 0&&a.setAttribute("normal",h),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],E=[],M={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)M[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let S={},C=!1;for(let A in a.morphAttributes){if(A!=="position"&&A!=="normal"){C||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),C=!0);continue}let P=a.morphAttributes[A][x],H=A.toUpperCase(),R=a.attributes[A];if(t.attributes.has(this.getUID(P,!0))){S[H]=t.attributes.get(this.getUID(P,!0));continue}let F=P.clone();if(!a.morphTargetsRelative)for(let O=0,L=P.count;O<L;O++)for(let D=0;D<P.itemSize;D++)D===0&&F.setX(O,P.getX(O)-R.getX(O)),D===1&&F.setY(O,P.getY(O)-R.getY(O)),D===2&&F.setZ(O,P.getZ(O)-R.getZ(O)),D===3&&F.setW(O,P.getW(O)-R.getW(O));S[H]=this.processAccessor(F,a),t.attributes.set(this.getUID(R,!0),S[H])}f.push(S),v.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&E.push(M[x])}l.weights=v,E.length>0&&(l.extras={},l.extras.targetNames=E)}let y=Array.isArray(e.material);if(y&&a.groups.length===0)return null;let m=!1;if(y&&a.index===null){let v=[];for(let E=0,M=a.attributes.position.count;E<M;E++)v[E]=E;a.setIndex(v),m=!0}let d=y?e.material:[e.material],_=y?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,E=_.length;v<E;v++){let M={mode:o,attributes:c};if(this.serializeUserData(a,M),f.length>0&&(M.targets=f),a.index!==null){let S=this.getUID(a.index);(_[v].start!==void 0||_[v].count!==void 0)&&(S+=":"+_[v].start+":"+_[v].count),t.attributes.has(S)?M.indices=t.attributes.get(S):(M.indices=this.processAccessor(a.index,a,_[v].start,_[v].count),t.attributes.set(S,M.indices)),M.indices===null&&delete M.indices}let x=await this.processMaterialAsync(d[_[v].materialIndex],a);x!==null&&(M.material=x),u.push(M)}m===!0&&a.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(s,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[zu])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];Up[r]&&Up[r].includes(n)&&(this.extensionsUsed[zu]=!0,this.extensionsRequired[zu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:pt.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.name),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=ii.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,a=[],o=[];for(let c=0;c<s.length;++c){let u=s[c],f=Mt.parseTrackName(u.name),p=Mt.findNode(t,f.nodeName),h=Fp[f.propertyName];if(f.objectName==="bones"&&(p.isSkinnedMesh===!0?p=p.skeleton.getBoneByName(f.objectIndex):p=void 0),!p||!h){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,y=u.values.length/u.times.length;h===Fp.morphTargetInfluences&&(y/=p.morphTargetInfluences.length);let m;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",y/=3):u.getInterpolation()===ui?m="STEP":m="LINEAR",o.push({input:this.processAccessor(new Et(u.times,g)),output:this.processAccessor(new Et(u.values,y)),interpolation:m}),a.push({sampler:o.length-1,target:{node:r.get(p),path:h}})}let l={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(s.bones.length*16),c=new nt;for(let f=0;f<s.bones.length;++f)o.push(n.get(s.bones[f])),c.copy(s.boneInverses[f]),c.multiply(e.bindMatrix).toArray(l,f*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Et(l,16)),joints:o,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(n.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Si(o,[0,0,0,1])||(s.rotation=o),Si(l,[0,0,0])||(s.translation=l),Si(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),i_(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(s.mesh=o)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(s)-1;if(r.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let f=await this.processNodeAsync(u);f!==null&&o.push(f)}}o.length>0&&(s.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,s)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,s=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],c=e.scale.toArray();Si(o,[0,0,0,1])||(a.rotation=o),Si(l,[0,0,0])||(a.translation=l),Si(c,[1,1,1])||(a.scale=c),a.extras={pivot:s.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let u=t.nodes.push(a)-1;r.set(e,u);let f={},p=[-s.x,-s.y,-s.z];if(Si(p,[0,0,0])||(f.translation=p),e.isMesh||e.isLine||e.isPoints){let y=await this.processMeshAsync(e);y!==null&&(f.mesh=y)}else e.isCamera&&(f.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let g=[t.nodes.push(f)-1];if(e.children.length>0){let y=[];for(let m=0,d=e.children.length;m<d;m++){let _=e.children[m];if(_.visible||n.onlyVisible===!1){let b=await this.processNodeAsync(_);b!==null&&y.push(b)}}y.length>0&&(f.children=y)}return a.children=g,await this._invokeAllAsync(function(y){y.writeNode&&y.writeNode(e,a)}),u}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new Pi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof Pi?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);if(e.length===1)for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);else for(let r=0;r<e.length;r++){let s=t.animations[r]||[];for(let a=0;a<s.length;++a)this.processAnimation(s[a],e[r])}await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Wu=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,s=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},Xu=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},qu=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),s.clearcoatTexture=a}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),s.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Zu=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Yu=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),s.iridescenceTexture=a}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},ju=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),s.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Ku=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),s.thicknessTexture=a}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Ju=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},Qu=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(Jv)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),s.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),s.specularColorTexture=a}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},$u=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),s.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),s.sheenColorTexture=a}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},ef=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(a,e.anisotropyMap),s.anisotropyTexture=a}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},tf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},nf=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),s.bumpTexture=a}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},rf=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,s=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),l=r.instanceColor?new Float32Array(r.count*3):null,c=new nt,u=new G,f=new Ut,p=new G,h=new Ge;for(let y=0;y<r.count;y++)r.getMatrixAt(y,c),c.decompose(u,f,p),u.toArray(s,y*3),f.toArray(a,y*4),p.toArray(o,y*3),l!==null&&(r.getColorAt(y,h),h.toArray(l,y*3));let g={TRANSLATION:n.processAccessor(new Et(s,3)),ROTATION:n.processAccessor(new Et(a,4)),SCALE:n.processAccessor(new Et(o,3))};l!==null&&(g._COLOR_0=n.processAccessor(new Et(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:g},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};ii.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),s=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){r[0]=e;for(let l=0;l<n;l++)s[l]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),s.set(a.evaluate(e),0),s.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),s.set(i.values,0),s.set(a.evaluate(e),i.values.length),o=r.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){r.set(i.times.slice(0,l+1),0),r[l+1]=e,r.set(i.times.slice(l+1),l+2),s.set(i.values.slice(0,(l+1)*n),0),s.set(a.evaluate(e),(l+1)*n),s.set(i.values.slice((l+1)*n),(l+2)*n),o=l+1;break}}return i.times=r,i.values=s,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let s=0;s<r.length;++s){let a=r[s],o=Mt.parseTrackName(a.name),l=Mt.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Ri)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let f;if(n[l.uuid]===void 0){f=a.clone();let h=new f.ValueBufferType(c*f.times.length);for(let g=0;g<f.times.length;g++)h[g*c+u]=f.values[g];f.name=(o.nodeName||"")+".morphTargetInfluences",f.values=h,n[l.uuid]=f,t.push(f);continue}let p=a.createInterpolant(new a.ValueBufferType(1));f=n[l.uuid];for(let h=0;h<f.times.length;h++)f.values[h*c+u]=p.evaluate(f.times[h]);for(let h=0;h<a.times.length;h++){let g=this.insertKeyframe(f,a.times[h]);f.values[g*c+u]=a.values[h]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new Et(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,r=i.count;n<r;n++)for(let s=0;s<i.itemSize;s++)t.setComponent(n,s,i.getComponent(n,s));return t}};var zl=class{parse(e){let t="",n=0,r=0,s=0,a=new G,o=new Ge,l=new G,c=new de,u=[];function f(g){let y=0,m=0,d=0,_=g.geometry,b=new $e,v=_.getAttribute("position"),E=_.getAttribute("normal"),M=_.getAttribute("uv"),x=_.getAttribute("color"),S=_.getIndex();if(t+="o "+g.name+`
`,g.material&&g.material.name&&(t+="usemtl "+g.material.name+`
`),v!==void 0)for(let C=0,A=v.count;C<A;C++,y++)a.fromBufferAttribute(v,C),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z,x!==void 0&&(o.fromBufferAttribute(x,C),ct.workingToColorSpace(o,bt),t+=" "+o.r+" "+o.g+" "+o.b),t+=`
`;if(M!==void 0)for(let C=0,A=M.count;C<A;C++,d++)c.fromBufferAttribute(M,C),t+="vt "+c.x+" "+c.y+`
`;if(E!==void 0){b.getNormalMatrix(g.matrixWorld);for(let C=0,A=E.count;C<A;C++,m++)l.fromBufferAttribute(E,C),l.applyMatrix3(b).normalize(),t+="vn "+l.x+" "+l.y+" "+l.z+`
`}if(S!==null)for(let C=0,A=S.count;C<A;C+=3){for(let P=0;P<3;P++){let H=S.getX(C+P)+1;u[P]=n+H+(E||M?"/"+(M?r+H:"")+(E?"/"+(s+H):""):"")}t+="f "+u.join(" ")+`
`}else for(let C=0,A=v.count;C<A;C+=3){for(let P=0;P<3;P++){let H=C+P+1;u[P]=n+H+(E||M?"/"+(M?r+H:"")+(E?"/"+(s+H):""):"")}t+="f "+u.join(" ")+`
`}n+=y,r+=d,s+=m}function p(g){let y=0,m=g.geometry,d=g.type,_=m.getAttribute("position"),b=m.getIndex();if(t+="o "+g.name+`
`,_!==void 0)for(let v=0,E=_.count;v<E;v++,y++)a.fromBufferAttribute(_,v),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z+`
`;if(d==="Line"){if(t+="l ",b!==null)for(let v=0,E=b.count;v<E;v++){let M=b.getX(v)+1;t+=n+M+" "}else for(let v=1,E=_.count;v<=E;v++)t+=n+v+" ";t+=`
`}if(d==="LineSegments")if(b!==null)for(let v=0,E=b.count-1;v<E;v+=2){let M=b.getX(v)+1,x=b.getX(v+1)+1;t+="l "+(n+M)+" "+(n+x)+`
`}else for(let v=1,E=v+1,M=_.count;v<M;v+=2,E=v+1)t+="l "+(n+v)+" "+(n+E)+`
`;n+=y}function h(g){let y=0,m=g.geometry,d=m.getAttribute("position"),_=m.getAttribute("color");if(t+="o "+g.name+`
`,d!==void 0){for(let b=0,v=d.count;b<v;b++,y++)a.fromBufferAttribute(d,b),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z,_!==void 0&&(o.fromBufferAttribute(_,b),ct.workingToColorSpace(o,bt),t+=" "+o.r+" "+o.g+" "+o.b),t+=`
`;t+="p ";for(let b=1,v=d.count;b<=v;b++)t+=n+b+" ";t+=`
`}n+=y}return e.traverse(function(g){g.isMesh===!0&&f(g),g.isLine===!0&&p(g),g.isPoints===!0&&h(g)}),t}};var sf=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"}]];var af=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var of=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];var lf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var cf=[["path",{d:"m6 9 6 6 6-6"}]];var wa=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var uf=[["circle",{cx:"12",cy:"12",r:"10"}]];var ff=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];var df=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var hf=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];var pf=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var mf=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var gf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var xf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var yf=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var vf=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"}]];var _f=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Mf=[["path",{d:"M22 17a10 10 0 0 0-20 0"}],["path",{d:"M6 17a6 6 0 0 1 12 0"}],["path",{d:"M10 17a2 2 0 0 1 4 0"}]];var Sf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var bf=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];var Af=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var wf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]];var Tf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Ef=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var Cf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var Hl=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Rf=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];var Pf=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var If=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Lf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Vl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Df=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var Nf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var a_={Shirt:Ef,PawPrint:vf,Sparkles:Hl,Brush:of,Bone:sf,Diamond:ff,Waves:Vl,MousePointer2:mf,Undo2:If,Redo2:Sf,RotateCcw:Af,Users:Lf,Box:af,ChevronDown:cf,CircleHelp:wa,Camera:lf,Download:df,ZoomIn:Df,ZoomOut:Nf,Scan:Tf,Maximize:pf,Mouse:gf,ScanFace:wf,Orbit:xf,SlidersHorizontal:Cf,Circle:uf,Hexagon:hf,Rainbow:Mf,StepBack:Rf,Play:_f,Pause:yf,StepForward:Pf,Repeat:bf},Ue=i=>document.getElementById(i);function Hp(i){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24");for(let[t,n]of Object.entries({fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round"}))e.setAttribute(t,n);for(let[t,n]of a_[i]){let r=document.createElementNS(e.namespaceURI,t);for(let[s,a]of Object.entries(n))r.setAttribute(s,a);e.append(r)}return e}document.querySelectorAll("[data-i]").forEach(i=>i.replaceWith(Hp(i.dataset.i)));var zp;function Ta(i){Ue("toast").hidden=!1,Ue("toast").textContent=i,clearTimeout(zp),zp=setTimeout(()=>Ue("toast").hidden=!0,2800)}function _r(i,e){if(window.Android6M){let n=new FileReader;n.onload=()=>Android6M.save(e,n.result.split(",")[1]),n.readAsDataURL(i);return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function o_(){let i=new Tl({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2));let e=Ue("viewport"),t=new Pi,n=new lr(-1,1,1,-1,.01,8);e.append(i.domElement),n.position.set(0,0,1);let r=new kl(n,i.domElement);r.minZoom=.35,r.maxZoom=8,r.zoomSpeed=.85,r.rotateSpeed=.65;let s=new Wt;t.add(s),s.add(new or(15332607,16377046,.52));for(let[J,se,be,V,lt]of[[-3,4,4,2.1,16774893],[4,1,2,.58,12179711],[2,2,-3,3.4,14152703],[-2,-1,-2,1.2,11258351]]){let ze=new Qs(lt,V);ze.position.set(J,se,be),s.add(ze)}s.children.forEach(J=>J.userData.base=J.intensity);let a=new Xt({roughness:.73,side:vt}),o=new Un({color:7791826,wireframe:!0}),l=new qs({side:vt}),c={solid:a,wire:o,normal:l},u=async J=>{let se=await fetch(J);if(!se.ok)throw Error(J);return se.arrayBuffer()},f=async J=>{let se=new Image;return se.src=J,await se.decode(),se},p,h,g,y,m=a,d,_,b,v,E,M,x,S,C,A,P,H,R=new Ct(new yt,a);t.add(R),R.frustumCulled=!1;async function F(J){let[se,be,V]=await Promise.all([u("lin/head.bin"),u("index.bin"),f("lin/portrait.webp")]),lt=Float32Array.from(new Int16Array(se,12),ze=>ze/12e4);if(lt.length!==17821*3)throw Error("\u793A\u4F8B\u7F51\u683C\u4E0D\u5B8C\u6574");p=Array.from(new Float32Array(se,0,3)),M?.dispose(),S?.dispose(),M=new yt,M.setAttribute("position",new Et(lt,3)),M.setIndex(new Et(new Uint16Array(be),1)),M.computeVertexNormals(),S=M.clone(),E=lt,C=V,A=[],H=J,Ue("person").value=J,Ue("source").value="photo",Ue("source").disabled=!0}await F("lin");let O=Ue("ref").getContext("2d"),L=Ue("cube").firstElementChild.getContext("2d"),D=!0,N=-1,B=!1,X=!0,ie=0,oe,xe=!0;function q(){s.quaternion.copy(n.quaternion),i.render(t,n),xe=!1,L.clearRect(0,0,176,176);let J=["X","Y","Z"].map((se,be)=>{let V=new G().setComponent(be,1).applyQuaternion(n.quaternion.clone().invert());return{name:se,x:88+V.x*56,y:88-V.y*56,z:V.z,c:["#fa9092","#81e8b3","#83beff"][be]}}).sort((se,be)=>se.z-be.z);for(let{x:se,y:be,name:V,c:lt}of J)L.strokeStyle=L.fillStyle=lt,L.lineWidth=3,L.beginPath(),L.moveTo(88,88),L.lineTo(se,be),L.stroke(),L.beginPath(),L.arc(se,be,15,0,7),L.fill(),L.fillStyle="#121a24",L.font="bold 19px sans-serif",L.textAlign="center",L.fillText(V,se,be+7)}function ue(){let J=e.clientWidth,se=e.clientHeight;if(!J||!se)return;i.setSize(J,se,!1);let be=J/se,V=h?.padding()||0,lt=h?.extraLength()||0,ze=h?.wear?.()?Math.max(J<741?1.29:1.02,.48/be):h?.sheep?.()?Math.max(J<741?.24:.195,.211/be):(V+lt)/2+Math.max(H==="xc"?.226:.198,.171/be);Object.assign(n,{left:-ze*be,right:ze*be,top:ze+(V-lt)/2,bottom:-ze+(V-lt)/2}),n.updateProjectionMatrix(),xe=!0}new ResizeObserver(ue).observe(e),ue(),Ue("wearFaceZoom").onclick=()=>{Ue("reset").click(),r.target.y=.675,n.position.y=.675,n.zoom=3.6,n.updateProjectionMatrix(),r.update(),xe=!0},Ue("wearFull").onclick=()=>Ue("reset").click(),r.addEventListener("change",()=>xe=!0),r.addEventListener("start",()=>{Ue("view").textContent="\u81EA\u7531\u89C6\u89D2",Ue("angles").querySelectorAll("button").forEach(J=>J.classList.remove("active"))});function Me(J,se){Ue(J).querySelectorAll("button").forEach(be=>be.classList.toggle("active",be===se))}function Pe(J){let se=+J.dataset.angle*Math.PI/180;r.target.set(0,0,0),n.position.set(Math.sin(se),0,Math.cos(se)),n.zoom=1,n.updateProjectionMatrix(),r.update(),xe=!0,Ue("view").textContent=J.textContent+"\u89C6\u56FE",Me("angles",J)}Ue("angles").querySelectorAll("button").forEach(J=>J.onclick=()=>Pe(J)),Ue("reset").onclick=()=>Pe(Ue("angles").firstElementChild),i.domElement.ondblclick=()=>{h?.painting()||Ue("reset").click()};for(let[J,se]of[["plus",1.22],["minus",1/1.22]])Ue(J).onclick=()=>{n.zoom=pt.clamp(n.zoom*se,.35,8),n.updateProjectionMatrix(),xe=!0};Ue("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),Ue("modes").querySelectorAll("button").forEach(J=>J.onclick=()=>{R.material=m=c[J.dataset.mode],Me("modes",J),h?.render(),xe=!0});for(let[J,se]of[["\u74F7\u767D","#dce4f0"],["\u9676\u571F","#cd9579"],["\u9752\u7389","#83cfb5"],["\u96FE\u84DD","#8aaed6"],["\u77F3\u58A8","#657284"]]){let be=document.createElement("button");be.style.background=se,be.title=J,be.setAttribute("aria-label",J),be.onclick=()=>{a.color.set(se),Ue("modes").firstElementChild.click(),Me("colors",be),xe=!0},Ue("colors").append(be)}Ue("colors").firstElementChild.click(),Ue("light").oninput=()=>{let J=Ue("light").value;Ue("value").textContent=J+"%",s.children.forEach(se=>se.intensity=se.userData.base*J/100),xe=!0},Ue("grid").onclick=()=>{let J=Ue("grid").classList.toggle("active");Ue("grid").setAttribute("aria-checked",J),Ue("stage").classList.toggle("plain",!J)};function ye(J){let se=0,be=b;for(;be-se>1;){let V=se+be>>1;d[V]<=J?se=V:be=V}return se}function ce(J,se,be,V,lt=!1,ze=0){let ge=lt?Math.min(P,300*V/be):P;J.drawImage(A[Math.floor(se/25)],se%5*300,Math.floor(se%25/5)*P+(P-ge)*.4,300,ge,ze,0,be,V)}function we(J){return"00:"+J.toFixed(2).padStart(5,"0")}function me(J){ie=Math.max(0,Math.min(_,J));let se=ye(ie),be=se!==N;(be||h.sheep())&&(N=se,h.render(se)),be&&(D||ce(O,se,300,P),Ue("frame").textContent=se+1+" / "+b+" \u5E27"),Ue("time").innerHTML=we(ie)+" <span>/ "+we(_)+"</span>",Ue("pin").style.left=100*ie/_+"%",Ue("seek").value=1e4*ie/_}function Oe(J){B=J&&h.allowPlay(),B&&ie>=_&&me(0),oe=performance.now(),Ue("play").replaceChildren(Hp(B?"Pause":"Play")),Ue("play").setAttribute("aria-label",B?"\u6682\u505C":"\u64AD\u653E")}Ue("play").onclick=()=>Oe(!B),Ue("loop").onclick=()=>{X=!X,Ue("loop").classList.toggle("active",X)},Ue("seek").oninput=()=>{Oe(!1),me(_*Ue("seek").value/1e4)};for(let[J,se]of[["prev",-1],["next",1]])Ue(J).onclick=()=>{Oe(!1),me(d[Math.max(0,Math.min(b-1,N+se))])};function Xe(){let J=Ue("strip"),se=J.clientWidth;if(!se)return;J.width=se*2,J.height=92;let be=J.getContext("2d"),V=Math.max(3,Math.round(se/54));for(let ze=0;ze<V;ze++){let ut=Math.round(J.width*ze/V),ge=Math.round(J.width*(ze+1)/V)-ut-2;D?be.drawImage(C,0,0,C.width,C.width,ut,0,ge,92):ce(be,ye((ze+.5)*_/V),ge,92,!0,ut)}Ue("ticks").replaceChildren();let lt=Math.min(Math.floor(_),se<520?4:7);for(let ze=0;ze<=lt;ze++){let ut=document.createElement("span");ut.textContent=we(Math.round(_*ze/lt)).slice(0,5),Ue("ticks").append(ut)}}new ResizeObserver(Xe).observe(Ue("strip"));function te(){Oe(!1),D=Ue("source").value==="photo",document.body.classList.toggle("photo",D),R.geometry!==M&&R.geometry.dispose(),R.geometry=D?S.clone():M,d=D?Array.from({length:120},(se,be)=>be/30):g,b=d.length,_=D?4:y,N=0,ie=0;let J=R.geometry;Ue("stats").textContent=J.attributes.position.count.toLocaleString()+" \u9876\u70B9   \xB7   "+((J.index?.count||J.attributes.position.count)/3).toLocaleString()+" \u4E09\u89D2\u9762",Ue("badge").textContent=D?"\u9759\u6001":"\u540C\u6B65",O.canvas.height=D?Math.round(300*C.height/C.width):P,D&&O.drawImage(C,0,0,300,O.canvas.height),h.attach(H,D,J,E,d,_),N=-1,me(0),Xe(),Ue("reset").click(),xe=!0}h=await Ip({scene:t,model:R,camera:n,canvas:i.domElement,play:Oe,seek:me,frame:()=>Math.max(N,0),time:()=>ie,redraw:()=>xe=!0,resize:ue,notify:Ta,solid:a,portrait:()=>({person:H,photo:S,still:C,origin:p,triangles:M.index.array}),viewMaterial:()=>m}),te(),Xe(),qf({source:i.domElement,paint:q,save:_r,wear:()=>!!h.wear(),rotate:J=>{n.position.sub(r.target).applyAxisAngle(n.up,J).add(r.target),r.update()}});function le(){let J=location.hash.slice(1);([...document.querySelectorAll("[data-tool]")].find(be=>be.dataset.tool===J)||document.querySelector("[data-tool=wear]")).click()}le(),window.addEventListener("hashchange",le),window.Android6M&&Ue("apk").remove();for(let J of["support","wechat"])Ue(J).onclick=()=>{Ue("qrTitle").textContent=J==="support"?"\u6253\u8D4F \xB7 \u5FAE\u4FE1 / \u652F\u4ED8\u5B9D":"\u5FAE\u4FE1 \xB7 Spinor_T",Ue("qrImage").src=J+".jpg",Ue("qr").showModal()};Ue("help").onclick=()=>document.querySelector("dialog").showModal(),Ue("close").onclick=()=>document.querySelector("dialog").close(),document.addEventListener("keydown",J=>{if(document.querySelector("dialog[open]")||J.ctrlKey||J.altKey||J.metaKey||["SELECT","INPUT"].includes(J.target.tagName)&&J.target.id!=="seek")return;let se={KeyR:"reset",KeyF:"full",Space:"play",ArrowLeft:"prev",ArrowRight:"next"}[J.code];se&&(h.allowPlay()||["reset","full"].includes(se))&&(J.preventDefault(),Ue(se).click())}),Ue("export").onclick=()=>{Ue("menu").hidden=!Ue("menu").hidden},document.addEventListener("click",J=>{J.target.closest("#export")||(Ue("menu").hidden=!0)});let fe=()=>"6M-",Ie=()=>fe()+(h.wear()?"\u8BD5\u8863\u642D\u914D":h.sheep()?"\u798F\u6C14\u5C0F\u7F8A-"+(N+1):D?"\u6797\u590F":"\u8868\u60C5-"+(N+1));Ue("shot").onclick=()=>{q();let J=Ie();i.domElement.toBlob(se=>_r(se,J+".png"))};function ve(J){let se=h.colors();return J.material=a.clone(),se&&(J.geometry.setAttribute("color",se.clone()),J.material.color.set(16777215),J.material.vertexColors=!0),J}function qe(){if(Oe(!1),h.wear())return h.wear().clone();if(h.sheep())return h.sheep().clone();let J=R.geometry.clone();J.deleteAttribute("color");let se=ve(new Ct(J,a));if(h.hair()){let be=h.hair().clone();be.material=be.material.clone(),be.material.map=null,se.add(be)}return se}Ue("skinExport").onclick=async()=>{Oe(!1);let J=Ie();try{let se=ve(h.skin()),be=await new ii().parseAsync(se,{binary:!0,animations:se.animations});_r(new Blob([be]),J+"-\u7ED1\u5B9A.glb"),Ta("\u5DF2\u5BFC\u51FA\u9AA8\u9ABC\u4E0E\u8499\u76AE")}catch(se){console.error(se),Ta("\u7ED1\u5B9A\u5BFC\u51FA\u5931\u8D25")}},Ue("obj").onclick=()=>{let J=qe();h.sheep()?(J.scale.setScalar(1),J.updateMatrixWorld(!0)):(J.scale.setScalar(1e3),J.updateMatrixWorld(!0)),_r(new Blob([new zl().parse(J)]),Ie()+"-\u6BEB\u7C73.obj")},Ue("glb").onclick=async()=>{let J=Ie();_r(new Blob([await new ii().parseAsync(qe(),{binary:!0})]),J+".glb")},Ue("anim").onclick=async()=>{if(Oe(!1),h.sheep()){let J=h.lambClip(),se=await new ii().parseAsync(h.sheep(),{binary:!0,animations:[J]});_r(new Blob([se]),fe()+"\u798F\u6C14\u5C0F\u7F8A\u52A8\u753B.glb");return}Ta("\u6B63\u5728\u751F\u6210\u52A8\u753B GLB\u2026"),setTimeout(()=>{_r(l_(h.bake(),R.geometry.index.array,d,_,a.color,h.colors()),fe()+(D?"\u9759\u6001\u59FF\u6001\u52A8\u753B.glb":"\u8868\u60C5\u52A8\u753B.glb")),Ta("\u5DF2\u751F\u6210\u5B8C\u6574\u52A8\u753B")},60)};function Te(J){if(B){let se=ie+Math.max(0,J-oe)*parseFloat(Ue("speed").value)/1e3;oe=J,se>=_&&(X?se%=_:Oe(!1)),me(se)}xe&&q(),requestAnimationFrame(Te)}Ue("loading").hidden=!0,requestAnimationFrame(Te)}o_().catch(i=>{console.error(i),Ue("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u548C\u672C\u5730\u6587\u4EF6\uFF1A"+i.message});function l_({all:i,piece:e},t,n,r,s,a){let o=n.length,l=i.length/o,c=[],u=[],f=[],p=0;function h(M,x,S,C){let A=u.length;u.push({buffer:0,byteOffset:p,byteLength:M.byteLength,target:C});let P={bufferView:A,componentType:M instanceof Uint16Array?5123:5126,count:M.length/S,type:x};if(S===3){P.min=[1/0,1/0,1/0],P.max=[-1/0,-1/0,-1/0];for(let R=0;R<M.length;R++){let F=R%3;P.min[F]=Math.min(P.min[F],M[R]),P.max[F]=Math.max(P.max[F],M[R])}}c.push(M),p+=M.byteLength;let H=(4-p%4)%4;return H&&(c.push(new Uint8Array(H)),p+=H),f.push(P)-1}let g=i.slice(0,l),y={attributes:{POSITION:h(g,"VEC3",3,34962)},indices:h(t,"SCALAR",1,34963),material:0,targets:[]};a&&(y.attributes.COLOR_0=h(a.array,"VEC3",3,34962),s=new Ge(16777215));let m=new Float32Array((o+1)*(o-1));for(let M=1;M<o;M++){let x=i.slice(M*l,(M+1)*l);for(let S=0;S<l;S++)x[S]-=g[S];y.targets.push({POSITION:h(x,"VEC3",3,34962)}),m[M*(o-1)+M-1]=1}m[m.length-1]=1;let d=new Float32Array([...n,r]),_=h(d,"SCALAR",1),b=h(m,"SCALAR",1);Object.assign(f[_],{min:[0],max:[d[o]]});let v={asset:{version:"2.0",generator:"6M"},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:"GNM Head"}],meshes:[{primitives:[y],weights:Array(o-1).fill(0)}],materials:[{doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:[...s.toArray(),1],metallicFactor:0,roughnessFactor:.73}}],animations:[{name:"Expression",samplers:[{input:_,output:b,interpolation:"STEP"}],channels:[{sampler:0,target:{node:0,path:"weights"}}]}],buffers:[{byteLength:p}],bufferViews:u,accessors:f};if(e){let M=e.mesh.geometry,x=M.attributes,S={POSITION:h(x.position.array,"VEC3",3,34962),NORMAL:h(x.normal.array,"VEC3",3,34962),COLOR_0:h(x.color.array,"VEC3",3,34962)};if(!(M.index.array instanceof Uint16Array))throw Error("\u53D1\u675F\u9876\u70B9\u8D85\u51FA\u7D22\u5F15\u8303\u56F4");v.meshes.push({primitives:[{attributes:S,indices:h(M.index.array,"SCALAR",1,34963),material:1}]}),v.materials.push({doubleSided:!0,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.64}}),v.nodes.push({name:"Hair",mesh:1,translation:e.translations.slice(0,3),rotation:e.rotations.slice(0,4)}),v.scenes[0].nodes.push(1);for(let[C,A,P]of[["translation",e.translations,3],["rotation",e.rotations,4]]){let H=h(new Float32Array([...A,...A.slice(-P)]),"VEC"+P,P),R=v.animations[0],F=R.samplers.length;R.samplers.push({input:_,output:H,interpolation:"STEP"}),R.channels.push({sampler:F,target:{node:1,path:C}})}v.buffers[0].byteLength=p}let E=JSON.stringify(v);for(;E.length%4;)E+=" ";return new Blob([new Uint32Array([1179937895,2,28+E.length+p,E.length,1313821514]),E,new Uint32Array([p,5130562]),...c],{type:"model/gltf-binary"})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/icons/bone.mjs:
lucide/dist/esm/icons/box.mjs:
lucide/dist/esm/icons/brush.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/circle-question-mark.mjs:
lucide/dist/esm/icons/circle.mjs:
lucide/dist/esm/icons/diamond.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/hexagon.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/mouse-pointer-2.mjs:
lucide/dist/esm/icons/mouse.mjs:
lucide/dist/esm/icons/orbit.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/paw-print.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/rainbow.mjs:
lucide/dist/esm/icons/redo-2.mjs:
lucide/dist/esm/icons/repeat.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/scan-face.mjs:
lucide/dist/esm/icons/scan.mjs:
lucide/dist/esm/icons/shirt.mjs:
lucide/dist/esm/icons/sliders-horizontal.mjs:
lucide/dist/esm/icons/sparkles.mjs:
lucide/dist/esm/icons/step-back.mjs:
lucide/dist/esm/icons/step-forward.mjs:
lucide/dist/esm/icons/undo-2.mjs:
lucide/dist/esm/icons/users.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/zoom-in.mjs:
lucide/dist/esm/icons/zoom-out.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.94.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
