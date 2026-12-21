var Qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function Kl(i){let n=(i[99]+i[789])/2,r=(i[100]+i[790])/2,s=i[789]-i[99],o=i[790]-i[100],a=Math.hypot(s,o),l=s/a,c=o/a,u=(m,g)=>[((m-n)*l+(g-r)*c)/a,((g-r)*l-(m-n)*c)/a];return{d:a,c:l,s:c,local:u,point:m=>u(i[m*3],i[m*3+1]),world:(m,g)=>[n+a*(l*m-c*g),r+a*(c*m+l*g)]}}var Do;async function $f(i,e,t,n,r){Do??=new Float32Array(await(await fetch("face/reference.bin")).arrayBuffer());let s=Kl(Do),o=Kl(t);if(o.d<44||o.c<.84||Math.abs(o.point(1)[0])>.23)throw Error("\u8BF7\u6B63\u5BF9\u955C\u5934\uFF0C\u9760\u8FD1\u4E00\u4E9B\u5E76\u4FDD\u6301\u53CC\u773C\u6C34\u5E73");let a=[];for(let y=0;y<468;y++){let[d,h]=s.point(y),[_,b]=o.point(y);a.push([d,h,_-d,b-h,(t[y*3+2]-t[101])/o.d-(Do[y*3+2]-Do[101])/s.d])}let[l,c,u]=e,f=1254,p=f*Math.sqrt(1.5),m=new Float32Array(i.length/3*2),g=i.slice();for(let y=0,d=0;y<g.length;y+=3,d+=2){let h=(u-i[y+2])/p,[_,b]=s.local(f/2+(l+i[y])/h,f/2+(c-i[y+1])/h),v=0,A=0,M=0,x=0;for(let U of a){let L=(_-U[0])**2+(b-U[1])**2;if(L>.2)continue;let P=(1-L*5)**2/(L+.003)**2;v+=P*U[2],A+=P*U[3],M+=P*U[4],x+=P}let S=1/(x+40);v*=S,A*=S,M*=S;let[I,w]=o.world(_+v,b+A);m[d]=Qt(I/n),m[d+1]=Qt(1-w/r);let N=Qt((i[y+2]-.003)/.055)*Qt((1.42-b)*4)*Qt((1.06-Math.abs(_))*4),O=s.d*h*N;g[y]+=O*Qt(v,-.16,.16)*.83,g[y+1]-=O*Qt(A,-.19,.19)*.83,g[y+2]-=O*Qt(M,-.15,.15)*.52}return{xyz:g,uv:m}}function No(i){let{point:e}=Kl(i),t=(a,l)=>e(a)[1]-e(l)[1],n=(a,l)=>e(a)[0]-e(l)[0],r=(t(145,159)+t(374,386))*.5,s=(t(159,105)+t(386,334))*.5,o=e(1);return[Qt(t(14,13)*4.8),Qt((.077-r)*19),Qt((n(291,61)-.525)*4.1+(t(13,61)+t(13,291)-.06)*2),Qt((s-.22)*11),Qt((.405-n(291,61))*8),Qt((o[1]-.49)*1.2,-.22,.22),Qt(o[0]*1.05,-.38,.38),Qt(-Math.atan2(i[790]-i[100],i[789]-i[99]),-.32,.32)]}var wt=i=>document.getElementById(i),im=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),rm=i=>new Promise((e,t)=>i.toBlob(n=>n?e(n):t(Error("\u65E0\u6CD5\u4FDD\u5B58\u56FE\u50CF")),"image/jpeg",.94));async function ed(i){let e=URL.createObjectURL(i);try{let t=new Image;return t.src=e,await t.decode(),t}finally{URL.revokeObjectURL(e)}}function sm(){return new Promise(i=>{try{let e=indexedDB.open("SixMLocalFaces",1);e.onupgradeneeded=()=>e.result.createObjectStore("media",{keyPath:"id"}),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}})}function td({template:i,replace:e,editor:t,notify:n}){let r=sm(),s=new Map,o=wt("myFaces"),a=wt("liveFeed"),l=wt("faceStatus"),c,u,f="mona",p=!1,m=0,g=!1,y=0,d,h,_=0;async function b(P,...V){let k=await r;if(!k)throw Error("\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528");return new Promise((D,C)=>{let z=k.transaction("media",P==="getAll"?"readonly":"readwrite"),Z=z.objectStore("media")[P](...V);z.oncomplete=()=>D(Z.result),z.onabort=()=>C(Error("\u672C\u673A\u5B58\u50A8\u4E0D\u8DB3"))})}function v(P,V){return new Promise((k,D)=>{c??=new Worker("face/tracker.js");let C=()=>{clearTimeout(Z),u=null,c.onmessage=c.onerror=null},z=te=>{C(),c.terminate(),c=null,D(Error(te))},Z=setTimeout(()=>z("\u68C0\u6D4B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),18e3);u=()=>z("\u5DF2\u505C\u6B62\u8DDF\u968F"),c.onmessage=te=>{te.data.error?z("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u7F51\u9875"):(C(),k(te.data.a))},c.onerror=()=>z("\u65E0\u6CD5\u52A0\u8F7D\u4EBA\u8138\u68C0\u6D4B\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668"),c.postMessage({image:P,reset:V},[P])})}function A(){let P=s.get(f);o.replaceChildren(new Option("\u8499\u5A1C\u4E3D\u838E \xB7 \u793A\u4F8B","mona"),...Array.from(s.values(),V=>new Option(V.label,V.id))),o.value=f,wt("eraseFace").hidden=!P,wt("videoDrive").hidden=!P?.video,wt("videoDrive").textContent=g&&d?"\u505C\u6B62\u89C6\u9891":"\u89C6\u9891\u9A71\u52A8",wt("liveDrive").textContent=g&&!d?"\u505C\u6B62\u8DDF\u968F":"\u5B9E\u65F6\u8868\u60C5",wt("linCaption").textContent=P?"\u4E2A\u4EBA\u7D20\u6750\u4EC5\u5728\u672C\u673A\u4FDD\u5B58\uFF0C\u53EF\u968F\u65F6\u5220\u9664":"\u8499\u5A1C\u4E3D\u838E \xB7 \u8FBE\xB7\u82AC\u5947\u539F\u753B\u91CD\u5EFA",document.querySelector(".persona").textContent=P?"\u6211\u7684\u5F62\u8C61":"\u8499\u5A1C\u4E3D\u838E";for(let V of[o,wt("eraseFace"),wt("importFace"),wt("liveDrive"),wt("videoDrive"),wt("shoot")])V.disabled=p}function M(){++m,a.cancelVideoFrameCallback?a.cancelVideoFrameCallback(y):cancelAnimationFrame(y),g&&u?.(),a.pause(),a.srcObject?.getTracks().forEach(P=>P.stop()),a.srcObject=null,a.removeAttribute("src"),a.load(),d&&URL.revokeObjectURL(d),d=null,wt("livePane").hidden=!0,h=null,g&&(t.drive(null),l.textContent="\u5DF2\u505C\u6B62\u9A71\u52A8"),g=!1,A()}function x(P){l.textContent=P.message||"\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u66F4\u6362\u7D20\u6750",n(l.textContent)}async function S(P){let V=P?await ed(P.photo):i.picture,k=i;if(P){let C=await(await fetch("face/base.bin")).arrayBuffer(),z=Float32Array.from(new Int16Array(C,12),te=>te/12e4),Z=Array.from(new Float32Array(C,0,3));k=await $f(z,Z,P.points,V.width,V.height),k.origin=Z}let D=P?.id||"mona";e(D,V,k),f=D;try{localStorage.setItem("6m-current",f)}catch{}A(),l.textContent=P?"\u5DF2\u62DF\u5408 468 \u4E2A\u9762\u90E8\u70B9 \xB7 \u53EF\u6362\u53D1\u578B\u548C\u8BD5\u8863":""}let I=async P=>{if(!p){p=!0,M();try{await P()}catch(V){x(V)}finally{p=!1,A()}}};function w(P,V){let k=P.videoWidth||P.width,D=P.videoHeight||P.height,C=Math.min(1,V/Math.max(k,D)),z=im(Math.max(1,Math.round(k*C)),Math.max(1,Math.round(D*C)));return z.getContext("2d").drawImage(P,0,0,z.width,z.height),z}function N(P,V,k){return new Promise((D,C)=>{let z=setTimeout(de,1e4);function Z(){clearTimeout(z),P.removeEventListener(V,te),P.removeEventListener("error",de)}function te(){Z(),D()}function de(){Z(),C(Error("\u65E0\u6CD5\u8BFB\u53D6\u89C6\u9891\uFF0C\u8BF7\u5C1D\u8BD5 MP4 \u6216 WebM"))}P.addEventListener(V,te),P.addEventListener("error",de),k()})}async function O(P,V){let k,D;try{V?(k=document.createElement("video"),k.muted=!0,k.playsInline=!0,D=URL.createObjectURL(P),await N(k,"loadeddata",()=>k.src=D)):k=await ed(P);let C,z=k.duration;for(let Z of V&&Number.isFinite(z)&&z>.2?[0,.25,.55,.8]:[0]){Z&&await N(k,"seeked",()=>k.currentTime=z*Z);let te=w(k,1440),de=await v(await createImageBitmap(te),!0);if(!de)continue;let q=No(de),ae=Math.abs(q[6])+Math.abs(q[7])+q[1]*.3+q[0]*.2;if((!C||ae<C.quality)&&(C={points:de,photo:await rm(te),quality:ae}),ae<.08)break}if(!C)throw Error("\u672A\u68C0\u6D4B\u5230\u6E05\u6670\u4EBA\u8138\uFF0C\u8BF7\u6B63\u5BF9\u955C\u5934\u3001\u4FDD\u6301\u5149\u7EBF\u5145\u8DB3");return C}finally{D&&(k.removeAttribute("src"),k.load(),URL.revokeObjectURL(D))}}function U(P){return I(async()=>{l.textContent="\u6B63\u5728\u672C\u673A\u8BC6\u522B\u4EBA\u8138\u5E76\u62DF\u5408\u7F51\u683C\u2026";let V=P.type.startsWith("video/"),{points:k,photo:D}=await O(P,V),C="me-"+crypto.randomUUID(),z=(V?"\u89C6\u9891":"\u7167\u7247")+" \xB7 "+new Date().toLocaleString("zh-CN",{hour12:!1}),Z={id:C,label:z,photo:D,points:k,video:V?P:null};s.set(C,Z);try{await S(Z)}catch(te){throw s.delete(C),te}try{await b("put",Z)}catch{l.textContent="\u5DF2\u91CD\u5EFA\uFF0C\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4FDD\u7559"}wt("wearFaceZoom").click(),V&&setTimeout(()=>{C===f&&!p&&!g&&L(P)},0)})}function L(P,V){if(p)return;M();let k=m;g=!0,l.textContent="\u6B63\u5728\u542F\u52A8\u8868\u60C5\u8DDF\u968F\u2026";let D=async()=>{if(P)d=URL.createObjectURL(P),a.src=d,a.loop=!0;else{let ge=await navigator.mediaDevices.getUserMedia({video:{...V?{deviceId:{exact:V}}:{facingMode:{ideal:"user"}},width:{ideal:640},height:{ideal:480}},audio:!1});if(k!==m){ge.getTracks().forEach(Ne=>Ne.stop());return}a.srcObject=ge,ge.getVideoTracks()[0].onended=()=>{k===m&&M()}}if(wt("livePane").hidden=!1,a.classList.toggle("selfie",!P),A(),await a.play(),k!==m)return;wt("wearFaceZoom").click();let C=s.get(f),z=C?No(C.points):null,Z=!0,te=0,de=performance.now(),q=0,ae=-1,Me=()=>a.requestVideoFrameCallback?a.requestVideoFrameCallback(we):requestAnimationFrame(we),we=async(ge,Ne)=>{if(k===m)try{let st=Ne?.presentedFrames||a.getVideoPlaybackQuality?.().totalVideoFrames||a.currentTime;if(a.readyState>=2&&st!==ae){ae=st;let Ce=await createImageBitmap(a);if(k!==m){Ce.close();return}let je=await v(Ce,Z);if(k!==m)return;if(Z=!1,je){let Ke=No(je);if(z)for(let Y of[0,2,3,4])Ke[Y]=Math.max(0,Ke[Y]-Math.min(.5,z[Y]));h=Ke.map((Y,ie)=>h?h[ie]+(Y-h[ie])*(ie===1?.86:.52):Y),t.drive(h),q++,te=0;let se=performance.now();se-de>800&&(l.textContent=(P?"\u89C6\u9891":"\u76F8\u673A")+"\u8DDF\u968F \xB7 "+Math.round(q*1e3/(se-de))+" \u5E27/\u79D2",de=se,q=0)}else++te===4&&(t.drive(null),h=null,l.textContent="\u672A\u68C0\u6D4B\u5230\u4EBA\u8138\uFF0C\u8BF7\u6B63\u5BF9\u955C\u5934")}y=Me()}catch(st){k===m&&(M(),x(st))}};y=Me()};A(),D().catch(C=>{k===m&&(M(),x(Error(P?"\u65E0\u6CD5\u64AD\u653E\u8BE5\u89C6\u9891":"\u8BF7\u5141\u8BB8\u76F8\u673A\u6743\u9650\u5E76\u68C0\u67E5\u8BBE\u5907")))})}return wt("liveDrive").onclick=()=>g&&!d?M():L(null,_),wt("videoDrive").onclick=()=>g&&d?M():L(s.get(f)?.video),wt("stopDrive").onclick=M,wt("importFace").onclick=()=>wt("mediaFile").click(),wt("mediaFile").onchange=P=>{let V=P.target.files[0];P.target.value="",V&&U(V)},o.onchange=()=>{let P=o.value;I(()=>S(s.get(P)))},wt("eraseFace").onclick=()=>{s.get(f)&&wt("eraseDialog").showModal()},wt("confirmErase").onclick=()=>{wt("eraseDialog").close(),I(async()=>{let P=f;s.has(P)&&(await r&&await b("delete",P),s.delete(P),await S(null),await t.forget(P),c?.terminate(),c=null,l.textContent="\u672C\u673A\u7D20\u6750\u548C\u91CD\u5EFA\u7F16\u8F91\u5DF2\u5220\u9664\uFF0C\u5DF2\u6062\u590D\u793A\u4F8B")})},wt("toolbox").addEventListener("click",P=>{g&&P.target.closest("[data-tool]")?.dataset.tool!=="wear"&&M()},!0),wt("shoot").addEventListener("click",()=>{g&&M()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&g&&M()}),window.addEventListener("pagehide",M),A(),I(async()=>{let P;try{P=await b("getAll")}catch{return}for(let k of P)s.set(k.id,k);let V;try{V=s.get(localStorage.getItem("6m-current"))}catch{}V&&await S(V)}),{add:U,live:P=>{_=P,L(null,P)}}}function nd({faces:i,source:e,paint:t,save:n,wear:r,rotate:s}){let o=C=>document.getElementById(C),a=o("studio"),l=o("monitor"),c=o("cameraFeed"),u=l.getContext("2d",{alpha:!1}),f=o("shootNote"),p,m=0,g="user",y=!1,d,h,_=0,b,v,A=o("camList"),M="",x="",S=[],I=()=>o("shootSource").value==="model";function w(){let C=!!d;o("shootSource").disabled=C,A.hidden=I()||S.length<2,A.disabled=C,o("flipCam").hidden=I()||!y||!x&&S.length<2,o("flipCam").disabled=C,o("flipCam").textContent=x==="user"?"\u5207\u6362\u540E\u7F6E":x==="environment"?"\u5207\u6362\u524D\u7F6E":"\u4E0B\u4E2A\u6444\u50CF\u5934",o("retryCam").hidden=I()||y||C,o("cameraActions").hidden=I(),o("reconstruct").disabled=o("followCam").disabled=!y||C,o("snap").textContent=I()?"\u4FDD\u5B58\u622A\u56FE":"\u4EC5\u4FDD\u5B58\u7167\u7247",o("turntable").parentElement.hidden=!I(),o("toCloset").hidden=I()||!r(),o("toCloset").disabled=o("snap").disabled=!y||C,o("record").disabled=!y&&!C||!window.MediaRecorder||!l.captureStream,o("record").textContent=C?"\u505C\u6B62\u5F55\u50CF":"\u5F00\u59CB\u5F55\u50CF",o("record").classList.toggle("live",C)}function N(C){if(h=requestAnimationFrame(N),!y||C-_<32)return;I()&&(o("turntable").checked&&s(Math.min(60,C-_)*55e-5),t()),_=C;let z=I()?e:c;u.fillStyle="#1b242e",u.fillRect(0,0,l.width,l.height),(I()||c.readyState>=2)&&u.drawImage(z,0,0,l.width,l.height)}function O(){++m,y=!1,p?.getTracks().forEach(C=>C.stop()),p=null,c.srcObject=null,u.clearRect(0,0,l.width,l.height)}function U(){o("clip").pause(),o("clip").removeAttribute("src"),o("clip").load(),v&&URL.revokeObjectURL(v),v=null,o("result").hidden=!0,o("liveBox").hidden=!1}async function L(C,z){let Z=[];try{Z=(await navigator.mediaDevices.enumerateDevices()).filter(te=>te.kind==="videoinput"&&te.deviceId)}catch{}C===m&&(S=Z,A.replaceChildren(...S.map((te,de)=>new Option(te.label||"\u6444\u50CF\u5934 "+(de+1),te.deviceId))),A.value=z.getSettings().deviceId||S.find(te=>te.label===z.label)?.deviceId||"",w())}async function P(C=!1){let z=A.value;O(),w();let Z=m;o("retryCam").hidden=!0;let te=e.width,de=e.height;if(!I()){f.textContent="\u6B63\u5728\u8BF7\u6C42\u76F8\u673A\u6743\u9650\u2026";try{if(!navigator.mediaDevices?.getUserMedia)throw Error();let ae=Ce=>navigator.mediaDevices.getUserMedia({video:{...Ce,width:{ideal:1920},height:{ideal:1080}},audio:!1}),Me=Ce=>({deviceId:{exact:Ce}}),we=S[(S.findIndex(Ce=>Ce.deviceId===z)+1)%S.length],ge;try{let Ce=C&&x?{facingMode:{exact:g}}:C&&we?Me(we.deviceId):M?Me(M):{facingMode:{ideal:g}};ge=await ae(Ce)}catch(Ce){if(Z!==m||!["OverconstrainedError","NotFoundError"].includes(Ce.name))throw Ce;if(C&&we&&we.deviceId!==z)ge=await ae(Me(we.deviceId));else if(M&&!C)M="",ge=await ae({facingMode:{ideal:g}});else throw Ce}if(Z!==m||document.hidden){ge.getTracks().forEach(Ce=>Ce.stop()),Z===m&&w();return}p=ge;let Ne=ge.getVideoTracks()[0],st=Ne.getSettings();if(C&&z&&z===st.deviceId)throw new Error("same");if(x=st.facingMode||"",(x==="environment"||x==="user")&&(g=x),M=st.deviceId||"",c.srcObject=p,await c.play(),Z!==m)return;te=c.videoWidth,de=c.videoHeight,Ne.onended=()=>{Z===m&&(V(),O(),w(),f.textContent="\u76F8\u673A\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")},L(Z,Ne)}catch(ae){let Me=ae.name==="NotAllowedError";if(!Me)try{Me=(await navigator.permissions.query({name:"camera"})).state==="denied"}catch{}Z===m&&(O(),w(),f.textContent=Me?"\u8BF7\u5141\u8BB8\u76F8\u673A\u6743\u9650\u540E\u91CD\u65B0\u5F00\u542F\u3002":ae.name==="NotReadableError"?"\u6444\u50CF\u5934\u6B63\u88AB\u5360\u7528\u6216\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002":C?"\u672A\u627E\u5230\u53E6\u4E00\u679A\u53EF\u7528\u955C\u5934\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u76F8\u673A\u3002":"\u65E0\u6CD5\u5F00\u542F\u76F8\u673A\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C HTTPS\u3002");return}}let q=Math.min(1,1280/Math.max(te,de));l.width=2*Math.max(1,Math.round(te*q/2)),l.height=2*Math.max(1,Math.round(de*q/2)),I()||u.drawImage(c,0,0,l.width,l.height),y=!0,w(),f.textContent=window.MediaRecorder&&l.captureStream?"\u4EC5\u5728\u672C\u673A\u5904\u7406 \xB7 \u65E0\u58F0\u5F55\u50CF\uFF0C\u6700\u957F 60 \u79D2":"\u6B64\u6D4F\u89C8\u5668\u4EC5\u652F\u6301\u62CD\u7167"}function V(){d?.state==="recording"&&d.stop(),clearInterval(b)}function k(){if(d){V();return}let C=[],z=l.captureStream(30),Z=performance.now(),te;try{let de=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp8","video/webm","video/mp4"].find(ae=>MediaRecorder.isTypeSupported(ae));te=new MediaRecorder(z,{...de?{mimeType:de}:{},videoBitsPerSecond:25e5}),te.ondataavailable=ae=>{ae.data.size&&C.push(ae.data)},te.onstop=()=>{if(clearInterval(b),z.getTracks().forEach(we=>we.stop()),d=null,w(),!a.open)return;if(!C.length){f.textContent="\u672A\u5F55\u5230\u753B\u9762\uFF0C\u8BF7\u91CD\u8BD5";return}let ae=C[0].type||te.mimeType,Me=new Blob(C,{type:ae});O(),o("result").hidden=!1,o("liveBox").hidden=!0,v=URL.createObjectURL(Me),o("clip").src=v,o("buildVideo").hidden=I(),o("buildVideo").onclick=()=>{a.close(),i.add(Me)},o("saveVideo").onclick=()=>n(Me,"6M-"+Date.now()+(ae.includes("mp4")?".mp4":".webm"))},te.start(500),d=te,w();let q=()=>{let ae=Math.floor((performance.now()-Z)/1e3);f.textContent="\u25CF \u5F55\u50CF\u4E2D  "+ae+" / 60 \u79D2",ae>=60&&V()};b=setInterval(q,250),q()}catch{z.getTracks().forEach(de=>de.stop()),f.textContent="\u5F55\u50CF\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7F16\u7801\u652F\u6301"}}o("shoot").onclick=()=>{d||(o("shootSource").value="camera",M="",x="",g="user",S=[],a.showModal(),P(),h=requestAnimationFrame(N))},o("shootSource").onchange=()=>P(),o("retryCam").onclick=()=>{M="",g="user",P()},A.onchange=()=>{M=A.value,P()},o("flipCam").onclick=()=>{g=x==="user"?"environment":"user",P(!0)};function D(C){if(!y||d)return;if(I())return l.toBlob(C);if(c.readyState<2||!c.videoWidth){f.textContent="\u8BF7\u7B49\u5F85\u76F8\u673A\u753B\u9762\u7A33\u5B9A\u540E\u91CD\u8BD5";return}let z=document.createElement("canvas");z.width=c.videoWidth,z.height=c.videoHeight,z.getContext("2d").drawImage(c,0,0),z.toBlob(C,"image/png")}o("reconstruct").onclick=()=>D(C=>{!C||!a.open||(a.close(),i.add(C))}),o("followCam").onclick=()=>{a.close(),O(),document.querySelector("[data-tool=wear]").click(),i.live(M)},o("snap").onclick=()=>D(C=>{C&&n(C,"6M-"+Date.now()+".png")}),o("toCloset").onclick=()=>D(C=>{if(!C||!a.open)return;let z=new DataTransfer;z.items.add(new File([C],"camera.png",{type:"image/png"})),o("garment").files=z.files,o("garment").dispatchEvent(new Event("change")),a.close()}),o("record").onclick=k,o("reshoot").onclick=()=>{U(),o("buildVideo").onclick=o("saveVideo").onclick=null,P()},a.oncancel=C=>{d&&(C.preventDefault(),V())},o("endShoot").onclick=()=>d?V():a.close(),a.onclose=()=>{V(),cancelAnimationFrame(h),O(),U(),o("buildVideo").onclick=o("saveVideo").onclick=null},document.addEventListener("visibilitychange",()=>{document.hidden&&a.open&&!I()&&p&&(V(),O(),w(),f.textContent="\u76F8\u673A\u5DF2\u6682\u505C\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")}),window.addEventListener("pagehide",()=>{V(),O()})}var Hi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jd=0,Oc=1,Kd=2;var ao=1,Jd=2,is=3,Gi=0,an=1,vt=2,dr=0,rs=1,Bc=2,kc=3,zc=4,Qd=5;var hr=100,$d=101,eh=102,th=103,nh=104,ih=200,rh=201,sh=202,oh=203,Hc=204,Vc=205,ah=206,lh=207,ch=208,uh=209,fh=210,dh=211,hh=212,ph=213,mh=214,ha=0,pa=1,ma=2,Br=3,ga=4,xa=5,ya=6,va=7,Gc=0,gh=1,xh=2,ei=0,Wc=1,Xc=2,qc=3,Zc=4,Yc=5,jc=6,Kc=7,Ac="attached",yh="detached",Jc=300,_i=301,Wi=302,lo=303,co=304,kr=1e3,wn=1001,zr=1002,Dt=1003,ss=1004;var uo=1005;var Zt=1006,Ga=1007;var Si=1008;var un=1009,Qc=1010,$c=1011,os=1012,Wa=1013,Hn=1014,Mn=1015,Vn=1016,Xa=1017,qa=1018,pr=1020,eu=35902,tu=35899,nu=1021,iu=1022,fn=1023,jn=1026,ti=1027,ru=1028,Za=1029,Xi=1030,Ya=1031;var ja=1033,fo=33776,ho=33777,po=33778,mo=33779,Ka=35840,Ja=35841,Qa=35842,$a=35843,el=36196,tl=37492,nl=37496,il=37488,rl=37489,go=37490,sl=37491,ol=37808,al=37809,ll=37810,cl=37811,ul=37812,fl=37813,dl=37814,hl=37815,pl=37816,ml=37817,gl=37818,xl=37819,yl=37820,vl=37821,Ml=36492,_l=36494,Sl=36495,bl=36283,wl=36284,xo=36285,Al=36286;var hi=2300,Di=2301,ua=2302,Tc=2303,Ec=2400,Cc=2401,Rc=2402,vh=2500;var Mh=3200;var yo=0,_h=1,Gn="",At="srgb",Ps="srgb-linear",Is="linear",bt="srgb";var fa=7680;var Sh=519,bh=512,wh=513,Ah=514,su=515,Th=516,Eh=517,ou=518,au=519,Ch=35044;var lu="300 es",An=2e3,Hr=2001;function om(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var am={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(am.Float16Array=Float16Array);function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=Vr("canvas");return i.style.display="block",i}var id={},Gr=null;function cu(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function Ph(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Ph(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Je(...i){i=Ph(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tn(...i){let e=i.join(" ");e in id||(id[e]=!0,Ze(...i))}function Ih(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Lh={[ha]:ha,[ma]:ya,[ga]:ga,[Br]:xa,[pa]:pa,[ya]:ma,[va]:va,[xa]:Br},Bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,Ts=Math.PI/180,Wr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function uu(i,e){return(i%e+e)%e}function cm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function um(i,e,t){return i!==e?(t-i)/(e-i):0}function Es(i,e,t){return(1-t)*i+t*e}function fm(i,e,t,n){return Es(i,e,1-Math.exp(-t*n))}function dm(i,e=1){return e-Math.abs(uu(i,e*2)-e)}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function gm(i,e){return i+Math.random()*(e-i)}function xm(i){return i*(.5-Math.random())}function ym(i){i!==void 0&&(rd=i);let e=rd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vm(i){return i*Ts}function Mm(i){return i*Wr}function _m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Sm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function vo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function bm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),f=s((e-n)/2),p=o((e-n)/2),m=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var mt={DEG2RAD:Ts,RAD2DEG:Wr,generateUUID:bi,clamp:ot,euclideanModulo:uu,mapLinear:cm,inverseLerp:um,lerp:Es,damp:fm,pingpong:dm,smoothstep:hm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:ym,degToRad:vm,radToDeg:Mm,isPowerOfTwo:_m,ceilPowerOfTwo:Sm,floorPowerOfTwo:vo,setQuaternionFromProperEuler:bm,normalize:Nh,denormalize:Dh},me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],m=s[o+1],g=s[o+2],y=s[o+3];if(f!==y||l!==p||c!==m||u!==g){let d=l*p+c*m+u*g+f*y;d<0&&(p=-p,m=-m,g=-g,y=-y,d=-d);let h=1-a;if(d<.9995){let _=Math.acos(d),b=Math.sin(_);h=Math.sin(h*_)/b,a=Math.sin(a*_)/b,l=l*h+p*a,c=c*h+m*a,u=u*h+g*a,f=f*h+y*a}else{l=l*h+p*a,c=c*h+m*a,u=u*h+g*a,f=f*h+y*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*p,e[t+1]=l*g+u*p+c*f-a*m,e[t+2]=c*g+u*m+a*p-l*f,e[t+3]=u*g-a*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"YZX":this._x=p*u*f+c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f-p*m*g;break;case"XZY":this._x=p*u*f-c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f+p*m*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new W,sd=new Bt,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],m=n[5],g=n[8],y=r[0],d=r[3],h=r[6],_=r[1],b=r[4],v=r[7],A=r[2],M=r[5],x=r[8];return s[0]=o*y+a*_+l*A,s[3]=o*d+a*b+l*M,s[6]=o*h+a*v+l*x,s[1]=c*y+u*_+f*A,s[4]=c*d+u*b+f*M,s[7]=c*h+u*v+f*x,s[2]=p*y+m*_+g*A,s[5]=p*d+m*b+g*M,s[8]=p*h+m*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*s,m=c*s-o*l,g=t*f+n*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ql=new Qe,od=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gn?Is:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:od,fromXYZ:ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:od,fromXYZ:ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var ft=wm();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,Xr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Vr("canvas")),wr.width=e.width,wr.height=e.height;let r=wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=di(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,pi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($l(r[o].image)):s.push($l(r[o]))}else s=$l(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Tm=0,ec=new W,Yt=class i extends Bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,r=wn,s=Zt,o=Si,a=fn,l=un,c=i.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=bi(),this.name="",this.source=new pi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Jc;Yt.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],g=l[9],y=l[2],d=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(m+1)/2,A=(h+1)/2,M=(u+p)/4,x=(f+y)/4,S=(g+d)/4;return b>v&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=M/n,s=x/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=M/r,s=S/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=x/s,r=S/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-g)*(d-g)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-y)/_,this.z=(p-u)/_,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends Bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Yt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new pi(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ls=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,a,l,c,u,f,p,m,g,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,p,m,g,y,d)}set(e,t,n,r,s,o,a,l,c,u,f,p,m,g,y,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=y,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ar.setFromMatrixColumn(e,0).length(),s=1/Ar.setFromMatrixColumn(e,1).length(),o=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*u,m=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p+y*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p-y*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,m=o*f,g=a*u,y=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,m=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-p*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*l,m=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,Cm)}lookAt(e,t,n){let r=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ci.crossVectors(n,pn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ci.crossVectors(n,pn)),Ci.normalize(),Uo.crossVectors(pn,Ci),r[0]=Ci.x,r[4]=Uo.x,r[8]=pn.x,r[1]=Ci.y,r[5]=Uo.y,r[9]=pn.y,r[2]=Ci.z,r[6]=Uo.z,r[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],m=n[13],g=n[2],y=n[6],d=n[10],h=n[14],_=n[3],b=n[7],v=n[11],A=n[15],M=r[0],x=r[4],S=r[8],I=r[12],w=r[1],N=r[5],O=r[9],U=r[13],L=r[2],P=r[6],V=r[10],k=r[14],D=r[3],C=r[7],z=r[11],Z=r[15];return s[0]=o*M+a*w+l*L+c*D,s[4]=o*x+a*N+l*P+c*C,s[8]=o*S+a*O+l*V+c*z,s[12]=o*I+a*U+l*k+c*Z,s[1]=u*M+f*w+p*L+m*D,s[5]=u*x+f*N+p*P+m*C,s[9]=u*S+f*O+p*V+m*z,s[13]=u*I+f*U+p*k+m*Z,s[2]=g*M+y*w+d*L+h*D,s[6]=g*x+y*N+d*P+h*C,s[10]=g*S+y*O+d*V+h*z,s[14]=g*I+y*U+d*k+h*Z,s[3]=_*M+b*w+v*L+A*D,s[7]=_*x+b*N+v*P+A*C,s[11]=_*S+b*O+v*V+A*z,s[15]=_*I+b*U+v*k+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],m=e[14],g=e[3],y=e[7],d=e[11],h=e[15],_=l*m-c*p,b=a*m-c*f,v=a*p-l*f,A=o*m-c*u,M=o*p-l*u,x=o*f-a*u;return t*(y*_-d*b+h*v)-n*(g*_-d*A+h*M)+r*(g*b-y*A+h*x)-s*(g*v-y*M+d*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],m=e[11],g=e[12],y=e[13],d=e[14],h=e[15],_=t*a-n*o,b=t*l-r*o,v=t*c-s*o,A=n*l-r*a,M=n*c-s*a,x=r*c-s*l,S=u*y-f*g,I=u*d-p*g,w=u*h-m*g,N=f*d-p*y,O=f*h-m*y,U=p*h-m*d,L=_*U-b*O+v*N+A*w-M*I+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/L;return e[0]=(a*U-l*O+c*N)*P,e[1]=(r*O-n*U-s*N)*P,e[2]=(y*x-d*M+h*A)*P,e[3]=(p*M-f*x-m*A)*P,e[4]=(l*w-o*U-c*I)*P,e[5]=(t*U-r*w+s*I)*P,e[6]=(d*v-g*x-h*b)*P,e[7]=(u*x-p*v+m*b)*P,e[8]=(o*O-a*w+c*S)*P,e[9]=(n*w-t*O-s*S)*P,e[10]=(g*M-y*v+h*_)*P,e[11]=(f*v-u*M-m*_)*P,e[12]=(a*I-o*N-l*S)*P,e[13]=(t*N-n*I+r*S)*P,e[14]=(y*b-g*A-d*_)*P,e[15]=(u*A-f*b+p*_)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,p=s*c,m=s*u,g=s*f,y=o*u,d=o*f,h=a*f,_=l*c,b=l*u,v=l*f,A=n.x,M=n.y,x=n.z;return r[0]=(1-(y+h))*A,r[1]=(m+v)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(m-v)*M,r[5]=(1-(p+h))*M,r[6]=(d+_)*M,r[7]=0,r[8]=(g+b)*x,r[9]=(d-_)*x,r[10]=(1-(p+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=Ar.set(r[0],r[1],r[2]).length(),a=Ar.set(r[4],r[5],r[6]).length(),l=Ar.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Nn.copy(this);let c=1/o,u=1/a,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),m=(n+r)/(n-r),g,y;if(l)g=s/(o-s),y=o*s/(o-s);else if(a===An)g=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Hr)g=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=An,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),m=-(n+r)/(n-r),g,y;if(l)g=1/(o-s),y=o/(o-s);else if(a===An)g=-2/(o-s),y=-(o+s)/(o-s);else if(a===Hr)g=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ar=new W,Nn=new rt,Em=new W(0,0,0),Cm=new W(1,1,1),Ci=new W,Uo=new W,pn=new W,ld=new rt,cd=new Bt,yn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ld.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ld,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cd.setFromEuler(this),this.setFromQuaternion(cd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,ud=new W,Tr=new Bt,ai=new rt,Fo=new W,xs=new W,Pm=new W,Im=new Bt,fd=new W(1,0,0),dd=new W(0,1,0),hd=new W(0,0,1),pd={type:"added"},Lm={type:"removed"},Er={type:"childadded",child:null},tc={type:"childremoved",child:null},nc=!0,ic=!0,tn=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new yn,n=new Bt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Qe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=nc,this.matrixWorldAutoUpdate=ic,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(dd,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return ud.copy(e).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(dd,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(xs,Fo,this.up):ai.lookAt(Fo,xs,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Tr.setFromRotationMatrix(ai),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),Er.child=e,this.dispatchEvent(Er),Er.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lm),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,Pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic=e}};tn.DEFAULT_UP=new W(0,1,0);var qt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},Zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),h=this._getHandJoint(c,y);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=uu(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=rc(o,s,e+1/3),this.g=rc(o,s,e),this.b=rc(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Uh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return ft.workingToColorSpace(en.copy(this),e),Math.round(ot(en.r*255,0,255))*65536+Math.round(ot(en.g*255,0,255))*256+Math.round(ot(en.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,s=en.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=At){ft.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(Ji),Un.s===0&&(Un.h=Ji.h),Ji.s===0&&(Ji.h=Un.h);let n=Es(Un.h,Ji.h,t),r=Es(Un.s,Ji.s,t),s=Es(Un.l,Ji.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new Be;Be.NAMES=Uh;var Ni=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new W,li=new W,sc=new W,ci=new W,Cr=new W,Rr=new W,md=new W,oc=new W,ac=new W,lc=new W,cc=new xt,uc=new xt,fc=new xt,Ds=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Fn.subVectors(r,t),li.subVectors(n,t),sc.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(li),l=Fn.dot(sc),c=li.dot(li),u=li.dot(sc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return cc.setScalar(0),uc.setScalar(0),fc.setScalar(0),cc.fromBufferAttribute(e,t),uc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cc,s.x),o.addScaledVector(uc,s.y),o.addScaledVector(fc,s.z),o}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),li.subVectors(e,t),Fn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Cr.subVectors(r,n),Rr.subVectors(s,n),oc.subVectors(e,n);let l=Cr.dot(oc),c=Rr.dot(oc);if(l<=0&&c<=0)return t.copy(n);ac.subVectors(e,r);let u=Cr.dot(ac),f=Rr.dot(ac);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Cr,o);lc.subVectors(e,s);let m=Cr.dot(lc),g=Rr.dot(lc);if(g>=0&&m<=g)return t.copy(s);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Rr,a);let d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return md.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(md,a);let h=1/(d+y+p);return o=y*h,a=p*h,t.copy(n).addScaledVector(Cr,o).addScaledVector(Rr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ys),Bo.subVectors(this.max,ys),Pr.subVectors(e.a,ys),Ir.subVectors(e.b,ys),Lr.subVectors(e.c,ys),!dc(Nm,Pr,Ir,Lr,Bo)))return!1;Ri.subVectors(Ir,Pr),Pi.subVectors(Lr,Ir),Qi.subVectors(Pr,Lr);let t=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-Qi.z,Qi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,Qi.z,0,-Qi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-Qi.y,Qi.x,0];return dc(t,Pr,Ir,Lr,Bo)?(ko.crossVectors(Ri,Pi),t=[ko.x,ko.y,ko.z],dc(t,Pr,Ir,Lr,Bo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new W,new W,new W,new W,new W,new W,new W,new W],On=new W,Oo=new mi,Pr=new W,Ir=new W,Lr=new W,Ri=new W,Pi=new W,Qi=new W,ys=new W,Bo=new W,ko=new W,$i=new W,Nm=[1,0,0,0,1,0,0,0,1];function dc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){$i.fromArray(i,s);let a=r.x*Math.abs($i.x)+r.y*Math.abs($i.y)+r.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zt=new W,zo=new me,Um=0,Tt=class extends Bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?fu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nh(e,this.array)}};var ir=class extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ns=class extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fm=new mi,vs=new W,hc=new W,gi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(hc)),this.expandByPoint(vs.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Om=0,bn=new rt,pc=new tn,Dr=new W,mn=new mi,Ms=new mi,Zn=new W,Ho=new W,Vo=new W,yt=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(om(e)?Ns:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ho.addVectors(this.boundingBox.min,mn.min),Vo.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Ho),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Ho.addVectors(mn.min,Ms.min),Vo.addVectors(mn.max,Ms.max),mn.expandByPoint(Ho),mn.expandByPoint(Vo)):(mn.expandByPoint(Ms.min),mn.expandByPoint(Ms.max))}mn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Zn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zn.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(e,c),Zn.add(Dr)),r=Math.max(r,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new W,l[I]=new W;let u=new W,f=new W,p=new W,m=new me,g=new me,y=new me,d=new W,h=new W;function _(I,w,N){c[I]=c[w]=c[N]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,N),m.fromBufferAttribute(s,I),g.fromBufferAttribute(s,w),y.fromBufferAttribute(s,N),f.sub(u),p.sub(u),g.sub(m),y.sub(m);let O=1/(g.x*y.y-y.x*g.y);isFinite(O)&&(d.copy(f).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(O),h.copy(p).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(O),a[I].add(d),a[w].add(d),a[N].add(d),l[I].add(h),l[w].add(h),l[N].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){let N=b[I],O=N.start,U=N.count;for(let L=O,P=Math.min(e.count,O+U);L<P;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new W,A=new W,M=new W,x=new W;function S(I){M.fromBufferAttribute(r,I),x.copy(M);let w=a[I];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,w);let O=A.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,w=n.count;I<w;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),y=e.getX(p+1),d=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,d),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let y=0,d=l.length;y<d;y++){a.isInterleavedBufferAttribute?m=l[y]*a.data.stride+a.offset:m=l[y]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new Tt(p,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],m=e(p,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new W,Bm=new W,km=new Qe,on=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mc.subVectors(n,t).cross(Bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||km.getNormalMatrix(e),r=this.coplanarPoint(mc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zm=0,Kn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=rs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Vc,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new on().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new W,gc=new W,Go=new W,Wo=new W,xi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){gc.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Wo.copy(this.origin).sub(gc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=Wo.dot(this.direction),l=-Wo.dot(Go),c=Wo.lengthSq(),u=Math.abs(1-o*o),f,p,m,g;if(u>0)if(f=o*l-a,p=o*a-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let y=1/u;f*=y,p*=y,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(gc).addScaledVector(Go,p),m}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,p=e.y-o.y,m=e.z-o.z,g=t.x-o.x,y=t.y-o.y,d=t.z-o.z,h=n.x-o.x,_=n.y-o.y,b=n.z-o.z,v=Math.abs(l),A=Math.abs(c),M=Math.abs(u),x,S,I,w,N,O,U,L,P,V,k,D;if(v>=A&&v>=M?(I=l,O=f,P=g,D=h,l>=0?(x=c,S=u,w=p,N=m,U=y,L=d,V=_,k=b):(x=u,S=c,w=m,N=p,U=d,L=y,V=b,k=_)):A>=M?(I=c,O=p,P=y,D=_,c>=0?(x=u,S=l,w=m,N=f,U=d,L=g,V=b,k=h):(x=l,S=u,w=f,N=m,U=g,L=d,V=h,k=b)):(I=u,O=m,P=d,D=b,u>=0?(x=l,S=c,w=f,N=p,U=g,L=y,V=h,k=_):(x=c,S=l,w=p,N=f,U=y,L=g,V=_,k=h)),I===0)return null;let C=x/I,z=S/I,Z=1/I,te=w-C*O,de=N-z*O,q=U-C*P,ae=L-z*P,Me=V-C*D,we=k-z*D,ge=Me*ae-we*q,Ne=te*we-de*Me,st=q*de-ae*te;if(r){if(ge<0||Ne<0||st<0)return null}else if((ge<0||Ne<0||st<0)&&(ge>0||Ne>0||st>0))return null;let Ce=ge+Ne+st;if(Ce===0)return null;let je=Z*(ge*O+Ne*P+st*D);return(Ce>0?je<0:je>0)?null:this.at(je/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gd=new rt,er=new xi,Xo=new gi,xd=new W,qo=new W,Zo=new W,Yo=new W,yd=new W,vd=new W,Md=new W,jo=new me,Ko=new me,Jo=new me,xc=new xt,Qo=new xt,_d=new W,$o=new W,Rt=class extends tn{constructor(e=new yt,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Qo.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(xc.fromBufferAttribute(o[c],t),a?Qo.addScaledVector(xc,f):Qo.addScaledVector(xc.sub(n),f))}n.add(Qo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),er.copy(e.ray).recast(e.near),!(Xo.containsPoint(er.origin)===!1&&(er.intersectSphere(Xo,xd)===null||er.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(s).invert(),er.copy(e.ray).applyMatrix4(gd),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=o[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,A=b;v<A;v+=3){let M=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);r=ea(this,h,e,n,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let _=a.getX(d),b=a.getX(d+1),v=a.getX(d+2);r=ea(this,o,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=o[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,A=b;v<A;v+=3){let M=v,x=v+1,S=v+2;r=ea(this,h,e,n,c,u,f,M,x,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let _=d,b=d+1,v=d+2;r=ea(this,o,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Hm(i,e,t,n,r,s,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Gi,a),l===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function ea(i,e,t,n,r,s,o,a,l,c){i.getVertexAttribute("position",a,qo),i.getVertexAttribute("position",l,Zo),i.getVertexAttribute("position",c,Yo);let u=Hm(i,e,t,n,qo,Zo,Yo,_d);if(u){let f=new W;Ds.getBarycoord(_d,qo,Zo,Yo,f),r&&(i.getVertexAttribute("uv",a,jo),i.getVertexAttribute("uv",l,Ko),i.getVertexAttribute("uv",c,Jo),u.uv=new me().addScaledVector(jo,f.x).addScaledVector(Ko,f.y).addScaledVector(Jo,f.z)),s&&(i.getVertexAttribute("uv1",a,jo),i.getVertexAttribute("uv1",l,Ko),i.getVertexAttribute("uv1",c,Jo),u.uv1=new me().addScaledVector(jo,f.x).addScaledVector(Ko,f.y).addScaledVector(Jo,f.z)),o&&(i.getVertexAttribute("normal",a,yd),i.getVertexAttribute("normal",l,vd),i.getVertexAttribute("normal",c,Md),u.normal=new W().addScaledVector(yd,f.x).addScaledVector(vd,f.y).addScaledVector(Md,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};Ds.getNormal(qo,Zo,Yo,p.normal),u.face=p,u.barycoord=f}return u}var _s=new xt,Sd=new xt,bd=new xt,wd=new xt,Ss=new xt,ta=new W,yc=new gi,Ad=new rt,vc=new xi,Us=class extends Rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(r),e.ray.intersectsSphere(yc)!==!1&&(Ad.copy(r).invert(),vc.copy(e.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ss.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ss),n.x=Ss.x,n.y=Ss.y,n.z=Ss.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Sd.fromBufferAttribute(r.attributes.skinIndex,e),bd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(_s.copy(t),t.set(0,0,0,0)):(_s.set(t.x,t.y,t.z,1),t.set(0,0,0)),_s.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=bd.getComponent(s);if(o!==0){let a=Sd.getComponent(s);wd.copy(_s).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(wd,o)}}return t.isVector4&&(t.w=_s.w),t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fs=class extends Yt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Dt,u=Dt,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Td=new rt,Vm=new rt,Os=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Vm;Td.multiplyMatrices(a,t[s]),Td.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Fs(t,e,e,fn,Mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(Ze("Skeleton: No bone found with UUID:",s),o=new Yr),this.bones.push(o),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}};var tr=new gi,Gm=new me(.5,.5),na=new W,Ui=class{constructor(e=new on,t=new on,n=new on,r=new on,s=new on,o=new on){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],m=s[7],g=s[8],y=s[9],d=s[10],h=s[11],_=s[12],b=s[13],v=s[14],A=s[15];if(r[0].setComponents(c-o,m-u,h-g,A-_).normalize(),r[1].setComponents(c+o,m+u,h+g,A+_).normalize(),r[2].setComponents(c+a,m+f,h+y,A+b).normalize(),r[3].setComponents(c-a,m-f,h-y,A-b).normalize(),n)r[4].setComponents(l,p,d,v).normalize(),r[5].setComponents(c-l,m-p,h-d,A-v).normalize();else if(r[4].setComponents(c-l,m-p,h-d,A-v).normalize(),t===An)r[5].setComponents(c+l,m+p,h+d,A+v).normalize();else if(t===Hr)r[5].setComponents(l,p,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Gm.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(na.x=r.normal.x>0?e.max.x:e.min.x,na.y=r.normal.y>0?e.max.y:e.min.y,na.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new rt,Sa=class i{constructor(){this.coordinateSystem=An,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ed.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ui),n[r].setFromProjectionMatrix(Ed,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ui),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ba=new W,wa=new W,Cd=new rt,bs=new xi,ia=new gi,Mc=new W,Rd=new W,Aa=class extends tn{constructor(e=new yt,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ba.fromBufferAttribute(t,r-1),wa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ba.distanceTo(wa);e.setAttribute("lineDistance",new nt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=s,e.ray.intersectsSphere(ia)===!1)return;Cd.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Cd);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=m,d=g-1;y<d;y+=c){let h=u.getX(y),_=u.getX(y+1),b=ra(this,e,bs,l,h,_,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),d=u.getX(m),h=ra(this,e,bs,l,y,d,g-1);h&&t.push(h)}}else{let m=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=m,d=g-1;y<d;y+=c){let h=ra(this,e,bs,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=ra(this,e,bs,l,g-1,m,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ra(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,r),wa.fromBufferAttribute(a,s),t.distanceSqToSegment(ba,wa,Mc,Rd)>n)return;Mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mc);if(!(c<e.near||c>e.far))return{distance:c,point:Rd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pd=new W,Id=new W,jr=class extends Aa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Pd.fromBufferAttribute(t,r),Id.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Pd.distanceTo(Id);e.setAttribute("lineDistance",new nt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fi=class extends Yt{constructor(e=[],t,n,r,s,o,a,l,c,u,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Bs=class extends Yt{constructor(e=[],t=_i,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zn=class extends Yt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Yt{constructor(e,t,n=Hn,r,s,o,a=Dt,l=Dt,c,u=jn,f=1){if(u!==jn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ks=class extends yi{constructor(e,t=Hn,n=_i,r,s,o=Dt,a=Dt,l,c=jn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Oi=class i extends yt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(f,2));function g(y,d,h,_,b,v,A,M,x,S,I){let w=v/x,N=A/S,O=v/2,U=A/2,L=M/2,P=x+1,V=S+1,k=0,D=0,C=new W;for(let z=0;z<V;z++){let Z=z*N-U;for(let te=0;te<P;te++){let de=te*w-O;C[y]=de*_,C[d]=Z*b,C[h]=L,c.push(C.x,C.y,C.z),C[y]=0,C[d]=0,C[h]=M>0?1:-1,u.push(C.x,C.y,C.z),f.push(te/x),f.push(1-z/S),k+=1}}for(let z=0;z<S;z++)for(let Z=0;Z<x;Z++){let te=p+Z+P*z,de=p+Z+P*(z+1),q=p+(Z+1)+P*(z+1),ae=p+(Z+1)+P*z;l.push(te,de,ae),l.push(de,q,ae),D+=6}a.addGroup(m,D,I),m+=D,p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,m=(o-u)/p;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new rt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ot(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ot(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends vn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*f+this.aX,c=p*f+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends Kr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function du(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,m*=u,r(o,a,p,m)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Ld=new W,Dd=new W,_c=new du,Sc=new du,bc=new du,Jn=class extends vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Dd.subVectors(r[0],r[1]).add(r[0]),c=Dd);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ld.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(u),m);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),_c.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,y,d),Sc.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,y,d),bc.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,y,d)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Sc.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),bc.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(_c.calc(l),Sc.calc(l),bc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Wm(i,e){let t=1-i;return t*t*e}function Xm(i,e){return 2*(1-i)*i*e}function qm(i,e){return i*i*e}function Cs(i,e,t,n){return Wm(i,e)+Xm(i,t)+qm(i,n)}function Zm(i,e){let t=1-i;return t*t*t*e}function Ym(i,e){let t=1-i;return 3*t*t*i*e}function jm(i,e){return 3*(1-i)*i*i*e}function Km(i,e){return i*i*i*e}function Rs(i,e,t,n,r){return Zm(i,e)+Ym(i,t)+jm(i,n)+Km(i,r)}var Hs=class extends vn{constructor(e=new me,t=new me,n=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends vn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Rs(e,r.x,s.x,o.x,a.x),Rs(e,r.y,s.y,o.y,a.y),Rs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vs=class extends vn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends vn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends vn{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends vn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Cs(e,r.x,s.x,o.x),Cs(e,r.y,s.y,o.y),Cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Nd(a,l.x,c.x,u.x,f.x),Nd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new me().fromArray(r))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Jn,CubicBezierCurve:Hs,CubicBezierCurve3:Ea,EllipseCurve:Kr,LineCurve:Vs,LineCurve3:Ca,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:Ws,SplineCurve:Xs}),Pa=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ra[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},qs=class extends Pa{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vs(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Gs(this.currentPoint.clone(),new me(e,t),new me(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Hs(this.currentPoint.clone(),new me(e,t),new me(n,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Xs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Kr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sr=class extends qs{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new qs().fromJSON(r))}return this}};function Jm(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Fh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=n0(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let p=t;p<r;p+=t){let m=i[p],g=i[p+1];m<a&&(a=m),g<l&&(l=g),m>u&&(u=m),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Zs(s,o,t,a,l,c,0),o}function Fh(i,e,t,n,r){let s;if(r===h0(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ud(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ud(o/n|0,i[o],i[o+1],s);return s&&Jr(s,s.next)&&(js(s),s=s.next),s}function or(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jr(t,t.next)||Ut(t.prev,t,t.next)===0)){if(js(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&a0(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?$m(i,n,r,s):Qm(i)){e.push(l.i,i.i,c.i),js(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=e0(or(i),e),Zs(i,e,t,n,r,s,2)):o===2&&t0(i,e,t,n,r,s):Zs(or(i),e,t,n,r,s,1);break}}}function Qm(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),p=Math.max(r,s,o),m=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=m&&ws(r,a,s,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $m(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,p=o.y,m=Math.min(a,l,c),g=Math.min(u,f,p),y=Math.max(a,l,c),d=Math.max(u,f,p),h=Pc(m,g,e,t,n),_=Pc(y,d,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=h&&v&&v.z<=_;){if(b.x>=m&&b.x<=y&&b.y>=g&&b.y<=d&&b!==r&&b!==o&&ws(a,u,l,f,c,p,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=y&&v.y>=g&&v.y<=d&&v!==r&&v!==o&&ws(a,u,l,f,c,p,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=h;){if(b.x>=m&&b.x<=y&&b.y>=g&&b.y<=d&&b!==r&&b!==o&&ws(a,u,l,f,c,p,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=d&&v!==r&&v!==o&&ws(a,u,l,f,c,p,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function e0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Jr(n,r)&&Bh(n,t,t.next,r)&&Ys(n,r)&&Ys(r,n)&&(e.push(n.i,t.i,r.i),js(t),js(t.next),t=i=r),t=t.next}while(t!==i);return or(t)}function t0(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&u0(o,a)){let l=kh(o,a);o=or(o,o.next),l=or(l,l.next),Zs(o,e,t,n,r,s,0),Zs(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function n0(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Fh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(c0(c))}r.sort(i0);for(let s=0;s<r.length;s++)t=r0(r[s],t);return t}function i0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function r0(i,e){let t=s0(i,e);if(!t)return e;let n=kh(t,i);return or(n,n.next),or(t,t.next)}function s0(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Oh(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Ys(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&o0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function o0(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function a0(i,e,t,n){let r=i;do r.z===0&&(r.z=Pc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,l0(r)}function l0(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Pc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function c0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Oh(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ws(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Oh(i,e,t,n,r,s,o,a)}function u0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f0(i,e)&&(Ys(i,e)&&Ys(e,i)&&d0(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Jr(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function Bh(i,e,t,n){let r=oa(Ut(i,e,t)),s=oa(Ut(i,e,n)),o=oa(Ut(t,n,i)),a=oa(Ut(t,n,e));return!!(r!==s&&o!==a||r===0&&sa(i,t,e)||s===0&&sa(i,n,e)||o===0&&sa(t,i,n)||a===0&&sa(t,e,n))}function sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function f0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ys(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function d0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kh(i,e){let t=Ic(i.i,i.x,i.y),n=Ic(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ud(i,e,t,n){let r=Ic(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ic(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h0(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Lc=class{static triangulate(e,t,n=2){return Jm(e,t,n)}},nr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Fd(e),Od(n,e);let o=e.length;t.forEach(Fd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Od(n,t[l]);let a=Lc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Fd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Od(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends yt{constructor(e=new sr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(r,3)),this.setAttribute("uv",new nt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:p0,b,v=!1,A,M,x,S;if(h){b=h.getSpacedPoints(u),v=!0,p=!1;let se=h.isCatmullRomCurve3?h.closed:!1;A=h.computeFrenetFrames(u,se),M=new W,x=new W,S=new W}p||(d=0,m=0,g=0,y=0);let I=a.extractPoints(c),w=I.shape,N=I.holes;!nr.isClockWise(w)&&(w=w.reverse());for(let se=0,Y=N.length;se<Y;se++){let ie=N[se];nr.isClockWise(ie)&&(N[se]=ie.reverse())}function U(se){let ie=10000000000000001e-36,he=se[0];for(let ce=1;ce<=se.length;ce++){let Ae=ce%se.length,ue=se[Ae],Fe=ue.x-he.x,We=ue.y-he.y,He=Fe*Fe+We*We,R=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(he.x),Math.abs(he.y)),le=ie*R*R;if(He<=le){se.splice(Ae,1),ce--;continue}he=ue}}U(w),N.forEach(U);let L=N.length,P=w;for(let se=0;se<L;se++){let Y=N[se];w=w.concat(Y)}function V(se,Y,ie){return Y||Je("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Y,ie)}let k=w.length;function D(se,Y,ie){let he,ce,Ae,ue=se.x-Y.x,Fe=se.y-Y.y,We=ie.x-se.x,He=ie.y-se.y,R=ue*ue+Fe*Fe,le=ue*He-Fe*We;if(Math.abs(le)>Number.EPSILON){let ve=Math.sqrt(R),Ve=Math.sqrt(We*We+He*He),pe=Y.x-Fe/ve,et=Y.y+ue/ve,Oe=ie.x-He/Ve,qe=ie.y+We/Ve,F=((Oe-pe)*He-(qe-et)*We)/(ue*He-Fe*We);he=pe+ue*F-se.x,ce=et+Fe*F-se.y;let T=he*he+ce*ce;if(T<=2)return new me(he,ce);Ae=Math.sqrt(T/2)}else{let ve=!1;ue>Number.EPSILON?We>Number.EPSILON&&(ve=!0):ue<-Number.EPSILON?We<-Number.EPSILON&&(ve=!0):Math.sign(Fe)===Math.sign(He)&&(ve=!0),ve?(he=-Fe,ce=ue,Ae=Math.sqrt(R)):(he=ue,ce=Fe,Ae=Math.sqrt(R/2))}return new me(he/Ae,ce/Ae)}let C=[];for(let se=0,Y=P.length,ie=Y-1,he=se+1;se<Y;se++,ie++,he++)ie===Y&&(ie=0),he===Y&&(he=0),C[se]=D(P[se],P[ie],P[he]);let z=[],Z,te=C.concat();for(let se=0,Y=L;se<Y;se++){let ie=N[se];Z=[];for(let he=0,ce=ie.length,Ae=ce-1,ue=he+1;he<ce;he++,Ae++,ue++)Ae===ce&&(Ae=0),ue===ce&&(ue=0),Z[he]=D(ie[he],ie[Ae],ie[ue]);z.push(Z),te=te.concat(Z)}let de;if(d===0)de=nr.triangulateShape(P,N);else{let se=[],Y=[];for(let ie=0;ie<d;ie++){let he=ie/d,ce=m*Math.cos(he*Math.PI/2),Ae=g*Math.sin(he*Math.PI/2)+y;for(let ue=0,Fe=P.length;ue<Fe;ue++){let We=V(P[ue],C[ue],Ae);Ne(We.x,We.y,-ce),he===0&&se.push(We)}for(let ue=0,Fe=L;ue<Fe;ue++){let We=N[ue];Z=z[ue];let He=[];for(let R=0,le=We.length;R<le;R++){let ve=V(We[R],Z[R],Ae);Ne(ve.x,ve.y,-ce),he===0&&He.push(ve)}he===0&&Y.push(He)}}de=nr.triangulateShape(se,Y)}let q=de.length,ae=g+y;for(let se=0;se<k;se++){let Y=p?V(w[se],te[se],ae):w[se];v?(x.copy(A.normals[0]).multiplyScalar(Y.x),M.copy(A.binormals[0]).multiplyScalar(Y.y),S.copy(b[0]).add(x).add(M),Ne(S.x,S.y,S.z)):Ne(Y.x,Y.y,0)}for(let se=1;se<=u;se++)for(let Y=0;Y<k;Y++){let ie=p?V(w[Y],te[Y],ae):w[Y];v?(x.copy(A.normals[se]).multiplyScalar(ie.x),M.copy(A.binormals[se]).multiplyScalar(ie.y),S.copy(b[se]).add(x).add(M),Ne(S.x,S.y,S.z)):Ne(ie.x,ie.y,f/u*se)}for(let se=d-1;se>=0;se--){let Y=se/d,ie=m*Math.cos(Y*Math.PI/2),he=g*Math.sin(Y*Math.PI/2)+y;for(let ce=0,Ae=P.length;ce<Ae;ce++){let ue=V(P[ce],C[ce],he);Ne(ue.x,ue.y,f+ie)}for(let ce=0,Ae=N.length;ce<Ae;ce++){let ue=N[ce];Z=z[ce];for(let Fe=0,We=ue.length;Fe<We;Fe++){let He=V(ue[Fe],Z[Fe],he);v?Ne(He.x,He.y+b[u-1].y,b[u-1].x+ie):Ne(He.x,He.y,f+ie)}}}Me(),we();function Me(){let se=r.length/3;if(p){let Y=0,ie=k*Y;for(let he=0;he<q;he++){let ce=de[he];st(ce[2]+ie,ce[1]+ie,ce[0]+ie)}Y=u+d*2,ie=k*Y;for(let he=0;he<q;he++){let ce=de[he];st(ce[0]+ie,ce[1]+ie,ce[2]+ie)}}else{for(let Y=0;Y<q;Y++){let ie=de[Y];st(ie[2],ie[1],ie[0])}for(let Y=0;Y<q;Y++){let ie=de[Y];st(ie[0]+k*u,ie[1]+k*u,ie[2]+k*u)}}n.addGroup(se,r.length/3-se,0)}function we(){let se=r.length/3,Y=0;ge(P,Y),Y+=P.length;for(let ie=0,he=N.length;ie<he;ie++){let ce=N[ie];ge(ce,Y),Y+=ce.length}n.addGroup(se,r.length/3-se,1)}function ge(se,Y){let ie=se.length;for(;--ie>=0;){let he=ie,ce=ie-1;ce<0&&(ce=se.length-1);for(let Ae=0,ue=u+d*2;Ae<ue;Ae++){let Fe=k*Ae,We=k*(Ae+1),He=Y+he+Fe,R=Y+ce+Fe,le=Y+ce+We,ve=Y+he+We;Ce(He,R,le,ve)}}}function Ne(se,Y,ie){l.push(se),l.push(Y),l.push(ie)}function st(se,Y,ie){je(se),je(Y),je(ie);let he=r.length/3,ce=_.generateTopUV(n,r,he-3,he-2,he-1);Ke(ce[0]),Ke(ce[1]),Ke(ce[2])}function Ce(se,Y,ie,he){je(se),je(Y),je(he),je(Y),je(ie),je(he);let ce=r.length/3,Ae=_.generateSideWallUV(n,r,ce-6,ce-3,ce-2,ce-1);Ke(Ae[0]),Ke(Ae[1]),Ke(Ae[3]),Ke(Ae[1]),Ke(Ae[2]),Ke(Ae[3])}function je(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function Ke(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return m0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ra[r.type]().fromJSON(r)),new i(n,e.options)}},p0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new me(s,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],p=e[r*3],m=e[r*3+1],g=e[r*3+2],y=e[s*3],d=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(p,1-g),new me(y,1-h)]:[new me(a,1-l),new me(u,1-f),new me(m,1-g),new me(d,1-h)]}};function m0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ks=class i extends yt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new W,p=new me,m=new W,g=new W,y=new W,d=0,h=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:d=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,m.x=h*1,m.y=-d,m.z=h*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,m.x=h*1,m.y=-d,m.z=h*0,g.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(g)}for(let _=0;_<=t;_++){let b=n+_*u*r,v=Math.sin(b),A=Math.cos(b);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*A,o.push(f.x,f.y,f.z),p.x=_/t,p.y=M/(e.length-1),a.push(p.x,p.y);let x=l[3*M+0]*v,S=l[3*M+1],I=l[3*M+0]*A;c.push(x,S,I)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,A=v,M=v+e.length,x=v+e.length+1,S=v+1;s.push(A,M,S),s.push(x,S,M)}this.setIndex(s),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var ar=class i extends yt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,p=t/l,m=[],g=[],y=[],d=[];for(let h=0;h<u;h++){let _=h*p-o;for(let b=0;b<c;b++){let v=b*f-s;g.push(v,-_,0),y.push(0,0,1),d.push(b/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<a;_++){let b=_+c*h,v=_+c*(h+1),A=_+1+c*(h+1),M=_+1+c*h;m.push(b,v,M),m.push(v,A,M)}this.setIndex(m),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bi=class i extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,p=new W,m=[],g=[],y=[],d=[];for(let h=0;h<=n;h++){let _=[],b=h/n,v=o+b*a,A=e*Math.cos(v),M=Math.sqrt(e*e-A*A),x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let I=S/t,w=r+I*s;f.x=-M*Math.cos(w),f.y=A,f.z=M*Math.sin(w),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),d.push(I+x,1-b),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<t;_++){let b=u[h][_+1],v=u[h][_],A=u[h+1][_],M=u[h+1][_+1];(h!==0||o>0)&&m.push(b,v,M),(h!==n-1||l<Math.PI)&&m.push(v,A,M)}this.setIndex(m),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(y,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $r=class i extends yt{constructor(e=new Ws(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new me,u=new W,f=[],p=[],m=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(p,3)),this.setAttribute("uv",new nt(m,2));function y(){for(let b=0;b<t;b++)d(b);d(s===!1?t:0),_(),h()}function d(b){u=e.getPointAt(b/t,u);let v=o.normals[b],A=o.binormals[b];for(let M=0;M<=r;M++){let x=M/r*Math.PI*2,S=Math.sin(x),I=-Math.cos(x);l.x=I*v.x+S*A.x,l.y=I*v.y+S*A.y,l.z=I*v.z+S*A.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let b=1;b<=t;b++)for(let v=1;v<=r;v++){let A=(r+1)*(b-1)+(v-1),M=(r+1)*b+(v-1),x=(r+1)*b+v,S=(r+1)*(b-1)+v;g.push(A,M,S),g.push(M,x,S)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=r;v++)c.x=b/t,c.y=v/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ra[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Bd(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=mr(i[t]);for(let r in n)e[r]=n[r]}return e}function Bd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function g0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var zh={clone:mr,merge:nn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=g0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(r.value);break;case"v2":this.uniforms[n].value=new me().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ia=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lr=class extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Tn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Js=class extends Kn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var La=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Da=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Li(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function As(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function v0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function kd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function M0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var ki=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends ki{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:s=e,a=2*t-n;break;case Rc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:o=e,l=2*n-t;break;case Rc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),y=g*g,d=y*g,h=-p*d+2*p*y-p*g,_=(1+p)*d+(-1.5-2*p)*y+(-.5+p)*g+1,b=(-1-m)*d+(1.5+m)*y+.5*g,v=m*d-m*y;for(let A=0;A!==a;++A)s[A]=h*o[u+A]+_*o[c+A]+b*o[l+A]+v*o[f+A];return s}},Ua=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},Fa=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Oa=class extends ki{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),y=1-g;for(let d=0;d!==a;++d)s[d]=o[c+d]*y+o[l+d]*g;return s}let p=a*2,m=e-1;for(let g=0;g!==a;++g){let y=o[c+g],d=o[l+g],h=m*p+g*2,_=f[h],b=f[h+1],v=e*p+g*2,A=u[v],M=u[v+1],x=S0(n,t,_,A,r);s[g]=Hh(x,y,b,M,d)}return s}};function Hh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function _0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function S0(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let a=Hh(s,e,t,n,r)-i;if(Math.abs(a)<1e-10)break;let l=_0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(t,this.TimeBufferType),this.values=Li(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),As(e.settings)&&(n.settings={inTangents:Li(e.settings.inTangents,Array),outTangents:Li(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hi:t=this.InterpolantFactoryMethodDiscrete;break;case Di:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break;case Tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hi;case this.InterpolantFactoryMethodLinear:return Di;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;As(this.settings)&&(zd(this.settings.inTangents,e),zd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;As(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&lm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ua,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,p=f-n,m=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,As(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function zd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Di;var vi=class extends cn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=hi;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};Qs.prototype.ValueTypeName="color";var zi=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};zi.prototype.ValueTypeName="number";var Ba=class extends ki{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Bt.slerpFlat(s,0,o,c-a,o,c,l);return s}},$n=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends cn{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=hi;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends cn{constructor(e,t,n,r){super(e,t,n,r)}};$s.prototype.ValueTypeName="vector";var cr=class{constructor(e="",t=-1,n=[],r=vh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(w0(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(cn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=v0(l);l=kd(l,1,u),c=kd(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new zi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let f=u[1],p=r[f];p||(r[f]=p=[]),p.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function b0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zi;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return Qs;case"quaternion":return $n;case"bool":case"boolean":return vi;case"string":return Mi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function w0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=b0(i.type);if(i.times===void 0){let n=[],r=[];M0(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),As(i.settings)&&(t.settings={inTangents:Li(i.settings.inTangents,Float32Array),outTangents:Li(i.settings.outTangents,Float32Array)}),t}var da={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ka=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new ka,es=class{constructor(e){this.manager=e!==void 0?e:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};es.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,za=class extends es{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=da.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Nr.get(o);f===void 0&&(f=[],Nr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=Vr("img");function l(){u(),t&&t(this);let f=Nr.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onLoad&&m.onLoad(this)}Nr.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),da.remove(`image:${e}`);let p=Nr.get(this)||[];for(let m=0;m<p.length;m++){let g=p[m];g.onError&&g.onError(f)}Nr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),da.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var eo=class extends es{constructor(e){super(e)}load(e,t,n,r){let s=new Yt,o=new za(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},to=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ur=class extends to{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wc=new rt,Gd=new W,Wd=new W,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},aa=new W,la=new Bt,Yn=new W,no=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,la,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(aa,la,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,Yn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ii=new W,Xd=new me,qd=new me,gn=class extends no{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var fr=class extends no{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dc=class extends Ha{constructor(){super(new fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends to{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=-90,Fr=1,ts=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Ur,Fr,e,t);r.layers=this.layers,this.add(r);let s=new gn(Ur,Fr,e,t);s.layers=this.layers,this.add(s);let o=new gn(Ur,Fr,e,t);o.layers=this.layers,this.add(o);let a=new gn(Ur,Fr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Ur,Fr,e,t);l.layers=this.layers,this.add(l);let c=new gn(Ur,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Va=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",A0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",T0="[^"+pu.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",mu),C0=/(WCOD+)?/.source.replace("WCOD",T0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),I0=new RegExp("^"+E0+C0+R0+P0+"$"),L0=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Nc=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);L0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(t.objectIndex)||ca.includes(r)||ca.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Nc;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var Zd=new rt,ro=class{constructor(e,t,n=0,r=1/0){this.ray=new xi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,n=[]){return Uc(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Uc(e[r],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function Uc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Uc(s[o],e,t,!0)}}var ns=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var so=class extends jr{constructor(e=10,t=10,n=4473924,r=8947848){n=new Be(n),r=new Be(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let p=0,m=0,g=-a;p<=t;p++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let y=p===s?n:r;y.toArray(c,m),m+=3,y.toArray(c,m),m+=3,y.toArray(c,m),m+=3,y.toArray(c,m),m+=3}let u=new yt;u.setAttribute("position",new nt(l,3)),u.setAttribute("color",new nt(c,3));let f=new rr({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var oo=class extends Bn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gu(i,e,t,n){let r=D0(n);switch(t){case nu:return i*e;case ru:return i*e/r.components*r.byteLength;case Za:return i*e/r.components*r.byteLength;case Xi:return i*e*2/r.components*r.byteLength;case Ya:return i*e*2/r.components*r.byteLength;case iu:return i*e*3/r.components*r.byteLength;case fn:return i*e*4/r.components*r.byteLength;case ja:return i*e*4/r.components*r.byteLength;case fo:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ja:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case go:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case _l:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xo:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(i){switch(i){case un:case Qc:return{byteLength:1,components:1};case os:case $c:case Vn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case Hn:case Wa:case Mn:return{byteLength:4,components:1};case eu:case tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function up(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function N0(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(r);let m=0;for(let g=1;g<p.length;g++){let y=p[m],d=p[g];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++m,p[m]=d)}p.length=m+1;for(let g=0,y=p.length;g<y;g++){let d=p[g];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y0=`#ifdef USE_IRIDESCENCE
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
#endif`,j0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tg=`#ifdef USE_ANISOTROPY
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ux=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Kx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,e1=`#define NORMAL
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
}`,t1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,s1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,a1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:k0,alphatest_pars_fragment:z0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Z0,iridescence_fragment:Y0,bumpmap_pars_fragment:j0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:$0,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:rg,defaultnormal_vertex:sg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:dg,envmap_common_pars_fragment:hg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Tg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:yg,fog_fragment:vg,fog_pars_fragment:Mg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:wg,lights_pars_begin:Ag,lights_toon_fragment:Eg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:zg,map_fragment:Hg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Zg,morphcolor_vertex:Yg,morphnormal_vertex:jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:Qg,normal_fragment_maps:$g,normal_pars_fragment:ex,normal_pars_vertex:tx,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:rx,clearcoat_normal_fragment_maps:sx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:ax,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:ux,project_vertex:fx,dithering_fragment:dx,dithering_pars_fragment:hx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:yx,shadowmask_pars_fragment:vx,skinbase_vertex:Mx,skinning_pars_vertex:_x,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:wx,specularmap_pars_fragment:Ax,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ex,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:kx,depth_vert:zx,depth_frag:Hx,distance_vert:Vx,distance_frag:Gx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Zx,meshbasic_vert:Yx,meshbasic_frag:jx,meshlambert_vert:Kx,meshlambert_frag:Jx,meshmatcap_vert:Qx,meshmatcap_frag:$x,meshnormal_vert:e1,meshnormal_frag:t1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:r1,meshphysical_frag:s1,meshtoon_vert:o1,meshtoon_frag:a1,points_vert:l1,points_frag:c1,shadow_vert:u1,shadow_frag:f1,sprite_vert:d1,sprite_frag:h1},So=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),s=new Qn({name:"CubemapFromEquirect",uniforms:mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:dr});s.uniforms.tEquirect.value=t;let o=new Rt(r,s),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Zt),new ts(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ts(1,10,null),this._boxMesh=new Rt(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,e,t){return new So(i,{minFilter:Si,generateMipmaps:e,type:Vn,colorSpace:Ps,depthBuffer:t})}function ls(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:an,blending:dr,depthTest:!1,depthWrite:!1})}function Gh(i){return ls(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(i){return ls(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p1=256,Xh=256,m1=512,vu=class{constructor(e){this._cubeMapGenerator=new Cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(vo(6/s),16),p1),a=Math.min(2*o,Xh),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rl(o,!1,!1),n.texture.minFilter=Zt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g1());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===_i||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(vo(r),Xh),m1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g1(){return ls("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ii={basic:{uniforms:nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:nn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:nn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:nn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Be(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:nn([De.points,De.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:nn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:nn([De.common,De.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:nn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:nn([De.sprite,De.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:nn([De.common,De.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:nn([De.lights,De.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ii.physical={uniforms:nn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Tl={r:0,b:0,g:0},x1=new rt,fp=new Qe;fp.set(-1,0,0,0,1,0,0,0,1);function y1(i,e,t,n,r,s){let o=new Be(0),a=r===!0?0:1,l,c,u=null,f=0,p=null,m=new WeakMap,g=null;function y(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let x=M.mapping;(x===_i||x===Wi||x===lo||x===co)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=d(A):M=e.get(M)}return M}function d(A){let M=A.background,x=m.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(A,x));let S=A.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new vu(i)),x.renderTarget=g.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function h(A){let M=!1,x=y(A);x===null?b(o,a):x&&x.isColor&&(b(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,M){let x=y(M);x&&x.isCubeTexture?(c===void 0&&(c=new Rt(new Oi(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:mr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fp),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new ar(2,2),new Qn({name:"BackgroundMaterial",uniforms:mr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==bt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,M){A.getRGB(Tl,hu(i)),t.buffers.color.setClear(Tl.r,Tl.g,Tl.b,M,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,b(o,a)},render:h,addToRenderList:_,dispose:v}}function v1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(N,O,U,L,P){let V=!1,k=f(N,L,U,O);s!==k&&(s=k,c(s.object)),V=m(N,L,U,P),V&&g(N,L,U,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(N,O,U,L),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,O,U,L){let P=L.wireframe===!0,V=n[O.id];V===void 0&&(V={},n[O.id]=V);let k=N.isInstancedMesh===!0?N.id:0,D=V[k];D===void 0&&(D={},V[k]=D);let C=D[U.id];C===void 0&&(C={},D[U.id]=C);let z=C[P];return z===void 0&&(z=p(l()),C[P]=z),z}function p(N){let O=[],U=[],L=[];for(let P=0;P<t;P++)O[P]=0,U[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:L,object:N,attributes:{},index:null}}function m(N,O,U,L){let P=s.attributes,V=O.attributes,k=0,D=U.getAttributes();for(let C in D)if(D[C].location>=0){let Z=P[C],te=V[C];if(te===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),Z===void 0||Z.attribute!==te||te&&Z.data!==te.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(N,O,U,L){let P={},V=O.attributes,k=0,D=U.getAttributes();for(let C in D)if(D[C].location>=0){let Z=V[C];Z===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));let te={};te.attribute=Z,Z&&Z.data&&(te.data=Z.data),P[C]=te,k++}s.attributes=P,s.attributesNum=k,s.index=L}function y(){let N=s.newAttributes;for(let O=0,U=N.length;O<U;O++)N[O]=0}function d(N){h(N,0)}function h(N,O){let U=s.newAttributes,L=s.enabledAttributes,P=s.attributeDivisors;U[N]=1,L[N]===0&&(i.enableVertexAttribArray(N),L[N]=1),P[N]!==O&&(i.vertexAttribDivisor(N,O),P[N]=O)}function _(){let N=s.newAttributes,O=s.enabledAttributes;for(let U=0,L=O.length;U<L;U++)O[U]!==N[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function b(N,O,U,L,P,V,k){k===!0?i.vertexAttribIPointer(N,O,U,P,V):i.vertexAttribPointer(N,O,U,L,P,V)}function v(N,O,U,L){y();let P=L.attributes,V=U.getAttributes(),k=O.defaultAttributeValues;for(let D in V){let C=V[D];if(C.location>=0){let z=P[D];if(z===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(z=N.instanceColor)),z!==void 0){let Z=z.normalized,te=z.itemSize,de=e.get(z);if(de===void 0)continue;let q=de.buffer,ae=de.type,Me=de.bytesPerElement,we=ae===i.INT||ae===i.UNSIGNED_INT||z.gpuType===Wa;if(z.isInterleavedBufferAttribute){let ge=z.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,st=z.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ce=0;Ce<C.locationSize;Ce++)h(C.location+Ce,ge.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ce=0;Ce<C.locationSize;Ce++)d(C.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ce=0;Ce<C.locationSize;Ce++)b(C.location+Ce,te/C.locationSize,ae,Z,Ne*Me,(st+te/C.locationSize*Ce)*Me,we)}else{if(z.isInstancedBufferAttribute){for(let ge=0;ge<C.locationSize;ge++)h(C.location+ge,z.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ge=0;ge<C.locationSize;ge++)d(C.location+ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ge=0;ge<C.locationSize;ge++)b(C.location+ge,te/C.locationSize,ae,Z,te*Me,te/C.locationSize*ge*Me,we)}}else if(k!==void 0){let Z=k[D];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(C.location,Z);break;case 3:i.vertexAttrib3fv(C.location,Z);break;case 4:i.vertexAttrib4fv(C.location,Z);break;default:i.vertexAttrib1fv(C.location,Z)}}}}_()}function A(){I();for(let N in n){let O=n[N];for(let U in O){let L=O[U];for(let P in L){let V=L[P];for(let k in V)u(V[k].object),delete V[k];delete L[P]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let U in O){let L=O[U];for(let P in L){let V=L[P];for(let k in V)u(V[k].object),delete V[k];delete L[P]}}delete n[N.id]}function x(N){for(let O in n){let U=n[O];for(let L in U){let P=U[L];if(P[N.id]===void 0)continue;let V=P[N.id];for(let k in V)u(V[k].object),delete V[k];delete P[N.id]}}}function S(N){for(let O in n){let U=n[O],L=N.isInstancedMesh===!0?N.id:0,P=U[L];if(P!==void 0){for(let V in P){let k=P[V];for(let D in k)u(k[D].object),delete k[D];delete P[V]}delete U[L],Object.keys(U).length===0&&delete n[O]}}}function I(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:d,disableUnusedAttributes:_}}function M1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let m=0;m<u;m++)p+=c[m];t.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function _1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==fn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==un&&x!==Mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:M}}function S1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new on,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?u(null):c();else{let _=s?0:n,b=_*4,v=h.clippingState||null;l.value=v,v=u(g,p,b,m);for(let A=0;A!==b;++A)v[A]=t[A];h.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,m,g){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=l.value,g!==!0||d===null){let h=m+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(d===null||d.length<h)&&(d=new Float32Array(h));for(let b=0,v=m;b!==y;++b,v+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(d,v),d[v+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var qh=256,b1=3,w1=20,dp=256,hp=16,A1=3,T1=new W,E1=new Be,Pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=T1}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(E1));let d=new ts(n,r,u);return d.position.copy(a),d.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qh,vo(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Wi?this._setSize(e.image.length===0?qh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rl(e,!1,!1),n=Math.log2(e)-b1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C1(),this._integrationMaterial=R1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-A1)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(dp*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function C1(){return ls("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function R1(){return ls("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hp}},`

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
	`)}function P1(){return ls("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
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
	`)}function I1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(p,m=!1){return p==null?null:m?o(p):s(p)}function s(p){if(p&&p.isTexture){let m=p.mapping;if(m===lo||m===co)if(e.has(p)){let g=e.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new So(g.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===lo||m===co,y=m===_i||m===Wi;if(g||y){let d=t.get(p),h=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new Pl(i)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let _=p.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Pl(i)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",u),d.texture):null}}}return p}function a(p,m){return m===lo?p.mapping=_i:m===co&&(p.mapping=Wi),p}function l(p){let m=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function L1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Tn("WebGLRenderer: "+n+" extension not supported."),r}}}function D1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function f(g){let y=g.index,d=g.attributes.position,h=0;if(d===void 0)return;let _=y!==null?y.count:d.count-1,b=d.count>=65535?Ns:ir,v=new b(Math.ceil(_/3)*6,1),A=v.array;if(y!==null){let x=y.array;h=y.version;for(let S=0,I=0;S<_;S+=3){let w=x[S+0],N=x[S+1],O=x[S+2];A[I++]=w,A[I++]=N,A[I++]=N,A[I++]=O,A[I++]=O,A[I++]=w}}else{h=d.version;for(let x=0,S=0;x<_;x+=3){let I=x+0,w=x+1,N=x+2;A[S++]=I,A[S++]=w,A[S++]=w,A[S++]=N,A[S++]=N,A[S++]=I}}v.version=h;let M=s.get(g);M&&e.remove(M),s.set(g,v)}function p(g){let y=s.get(g);if(y){let d=g.index;d!==null&&y.version<d.version&&f(g)}else f(g);return s.get(g)}function m(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:p,dispose:m}}function N1(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,f*o,m),t.update(p,n,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,m);let y=0;for(let d=0;d<m;d++)y+=p[d];t.update(y,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function F1(i,e,t){let n=new WeakMap,r=new xt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=a.attributes.position.count*b,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*A*4*f),x=new Ls(M,v,A,f);x.type=Mn,x.needsUpdate=!0;let S=b*4;for(let w=0;w<f;w++){let N=d[w],O=h[w],U=_[w],L=v*A*4*w;for(let P=0;P<N.count;P++){let V=P*S;m===!0&&(r.fromBufferAttribute(N,P),M[L+V+0]=r.x,M[L+V+1]=r.y,M[L+V+2]=r.z,M[L+V+3]=0),g===!0&&(r.fromBufferAttribute(O,P),M[L+V+4]=r.x,M[L+V+5]=r.y,M[L+V+6]=r.z,M[L+V+7]=0),y===!0&&(r.fromBufferAttribute(U,P),M[L+V+8]=r.x,M[L+V+9]=r.y,M[L+V+10]=r.z,M[L+V+11]=U.itemSize===4?r.w:1)}}p={count:f,texture:x,size:new me(v,A)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function O1(i,e,t,n,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,p=e.get(c,f);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return p}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var B1={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function k1(i,e,t,n,r,s){let o=new xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new yt;u.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new nt([0,2,0,0,2,0],2));let f=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Rt(u,f),m=new fr(-1,1,1,-1,0,1),g=null,y=null,d=!1,h,_=null,b=[],v=!1,A=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let x=o.width,S=o.height;b.length>0&&a===null&&(a=new xn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,S,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let I=r===!0&&b.some(w=>w.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new yi(x,S),s===!0&&(c.format=ti,c.type=pr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let w=0;w<b.length;w++){let N=b[w];N.setSize&&N.setSize(x,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,x){if(d||M.toneMapping===ei&&b.length===0)return!1;if(_=x,x!==null){let S=x.width,I=x.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return v===!1&&M.setRenderTarget(o),h=M.toneMapping,M.toneMapping=ei,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=h,d=!0;let x=performance.now(),S=(x-A)/1e3;A=x;let I=o,w=a;for(let N=0;N<b.length;N++){let O=b[N];O.enabled!==!1&&(O.render(M,w,I,S),O.needsSwap!==!1&&(I=w,w=w===a?l:a))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,f.defines={},ft.getTransfer(g)===bt&&(f.defines.SRGB_TRANSFER="");let N=B1[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(_),M.render(p,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var pp=new Yt,mp=new yi(1,1),gp=new ks(1),xp=new Ls,yp=new _a,vp=new Bs,Zh=[],Yh=[],jh=new Float32Array(16),Kh=new Float32Array(9),Jh=new Float32Array(4);function cs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Zh[r];if(s===void 0&&(s=new Float32Array(r),Zh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=Yh[e];t===void 0&&(t=new Int32Array(e),Yh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Gt(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Gt(t,n)}}function q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),Gt(t,n)}}function Z1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function j1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function J1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Dl(i){return i.version===0&&(i.compareFunction=au,i.needsUpdate=!0),i}function ty(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Dl(mp):s=pp,t.setTexture2D(e||s,r)}function ny(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yp,r)}function iy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Dl(gp):s=vp,t.setTextureCube(e||s,r)}function ry(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xp,r)}function sy(i){switch(i){case 5126:return z1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Z1;case 35667:case 35671:return Y1;case 35668:case 35672:return j1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return $1;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(i,e){i.uniform1fv(this.addr,e)}function ay(i,e){let t=cs(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=cs(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=cs(e,this.size,4);i.uniform4fv(this.addr,t)}function uy(i,e){let t=cs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fy(i,e){let t=cs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dy(i,e){let t=cs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function hy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function xy(i,e){i.uniform1uiv(this.addr,e)}function yy(i,e){i.uniform2uiv(this.addr,e)}function vy(i,e){i.uniform3uiv(this.addr,e)}function My(i,e){i.uniform4uiv(this.addr,e)}function _y(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Dl(mp):o=pp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Sy(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yp,s[o])}function by(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Dl(gp):o=vp;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function wy(i,e,t){let n=this.cache,r=e.length,s=Ll(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||xp,s[o])}function Ay(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return hy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return yy;case 36295:return vy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return wy}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sy(t.type)}},_u=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Qh(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){let n=i.name,r=n.length;for(xu.lastIndex=0;;){let s=xu.exec(n),o=xu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Qh(t,c===void 0?new Mu(a,i,e):new _u(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Su(a),Qh(t,f)),t=f}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ty(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function $h(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ey=37297,Cy=0;function Ry(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ep=new Qe;function Py(i){ft._getMatrix(ep,ft.workingColorSpace,i);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Is:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ry(i.getShaderSource(e),a)}else return s}function Iy(i,e){let t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Zc]:"ACESFilmic",[jc]:"AgX",[Kc]:"Neutral",[Yc]:"Custom"};function Dy(i,e){let t=Ly[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new W;function Ny(){ft.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function _o(i){return i!==""}function np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ip(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(By,ky)}function ky(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bu(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(zy,Hy)}function Hy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vy={[ao]:"SHADOWMAP_TYPE_PCF",[is]:"SHADOWMAP_TYPE_VSM"};function Gy(i){return Vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[Wi]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[Gc]:"ENVMAP_BLENDING_MULTIPLY",[gh]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function Zy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function Yy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Gy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),f=Zy(t),p=Uy(t),m=Fy(s),g=r.createProgram(),y,d,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_o).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(y=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?ct.tonemapping_pars_fragment:"",t.toneMapping!==ei?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_o).join(`
`)),o=bu(o),o=np(o,t),o=ip(o,t),a=bu(a),a=np(a,t),a=ip(a,t),o=rp(o),a=rp(a),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=h+y+o,b=h+d+a,v=$h(r,r.VERTEX_SHADER,_),A=$h(r,r.FRAGMENT_SHADER,b);r.attachShader(g,v),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(w){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",O=r.getShaderInfoLog(v)||"",U=r.getShaderInfoLog(A)||"",L=N.trim(),P=O.trim(),V=U.trim(),k=!0,D=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,v,A);else{let C=tp(r,v,"vertex"),z=tp(r,A,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+C+`
`+z)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(P===""||V==="")&&(D=!1);D&&(w.diagnostics={runnable:k,programLog:L,vertexShader:{log:P,prefix:y},fragmentShader:{log:V,prefix:d}})}r.deleteShader(v),r.deleteShader(A),x=new as(r,g),S=Oy(r,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,Ey)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}var jy=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Au(e),t.set(e,n)),n}},Au=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};function Ky(i){return i===Xi||i===go||i===xo}function Jy(i,e,t,n,r,s){let o=new qr,a=new wu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,I,w,N,O){let U=w.fog,L=N.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||P,V),D=p[x.type],C=n.precision;x.precision!==null&&(C=n.getMaxPrecision(x.precision),C!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",C,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=z!==void 0?z.length:0,te=0;L.morphAttributes.position!==void 0&&(te=1),L.morphAttributes.normal!==void 0&&(te=2),L.morphAttributes.color!==void 0&&(te=3);let de,q,ae,Me;if(D){let Le=ii[D];de=Le.vertexShader,q=Le.fragmentShader}else{de=x.vertexShader,q=x.fragmentShader;let Le=a.getVertexShaderStage(x),lt=a.getFragmentShaderStage(x);a.update(x,Le,lt),ae=Le.id,Me=lt.id}let we=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ne=N.isInstancedMesh===!0,st=N.isBatchedMesh===!0,Ce=!!x.map,je=!!x.matcap,Ke=!!k,se=Ke&&k.isPMREMTexture===!0,Y=!!x.aoMap,ie=!!x.lightMap,he=!!x.bumpMap&&x.wireframe===!1,ce=!!x.normalMap,Ae=!!x.displacementMap,ue=!!x.emissiveMap,Fe=!!x.metalnessMap,We=!!x.roughnessMap,He=x.anisotropy>0,R=x.clearcoat>0,le=x.diffuseRoughness>0,ve=x.dispersion>0,Ve=x.retroreflectivity>0,pe=x.iridescence>0,et=x.sheen>0,Oe=x.transmission>0,qe=He&&!!x.anisotropyMap,F=R&&!!x.clearcoatMap,T=R&&!!x.clearcoatNormalMap,j=R&&!!x.clearcoatRoughnessMap,B=le&&!!x.diffuseRoughnessMap,H=pe&&!!x.iridescenceMap,Q=pe&&!!x.iridescenceThicknessMap,ne=et&&!!x.sheenColorMap,K=et&&!!x.sheenRoughnessMap,$=!!x.specularMap,fe=!!x.specularColorMap,_e=!!x.specularIntensityMap,G=Oe&&!!x.transmissionMap,oe=Oe&&!!x.thicknessMap,xe=!!x.gradientMap,Se=!!x.alphaMap,Re=x.alphaTest>0,Ie=!!x.alphaHash,tt=!!x.extensions,ye=ei;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ye=i.toneMapping);let at=se?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:de,fragmentShader:q,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:C,batching:st,batchingColor:st&&N._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&N.instanceColor!==null,instancingMorph:Ne&&N.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:je,envMap:Ke,envMapMode:Ke&&k.mapping,envMapPMREM:se,envMapMaxLod:se?at.length-1:null,envMapSize:se?at[0].width:null,aoMap:Y,lightMap:ie,bumpMap:he,normalMap:ce,displacementMap:Ae,emissiveMap:ue,normalMapObjectSpace:ce&&x.normalMapType===_h,normalMapTangentSpace:ce&&x.normalMapType===yo,packedNormalMap:ce&&x.normalMapType===yo&&Ky(x.normalMap.format),metalnessMap:Fe,roughnessMap:We,anisotropy:He,anisotropyMap:qe,clearcoat:R,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:le,diffuseRoughnessMap:B,dispersion:ve,retroreflection:Ve,iridescence:pe,iridescenceMap:H,iridescenceThicknessMap:Q,sheen:et,sheenColorMap:ne,sheenRoughnessMap:K,specularMap:$,specularColorMap:fe,specularIntensityMap:_e,transmission:Oe,transmissionMap:G,thicknessMap:oe,gradientMap:xe,opaque:x.transparent===!1&&x.blending===rs&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Re,alphaHash:Ie,combine:x.combine,mapUv:Ce&&m(x.map.channel),aoMapUv:Y&&m(x.aoMap.channel),lightMapUv:ie&&m(x.lightMap.channel),bumpMapUv:he&&m(x.bumpMap.channel),normalMapUv:ce&&m(x.normalMap.channel),displacementMapUv:Ae&&m(x.displacementMap.channel),emissiveMapUv:ue&&m(x.emissiveMap.channel),metalnessMapUv:Fe&&m(x.metalnessMap.channel),roughnessMapUv:We&&m(x.roughnessMap.channel),anisotropyMapUv:qe&&m(x.anisotropyMap.channel),clearcoatMapUv:F&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:H&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(x.sheenRoughnessMap.channel),specularMapUv:$&&m(x.specularMap.channel),specularColorMapUv:fe&&m(x.specularColorMap.channel),specularIntensityMapUv:_e&&m(x.specularIntensityMap.channel),transmissionMapUv:G&&m(x.transmissionMap.channel),thicknessMapUv:oe&&m(x.thicknessMap.channel),alphaMapUv:Se&&m(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ce||He),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ce||Se),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ce===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Le=>Le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===bt,decodeVideoTextureEmissive:ue&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===bt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vt,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function y(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(S,x),h(S,x)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function h(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=p[x.type],I;if(S){let w=ii[S];I=zh.clone(w.uniforms)}else I=x.uniforms;return I}function b(x,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new Yy(i,S,x,r),c.push(I),u.set(S,I)),I}function v(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){a.remove(x)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:M}}function Qy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function $y(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function op(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ap(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function a(p,m,g,y,d,h){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:m,material:g,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:d,group:h},i[e]=_):(_.id=p.id,_.object=p,_.geometry=m,_.material=g,_.materialVariant=o(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=d,_.group=h),e++,_}function l(p,m,g,y,d,h,_){_.reversedDepth===!0&&(d=-d);let b=a(p,m,g,y,d,h);g.transmission>0?n.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(p,m,g,y,d,h){let _=a(p,m,g,y,d,h);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function u(p,m){t.length>1&&t.sort(p||$y),n.length>1&&n.sort(m||op),r.length>1&&r.sort(m||op)}function f(){for(let p=e,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function ev(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ap,i.set(n,[o])):r>=s.length?(o=new ap,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Be};break;case"SpotLight":t={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function rv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,s=new rt,o=new rt;function a(c){let u=0,f=0,p=0,m=0,g=0,y=0,d=0,h=0,_=0,b=0,v=0,A=0,M=0,x=0,S=0,I=0;c.sort(rv);for(let N=0,O=c.length;N<O;N++){let U=c[N],L=U.color,P=U.intensity,V=U.distance,k=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Xi?k=U.shadow.map.texture:k=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=L.r*P,f+=L.g*P,p+=L.b*P;else if(U.isSunLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let C=U.shadow,z=t.get(U);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[g]=z,n.sunShadowMap[g]=k;let Z=C.getViewportCount();for(let te=0;te<Z;te++)n.sunShadowMatrix[y+te]=C.getMatrix(te),n.sunShadowCascade[y+te]=C._cascadeData[te];y+=Z,g++}n.sun[m]=D,m++}else if(U.isDirectionalLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let C=U.shadow,z=t.get(U);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=U.shadow.matrix,A++}n.directional[d]=D,d++}else if(U.isSpotLight){let D=e.get(U);D.position.setFromMatrixPosition(U.matrixWorld),D.color.copy(L).multiplyScalar(P),D.distance=V,D.coneCos=Math.cos(U.angle),D.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),D.decay=U.decay,n.spot[_]=D;let C=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,C.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=C.matrix,U.castShadow){let z=t.get(U);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=k,x++}_++}else if(U.isRectAreaLight){let D=e.get(U);D.color.copy(L).multiplyScalar(P),D.halfWidth.set(U.width*.5,0,0),D.halfHeight.set(0,U.height*.5,0),n.rectArea[b]=D,b++}else if(U.isPointLight){let D=e.get(U);if(D.color.copy(U.color).multiplyScalar(U.intensity),D.distance=U.distance,D.decay=U.decay,U.castShadow){let C=U.shadow,z=t.get(U);z.shadowIntensity=C.intensity,z.shadowBias=C.bias,z.shadowNormalBias=C.normalBias,z.shadowRadius=C.radius,z.shadowMapSize=C.mapSize,z.shadowCameraNear=C.camera.near,z.shadowCameraFar=C.camera.far,n.pointShadow[h]=z,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=U.shadow.matrix,M++}n.point[h]=D,h++}else if(U.isHemisphereLight){let D=e.get(U);D.skyColor.copy(U.color).multiplyScalar(P),D.groundColor.copy(U.groundColor).multiplyScalar(P),n.hemi[v]=D,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let w=n.hash;(w.sunLength!==m||w.directionalLength!==d||w.pointLength!==h||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==v||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==M||w.numSpotShadows!==x||w.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=d,n.spot.length=_,n.rectArea.length=b,n.point.length=h,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,w.sunLength=m,w.directionalLength=d,w.pointLength=h,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=v,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=M,w.numSpotShadows=x,w.numSpotMaps=S,n.version=iv++)}function l(c,u){let f=0,p=0,m=0,g=0,y=0,d=0,h=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(h),f++}else if(v.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),p++}else if(v.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),o.identity(),s.copy(v.matrixWorld),s.premultiply(h),o.extractRotation(s),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(h),d++}}}return{setup:a,setupView:l,state:n}}function lp(i){let e=new sv(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ov(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new lp(i),e.set(r,[a])):s>=o.length?(a=new lp(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],uv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],cp=new rt,Mo=new W,yu=new W;function fv(i,e,t){let n=new Ui,r=new me,s=new me,o=new xt,a=new La,l=new Da,c={},u=t.maxTextureSize,f={[Gi]:an,[an]:Gi,[vt]:vt},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:av,fragmentShader:lv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Rt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let h=this.type;this.render=function(M,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||M.length===0)return;this.type===Jd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(dr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=h!==this.type;U&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=M.length;L<P;L++){let V=M[L],k=V.shadow;if(k===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let D=k.getFrameExtents();r.multiply(D),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/D.x),r.x=s.x*D.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/D.y),r.y=s.y*D.y,k.mapSize.y=s.y));let C=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=C,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===is){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new xn(r.x,r.y,{format:Xi,type:Vn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new yi(r.x,r.y,Mn),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=jn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt}else V.isPointLight?(k.map=new So(r.x),k.map.depthTexture=new ks(r.x,Hn)):(k.map=new xn(r.x,r.y),k.map.depthTexture=new yi(r.x,r.y,Hn)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=jn,this.type===ao?(k.map.depthTexture.compareFunction=C?ou:su,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Dt,k.map.depthTexture.magFilter=Dt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,S);let Z=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let te=0;te<z;te++){let de=k.getCamera(te);if(V.isPointLight){let q=k.camera,ae=k.matrix,Me=V.distance||q.far;Me!==q.far&&(q.far=Me,q.updateProjectionMatrix()),Mo.setFromMatrixPosition(V.matrixWorld),q.position.copy(Mo),yu.copy(q.position),yu.add(cv[te]),q.up.copy(uv[te]),q.lookAt(yu),q.updateMatrixWorld(),ae.makeTranslation(-Mo.x,-Mo.y,-Mo.z),cp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(cp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,te),i.clear();else{te===0&&(i.setRenderTarget(k.map),i.clear());let q=k.getViewport(te);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),O.viewport(o)}n=k.getFrustum(te),v(x,S,de,V,Z,this.type)}k.isPointLightShadow!==!0&&this.type===is&&_(k,S),k.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(I,w,N)};function _(M,x){let S=e.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new xn(r.x,r.y,{format:Xi,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,p,y,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,m,y,null)}function b(M,x,S,I){let w=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)w=N;else if(w=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=w.uuid,U=x.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let P=L[U];P===void 0&&(P=w.clone(),L[U]=P,x.addEventListener("dispose",A)),w=P}if(w.visible=x.visible,w.wireframe=x.wireframe,I===is?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=S}return w}function v(M,x,S,I,w,N){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===is)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let L=e.update(M),P=M.material;if(Array.isArray(P)){let V=L.groups;for(let k=0,D=V.length;k<D;k++){let C=V[k],z=P[C.materialIndex];if(z&&z.visible){let Z=b(M,z,I,N);M.onBeforeShadow(i,M,x,S,L,Z,C),i.renderBufferDirect(S,null,L,Z,M,C),M.onAfterShadow(i,M,x,S,L,Z,C)}}}else if(P.visible){let V=b(M,P,I,N);M.onBeforeShadow(i,M,x,S,L,V,null),i.renderBufferDirect(S,null,L,V,M,null),M.onAfterShadow(i,M,x,S,L,V,null)}}let U=M.children;for(let L=0,P=U.length;L<P;L++)v(U[L],x,S,I,w,N)}function A(M){M.target.removeEventListener("dispose",A);for(let S in c){let I=c[S],w=M.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function dv(i,e){function t(){let G=!1,oe=new xt,xe=null,Se=new xt(0,0,0,0);return{setMask:function(Re){xe!==Re&&!G&&(i.colorMask(Re,Re,Re,Re),xe=Re)},setLocked:function(Re){G=Re},setClear:function(Re,Ie,tt,ye,at){at===!0&&(Re*=ye,Ie*=ye,tt*=ye),oe.set(Re,Ie,tt,ye),Se.equals(oe)===!1&&(i.clearColor(Re,Ie,tt,ye),Se.copy(oe))},reset:function(){G=!1,xe=null,Se.set(-1,0,0,0)}}}function n(){let G=!1,oe=!1,xe=null,Se=null,Re=null;return{setReversed:function(Ie){if(oe!==Ie){let tt=e.get("EXT_clip_control");Ie?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),oe=Ie;let ye=Re;Re=null,this.setClear(ye)}},getReversed:function(){return oe},setTest:function(Ie){Ie?ge(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(Ie){xe!==Ie&&!G&&(i.depthMask(Ie),xe=Ie)},setFunc:function(Ie){if(oe&&(Ie=Lh[Ie]),Se!==Ie){switch(Ie){case ha:i.depthFunc(i.NEVER);break;case pa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Ie}},setLocked:function(Ie){G=Ie},setClear:function(Ie){Re!==Ie&&(Re=Ie,oe&&(Ie=1-Ie),i.clearDepth(Ie))},reset:function(){G=!1,xe=null,Se=null,Re=null,oe=!1}}}function r(){let G=!1,oe=null,xe=null,Se=null,Re=null,Ie=null,tt=null,ye=null,at=null;return{setTest:function(Xe){G||(Xe?ge(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!G&&(i.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,Le,lt){(xe!==Xe||Se!==Le||Re!==lt)&&(i.stencilFunc(Xe,Le,lt),xe=Xe,Se=Le,Re=lt)},setOp:function(Xe,Le,lt){(Ie!==Xe||tt!==Le||ye!==lt)&&(i.stencilOp(Xe,Le,lt),Ie=Xe,tt=Le,ye=lt)},setLocked:function(Xe){G=Xe},setClear:function(Xe){at!==Xe&&(i.clearStencil(Xe),at=Xe)},reset:function(){G=!1,oe=null,xe=null,Se=null,Re=null,Ie=null,tt=null,ye=null,at=null}}}let s=new t,o=new n,a=new r,l={},c=new WeakMap,u={},f={},p={},m=new WeakMap,g=[],y=null,d=!1,h=null,_=null,b=null,v=null,A=null,M=null,x=null,S=new Be(0,0,0),I=0,w=!1,N=null,O=null,U=null,L=null,P=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(C)[1]),k=D>=1):C.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),k=D>=2);let z=null,Z={},te=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),q=new xt().fromArray(te),ae=new xt().fromArray(de);function Me(G,oe,xe,Se){let Re=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(G,Ie),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<xe;tt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(oe+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ie}let we={};we[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(Br),ce(!1),Ae(Oc),ge(i.CULL_FACE),ie(dr);function ge(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ne(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function st(G,oe){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===oe&&p[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),p[i.DRAW_FRAMEBUFFER]=oe,p[i.READ_FRAMEBUFFER]=oe,!0):p[G]===oe?!1:(i.bindFramebuffer(G,oe),p[G]=oe,!0)}function Ce(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function je(G,oe){let xe=g,Se=!1;if(G){xe=m.get(oe),xe===void 0&&(xe=[],m.set(oe,xe));let Re=G.textures;if(xe.length!==Re.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,tt=Re.length;Ie<tt;Ie++)xe[Ie]=i.COLOR_ATTACHMENT0+Ie;xe.length=Re.length,Se=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Se=!0);Se&&i.drawBuffers(xe)}function Ke(G){return y!==G?(i.useProgram(G),y=G,!0):!1}let se={[hr]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};se[th]=i.MIN,se[nh]=i.MAX;let Y={[ih]:i.ZERO,[rh]:i.ONE,[sh]:i.SRC_COLOR,[Hc]:i.SRC_ALPHA,[fh]:i.SRC_ALPHA_SATURATE,[ch]:i.DST_COLOR,[ah]:i.DST_ALPHA,[oh]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[lh]:i.ONE_MINUS_DST_ALPHA,[dh]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[ph]:i.CONSTANT_ALPHA,[mh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(G,oe,xe,Se,Re,Ie,tt,ye,at,Xe){if(G===dr){d===!0&&(Ne(i.BLEND),d=!1);return}if(d===!1&&(ge(i.BLEND),d=!0),G!==Qd){if(G!==h||Xe!==w){if((_!==hr||A!==hr)&&(i.blendEquation(i.FUNC_ADD),_=hr,A=hr),Xe)switch(G){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Je("WebGLState: Invalid blending: ",G);break}else switch(G){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",G);break}b=null,v=null,M=null,x=null,S.set(0,0,0),I=0,h=G,w=Xe}return}Re=Re||oe,Ie=Ie||xe,tt=tt||Se,(oe!==_||Re!==A)&&(i.blendEquationSeparate(se[oe],se[Re]),_=oe,A=Re),(xe!==b||Se!==v||Ie!==M||tt!==x)&&(i.blendFuncSeparate(Y[xe],Y[Se],Y[Ie],Y[tt]),b=xe,v=Se,M=Ie,x=tt),(ye.equals(S)===!1||at!==I)&&(i.blendColor(ye.r,ye.g,ye.b,at),S.copy(ye),I=at),h=G,w=!1}function he(G,oe){G.side===vt?Ne(i.CULL_FACE):ge(i.CULL_FACE);let xe=G.side===an;oe&&(xe=!xe),ce(xe),G.blending===rs&&G.transparent===!1?ie(dr):ie(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Se=G.stencilWrite;a.setTest(Se),Se&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ce(G){N!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),N=G)}function Ae(G){G!==jd?(ge(i.CULL_FACE),G!==O&&(G===Oc?i.cullFace(i.BACK):G===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),O=G}function ue(G){G!==U&&(k&&i.lineWidth(G),U=G)}function Fe(G,oe,xe){G?(ge(i.POLYGON_OFFSET_FILL),(L!==oe||P!==xe)&&(L=oe,P=xe,o.getReversed()&&(oe=-oe,xe=-xe),i.polygonOffset(oe,xe))):Ne(i.POLYGON_OFFSET_FILL)}function We(G){G?ge(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function He(G){G===void 0&&(G=i.TEXTURE0+V-1),z!==G&&(i.activeTexture(G),z=G)}function R(G,oe,xe){xe===void 0&&(z===null?xe=i.TEXTURE0+V-1:xe=z);let Se=Z[xe];Se===void 0&&(Se={type:void 0,texture:void 0},Z[xe]=Se),(Se.type!==G||Se.texture!==oe)&&(z!==xe&&(i.activeTexture(xe),z=xe),i.bindTexture(G,oe||we[G]),Se.type=G,Se.texture=oe)}function le(){let G=Z[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function pe(){try{i.texSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function et(){try{i.texSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function F(){try{i.texStorage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function T(){try{i.texStorage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function j(){try{i.texImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function B(){try{i.texImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function H(G){return f[G]!==void 0?f[G]:i.getParameter(G)}function Q(G,oe){f[G]!==oe&&(i.pixelStorei(G,oe),f[G]=oe)}function ne(G){q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function K(G){ae.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function $(G,oe){let xe=c.get(oe);xe===void 0&&(xe=new WeakMap,c.set(oe,xe));let Se=xe.get(G);Se===void 0&&(Se=i.getUniformBlockIndex(oe,G.name),i.uniformBlockBinding(oe,Se,Se),xe.set(G,Se))}function fe(G,oe,xe){let Re=c.get(oe).get(G);l[Re]!==xe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Re,xe),l[Re]=xe)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},z=null,Z={},p={},l={},m=new WeakMap,g=[],y=null,d=!1,h=null,_=null,b=null,v=null,A=null,M=null,x=null,S=new Be(0,0,0),I=0,w=!1,N=null,O=null,U=null,L=null,P=null,q.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Ne,bindFramebuffer:st,getBoundFramebuffer:Ce,drawBuffers:je,useProgram:Ke,setBlending:ie,setMaterial:he,setFlipSided:ce,setCullFace:Ae,setLineWidth:ue,setPolygonOffset:Fe,setScissorTest:We,activeTexture:He,bindTexture:R,unbindTexture:le,compressedTexImage2D:ve,compressedTexImage3D:Ve,texImage2D:j,texImage3D:B,pixelStorei:Q,getParameter:H,updateUBOMapping:$,uniformBlockBinding:fe,texStorage2D:F,texStorage3D:T,texSubImage2D:pe,texSubImage3D:et,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qe,scissor:ne,viewport:K,reset:_e}}function hv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,y=new FinalizationRegistry(F=>g.delete(F)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(F,T){return d?new OffscreenCanvas(F,T):Vr("canvas")}function _(F,T,j){let B=1,H=qe(F);if((H.width>j||H.height>j)&&(B=j/Math.max(H.width,H.height)),B<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Q=Math.floor(B*H.width),ne=Math.floor(B*H.height);p===void 0&&(p=h(Q,ne));let K=T?h(Q,ne):p;return K.width=Q,K.height=ne,K.getContext("2d").drawImage(F,0,0,Q,ne),Ze("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Q+"x"+ne+")."),K}else return"data"in F&&Ze("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),F;return F}function b(F){return F.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function v(F){i.generateMipmap(F)}function A(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(F,T,j,B,H,Q=!1){if(F!==null){if(i[F]!==void 0)return i[F];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ne;B&&(ne=e.get("EXT_texture_norm16"),ne||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===i.RED&&(j===i.FLOAT&&(K=i.R32F),j===i.HALF_FLOAT&&(K=i.R16F),j===i.UNSIGNED_BYTE&&(K=i.R8),j===i.UNSIGNED_SHORT&&ne&&(K=ne.R16_EXT),j===i.SHORT&&ne&&(K=ne.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.R8UI),j===i.UNSIGNED_SHORT&&(K=i.R16UI),j===i.UNSIGNED_INT&&(K=i.R32UI),j===i.BYTE&&(K=i.R8I),j===i.SHORT&&(K=i.R16I),j===i.INT&&(K=i.R32I)),T===i.RG&&(j===i.FLOAT&&(K=i.RG32F),j===i.HALF_FLOAT&&(K=i.RG16F),j===i.UNSIGNED_BYTE&&(K=i.RG8),j===i.UNSIGNED_SHORT&&ne&&(K=ne.RG16_EXT),j===i.SHORT&&ne&&(K=ne.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RG8UI),j===i.UNSIGNED_SHORT&&(K=i.RG16UI),j===i.UNSIGNED_INT&&(K=i.RG32UI),j===i.BYTE&&(K=i.RG8I),j===i.SHORT&&(K=i.RG16I),j===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGB8UI),j===i.UNSIGNED_SHORT&&(K=i.RGB16UI),j===i.UNSIGNED_INT&&(K=i.RGB32UI),j===i.BYTE&&(K=i.RGB8I),j===i.SHORT&&(K=i.RGB16I),j===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),j===i.UNSIGNED_INT&&(K=i.RGBA32UI),j===i.BYTE&&(K=i.RGBA8I),j===i.SHORT&&(K=i.RGBA16I),j===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&ne&&(K=ne.RGB16_EXT),j===i.SHORT&&ne&&(K=ne.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let $=Q?Is:ft.getTransfer(H);j===i.FLOAT&&(K=i.RGBA32F),j===i.HALF_FLOAT&&(K=i.RGBA16F),j===i.UNSIGNED_BYTE&&(K=$===bt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&ne&&(K=ne.RGBA16_EXT),j===i.SHORT&&ne&&(K=ne.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(F,T){let j;return F?T===null||T===Hn||T===pr?j=i.DEPTH24_STENCIL8:T===Mn?j=i.DEPTH32F_STENCIL8:T===os&&(j=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===pr?j=i.DEPTH_COMPONENT24:T===Mn?j=i.DEPTH_COMPONENT32F:T===os&&(j=i.DEPTH_COMPONENT16),j}function S(F,T){return b(F)===!0||F.isFramebufferTexture&&F.minFilter!==Dt&&F.minFilter!==Zt?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function I(F){let T=new WeakRef(F);n.get(F).__ref=T,g.add(T),y.register(F,T,T)}function w(F){let T=n.get(F).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function N(F){U(F.target)}function O(F){L(F.target)}function U(F){F.removeEventListener("dispose",N),w(F),V(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&f.delete(F)}function L(F){F.removeEventListener("dispose",O),w(F),D(F)}function P(){for(let F of g){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):U(T))}g.clear(),f.clear()}function V(F){let T=n.get(F);if(T.__webglInit===void 0)return;let j=F.source,B=m.get(j);if(B){let H=B[T.__cacheKey];H.usedTimes--,H.usedTimes===0&&k(F),Object.keys(B).length===0&&m.delete(j)}n.remove(F)}function k(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let j=F.source,B=m.get(j);delete B[T.__cacheKey],o.memory.textures--}function D(F){let T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=F.depthTexture;if(j&&j.renderTarget===F&&U(j),F.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let Q=0;Q<T.__webglFramebuffer[H].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[H][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)i.deleteFramebuffer(T.__webglFramebuffer[H]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let B=F.textures;for(let H=0,Q=B.length;H<Q;H++){let ne=n.get(B[H]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(B[H])}n.remove(F)}let C=0;function z(){C=0}function Z(){return C}function te(F){C=F}function de(){let F=C;return F>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,F}function q(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function ae(F,T){let j=n.get(F);if(F.isVideoTexture&&et(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let B=F.image;if(B===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(j,F,T);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function Me(F,T){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){ie(j,F,T);return}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function we(F,T){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){ie(j,F,T);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function ge(F,T){let j=n.get(F);if(F.version>0&&j.__version!==F.version){he(j,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let Ne={[kr]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[zr]:i.MIRRORED_REPEAT},st={[Dt]:i.NEAREST,[ss]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},Ce={[bh]:i.NEVER,[au]:i.ALWAYS,[wh]:i.LESS,[su]:i.LEQUAL,[Ah]:i.EQUAL,[ou]:i.GEQUAL,[Th]:i.GREATER,[Eh]:i.NOTEQUAL};function je(F,T){let j=T.magFilter,B=T.minFilter;if(T.type===Mn&&T.format!==jn&&T.format!==ti&&e.has("OES_texture_float_linear")===!1&&((j!==Dt||B!==Dt&&B!==ss)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Dt,B=B!==Dt&&B!==Zt&&T.mipmaps.length>0?ss:Dt),i.texParameteri(F,i.TEXTURE_WRAP_S,Ne[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ne[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ne[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,st[j]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,st[B]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ce[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==uo&&T.minFilter!==Si||T.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(F,T){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",N),I(T));let B=T.source,H=m.get(B);H===void 0&&(H={},m.set(B,H));let Q=q(T);if(Q!==F.__cacheKey){H[Q]===void 0&&(H[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),H[Q].usedTimes++;let ne=H[F.__cacheKey];ne!==void 0&&(H[F.__cacheKey].usedTimes--,ne.usedTimes===0&&k(T)),F.__cacheKey=Q,F.__webglTexture=H[Q].texture}return j}function se(F,T,j){return Math.floor(Math.floor(F/j)/T)}function Y(F,T,j,B){let Q=F.updateRanges;if(Q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,B,T.data);else{Q.sort((_e,G)=>_e.start-G.start);let ne=0;for(let _e=1;_e<Q.length;_e++){let G=Q[ne],oe=Q[_e],xe=G.start+G.count,Se=se(oe.start,T.width,4),Re=se(G.start,T.width,4);oe.start<=xe+1&&Se===Re&&se(oe.start+oe.count-1,T.width,4)===Se?G.count=Math.max(G.count,oe.start+oe.count-G.start):(++ne,Q[ne]=oe)}Q.length=ne+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let _e=0,G=Q.length;_e<G;_e++){let oe=Q[_e],xe=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Re=xe%T.width,Ie=Math.floor(xe/T.width),tt=Se,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ie,tt,ye,j,B,T.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ie(F,T,j){let B=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(B=i.TEXTURE_3D);let H=Ke(F,T),Q=T.source;t.bindTexture(B,F.__webglTexture,i.TEXTURE0+j);let ne=n.get(Q);if(Q.version!==ne.__version||H===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ye=ft.getPrimaries(ft.workingColorSpace),at=T.colorSpace===Gn?null:ft.getPrimaries(T.colorSpace),Xe=T.colorSpace===Gn||ye===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let $=_(T.image,!1,r.maxTextureSize);$=Oe(T,$);let fe=s.convert(T.format,T.colorSpace),_e=s.convert(T.type),G=M(T.internalFormat,fe,_e,T.normalized,T.colorSpace,T.isVideoTexture);je(B,T);let oe,xe=T.mipmaps,Se=T.isVideoTexture!==!0,Re=ne.__version===void 0||H===!0,Ie=Q.dataReady,tt=S(T,$);if(T.isDepthTexture)G=x(T.format===ti,T.type),Re&&(Se?t.texStorage2D(i.TEXTURE_2D,1,G,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,G,$.width,$.height,0,fe,_e,null));else if(T.isDataTexture)if(xe.length>0){Se&&Re&&t.texStorage2D(i.TEXTURE_2D,tt,G,xe[0].width,xe[0].height);for(let ye=0,at=xe.length;ye<at;ye++)oe=xe[ye],Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,fe,_e,oe.data):t.texImage2D(i.TEXTURE_2D,ye,G,oe.width,oe.height,0,fe,_e,oe.data);T.generateMipmaps=!1}else Se?(Re&&t.texStorage2D(i.TEXTURE_2D,tt,G,$.width,$.height),Ie&&Y(T,$,fe,_e)):t.texImage2D(i.TEXTURE_2D,0,G,$.width,$.height,0,fe,_e,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,G,xe[0].width,xe[0].height,$.depth);for(let ye=0,at=xe.length;ye<at;ye++)if(oe=xe[ye],T.format!==fn)if(fe!==null)if(Se){if(Ie)if(T.layerUpdates.size>0){let Xe=gu(oe.width,oe.height,T.format,T.type);for(let Le of T.layerUpdates){let lt=oe.data.subarray(Le*Xe/oe.data.BYTES_PER_ELEMENT,(Le+1)*Xe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Le,oe.width,oe.height,1,fe,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,$.depth,fe,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,G,oe.width,oe.height,$.depth,0,oe.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,oe.width,oe.height,$.depth,fe,_e,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,G,oe.width,oe.height,$.depth,0,fe,_e,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&Re&&t.texStorage2D(i.TEXTURE_2D,tt,G,xe[0].width,xe[0].height);for(let ye=0,at=xe.length;ye<at;ye++)oe=xe[ye],T.format!==fn?fe!==null?Se?Ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,fe,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,G,oe.width,oe.height,0,oe.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,oe.width,oe.height,fe,_e,oe.data):t.texImage2D(i.TEXTURE_2D,ye,G,oe.width,oe.height,0,fe,_e,oe.data)}else if(T.isDataArrayTexture)if(Se){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,G,$.width,$.height,$.depth),Ie)if(T.layerUpdates.size>0){let ye=gu($.width,$.height,T.format,T.type);for(let at of T.layerUpdates){let Xe=$.data.subarray(at*ye/$.data.BYTES_PER_ELEMENT,(at+1)*ye/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,$.width,$.height,1,fe,_e,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,_e,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,G,$.width,$.height,$.depth,0,fe,_e,$.data);else if(T.isData3DTexture)Se?(Re&&t.texStorage3D(i.TEXTURE_3D,tt,G,$.width,$.height,$.depth),Ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,_e,$.data)):t.texImage3D(i.TEXTURE_3D,0,G,$.width,$.height,$.depth,0,fe,_e,$.data);else if(T.isFramebufferTexture){if(Re)if(Se)t.texStorage2D(i.TEXTURE_2D,tt,G,$.width,$.height);else{let ye=$.width,at=$.height;for(let Xe=0;Xe<tt;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,G,ye,at,0,fe,_e,null),ye>>=1,at>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ye=i.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ye){ye.appendChild($),f.add(T),ye.onpaint=lt=>{let kt=lt.changedElements;for(let Ln of f)kt.includes(Ln.image)&&(Ln.needsUpdate=!0)},ye.requestPaint();return}let at;try{at=ye.getElementImageDefaultSize($)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ye.requestPaint();return}let Xe=Math.ceil(at.width),Le=Math.ceil(at.height);if(Xe===0||Le===0)return;(Re||F.__width!==Xe||F.__height!==Le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Le,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Xe,F.__height=Le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Xe,height:Le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Se&&Re){let ye=qe(xe[0]);t.texStorage2D(i.TEXTURE_2D,tt,G,ye.width,ye.height)}for(let ye=0,at=xe.length;ye<at;ye++)oe=xe[ye],Se?Ie&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,fe,_e,oe):t.texImage2D(i.TEXTURE_2D,ye,G,fe,_e,oe);T.generateMipmaps=!1}else if(Se){if(Re){let ye=qe($);t.texStorage2D(i.TEXTURE_2D,tt,G,ye.width,ye.height)}Ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,_e,$)}else t.texImage2D(i.TEXTURE_2D,0,G,fe,_e,$);b(T)&&T.mipmapsAutoUpdate===!0&&v(B),ne.__version=Q.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function he(F,T,j){if(T.image.length!==6)return;let B=Ke(F,T),H=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let Q=n.get(H);if(H.version!==Q.__version||B===!0){t.activeTexture(i.TEXTURE0+j);let ne=ft.getPrimaries(ft.workingColorSpace),K=T.colorSpace===Gn?null:ft.getPrimaries(T.colorSpace),$=T.colorSpace===Gn||ne===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,_e=T.image[0]&&T.image[0].isDataTexture,G=[];for(let Le=0;Le<6;Le++)!fe&&!_e?G[Le]=_(T.image[Le],!0,r.maxCubemapSize):G[Le]=_e?T.image[Le].image:T.image[Le],G[Le]=Oe(T,G[Le]);let oe=G[0],xe=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),Re=M(T.internalFormat,xe,Se,T.normalized,T.colorSpace),Ie=T.isVideoTexture!==!0,tt=Q.__version===void 0||B===!0,ye=H.dataReady,at=S(T,oe);je(i.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(Re=x(T.format===ti,T.type),tt)if(Ie)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,oe.width,oe.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,oe.width,oe.height,0,xe,Se,null)}else if(fe){Ie&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Re,oe.width,oe.height);for(let Le=0;Le<6;Le++){Xe=G[Le].mipmaps;for(let lt=0;lt<Xe.length;lt++){let kt=Xe[lt];T.format!==fn?xe!==null?Ie?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,kt.width,kt.height,xe,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,Re,kt.width,kt.height,0,kt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,0,0,kt.width,kt.height,xe,Se,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt,Re,kt.width,kt.height,0,xe,Se,kt.data)}}}else{if(Xe=T.mipmaps,Ie&&tt){Xe.length>0&&at++;let Le=qe(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,Re,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(_e){Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,G[Le].width,G[Le].height,xe,Se,G[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,G[Le].width,G[Le].height,0,xe,Se,G[Le].data);for(let lt=0;lt<Xe.length;lt++){let Ln=Xe[lt].image[Le].image;Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,Ln.width,Ln.height,xe,Se,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,Re,Ln.width,Ln.height,0,xe,Se,Ln.data)}}else{Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,xe,Se,G[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,xe,Se,G[Le]);for(let lt=0;lt<Xe.length;lt++){let kt=Xe[lt];Ie?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,0,0,xe,Se,kt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,lt+1,Re,xe,Se,kt.image[Le])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Q.__version=H.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function ce(F,T,j,B,H,Q){let ne=s.convert(j.format,j.colorSpace),K=s.convert(j.type),$=M(j.internalFormat,ne,K,j.normalized,j.colorSpace),fe=n.get(T),_e=n.get(j);if(_e.__renderTarget=T,!fe.__hasExternalTextures){let G=Math.max(1,T.width>>Q),oe=Math.max(1,T.height>>Q);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,Q,$,G,oe,T.depth,0,ne,K,null):t.texImage2D(H,Q,$,G,oe,0,ne,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,H,_e.__webglTexture,0,Ve(T)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,H,_e.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(F,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let B=T.depthTexture,H=B&&B.isDepthTexture?B.type:null,Q=x(T.stencilBuffer,H),ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),Q,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,F)}else{let B=T.textures;for(let H=0;H<B.length;H++){let Q=B[H],ne=s.convert(Q.format,Q.colorSpace),K=s.convert(Q.type),$=M(Q.internalFormat,ne,K,Q.normalized,Q.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(T),$,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(T),$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(F,T,j){let B=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(T.depthTexture);H.__renderTarget=T;let Q=B?T.depthTexture.image[0]:T.depthTexture.image;(!H.__webglTexture||Q.width!==T.width||Q.height!==T.height)&&(Q.width=T.width,Q.height=T.height,T.depthTexture.needsUpdate=!0),B?ge(T.depthTexture,0):ae(T.depthTexture,0);let ne=H.__webglTexture,K=Ve(T),$=B?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,fe=T.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===jn)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,ne,0);else if(T.depthTexture.format===ti)pe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,$,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,fe,$,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(F){let T=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let B=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),B){let H=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,B.removeEventListener("dispose",H)};B.addEventListener("dispose",H),T.__depthDisposeCallback=H}T.__boundDepthTexture=B}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let B=0;B<6;B++)ue(T.__webglFramebuffer[B],F,B);else F.texture.mipmaps.length>0?ue(T.__webglFramebuffer[0],F,0):ue(T.__webglFramebuffer,F,0);else if(j){T.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[B]),T.__webglDepthbuffer[B]===void 0)T.__webglDepthbuffer[B]=i.createRenderbuffer(),Ae(T.__webglDepthbuffer[B],F,!1);else{let H=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Q)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ae(T.__webglDepthbuffer,F,!1);else{let H=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(F,T,j){let B=n.get(F);T!==void 0&&ce(B.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Fe(F)}function He(F){let T=F.texture,j=n.get(F),B=n.get(T);F.addEventListener("dispose",O),I(F);let H=F.textures,Q=F.isWebGLCubeRenderTarget===!0,ne=H.length>1;if(ne||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=T.version,o.memory.textures++),Q){j.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){j.__webglFramebuffer[K]=[];for(let $=0;$<T.mipmaps.length;$++)j.__webglFramebuffer[K][$]=i.createFramebuffer()}else j.__webglFramebuffer[K]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)j.__webglFramebuffer[K]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(ne)for(let K=0,$=H.length;K<$;K++){let fe=n.get(H[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&pe(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let K=0;K<H.length;K++){let $=H[K];j.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[K]);let fe=s.convert($.format,$.colorSpace),_e=s.convert($.type),G=M($.internalFormat,fe,_e,$.normalized,$.colorSpace,F.isXRRenderTarget===!0),oe=Ve(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,G,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,j.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ae(j.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),je(i.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)ce(j.__webglFramebuffer[K][$],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else ce(j.__webglFramebuffer[K],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let K=0,$=H.length;K<$;K++){let fe=H[K],_e=n.get(fe),G=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(G=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,_e.__webglTexture),je(G,fe),ce(j.__webglFramebuffer,F,fe,i.COLOR_ATTACHMENT0+K,G,0),b(fe)&&v(G)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(K=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,B.__webglTexture),je(K,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)ce(j.__webglFramebuffer[$],F,T,i.COLOR_ATTACHMENT0,K,$);else ce(j.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,K,0);b(T)?v(K):T.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Fe(F)}function R(F){let T=F.textures;for(let j=0,B=T.length;j<B;j++){let H=T[j];if(b(H)&&H.mipmapsAutoUpdate===!0){let Q=A(F),ne=n.get(H).__webglTexture;t.bindTexture(Q,ne),v(Q),t.unbindTexture()}}}let le=[];function ve(F){if(F.samples>0){if(pe(F)===!1){let T=F.textures,j=F.width,B=F.height,H=i.COLOR_BUFFER_BIT,Q=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(F),K=T.length>1;if(K)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);let _e=n.get(T[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,j,B,0,0,j,B,H,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+fe),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&le.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[fe]);let _e=n.get(T[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ve(F){return Math.min(r.maxSamples,F.samples)}function pe(F){let T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(F){let T=o.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function Oe(F,T){let j=F.colorSpace,B=F.format,H=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==Ps&&j!==Gn&&(ft.getTransfer(j)===bt?(B!==fn||H!==un)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",j)),T}function qe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=z,this.getTextureUnits=Z,this.setTextureUnits=te,this.setTexture2D=ae,this.setTexture2DArray=Me,this.setTexture3D=we,this.setTextureCube=ge,this.rebindTextures=We,this.setupRenderTarget=He,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=pe,this.dispose=P}function pv(i,e){function t(n,r=Gn){let s,o=ft.getTransfer(r);if(n===un)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===$c)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===fn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===ru)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===fo||n===ho||n===po||n===mo)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Ja||n===Qa||n===$a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===rl||n===go||n===sl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===el||n===tl)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return s.COMPRESSED_R11_EAC;if(n===rl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===go)return s.COMPRESSED_RG11_EAC;if(n===sl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===al||n===ll||n===cl||n===ul||n===fl||n===dl||n===hl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ol)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===_l||n===Sl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ml)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===wl||n===xo||n===Al)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends Bn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,g=null,y=typeof XRWebGLBinding<"u",d=new Tu,h={},_=t.getContextAttributes(),b=null,v=null,A=[],M=[],x=new me,S=null,I=null,w=new gn;w.viewport=new xt;let N=new gn;N.viewport=new xt;let O=[w,N],U=new Va,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ae=A[q];return ae===void 0&&(ae=new Zr,A[q]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(q){let ae=A[q];return ae===void 0&&(ae=new Zr,A[q]=ae),ae.getGripSpace()},this.getHand=function(q){let ae=A[q];return ae===void 0&&(ae=new Zr,A[q]=ae),ae.getHandSpace()};function V(q){let ae=M.indexOf(q.inputSource);if(ae===-1)return;let Me=A[ae];Me!==void 0&&(Me.update(q.inputSource,q.frame,c||o),Me.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",D);for(let q=0;q<A.length;q++){let ae=M[q];ae!==null&&(M[q]=null,A[q].disconnect(ae))}L=null,P=null,d.reset();for(let q in h)delete h[q];if(e.setRenderTarget(b),m=null,p=null,f=null,r=null,v=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",D),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,we=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?ti:jn,we=_.stencil?pr:Hn);let Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ne),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new xn(p.textureWidth,p.textureHeight,{format:fn,type:un,depthTexture:new yi(p.textureWidth,p.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new xn(m.framebufferWidth,m.framebufferHeight,{format:fn,type:un,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function D(q){for(let ae=0;ae<q.removed.length;ae++){let Me=q.removed[ae],we=M.indexOf(Me);we>=0&&(M[we]=null,A[we].disconnect(Me))}for(let ae=0;ae<q.added.length;ae++){let Me=q.added[ae],we=M.indexOf(Me);if(we===-1){for(let Ne=0;Ne<A.length;Ne++)if(Ne>=M.length){M.push(Me),we=Ne;break}else if(M[Ne]===null){M[Ne]=Me,we=Ne;break}if(we===-1)break}let ge=A[we];ge&&ge.connect(Me)}}function C(q,ae){ae===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ae.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ae=q.near,Me=q.far;d.texture!==null&&(d.depthNear>0&&(ae=d.depthNear),d.depthFar>0&&(Me=d.depthFar)),U.near=N.near=w.near=ae,U.far=N.far=w.far=Me,(L!==U.near||P!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,P=U.far),U.layers.mask=q.layers.mask|6,w.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let we=q.parent,ge=U.cameras;C(U,we);for(let Ne=0;Ne<ge.length;Ne++)C(ge[Ne],we);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),z(q,U,we)};function z(q,ae,Me){Me===null?q.matrix.copy(ae.matrixWorld):(q.matrix.copy(Me.matrixWorld),q.matrix.invert(),q.matrix.multiply(ae.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ae.projectionMatrix),q.projectionMatrixInverse.copy(ae.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Wr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(q){return h[q]};let Z=null;function te(q,ae){if(u=ae.getViewerPose(c||o),g=ae,u!==null){let Me=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let we=!1;Me.length!==U.cameras.length&&(U.cameras.length=0,we=!0);for(let Ce=0;Ce<Me.length;Ce++){let je=Me[Ce],Ke=null;if(m!==null)Ke=m.getViewport(je);else{let Y=f.getViewSubImage(p,je);Ke=Y.viewport,Ce===0&&(e.setRenderTargetTextures(v,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(v))}let se=O[Ce];se===void 0&&(se=new gn,se.layers.enable(Ce),se.viewport=new xt,O[Ce]=se),se.matrix.fromArray(je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ce===0&&(U.matrix.copy(se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),we===!0&&U.cameras.push(se)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ce=f.getDepthInformation(Me[0]);Ce&&Ce.isValid&&Ce.texture&&d.init(Ce,r.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ce=0;Ce<Me.length;Ce++){let je=Me[Ce].camera;if(je){let Ke=h[je];Ke||(Ke=new zs,h[je]=Ke);let se=f.getCameraImage(je);Ke.sourceTexture=se}}}}for(let Me=0;Me<A.length;Me++){let we=M[Me],ge=A[Me];we!==null&&ge!==void 0&&ge.update(we,ae,c||o)}Z&&Z(q,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let de=new up;de.setAnimationLoop(te),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}},xv=new rt,Mp=new Qe;Mp.set(-1,0,0,0,1,0,0,0,1);function yv(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,hu(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,_,b,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(d,h):h.isMeshLambertMaterial?(s(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(d,h),f(d,h)):h.isMeshPhongMaterial?(s(d,h),u(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,v)):h.isMeshMatcapMaterial?(s(d,h),g(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),y(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,_,b):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===an&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===an&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let _=e.get(h),b=_.envMap,v=_.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Mp),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,_,b){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*_,d.scale.value=b*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,_){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===an&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function y(d,h){let _=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vv(i,e,t,n){let r={},s={};function o(_,b){let v=b.program;n.uniformBlockBinding(_,v,r[_.id])}function a(_,b){let v=r[_.id];v===void 0&&(g(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",d));let A=b.program;n.updateUBOMapping(_,A);let M=e.render.frame;s[_.id]!==M&&(c(_),s[_.id]=M)}function l(_){let b=i.createBuffer(),v=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=r[_.id],v=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,x=v.length;M<x;M++){let S=v[M];if(Array.isArray(S))for(let I=0,w=S.length;I<w;I++)u(S[I],M,I,A);else u(S,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,v,A){if(p(_,b,v,A)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let w=x[I],N=y(w,!0);f(w,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function p(_,b,v,A){let M=_.value,x=b+"_"+v;if(Array.isArray(M)){A[x]===void 0&&(A[x]=[]);let S=A[x],I=!1;for(let w=0;w<M.length;w++)m(M[w],S,w)===!0&&(I=!0);return I}return m(M,A,x)}function m(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let A=b[v];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let b=_.uniforms,v=0,A=16;for(let x=0,S=b.length;x<S;x++){let I=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,N=I.length;w<N;w++){let O=I[w],U=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(b[x])||Array.isArray(O.value),P=v;for(let k=0,D=U.length;k<D;k++){let C=U[k],z=y(C,L),Z=v%A,te=Z%z.boundary,de=Z+te;v+=te,de!==0&&A-de<z.storage&&(v+=A-de),k===0&&(P=v),v+=z.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((v-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}let M=v%A;return M>0&&(v+=A-M),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(_){let b=_.target;b.removeEventListener("dispose",d),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:h}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function _v(){return ni===null&&(ni=new Fs(Mv,16,16,Xi,Vn),ni.name="DFG_LUT",ni.minFilter=Zt,ni.magFilter=Zt,ni.wrapS=wn,ni.wrapT=wn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Il=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=un}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=m,d=new Set([ja,Ya,Za]),h=new Set([un,Hn,os,pr,Xa,qa]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,x=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,O=null,U=null,L=null,P=null;this._outputColorSpace=At;let V=0,k=0,D=null,C=-1,z=null,Z=new xt,te=new xt,de=null,q=new Be(0),ae=0,Me=t.width,we=t.height,ge=1,Ne=null,st=null,Ce=new xt(0,0,Me,we),je=new xt(0,0,Me,we),Ke=!1,se=new Ui,Y=new Sa,ie=!1,he=!1,ce=new rt,Ae=new W,ue=new xt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function He(){return D===null?ge:1}let R=n;function le(E,X){return t.getContext(E,X)}let ve,Ve,pe,et,Oe,qe,F,T,j,B,H,Q,ne,K,$,fe,_e,G,oe,xe,Se,Re,Ie;try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),R===null){let X="webgl2";if(R=le(X,E),R===null)throw le(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Je("WebGLRenderer: "+E.message),E}function tt(){ve=new L1(R),ve.init(),Se=new pv(R,ve),Ve=new _1(R,ve,e,Se),pe=new dv(R,ve),Ve.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),U=R.createFramebuffer(),L=R.createFramebuffer(),P=R.createFramebuffer(),et=new U1(R),Oe=new Qy,qe=new hv(R,ve,pe,Oe,Ve,Se,et),F=new I1(w),T=new N0(R),Re=new v1(R,T),j=new D1(R,T,et,Re),B=new O1(R,j,T,Re,et),G=new F1(R,Ve,qe),$=new S1(Oe),H=new Jy(w,F,ve,Ve,Re,$),Q=new yv(w,Oe),ne=new ev,K=new ov(ve),_e=new y1(w,F,pe,B,g,l),fe=new fv(w,B,Ve),Ie=new vv(R,et,Ve,pe),oe=new M1(R,ve,et),xe=new N1(R,ve,et),et.programs=H.programs,w.capabilities=Ve,w.extensions=ve,w.properties=Oe,w.renderLists=ne,w.shadowMap=fe,w.state=pe,w.info=et}y!==un&&(I=new k1(y,t.width,t.height,a,r,s));let ye=new Eu(w,R);this.xr=ye,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E===void 0||E===ge||(ge=E,this.setSize(Me,we,!1))},this.getSize=function(E){return E.set(Me,we)},this.setSize=function(E,X,re=!0){if(ye.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=E,we=X,t.width=Math.floor(E*ge),t.height=Math.floor(X*ge),re===!0&&(t.style.width=E+"px",t.style.height=X+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(Me*ge,we*ge).floor()},this.setDrawingBufferSize=function(E,X,re){Me=E,we=X,ge=re,t.width=Math.floor(E*re),t.height=Math.floor(X*re),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,X)},this.setEffects=function(E){if(y===un){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let X=0;X<E.length;X++)if(E[X].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Ce)},this.setViewport=function(E,X,re,J){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,X,re,J),pe.viewport(Z.copy(Ce).multiplyScalar(He()).round())},this.getScissor=function(E){return E.copy(je)},this.setScissor=function(E,X,re,J){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,X,re,J),pe.scissor(te.copy(je).multiplyScalar(He()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){pe.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){Ne=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,re=!0){let J=0;if(E){let ee=!1;if(D!==null){let Te=D.texture.format;ee=d.has(Te)}if(ee){let Te=D.texture.type,ke=h.has(Te),Ee=_e.getClearColor(),Ue=_e.getClearAlpha(),Ye=Ee.r,it=Ee.g,pt=Ee.b;ke?(_[0]=Ye,_[1]=it,_[2]=pt,_[3]=Ue,R.clearBufferuiv(R.COLOR,0,_)):(b[0]=Ye,b[1]=it,b[2]=pt,b[3]=Ue,R.clearBufferiv(R.COLOR,0,b))}else J|=R.COLOR_BUFFER_BIT}X&&(J|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(J|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&R.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),I!==null&&I.dispose(),_e.dispose(),ne.dispose(),K.dispose(),qe.dispose(),Oe.dispose(),F.dispose(),B.dispose(),j.dispose(),Re.dispose(),Ie.dispose(),H.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Gf),ye.removeEventListener("sessionend",Wf),Yi.stop()};function at(E){E.preventDefault(),cu("WebGLRenderer: Context Lost."),N=!0}function Xe(){cu("WebGLRenderer: Context Restored."),N=!1;let E=et.autoReset,X=fe.enabled,re=fe.autoUpdate,J=fe.needsUpdate,ee=fe.type;tt(),et.autoReset=E,fe.enabled=X,fe.autoUpdate=re,fe.needsUpdate=J,fe.type=ee}function Le(E){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let X=E.target;X.removeEventListener("dispose",lt),kt(X)}function kt(E){Ln(E),Oe.remove(E)}function Ln(E){let X=Oe.get(E).programs;X!==void 0&&(X.forEach(function(re){H.releaseProgram(re)}),(E.isShaderMaterial||E.isNodeMaterial)&&H.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,re,J,ee,Te){X===null&&(X=Fe);let ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ee=em(E,X,re,J,ee);pe.setMaterial(J,ke);let Ue=re.index,Ye=1;if(J.wireframe===!0){if(Ue=j.getWireframeAttribute(re),Ue===void 0)return;Ye=2}let it=re.drawRange,pt=re.attributes.position,Ge=it.start*Ye,dt=(it.start+it.count)*Ye;Te!==null&&(Ge=Math.max(Ge,Te.start*Ye),dt=Math.min(dt,(Te.start+Te.count)*Ye)),Ue!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Ue.count)):pt!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,pt.count));let Ft=dt-Ge;if(Ft<0||Ft===1/0)return;Re.setup(ee,J,Ee,re,Ue);let Pt,Ct=oe;if(Ue!==null&&(Pt=T.get(Ue),Ct=xe,Ct.setIndex(Pt)),ee.isMesh)J.wireframe===!0?(pe.setLineWidth(J.wireframeLinewidth*He()),Ct.setMode(R.LINES)):Ct.setMode(R.TRIANGLES);else if(ee.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),pe.setLineWidth(Kt*He()),ee.isLineSegments?Ct.setMode(R.LINES):ee.isLineLoop?Ct.setMode(R.LINE_LOOP):Ct.setMode(R.LINE_STRIP)}else ee.isPoints?Ct.setMode(R.POINTS):ee.isSprite&&Ct.setMode(R.TRIANGLES);if(ee.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Kt=ee._multiDrawStarts,ze=ee._multiDrawCounts,sn=ee._multiDrawCount,Mt=Ue?T.get(Ue).bytesPerElement:1,ji=Oe.get(J).currentProgram.getUniforms();for(let Jt=0;Jt<sn;Jt++)ji.setValue(R,"_gl_DrawID",Jt),Ct.render(Kt[Jt]/Mt,ze[Jt])}else if(ee.isInstancedMesh)Ct.renderInstances(Ge,Ft,ee.count);else if(re.isInstancedBufferGeometry){let Kt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ze=Math.min(re.instanceCount,Kt);Ct.renderInstances(Ge,Ft,ze)}else Ct.render(Ge,Ft)};function Vf(E,X,re,J){O!==null&&E.isNodeMaterial&&O.setObject(J,E),ie===!0&&$.setState(E,re,!1),E.transparent===!0&&E.side===vt&&E.forceSinglePass===!1?(E.side=an,E.needsUpdate=!0,gs(E,X,J),E.side=Gi,E.needsUpdate=!0,gs(E,X,J),E.side=vt):gs(E,X,J)}this.compile=function(E,X,re=null){re===null&&(re=E),O!==null&&O.renderStart(E,X,re),M=K.get(re),M.init(X),S.push(M),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),E!==re&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),he=this.localClippingEnabled,ie=$.init(this.clippingPlanes,he),ie===!0&&$.setGlobalState(this.clippingPlanes,X),O!==null&&fe.render(M.state.shadowsArray,re,X);let J=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Te=ee.material;if(Te)if(Array.isArray(Te))for(let ke=0;ke<Te.length;ke++){let Ee=Te[ke];Vf(Ee,re,X,ee),J.add(Ee)}else Vf(Te,re,X,ee),J.add(Te)}),M=S.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(E,X,re=null){let J=this.compile(E,X,re);return new Promise(ee=>{function Te(){if(J.forEach(function(ke){let Ue=Oe.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&J.delete(ke)}),J.size===0){ee(E);return}setTimeout(Te,10)}ve.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Yl=null;function Qp(E){Yl&&Yl(E)}function Gf(){Yi.stop()}function Wf(){Yi.start()}let Yi=new up;Yi.setAnimationLoop(Qp),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(E){Yl=E,ye.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},ye.addEventListener("sessionstart",Gf),ye.addEventListener("sessionend",Wf),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(E,X);let re=ye.enabled===!0&&ye.isPresenting===!0,J=I!==null&&(D===null||re)&&I.begin(w,D);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,X,D),M=K.get(E,S.length),M.init(X),M.state.textureUnits=qe.getTextureUnits(),S.push(M),ce.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Y.setFromArrayCamera(X):se.setFromProjectionMatrix(ce,An,X.reversedDepth),he=this.localClippingEnabled,ie=$.init(this.clippingPlanes,he),A=ne.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ke=w.xr.getDepthSensingMesh();ke!==null&&jl(ke,X,-1/0,w.sortObjects)}jl(E,X,0,w.sortObjects),A.finish(),O!==null&&O.updateLights(M.state.lightsArray),w.sortObjects===!0&&A.sort(Ne,st),We=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,We&&_e.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ie===!0&&$.beginShadows();let ee=M.state.shadowsArray;if(fe.render(ee,E,X),ie===!0&&$.endShadows(),(J&&I.hasRenderPass())===!1){let ke=A.opaque,Ee=A.transmissive;if(M.setupLights(),X.isArrayCamera){let Ue=X.cameras;if(Ee.length>0)for(let Ye=0,it=Ue.length;Ye<it;Ye++){let pt=Ue[Ye];qf(ke,Ee,E,pt)}We&&_e.render(E);for(let Ye=0,it=Ue.length;Ye<it;Ye++){let pt=Ue[Ye];Xf(A,E,pt,pt.viewport)}}else Ee.length>0&&qf(ke,Ee,E,X),We&&_e.render(E),Xf(A,E,X)}D!==null&&k===0&&(qe.updateMultisampleRenderTarget(D),qe.updateRenderTargetMipmap(D)),J&&I.end(w),E.isScene===!0&&E.onAfterRender(w,E,X),Re.resetDefaultState(),C=-1,z=null,S.pop(),S.length>0?(M=S[S.length-1],qe.setTextureUnits(M.state.textureUnits),ie===!0&&$.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function jl(E,X,re,J){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)re=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let ke=X.isArrayCamera?Y:se;if(!E.frustumCulled||E.intersectsFrustum(ke)){J&&ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let Ee=B.update(E),Ue=E.material;Ue.visible&&A.push(E,Ee,Ue,re,ue.z,null,X)}}else if(E.isMesh||E.isLine||E.isPoints){let ke=X.isArrayCamera?Y:se;if(!E.frustumCulled||E.intersectsFrustum(ke)){let Ee=B.update(E),Ue=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ue.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ue.copy(Ee.boundingSphere.center)),ue.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(Ue)){let Ye=Ee.groups;for(let it=0,pt=Ye.length;it<pt;it++){let Ge=Ye[it],dt=Ue[Ge.materialIndex];dt&&dt.visible&&A.push(E,Ee,dt,re,ue.z,Ge,X)}}else Ue.visible&&A.push(E,Ee,Ue,re,ue.z,null,X)}}}let Te=E.children;for(let ke=0,Ee=Te.length;ke<Ee;ke++)jl(Te[ke],X,re,J)}function Xf(E,X,re,J){let{opaque:ee,transmissive:Te,transparent:ke}=E;M.setupLightsView(re),ie===!0&&$.setGlobalState(w.clippingPlanes,re),J&&pe.viewport(Z.copy(J)),ee.length>0&&Io(ee,X,re),Te.length>0&&Io(Te,X,re),ke.length>0&&Io(ke,X,re),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function qf(E,X,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ge=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new xn(1,1,{generateMipmaps:!0,type:Ge?Vn:un,minFilter:Si,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Te=M.state.transmissionRenderTarget[J.id],ke=J.viewport||Z;Te.setSize(ke.z*w.transmissionResolutionScale,ke.w*w.transmissionResolutionScale);let Ee=w.getRenderTarget(),Ue=w.getActiveCubeFace(),Ye=w.getActiveMipmapLevel();w.setRenderTarget(Te),w.getClearColor(q),ae=w.getClearAlpha(),ae<1&&w.setClearColor(16777215,.5),w.clear(),We&&_e.render(re);let it=w.toneMapping;w.toneMapping=ei;let pt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),ie===!0&&$.setGlobalState(w.clippingPlanes,J),Io(E,re,J),qe.updateMultisampleRenderTarget(Te),qe.updateRenderTargetMipmap(Te),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Ft=X.length;dt<Ft;dt++){let Pt=X[dt],{object:Ct,geometry:Kt,material:ze,group:sn}=Pt;if(ze.side===vt&&Ct.layers.test(J.layers)){let Mt=ze.side;ze.side=an,ze.needsUpdate=!0,Zf(Ct,re,J,Kt,ze,sn),ze.side=Mt,ze.needsUpdate=!0,Ge=!0}}Ge===!0&&(qe.updateMultisampleRenderTarget(Te),qe.updateRenderTargetMipmap(Te))}w.setRenderTarget(Ee,Ue,Ye),w.setClearColor(q,ae),pt!==void 0&&(J.viewport=pt),w.toneMapping=it}function Io(E,X,re){let J=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Te=E.length;ee<Te;ee++){let ke=E[ee],{object:Ee,geometry:Ue,group:Ye}=ke,it=ke.material;it.allowOverride===!0&&J!==null&&(it=J),Ee.layers.test(re.layers)&&Zf(Ee,X,re,Ue,it,Ye)}}function Zf(E,X,re,J,ee,Te){O!==null&&ee.isNodeMaterial&&O.setObject(E,ee),E.onBeforeRender(w,X,re,J,ee,Te),E.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(w,X,re,J,E,Te),ee.transparent===!0&&ee.side===vt&&ee.forceSinglePass===!1?(ee.side=an,ee.needsUpdate=!0,w.renderBufferDirect(re,X,J,ee,E,Te),ee.side=Gi,ee.needsUpdate=!0,w.renderBufferDirect(re,X,J,ee,E,Te),ee.side=vt):w.renderBufferDirect(re,X,J,ee,E,Te),E.onAfterRender(w,X,re,J,ee,Te)}function Yf(E){let X=0;for(let re of E)re.texture!==null&&X++;return X}function gs(E,X,re){X.isScene!==!0&&(X=Fe);let J=Oe.get(E),ee=M.state.lights,Te=M.state.shadowsArray,ke=ee.state.version,Ee=H.getParameters(E,ee.state,Te,X,re,M.state.lightProbeGridArray),Ue=H.getProgramCacheKey(Ee),Ye=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=F.get(E.envMap||J.environment,it),J.envMapRotation=J.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",lt),Ye=new Map,J.programs=Ye,J.programVariants=new Map);let pt=Ye.get(Ue);if(pt!==void 0){if(J.currentProgram===pt&&J.lightsStateVersion===ke)return Kf(E,Ee),pt}else Ee.uniforms=H.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,re,Ee),E.onBeforeCompile(Ee,w),pt=H.acquireProgram(Ee,Ue),Ye.set(Ue,pt),J.uniforms=Ee.uniforms;let Ge=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=$.uniform),Kf(E,Ee),J.needsLights=nm(E),J.lightsStateVersion=ke,J.needsLights&&(Ge.ambientLightColor.value=ee.state.ambient,Ge.sunLights.value=ee.state.sun,Ge.sunLightShadows.value=ee.state.sunShadow,Ge.directionalLights.value=ee.state.directional,Ge.directionalLightShadows.value=ee.state.directionalShadow,Ge.spotLights.value=ee.state.spot,Ge.spotLightShadows.value=ee.state.spotShadow,Ge.rectAreaLights.value=ee.state.rectArea,Ge.ltc_1.value=ee.state.rectAreaLTC1,Ge.ltc_2.value=ee.state.rectAreaLTC2,Ge.pointLights.value=ee.state.point,Ge.pointLightShadows.value=ee.state.pointShadow,Ge.hemisphereLights.value=ee.state.hemi,Ge.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ge.sunShadowCascade.value=ee.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ee.state.spotLightMatrix,Ge.spotLightMap.value=ee.state.spotLightMap,Ge.pointShadowMatrix.value=ee.state.pointShadowMatrix),J.numLightProbeGrids=Yf(M.state.lightProbeGridArray),J.currentProgram=pt,J.uniformsList=null,pt}function $p(E,X,re,J,ee){let Te=Oe.get(E),ke=Te.currentProgram.id+","+J+","+ee,Ee=Te.programVariants.get(ke);return Ee===void 0?(Ee=gs(E,X,re),Te.programVariants.set(ke,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=ee),Ee}function jf(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=as.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Kf(E,X){let re=Oe.get(E);re.outputColorSpace=X.outputColorSpace,re.batching=X.batching,re.batchingColor=X.batchingColor,re.instancing=X.instancing,re.instancingColor=X.instancingColor,re.instancingMorph=X.instancingMorph,re.skinning=X.skinning,re.morphTargets=X.morphTargets,re.morphNormals=X.morphNormals,re.morphColors=X.morphColors,re.morphTargetsCount=X.morphTargetsCount,re.numClippingPlanes=X.numClippingPlanes,re.numIntersection=X.numClipIntersection,re.vertexAlphas=X.vertexAlphas,re.vertexTangents=X.vertexTangents,re.toneMapping=X.toneMapping}function em(E,X,re,J,ee){X.isScene!==!0&&(X=Fe),qe.resetTextureUnits();let Te=X.fog,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,Ee=D===null?w.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ft.workingColorSpace,Ue=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ye=F.get(J.envMap||ke,Ue),it=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pt=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color,Pt=ei;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Pt=w.toneMapping);let Ct=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Kt=Ct!==void 0?Ct.length:0,ze=Oe.get(J),sn=M.state.lights;if(ie===!0&&(he===!0||E!==z)){let Lt=E===z&&J.id===C;$.setState(J,E,Lt)}let Mt=!1,ji=!1;J.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==sn.state.version||ee.isBatchedMesh&&ze.batching===!1||!ee.isBatchedMesh&&ze.batching===!0||ee.isBatchedMesh&&ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&ze.instancing===!1||!ee.isInstancedMesh&&ze.instancing===!0||ee.isSkinnedMesh&&ze.skinning===!1||!ee.isSkinnedMesh&&ze.skinning===!0||ee.isInstancedMesh&&ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ze.instancingMorph===!1&&ee.morphTexture!==null||ze.envMap!==Ye||J.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==$.numPlanes||ze.numIntersection!==$.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==pt||ze.morphTargets!==Ge||ze.morphNormals!==dt||ze.morphColors!==Ft||ze.morphTargetsCount!==Kt||ze.numLightProbeGrids!==Yf(M.state.lightProbeGridArray)?Mt=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Pt)&&(ji=!0):(Mt=!0,ze.__version=J.version);let Jt=ze.currentProgram;(Mt===!0||ji===!0)&&(Jt=ji===!0?$p(J,X,ee,Ee,Pt):gs(J,X,ee),O&&J.isNodeMaterial&&O.onUpdateProgram(J,Jt,ze));let Lo=!1,Ei=!1,Ki=!1,gt=Jt.getUniforms(),Xt=ze.uniforms;if(pe.useProgram(Jt.program)&&(Lo=!0,Ei=!0,Ki=!0),J.id!==C&&(C=J.id,Ei=!0),Lo||z!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(R,"projectionMatrix",E.projectionMatrix),gt.setValue(R,"viewMatrix",E.matrixWorldInverse);let Ht=gt.map.cameraPosition;Ht!==void 0&&Ht.setValue(R,Ae.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&gt.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Ei=!0,Ki=!0)}if(ze.needsLights&&(sn.state.sunShadowMap.length>0&&gt.setValue(R,"sunShadowMap",sn.state.sunShadowMap,qe),sn.state.directionalShadowMap.length>0&&gt.setValue(R,"directionalShadowMap",sn.state.directionalShadowMap,qe),sn.state.spotShadowMap.length>0&&gt.setValue(R,"spotShadowMap",sn.state.spotShadowMap,qe),sn.state.pointShadowMap.length>0&&gt.setValue(R,"pointShadowMap",sn.state.pointShadowMap,qe)),ee.isSkinnedMesh){gt.setOptional(R,ee,"bindMatrix"),gt.setOptional(R,ee,"bindMatrixInverse");let Lt=ee.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),gt.setValue(R,"boneTexture",Lt.boneTexture,qe))}ee.isBatchedMesh&&(gt.setOptional(R,ee,"batchingTexture"),gt.setValue(R,"batchingTexture",ee._matricesTexture,qe),gt.setOptional(R,ee,"batchingIdTexture"),gt.setValue(R,"batchingIdTexture",ee._indirectTexture,qe),gt.setOptional(R,ee,"batchingColorTexture"),ee._colorsTexture!==null&&gt.setValue(R,"batchingColorTexture",ee._colorsTexture,qe));let Dn=re.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&G.update(ee,re,Jt),(Ei||ze.receiveShadow!==ee.receiveShadow)&&(ze.receiveShadow=ee.receiveShadow,gt.setValue(R,"receiveShadow",ee.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(Xt.envMapIntensity.value=X.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=_v()),Ei){if(gt.setValue(R,"toneMappingExposure",w.toneMappingExposure),ze.needsLights&&tm(Xt,Ki),Te&&J.fog===!0&&Q.refreshFogUniforms(Xt,Te),Q.refreshMaterialUniforms(Xt,J,ge,we,M.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Lt=v,Ht=0;for(let qn of M.state.lightProbeGridArray)qn.texture!==null&&(Lt.textures[Ht]=qn.texture,Lt.min[Ht]=qn.boundingBox.min,Lt.max[Ht]=qn.boundingBox.max,Lt.resolution[Ht]=qn.resolution,Lt.intensity[Ht]=qn.intensity,Ht++);for(let qn in Lt)Lt[qn].length=Ht;Xt.probesSH.value=Lt.textures,Xt.probesMin.value=Lt.min,Xt.probesMax.value=Lt.max,Xt.probesResolution.value=Lt.resolution,Xt.probesIntensity.value=Lt.intensity}as.upload(R,jf(ze),Xt,qe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(as.upload(R,jf(ze),Xt,qe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(R,"center",ee.center),gt.setValue(R,"modelViewMatrix",ee.modelViewMatrix),gt.setValue(R,"normalMatrix",ee.normalMatrix),gt.setValue(R,"modelMatrix",ee.matrixWorld),J.uniformsGroups!==void 0){let Lt=J.uniformsGroups;for(let Ht=0,qn=Lt.length;Ht<qn;Ht++){let Qf=Lt[Ht];Ie.update(Qf,Jt),Ie.bind(Qf,Jt)}}return Jt}function tm(E,X){E.ambientLightColor.needsUpdate=X,E.sunLights.needsUpdate=X,E.sunLightShadows.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function nm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,X,re){let J=Oe.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Oe.get(E.texture).__webglTexture=X,Oe.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:re,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let re=Oe.get(E);re.__webglFramebuffer=X,re.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,re=0){D=E,V=X,k=re;let J=null,ee=!1,Te=!1;if(E){let Ee=Oe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(R.FRAMEBUFFER,Ee.__webglFramebuffer),Z.copy(E.viewport),te.copy(E.scissor),de=E.scissorTest,pe.viewport(Z),pe.scissor(te),pe.setScissorTest(de),C=-1;return}else if(Ee.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(Ee.__hasExternalTextures)qe.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Ee.__boundDepthTexture!==it){if(it!==null&&Oe.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);let Ye=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?J=Ye[X][re]:J=Ye[X],ee=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?J=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?J=Ye[re]:J=Ye,Z.copy(E.viewport),te.copy(E.scissor),de=E.scissorTest}else Z.copy(Ce).multiplyScalar(ge).round(),te.copy(je).multiplyScalar(ge).round(),de=Ke;if(re!==0&&(J=U),pe.bindFramebuffer(R.FRAMEBUFFER,J)&&pe.drawBuffers(E,J),pe.viewport(Z),pe.scissor(te),pe.setScissorTest(de),ee){let Ee=Oe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,re)}else if(Te){let Ee=X;for(let Ue=0;Ue<E.textures.length;Ue++){let Ye=Oe.get(E.textures[Ue]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,re,Ee)}}else if(E!==null&&re!==0){let Ee=Oe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ee.__webglTexture,re)}C=-1};function Jf(E){let X=Oe.get(E);return(X.__readFormat!==E.format||X.__readType!==E.type)&&(X.__readFormat=E.format,X.__readType=E.type,X.__formatReadable=Ve.textureFormatReadable(E.format),X.__typeReadable=Ve.textureTypeReadable(E.type)),X}this.readRenderTargetPixels=function(E,X,re,J,ee,Te,ke,Ee=0){if(!(E&&E.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ye=pe.getBoundFramebuffer(R.READ_FRAMEBUFFER);pe.bindFramebuffer(R.READ_FRAMEBUFFER,Ue);try{let it=E.textures[Ee],pt=it.format,Ge=it.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee);let dt=Jf(it);if(dt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-J&&re>=0&&re<=E.height-ee&&R.readPixels(X,re,J,ee,Se.convert(pt),Se.convert(Ge),Te)}finally{pe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,X,re,J,ee,Te,ke,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(X>=0&&X<=E.width-J&&re>=0&&re<=E.height-ee){let Ye=pe.getBoundFramebuffer(R.READ_FRAMEBUFFER);pe.bindFramebuffer(R.READ_FRAMEBUFFER,Ue);let it=E.textures[Ee],pt=it.format,Ge=it.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ee);let dt=Jf(it);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.bufferData(R.PIXEL_PACK_BUFFER,Te.byteLength,R.STREAM_READ),R.readPixels(X,re,J,ee,Se.convert(pt),Se.convert(Ge),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye);let Pt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Ih(R,Pt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ft),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Te),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ft),R.deleteSync(Pt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,X=null,re=0){let J=Math.pow(2,-re),ee=Math.floor(E.image.width*J),Te=Math.floor(E.image.height*J),ke=X!==null?X.x:0,Ee=X!==null?X.y:0;qe.setTexture2D(E,0),pe.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,re,0,0,ke,Ee,ee,Te),pe.unbindTexture()},this.copyTextureToTexture=function(E,X,re=null,J=null,ee=0,Te=0){let ke,Ee,Ue,Ye,it,pt,Ge,dt,Ft,Pt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(re!==null)ke=re.max.x-re.min.x,Ee=re.max.y-re.min.y,Ue=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,it=re.min.y,pt=re.isBox3?re.min.z:0;else{let gt=Math.pow(2,-ee);ke=Math.floor(E.width*gt),Ee=Math.floor(E.height*gt),E.isDataArrayTexture?Ue=Pt.depth:E.isData3DTexture?Ue=Math.floor(Pt.depth*gt):Ue=1,Ye=0,it=0,pt=0}J!==null?(Ge=J.x,dt=J.y,Ft=J.z):(Ge=0,dt=0,Ft=0);let Ct=Se.convert(X.format),Kt=Se.convert(X.type),ze;X.isData3DTexture?(qe.setTexture3D(X,0),ze=R.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(qe.setTexture2DArray(X,0),ze=R.TEXTURE_2D_ARRAY):(qe.setTexture2D(X,0),ze=R.TEXTURE_2D),pe.activeTexture(R.TEXTURE0),pe.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,X.flipY),pe.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),pe.pixelStorei(R.UNPACK_ALIGNMENT,X.unpackAlignment);let sn=pe.getParameter(R.UNPACK_ROW_LENGTH),Mt=pe.getParameter(R.UNPACK_IMAGE_HEIGHT),ji=pe.getParameter(R.UNPACK_SKIP_PIXELS),Jt=pe.getParameter(R.UNPACK_SKIP_ROWS),Lo=pe.getParameter(R.UNPACK_SKIP_IMAGES);pe.pixelStorei(R.UNPACK_ROW_LENGTH,Pt.width),pe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Pt.height),pe.pixelStorei(R.UNPACK_SKIP_PIXELS,Ye),pe.pixelStorei(R.UNPACK_SKIP_ROWS,it),pe.pixelStorei(R.UNPACK_SKIP_IMAGES,pt);let Ei=E.isDataArrayTexture||E.isData3DTexture,Ki=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let gt=Oe.get(E),Xt=Oe.get(X),Dn=Oe.get(gt.__renderTarget),Lt=Oe.get(Xt.__renderTarget);pe.bindFramebuffer(R.READ_FRAMEBUFFER,Dn.__webglFramebuffer),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ht=0;Ht<Ue;Ht++)Ei&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,ee,pt+Ht),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Oe.get(X).__webglTexture,Te,Ft+Ht)),R.blitFramebuffer(Ye,it,Ye+ke,it+Ee,Ge,dt,Ge+ke,dt+Ee,R.DEPTH_BUFFER_BIT,R.NEAREST);pe.bindFramebuffer(R.READ_FRAMEBUFFER,null),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||Oe.has(E)){let gt=Oe.get(E),Xt=Oe.get(X);pe.bindFramebuffer(R.READ_FRAMEBUFFER,L),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,P);for(let Dn=0;Dn<Ue;Dn++)Ei?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,gt.__webglTexture,ee,pt+Dn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,gt.__webglTexture,ee),Ki?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.__webglTexture,Te,Ft+Dn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Xt.__webglTexture,Te),ee!==0?R.blitFramebuffer(Ye,it,Ye+ke,it+Ee,Ge,dt,Ge+ke,dt+Ee,R.COLOR_BUFFER_BIT,R.NEAREST):Ki?R.copyTexSubImage3D(ze,Te,Ge,dt,Ft+Dn,Ye,it,ke,Ee):R.copyTexSubImage2D(ze,Te,Ge,dt,Ye,it,ke,Ee);pe.bindFramebuffer(R.READ_FRAMEBUFFER,null),pe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ki?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(ze,Te,Ge,dt,Ft,ke,Ee,Ue,Ct,Kt,Pt.data):X.isCompressedArrayTexture?R.compressedTexSubImage3D(ze,Te,Ge,dt,Ft,Pt.width,Pt.height,Ue,Ct,Pt.data):R.texSubImage3D(ze,Te,Ge,dt,Ft,ke,Ee,Ue,Ct,Kt,Pt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Te,Ge,dt,ke,Ee,Ct,Kt,Pt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Te,Ge,dt,Pt.width,Pt.height,Ct,Pt.data):R.texSubImage2D(R.TEXTURE_2D,Te,Ge,dt,ke,Ee,Ct,Kt,Pt);pe.pixelStorei(R.UNPACK_ROW_LENGTH,sn),pe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt),pe.pixelStorei(R.UNPACK_SKIP_PIXELS,ji),pe.pixelStorei(R.UNPACK_SKIP_ROWS,Jt),pe.pixelStorei(R.UNPACK_SKIP_IMAGES,Lo),Te===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&R.generateMipmap(ze),pe.unbindTexture()},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){V=0,k=0,D=null,pe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var _p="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";var Sv=Uint8Array.from(atob(_p),i=>i.charCodeAt(0)),gr=new Int8Array(await new Response(new Blob([Sv]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),bo=()=>({width:0,beauty:0,age:0,cut:"none",hairLength:50,bangs:35,volume:55,line:0,dye:"#392b29",target:85}),Wn=(i,e,t)=>mt.smoothstep(i,e,t),Xn=i=>Math.exp(-i*i),Sp=[],bp=[],Ru=[],Nl=0;for(let i=0;i<gr.length/3;i++){let[e,t,n]=gr.subarray(3*i,3*i+3);n>gr[3*Nl+2]&&(Nl=i),!(e<0||n<10)&&(e>36&&Math.abs(t+73)<6&&Sp.push(i),e>45&&Math.abs(t+19)<6&&bp.push(i),e>10&&t>-83&&t<38&&n>45&&Ru.push(i))}function wp(i,e,t){let n=i.geo.attributes.position.array;function r(u,f){let p=i.rev[u]*3,m=i.rev[f]*3;return Math.hypot(n[p]-n[m],n[p+1]-n[m+1],n[p+2]-n[m+2])}let s=u=>Math.max(...u.map(f=>r(f,e[f]))),o=100*s(Sp)/Math.max(.001,s(bp)),a=Ru.reduce((u,f)=>u+Math.abs(r(f,Nl)-r(e[f],Nl)),0)/Ru.length,l=Math.max(0,100-a*5e3),c=Math.max(0,100-2*Math.abs(o-t));return{value:(.55*l+.45*c).toFixed(1),balance:Math.round(l),ratio:Math.round(o),match:Math.round(c)}}function Ap(i,e){let t=JSON.stringify(e);if(i.lookKey===t||(i.lookKey=t,i.delta=null,i.tint=null,!e||!e.width&&!e.age&&!e.beauty&&e.cut==="none"))return;let n=i.delta=new Float32Array(gr.length),r=i.tint=new Float32Array(i.count*4),s=e.age/100,o=Math.max(0,s),a=e.beauty/100;for(let l=0;l<i.count;l++){let c=3*i.map[l],u=gr[c],f=Math.abs(u),p=gr[c+1]+290,m=gr[c+2]+40;if(!u&&p===290&&m===40)continue;let g=Wn(f,12,49)*Wn(m,36,78)*Wn(p,178,207),y=g*Xn((p-249)/40),d=g*Xn((p-215)/33),h=e.width/100,_=Xn((f-38)/20)*Xn((p-267)/20)*Wn(m,70,100),b=Xn((f-20+(p-245)*.36)/4)*Xn((p-244)/18)*Wn(m,96,113),v=Xn((p-342)/13)*Xn(u/42)*Wn(m,85,110),A=Xn((p-286)/5)*Xn((f-32)/16)*Wn(m,80,106),M=o*(b*.85+A*.55+v*(.5+.5*Math.cos(.56*p+.002*u*u))*.65);if(n[c]=Math.sign(u)*(.01*h*(y+.4*d)-.007*a*d+.003*s*d),n[c+1]=(.004*a-.007*s)*y+.002*a*_,n[c+2]=.005*h*y+(.003*a-.004*s)*_-.002*M,r[4*l+3]=M*.33,e.cut==="none")continue;let x=e.cut==="part",S=e.cut==="fringe",I=e.cut==="crop",w=Wn(m,28,110),N=Wn(p,312,400),O=249+63*Wn(m,-36,14)+w*(60-e.line-(S?14:0)+4*Math.cos(.1*u)+(x?.12*u:0)),U=Wn(p,O-5,O+5);if(!U)continue;let L=Math.sin(.29*u+.085*(p+m)+(x?.13*p:0)),P=x?Xn((u+26+.24*(p-370))/7)*N:0,V=(.001+e.volume*36e-6*(I?.35:1)*(.35+.65*N))*(1-.5*P+.09*L),k=U*V;n[c]+=k*(u/88+(x?.65*N:0)),n[c+1]+=k*((p-308)/100-(S?1.15*w:0)),n[c+2]+=k*((m-26)/99-(e.cut==="back"?.72*N:0)),r[4*l]=U,r[4*l+1]=1+.22*L-.32*P+.13*Math.sin(.47*u-.12*m)}}function Tp(i,e,t){if(!i.tint)return null;let n=i.tint,r=new Be(e.dye),s=new Float32Array(i.stride);for(let o=0;o<i.count;o++){let a=4*o,l=n[a],c=(1-l)*(1-n[a+3]),u=l*n[a+1];s[3*o]=t.r*c+r.r*u,s[3*o+1]=t.g*c+r.g*u,s[3*o+2]=t.b*c+r.b*u}return new Tt(s,3)}var Pu={expressions:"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",skin:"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",mirror:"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",joints:[[[1857,.0276762954890728],[1858,.013156934641301632],[1859,.0405847504734993],[1860,.025514669716358185],[1861,.00465953117236495],[3371,.003118241438642144],[4151,.013315267860889435],[4152,.04956856369972229],[4156,.03621049225330353],[5507,.0389256626367569],[5508,.08006499707698822],[5618,.0035755904391407967],[5619,.03671111911535263],[7985,.0276762954890728],[7986,.013156934641301632],[7987,.0405847504734993],[7988,.025514669716358185],[7989,.00465953117236495],[9499,.003118241438642144],[10279,.013315267860889435],[10280,.04956856369972229],[10284,.03621049225330353],[11635,.0389256626367569],[11636,.08006499707698822],[11746,.0035755904391407967],[11747,.03671111911535263],[12358,.09389910846948624],[12417,.017192324623465538],[12418,.05141729488968849],[12423,.03752554580569267],[12449,.05380149558186531]],[[731,.007344434503465891],[732,.017546046525239944],[733,.016032053157687187],[734,.018273696303367615],[735,.006701301783323288],[736,.0068340785801410675],[737,.005878398660570383],[1843,.005339819006621838],[1847,.003810408292338252],[1912,.007697137072682381],[1915,.007175997365266085],[2297,.016163667663931847],[2298,.01792682521045208],[2299,.018347766250371933],[2300,.01746850088238716],[2506,.008087098598480225],[2510,.009095072746276855],[2511,.007751254830509424],[2512,.010348305106163025],[2513,.006829244550317526],[2514,.008954962715506554],[2515,.015175426378846169],[2516,.018736323341727257],[2517,.005871423985809088],[2519,.005794808734208345],[2615,.019157791510224342],[2616,.01517540030181408],[2668,.005075579043477774],[2670,.009970031678676605],[2671,.011541244573891163],[2681,.003586868289858103],[2682,.0050336518324911594],[2683,.00639229454100132],[3060,.005967487581074238],[3061,.007953844964504242],[3062,.007477170322090387],[3065,.006565561518073082],[3415,.0038516600616276264],[3417,.005931174848228693],[3418,.0055165779776871204],[3419,.007383603602647781],[3450,.005182549357414246],[3451,.0061472211964428425],[3552,.0036849568132311106],[3553,.007203001994639635],[3554,.01271014753729105],[3559,.01097344234585762],[4122,.011664888821542263],[4125,.006291541270911694],[4166,.011155850253999233],[4167,.01266203448176384],[4172,.004102177917957306],[4173,.006934397388249636],[6859,.007344434503465891],[6860,.017546046525239944],[6861,.016032053157687187],[6862,.018273696303367615],[6863,.006701301783323288],[6864,.0068340785801410675],[6865,.005878398660570383],[7971,.005339819006621838],[7975,.003810408292338252],[8040,.007697137072682381],[8043,.007175997365266085],[8425,.016163667663931847],[8426,.01792682521045208],[8427,.018347766250371933],[8428,.01746850088238716],[8634,.008087098598480225],[8638,.009095072746276855],[8639,.007751254830509424],[8640,.010348305106163025],[8641,.006829244550317526],[8642,.008954962715506554],[8643,.015175426378846169],[8644,.018736323341727257],[8645,.005871423985809088],[8647,.005794808734208345],[8743,.019157791510224342],[8744,.01517540030181408],[8796,.005075579043477774],[8798,.009970031678676605],[8799,.011541244573891163],[8809,.003586868289858103],[8810,.0050336518324911594],[8811,.00639229454100132],[9188,.005967487581074238],[9189,.007953844964504242],[9190,.007477170322090387],[9193,.006565561518073082],[9543,.0038516600616276264],[9545,.005931174848228693],[9546,.0055165779776871204],[9547,.007383603602647781],[9578,.005182549357414246],[9579,.0061472211964428425],[9680,.0036849568132311106],[9681,.007203001994639635],[9682,.01271014753729105],[9687,.01097344234585762],[10250,.011664888821542263],[10253,.006291541270911694],[10294,.011155850253999233],[10295,.01266203448176384],[10300,.004102177917957306],[10301,.006934397388249636],[12424,.01104763988405466]],[[17053,.5],[17080,.5]],[[17439,.5],[17466,.5]]]};var En=17821,bv=W,wv=rt,Ep=["\u9888\u90E8","\u5934\u90E8","\u5DE6\u773C","\u53F3\u773C","\u4E0B\u988C"],Iu=[-1,0,1,1,1],Av=["Neck","Head","Eye_L","Eye_R","Jaw"],Ul=()=>[...Array(15).fill(0),100,0,0,0,0],fs=()=>({offset:new Float32Array(En*3),weights:new Map,pose:Ul(),keys:[],curve:"linear",bound:!1,physics:"off",frequency:4,damping:20,kick:12,gravity:9.8,bounce:45,height:65,impulses:[]});async function Tv(i){let e=Uint8Array.from(atob(Pu[i]),r=>r.charCodeAt(0)),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();if(i==="expressions")return new Int8Array(t);if(i==="skin")return new Uint8Array(t);let n=0;return Uint16Array.from(new Int16Array(t),r=>n+=r)}var[wo,Ao,Ev]=await Promise.all(["skin","mirror","expressions"].map(Tv));function xr(i,e,t){let n=i.keys;if(!n.length)return i.pose.slice();let r=n.findIndex(l=>l.frame>=e);if(r<0)return n.at(-1).pose.slice();let s=n[r];if(!r||s.frame===e)return s.pose.slice();let o=n[r-1],a=(t[e]-t[o.frame])/(t[s.frame]-t[o.frame]);return i.curve==="step"&&(a=0),i.curve==="smooth"&&(a=a*a*(3-2*a)),o.pose.map((l,c)=>l+(s.pose[c]-l)*a)}function Cv(i,e,t){let n=i.damping/100,r=2*Math.PI*i.frequency,s=r*Math.sqrt(1-n*n),o=0;for(let a of i.impulses){let l=e-t[a.frame];l>=0&&(o+=a.kick*.001*r/s*Math.exp(-n*r*l)*Math.sin(s*l))}return mt.clamp(o,-.025,.025)}function Rv(i,e){let t=i.height*.001,n=Math.sqrt(2*t/i.gravity);if(e<n)return t-.5*i.gravity*e*e;e-=n;let r=i.gravity*n*i.bounce*.01;for(;r>.002;){if(n=2*r/i.gravity,e<n)return Math.max(0,r*e-.5*i.gravity*e*e);e-=n,r*=i.bounce*.01}return 0}function Pv(i,e){let t=Pu.joints.map(o=>{let a=new bv;for(let[l,c]of o){let u=e[l]*3;a.x+=c*i[u],a.y+=c*i[u+1],a.z+=c*i[u+2]}return a}),n=t[2].clone().sub(t[3]).normalize(),r=t[2].clone().lerp(t[3],.5).sub(t[1]);r.applyAxisAngle(n,-.71).normalize();let s=n.cross(r).normalize();return t.push(t[1].clone().addScaledVector(r,.045).addScaledVector(s,.017)),t}function Lu(i,e){let[t,n,r]=i.slice(e*3,e*3+3).map(mt.degToRad);return new Bt().setFromEuler(new yn(t,n,r,"YXZ"))}var us=class{constructor(e,t,n,r,s){if(this.geo=t,this.pts=r,this.photo=s,this.frames=s?t.attributes.position.array.slice():n,this.count=t.attributes.position.count,this.map=Uint16Array.from({length:En},(o,a)=>a),this.rev=new Uint16Array(En),this.map.length!==this.count)throw Error("\u6A21\u578B\u62D3\u6251\u4E0E\u7ED1\u5B9A\u4E0D\u4E00\u81F4");this.map.forEach((o,a)=>this.rev[o]=a),this.stride=this.count*3,this.floor=1/0;for(let o=1;o<this.stride;o+=3)this.floor=Math.min(this.floor,this.frames[o]);this.scratch=new Float32Array(this.stride),this.rest=new Float32Array(this.stride),this.baseWeights=new Float32Array(En*5);for(let o=0;o<En;o++){let a=wo[o]/255,l=wo[En+o]/255,c=wo[En*2+o]/255,u=Math.max(0,1-a-l-c),f=Math.min(u,wo[3*En+o]/255);this.baseWeights.set([a,u-f,l,c,f],o*5)}}adjacent(){if(this.neighbors)return this.neighbors;let e=Array.from({length:En},()=>new Set),t=this.geo.index.array;for(let n=0;n<t.length;n+=3)for(let r=0;r<3;r++){let s=this.map[t[n+r]],o=this.map[t[n+(r+1)%3]];e[s].add(o),e[o].add(s)}return this.neighbors=e}weight(e,t,n){let r=e.weights.get(t);return r?r[n]:this.baseWeights[t*5+n]}brush(e,t,n,r,s,o,a,l){let c=this.geo.attributes.position.array,u=this.geo.attributes.normal.array,f=n==="smooth"?this.adjacent():null,p=new Map;for(let m=0;m<En;m++){let g=this.rev[m]*3,y=((c[g]-t.x)**2+(c[g+1]-t.y)**2+(c[g+2]-t.z)**2)/(r*r);if(y>=1)continue;let d=(1-y)**2*s,h=(_,b)=>{if(p.get(_)?.fall>=d)return;let v=this.rev[_]*3,A=[0,0,0];for(let M=0;M<3;M++)if(n==="grab")A[M]=l[M]*d*(M===0?b:1);else if(f){let x=0;for(let S of f[_])x+=c[3*this.rev[S]+M]-c[v+M];A[M]=x*d/(f[_].size||1)}else A[M]=u[v+M]*d*(n==="dent"?-.002:.002);p.set(_,{fall:d,delta:A})};h(m,1),o&&h(Ao[m],-1)}for(let[m,{delta:g,fall:y}]of p)if(n==="weight"){let d=Array.from({length:5},(_,b)=>this.weight(e,m,b)*(1-y));d[a]+=y;let h=d.reduce((_,b)=>_+b,0);e.weights.set(m,d.map(_=>_/h))}else for(let d=0;d<3;d++)e.offset[m*3+d]=mt.clamp(e.offset[m*3+d]+g[d],-.05,.05);return p.size}evaluate(e,t,n=this.scratch){let r=xr(e,t,this.pts),s=r[15]/100,o=this.photo?0:t*this.stride,a=this.frames,l=this.rest;Ap(this,e.look);for(let y=0;y<this.count;y++){let d=3*this.map[y],h=y*3;for(let _=0;_<3;_++){let b=h+_,v=a[o+b];l[b]=(s===1?v:a[b]+s*(v-a[b]))+e.offset[d+_]+(this.delta?.[d+_]||0)}}for(let y=0;y<4;y++){let d=r[16+y]/5e5;if(d)for(let h=0;h<this.count;h++){let _=3*(y*En+this.map[h]);for(let b=0;b<3;b++)l[h*3+b]+=d*Ev[_+b]}}let c=Pv(l,this.rev),u=c.map((y,d)=>{let h=new wv().makeRotationFromQuaternion(Lu(r,d));return h.setPosition(y.clone().sub(y.clone().applyMatrix4(h))),h});for(let y=1;y<5;y++)u[y].premultiply(u[Iu[y]]);this.pivots=c,this.centers=c.map((y,d)=>y.clone().applyMatrix4(u[d]));let f=e.bound&&r.slice(0,15).some(y=>y!==0),p=this.pts[t],m=e.physics==="spring"?Cv(e,p,this.pts):0,g=1/0;f||n.set(l);for(let y=0;y<this.count;y++){let d=y*3,h=this.map[y];if(f){let _=l[d],b=l[d+1],v=l[d+2],A=0,M=0,x=0;for(let S=0;S<5;S++){let I=this.weight(e,h,S);if(!I)continue;let w=u[S].elements;A+=I*(w[0]*_+w[4]*b+w[8]*v+w[12]),M+=I*(w[1]*_+w[5]*b+w[9]*v+w[13]),x+=I*(w[2]*_+w[6]*b+w[10]*v+w[14])}n[d]=A,n[d+1]=M,n[d+2]=x}m&&(n[d+2]+=m*wo[4*En+h]/255),g=Math.min(g,n[d+1])}if(e.physics==="drop"){let y=this.floor-g+Rv(e,p);for(let d=1;d<this.stride;d+=3)n[d]+=y;this.centers.forEach(d=>d.y+=y)}return n}skinned(e,t,n){this.evaluate(e,t);let r=this.pivots.map((u,f)=>{let p=new Yr;return p.name=Av[f],p.position.copy(u),f&&p.position.sub(this.pivots[Iu[f]]),p});for(let u=1;u<5;u++)r[Iu[u]].add(r[u]);let s=this.geo.clone();s.attributes.position.array.set(this.rest),s.computeVertexNormals(),s.computeBoundingSphere(),s.deleteAttribute("color");let o=[],a=[];for(let u of this.map){let f=[0,1,2,3,4].sort((m,g)=>this.weight(e,u,g)-this.weight(e,u,m)).slice(0,4),p=f.reduce((m,g)=>m+this.weight(e,u,g),0);for(let m of f)o.push(m),a.push(this.weight(e,u,m)/p)}s.setAttribute("skinIndex",new ir(o,4)),s.setAttribute("skinWeight",new nt(a,4));let l=new Us(s,n.clone());l.name="GNM",l.add(r[0]),l.updateMatrixWorld(!0),l.bind(new Os(r));let c=xr(e,t,this.pts);if(r.forEach((u,f)=>u.quaternion.copy(Lu(c,f))),l.updateMatrixWorld(!0),e.keys.length){let u=[...this.pts,this.end],f=u.map((m,g)=>xr(e,Math.min(g,this.pts.length-1),this.pts)),p=r.map((m,g)=>new $n(m.name+".quaternion",u,f.flatMap(y=>Lu(y,g).toArray()),e.curve==="step"?hi:Di));l.animations=[new cr("Pose",this.end,p)]}return l}};var To=W,{PI:wi,sin:Ot,cos:Nt,abs:Iv,pow:Eo}=Math;function Co([,i,e,t]){let n=e.clone().lerp(t,.5),r=e.clone().sub(t).normalize(),s=r.clone().cross(n.clone().sub(i)).normalize().applyAxisAngle(r,-.78);return new rt().makeBasis(r,s.clone().cross(r),s).setPosition(n)}var yr=["bob","wave","long","pony"];function Lv(i,e){let t=[],n=[],r=[],s=[],o=new Be(i.dye),{cut:a}=i,l=e?0:i.volume*.01,c=a==="crop",u=a==="fringe",f=a==="bob",p=a==="pony",m=a==="wave",g=yr.includes(a),y=772,d=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;function h(S,I,w,N,O=19){let U=new Jn(S.map(D=>new To(...D))),L=n.length/3,P=8,V,k=Array.from({length:P},()=>.76+.43*d());for(let D=0;D<=O;D++){let C=D/O,z=U.getPoint(C),Z=U.getTangent(C);if(!V){let q=new To(z.x,z.y-10,z.z+78).normalize();V=Z.clone().cross(q),V.lengthSq()<.01&&V.set(1,0,0)}V.addScaledVector(Z,-V.dot(Z)).normalize();let te=V.clone().cross(Z),de=Eo(Math.max(0,Ot(wi*Eo(C,1.36))),.32)*(.99-.19*C)+.008;for(let q=0;q<P;q++){let ae=q*2*wi/P,Me=z.clone().addScaledVector(V,de*I*Nt(ae)).addScaledVector(te,de*w*Ot(ae));t.push(Nt(ae)*.5+.5,C),n.push(Me.x*.001,Me.y*.001,Me.z*.001);let we=N*k[q]*(.55+.62*Ot(wi*C)+.38*Eo(Math.max(0,Nt(11*C+1)),6));if(r.push(o.r*we,o.g*we,o.b*we),D){let ge=L+D*P+q,Ne=L+D*P+(q+1)%P;s.push(ge-P,Ne-P,ge,Ne-P,Ne,ge)}}}}let _=e?113:116+l*(c?5:21),b=a==="part"?-.33:.015,v=c?85:89+l*4;function A(S){let I=Math.max(0,Nt(S));return 6+Eo(I,1.6)*(58-i.line)-(Nt(S)<0?77*-Nt(S):0)}let M=(S,I=0)=>[S.x*(v+I),5+S.y*(_-5+I),-78+S.z*(108+I)];for(let S=0;S<=24;S++)for(let I=0;I<=112;I++){let w=2*wi*I/112,N=S/24,O=Math.acos((A(w)-5)/(_-5))*N,U=M(new To(Ot(w)*Ot(O),Nt(O),Nt(w)*Ot(O)),N>.93?-2:0);n.push(...U.map(P=>P*.001)),r.push(o.r*.6,o.g*.6,o.b*.6),t.push(I/112,N);let L=n.length/3-1;I&&S&&s.push(L-114,L-113,L,L-114,L,L-1)}for(let S of[-1,1]){for(let I=0;I<69;I++){let w=(I+d()*.6)/69,N=S*wi*w,O=Math.max(0,Nt(N)),U=Math.acos((A(N)-5)/(_-5)),L=.91-1.92*w,P=new To(b,Nt(L),Ot(L)).normalize(),V=[];for(let k=0;k<=8;k++){let D=k/8,C=N+S*.12*Ot(D*wi),z=U-D**5*(.035+.054*d()),Z=new To(Ot(C)*Ot(z),Nt(z),Nt(C)*Ot(z)),te=P.clone().lerp(Z,D).normalize();if(a==="back"||c||p){let q=z*D;te.set(Ot(C)*Ot(q),Nt(q),Nt(C)*Ot(q))}let de=Ot(D*wi)*(c?1.7:5+l*7)-1-6*D**9;V.push(M(te,de))}h(V,c?5:8,c?1.4:2.6,.75+.54*d(),16)}if(!e&&!c&&!p&&a!=="back")for(let I=0;I<24;I++){let w=(I+d())/24,N=b*80,O;if(u){let U=S*(w*73);O=[[U*.36,_-5,-60],[U*.6,_-14,-10],[U*.81,81,22-34*w*w],[U,44,36-41*w*w],[U+S*9,21-i.line+d()*17,30-34*w*w]]}else{let U=(g?64:55)+w*23-i.line;O=[[N,_-5,-49-w*28],[N+S*10,_-17,-14-w*18],[N+S*25,U+13,24-w*22],[S*(57+w*22),U-15,16-w*36],[S*(82+w*10),26-45*w,-6-w*39],[S*(87+w*7),g?-43-62*w:3,-21-w*55]]}h(O,I%5===0?2:7,2.7,.78+d()*.64,19)}if(g&&i.bangs>0&&!e)for(let I=0;I<22;I++){let w=(I+d())/22,N=S*68*w,O=52-i.bangs*.31+d()*9-i.line*.5,U=[[b*80,_-6,-39],[N*.53,_-20,-2],[N*.85,84,21-26*w*w],[N,56,34-34*w*w],[N+S*10,O-9*w,30-33*w*w]];h(U,1+i.bangs*.044,1.6,.78+d()*.54,15)}if(g&&!p){let I=n.length/3,w=50;for(let N=0;N<=24;N++)for(let O=0;O<=w;O++){let U=N/24,L=O/w,P=.99+L*(wi-.99),V=(f?126:m?258:300)+(i.hairLength-50)*(f?.55:1.3),k=39-U*(V+39+11*Nt(P*21)),D=Math.max(0,-k-100)*.21,C=S*(82+D+3*Nt(46*P)+Ot(U*10+L*5)*(m?6:1.5))*Ot(P),z=-77+Nt(P)*100+U*(Nt(P)>.08?40:-23);n.push(C*.001,k*.001,z*.001),t.push(4*L,U);let Z=.61+.12*Nt(P*48);r.push(o.r*Z,o.g*Z,o.b*Z);let te=I+N*(w+1)+O;N&&O&&s.push(te-w-2,te-1,te,te-w-2,te,te-w-1)}for(let N=0;N<39;N++){let O=N/38,U=O*1.66,L=Nt(U),P=(f?138:m?273:306)+(i.hairLength-50)*(f?.59:1.35)+d()*30,V=S*(83+d()*19+l*8),k=22-206*O,D=m?6+d()*9:2,C=[[S*68,66,k*.65-20],[V*.91,12,k*.84-10],[V,-65,k],[V+S*D,-P*.5,k+9],[V-S*D,-P*.71,k+23],[V+S*D*.66,-P*.88,k+L*48],[V*(.87+d()*.15),-P+d()*8,k+L*61]];f&&(C.splice(3,3,[V,-P*.73,k+4]),C.at(-1)[0]*=.88),O>.61&&C.forEach((z,Z)=>{Z>1&&(z[0]*=(1-O)/.39,z[2]=-162-(O-.61)*79)}),N<11&&C.forEach((z,Z)=>{Z>2&&(z[2]+=(f?30:87)*Math.sin(1.93*(Z-2)/(C.length-3))+D*Math.cos(Z*2+N*.25),z[0]-=S*(1-N/11)*(f?13:29)*Ot((Z-2)*.53))}),m&&!f&&C.forEach((z,Z)=>{Z>2&&(z[0]+=S*8*Ot(N*.61+Z*1.51),z[2]+=5*Nt(N*.51+Z))}),h(C,7+d()*5,3+d()*3,.59+d()*.75,24)}for(let N=0;N<20;N++){let O=N/20,U=24-O*32,L=(f?127:m?269:288)+(i.hairLength-50)*(f?.56:1.3)-d()*44;h([[S*62,74,-16],[S*(66+O*16),34,U-10],[S*(68+O*28),-44,U],[S*(65+O*43),-L*.56,U+42],[S*(57+O*35),-L*.79,U+88],[S*(52+O*52),-L,U+99]],1+d()*2.8,1.3,.92+d()*.58,18)}for(let N=0;N<8;N++){let O=66+d()*15;h([[b*80,_-7,-38],[S*52,91,15],[S*O,43,15],[S*(O+12),-17,9],[S*(O+5),-80-d()*50,20]],2+d()*3,2,.95+d()*.55)}}}if(p)for(let S=0;S<47;S++){let I=2*wi*S/47,w=12+d()*25,N=Nt(I)*w,O=Ot(I)*w;h([[0,63,-140],[N*.58,83+O*.42,-180],[N,65,-223+O],[N*1.24,0,-233+O],[N*1.12,-86,-214+O],[N*.65,-172-d()*61-(i.hairLength-50)*2,-197+O]],10,7,.72+d()*.55,24)}let x=new yt;return x.setIndex(s),x.setAttribute("uv",new nt(t,2)),x.setAttribute("position",new nt(n,3)),x.setAttribute("color",new nt(r,3)),x.computeVertexNormals(),x}function Dv(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createImageData(i.width,i.height);for(let n=0;n<256;n++)for(let r=0;r<128;r++){let s=r+2*Ot(.03*n+.07*r),o=217+33*Nt(s*1.97)+21*Ot(s*4.71)+11*Nt(s*.39)-28*Eo(Iv(2*n/255-1),4);t.data.set([o,o,o,255],4*(n*128+r))}return e.putImageData(t,0,0),new zn(i)}function Fl(){let i=new Rt(new yt,new lr({map:Dv(),vertexColors:!0,side:vt,roughness:.91,specularIntensity:.22}));i.name="Hair",i.visible=!1;let e;function t(n,r,s=!1){if(i.visible=!!n&&n.cut!=="none",!i.visible)return;let o={hairLength:50,bangs:35,...n},a=[n.cut,n.volume,n.line,n.dye,o.hairLength,o.bangs,s].join("/");a!==e&&(i.geometry.dispose(),i.geometry=Lv(o,s),e=a),r.decompose(i.position,i.quaternion,i.scale)}return{mesh:i,apply:t}}function qi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}async function Cp(i){if(!/^image\/(jpeg|png|webp|avif|bmp)$/.test(i.type)||i.size>25*1024*1024)throw Error("\u8BF7\u9009\u62E9 25 MB \u5185\u7684 JPG\u3001PNG\u3001WebP\u3001AVIF \u6216 BMP \u56FE\u7247");let e=await createImageBitmap(i),t=Math.min(1,1024/Math.max(e.width,e.height)),n=qi(Math.max(1,Math.round(e.width*t)),Math.max(1,Math.round(e.height*t)));return n.getContext("2d").drawImage(e,0,0,n.width,n.height),e.close(),n}function Du(i,e,t=!1){let n=i.width,r=i.height,s=n*r,o=i.getContext("2d").getImageData(0,0,n,r).data,a=new Uint8Array(s).fill(255);if(!e)return a;let l=[];for(let h=0;h<n;h++)l.push(h,s-1-h);for(let h=0;h<r;h++)l.push(n*h,n*(h+1)-1);if(!t&&l.some(h=>o[4*h+3]<180))return a;let c=new Map;for(let h of l){let _=4*h,b=(o[_]>>5)*64+(o[_+1]>>5)*8+(o[_+2]>>5),v=c.get(b)||[0,0,0,0];v[0]++;for(let A=0;A<3;A++)v[A+1]+=o[_+A];c.set(b,v)}let u=[...c.values()].sort((h,_)=>_[0]-h[0]),f=u.filter(h=>h[0]>=u[0][0]*.28).slice(0,4).map(h=>h.slice(1).map(_=>_/h[0])),p=new Uint32Array(s),m=new Uint8Array(s),g=0,y=0;function d(h){if(m[h])return;m[h]=1;let _=h*4,b=1/0;for(let v of f)b=Math.min(b,Math.max(Math.abs(o[_]-v[0]),Math.abs(o[_+1]-v[1]),Math.abs(o[_+2]-v[2])));o[_+3]<10&&(b=0),b<=e?(a[h]=0,p[y++]=h):b<e+10&&(a[h]=Math.round(25.5*(b-e)))}for(l.forEach(d);g<y;){let h=p[g++];h>=n&&d(h-n),h+n<s&&d(h+n),h%n&&d(h-1),h%n!==n-1&&d(h+1)}return y>s*.992&&a.fill(255),a}function Ol(i,e){let{src:t,mask:n}=i,r=t.width,s=t.height;(e.width!==r||e.height!==s)&&(e.width=r,e.height=s);let o=e.getContext("2d"),a=t.getContext("2d").getImageData(0,0,r,s);for(let l=0;l<n.length;l++)a.data[l*4+3]*=n[l]/255;o.putImageData(a,0,0)}function Nu(i){let{src:e}=i,t=e.width,n=e.height,r=qi(t,n);Ol(i,r);let s=r.getContext("2d").getImageData(0,0,t,n).data,o=t,a=-1,l=n,c=-1;for(let f=0;f<t*n;f++)if(s[f*4+3]>90){let p=f%t,m=Math.floor(f/t);o=Math.min(o,p),a=Math.max(a,p),l=Math.min(l,m),c=Math.max(c,m)}if(a<o)return null;let u=qi(a-o+1,c-l+1);return u.getContext("2d").drawImage(r,-o,-l),u}function Rp(i,e,t){let n=null,r=()=>document.getElementById("maskMode").value;function s(o){let a=e();if(!a||!n)return;let l=i.width,c=i.height,u=i.getBoundingClientRect(),f=(o.clientX-u.left)*l/u.width,p=(o.clientY-u.top)*c/u.height,m=+document.getElementById("brushSize").value*l/u.width,g=Math.max(1,Math.ceil(Math.hypot(n.x-f,n.y-p)/m*2));for(let y=1;y<=g;y++){let d=n.x+(f-n.x)*y/g,h=n.y+(p-n.y)*y/g;for(let _=Math.max(0,Math.floor(h-m));_<=Math.min(c-1,h+m);_++){let b=Math.sqrt(Math.max(0,m**2-(h-_)**2));a.mask.fill(r()==="erase"?0:255,_*l+Math.max(0,Math.floor(d-b)),_*l+Math.min(l,Math.ceil(d+b)))}}n={x:f,y:p},Ol(a,i)}i.onpointerdown=o=>{let a=e();if(!a)return;o.preventDefault(),i.setPointerCapture(o.pointerId),a.prev=a.mask.slice();let l=i.getBoundingClientRect();n={x:(o.clientX-l.left)*i.width/l.width,y:(o.clientY-l.top)*i.height/l.height},s(o)},i.onpointermove=s,i.onlostpointercapture=()=>{n&&(n=null,t())}}var Bl={keep:"AAAAAIACAAAAAAAAAAAAAAAAAAAAAAAAAAAAYPr/rxoAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////////////H//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8D///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8pAAD49////////////////////////////////////////////////5////j/////////////////////////////////////////////B/Dz////////////////////////fwQA//8DAP7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////////////////////////////////////////////////////////wAAAACAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAGD6/68aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////x///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////A////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////KQAA+Pf///////////////////////////////////////////////+f///4/////////////////////////////////////////////wfw8////////////////////////38EAP//AwD+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////////////////////////////////8/AOT/AP8fgP/////A/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////x8=",ring:[2623,2314,2313,2311,752,750,751,748,1927,1925,1926,4148,4117,4140,4141,4306,4302,4300,4301,4296,4337,4335,4334,3501,3499,3495,3496,3530,12373,9658,9624,9623,9627,9629,10462,10463,10465,10424,10429,10428,10430,10434,10269,10268,10245,10276,8054,8053,8055,6876,6879,6878,6880,8439,8441,8442,8751,8668,8667,6379,6380,6377,6375,6373,6370,6368,6364,6367,6362,6360,6358,6356,6357,6355,6353,6349,6350,6169,6167,6885,8321,8320,8322,9492,9494,7994,7993,10277,12415,4149,1865,1866,3366,3364,2194,2192,2193,757,39,41,222,221,225,227,229,228,230,232,234,239,236,240,242,245,247,249,252,251,2539,2540],blend:[[39,255],[41,255],[221,255],[222,255],[225,255],[227,255],[228,255],[229,255],[230,255],[231,229],[232,255],[233,227],[234,255],[235,226],[236,255],[237,228],[238,227],[239,255],[240,255],[241,230],[242,255],[243,233],[245,255],[247,255],[249,255],[251,255],[252,255],[718,4],[720,10],[721,22],[723,46],[724,57],[725,39],[726,28],[727,35],[728,16],[729,66],[730,76],[731,56],[732,88],[733,96],[734,79],[735,114],[736,122],[737,107],[738,141],[739,148],[740,134],[741,167],[742,174],[743,160],[744,193],[745,200],[746,186],[747,219],[748,255],[749,212],[750,255],[751,255],[752,255],[756,228],[757,255],[758,224],[759,202],[760,205],[761,199],[762,176],[763,178],[764,174],[765,151],[766,153],[767,149],[768,126],[769,127],[770,124],[771,102],[772,103],[773,100],[774,78],[775,79],[776,76],[777,54],[778,55],[779,53],[780,31],[781,32],[782,29],[783,7],[784,9],[785,6],[1847,12],[1848,12],[1849,35],[1850,35],[1851,59],[1852,58],[1853,83],[1854,82],[1855,108],[1856,107],[1857,134],[1858,133],[1859,161],[1860,160],[1861,188],[1862,188],[1863,215],[1864,215],[1865,255],[1866,255],[1887,1],[1892,7],[1893,13],[1895,23],[1896,29],[1897,14],[1898,40],[1899,47],[1900,32],[1901,78],[1902,89],[1903,66],[1904,60],[1905,67],[1906,51],[1907,96],[1908,106],[1909,86],[1910,116],[1911,125],[1912,106],[1913,139],[1914,147],[1915,130],[1916,163],[1917,171],[1918,156],[1919,189],[1920,196],[1921,181],[1922,214],[1923,221],[1924,207],[1925,255],[1926,255],[1927,255],[2165,10],[2166,9],[2167,11],[2168,33],[2169,32],[2170,34],[2171,56],[2172,56],[2173,57],[2174,80],[2175,79],[2176,81],[2177,105],[2178,104],[2179,105],[2180,130],[2181,129],[2182,131],[2183,156],[2184,154],[2185,157],[2186,183],[2187,181],[2188,184],[2189,210],[2190,207],[2191,212],[2192,255],[2193,255],[2194,255],[2293,24],[2294,4],[2295,13],[2297,46],[2298,36],[2299,71],[2300,63],[2301,100],[2302,93],[2303,127],[2304,120],[2305,153],[2306,146],[2307,179],[2308,173],[2309,205],[2310,198],[2311,255],[2312,223],[2313,255],[2314,255],[2515,16],[2516,18],[2517,17],[2518,47],[2519,50],[2520,45],[2521,75],[2522,80],[2523,72],[2524,102],[2525,107],[2526,99],[2527,129],[2528,134],[2529,125],[2530,155],[2531,160],[2532,151],[2533,180],[2534,186],[2535,176],[2536,205],[2537,211],[2538,201],[2539,255],[2540,255],[2541,226],[2615,26],[2616,56],[2617,86],[2618,113],[2619,140],[2620,166],[2621,192],[2622,217],[2623,255],[2652,114],[2653,138],[2654,139],[2655,115],[2656,90],[2657,89],[2658,186],[2659,187],[2660,164],[2661,163],[2662,210],[2663,208],[2678,66],[2679,65],[2680,41],[2681,41],[2682,17],[2683,17],[2870,17],[2871,17],[2872,42],[2873,42],[2874,67],[2875,67],[2876,92],[2877,93],[2878,116],[2879,118],[2880,141],[2881,143],[2882,165],[2883,167],[2884,189],[2885,191],[2886,212],[2887,215],[3066,17],[3067,17],[3068,43],[3069,44],[3070,69],[3071,70],[3072,94],[3073,96],[3074,120],[3075,122],[3076,145],[3077,148],[3078,170],[3079,173],[3080,194],[3081,197],[3082,218],[3083,222],[3182,218],[3183,214],[3184,191],[3185,193],[3186,221],[3187,196],[3188,212],[3189,209],[3190,187],[3191,189],[3192,169],[3193,167],[3194,143],[3195,145],[3196,172],[3197,147],[3198,165],[3199,164],[3200,140],[3201,142],[3202,121],[3203,120],[3204,96],[3205,97],[3206,123],[3207,99],[3208,118],[3209,116],[3210,92],[3211,94],[3212,73],[3213,72],[3214,48],[3215,50],[3216,75],[3217,51],[3218,70],[3219,68],[3220,44],[3221,46],[3222,24],[3223,1],[3224,3],[3225,26],[3226,5],[3227,28],[3228,21],[3231,22],[3364,255],[3365,213],[3366,255],[3367,214],[3368,186],[3369,159],[3370,187],[3371,160],[3372,132],[3373,106],[3374,133],[3375,107],[3376,58],[3377,81],[3378,58],[3379,82],[3380,11],[3381,34],[3382,12],[3383,35],[3414,43],[3415,19],[3416,42],[3417,18],[3420,91],[3421,66],[3422,89],[3423,65],[3454,207],[3455,206],[3456,185],[3457,185],[3458,163],[3459,162],[3460,139],[3461,138],[3462,115],[3463,114],[3471,22],[3472,20],[3473,0],[3474,24],[3476,5],[3477,28],[3479,49],[3480,78],[3481,77],[3482,48],[3483,51],[3484,79],[3485,53],[3486,80],[3487,108],[3488,108],[3489,139],[3490,139],[3491,109],[3492,140],[3493,110],[3494,142],[3495,255],[3496,255],[3499,255],[3501,255],[3523,47],[3524,77],[3526,19],[3528,108],[3529,139],[3530,255],[3532,127],[3533,124],[3534,144],[3535,154],[3536,129],[3537,160],[3538,100],[3539,98],[3540,101],[3541,164],[3542,187],[3543,195],[3544,173],[3545,203],[3546,183],[3547,116],[3548,135],[3549,94],[3550,179],[3551,156],[3552,41],[3553,17],[3555,89],[3556,65],[3557,59],[3558,35],[3559,11],[3560,108],[3561,83],[3590,15],[3591,10],[3592,36],[3593,32],[3855,3],[3856,8],[3858,13],[3860,2],[3861,16],[3863,7],[3864,1],[3866,7],[3867,20],[3868,21],[3870,6],[3871,20],[3899,5],[3901,18],[3958,34],[3959,37],[3960,52],[3961,55],[3962,38],[3963,57],[3964,38],[3965,57],[3971,30],[3972,49],[3973,45],[3974,26],[3975,33],[3976,53],[4110,21],[4111,41],[4115,228],[4116,203],[4117,255],[4118,211],[4140,255],[4141,255],[4142,206],[4143,184],[4144,162],[4145,138],[4148,255],[4149,255],[4150,215],[4151,189],[4152,161],[4153,218],[4154,226],[4155,113],[4156,134],[4158,113],[4159,138],[4160,89],[4161,185],[4162,162],[4163,207],[4171,65],[4172,40],[4173,17],[4231,5],[4232,19],[4250,36],[4251,55],[4271,75],[4272,71],[4273,77],[4274,78],[4276,71],[4277,96],[4278,93],[4279,67],[4280,74],[4281,99],[4282,77],[4283,101],[4284,125],[4285,122],[4286,128],[4287,158],[4288,155],[4289,161],[4290,129],[4291,161],[4292,193],[4293,190],[4294,196],[4295,228],[4296,255],[4297,220],[4298,192],[4299,212],[4300,255],[4301,255],[4302,255],[4306,255],[4320,56],[4321,83],[4322,59],[4323,86],[4324,89],[4325,63],[4326,112],[4327,115],[4328,144],[4329,147],[4330,119],[4331,151],[4332,177],[4333,181],[4334,255],[4335,255],[4336,185],[4337,255],[6167,255],[6169,255],[6349,255],[6350,255],[6353,255],[6355,255],[6356,255],[6357,255],[6358,255],[6359,228],[6360,255],[6361,226],[6362,255],[6363,226],[6364,255],[6365,228],[6366,226],[6367,255],[6368,255],[6369,230],[6370,255],[6371,233],[6373,255],[6375,255],[6377,255],[6379,255],[6380,255],[6846,4],[6848,10],[6849,23],[6851,46],[6852,57],[6853,40],[6854,28],[6855,35],[6856,16],[6857,66],[6858,76],[6859,56],[6860,88],[6861,96],[6862,79],[6863,114],[6864,122],[6865,107],[6866,141],[6867,148],[6868,134],[6869,167],[6870,174],[6871,160],[6872,193],[6873,200],[6874,186],[6875,218],[6876,255],[6877,211],[6878,255],[6879,255],[6880,255],[6884,227],[6885,255],[6886,224],[6887,202],[6888,204],[6889,199],[6890,176],[6891,178],[6892,174],[6893,151],[6894,152],[6895,149],[6896,126],[6897,127],[6898,124],[6899,101],[6900,102],[6901,100],[6902,77],[6903,78],[6904,76],[6905,54],[6906,55],[6907,53],[6908,30],[6909,31],[6910,29],[6911,7],[6912,8],[6913,6],[7975,12],[7976,12],[7977,35],[7978,35],[7979,59],[7980,58],[7981,83],[7982,82],[7983,108],[7984,107],[7985,134],[7986,133],[7987,161],[7988,160],[7989,188],[7990,188],[7991,215],[7992,215],[7993,255],[7994,255],[8015,1],[8020,7],[8021,13],[8023,23],[8024,29],[8025,14],[8026,40],[8027,47],[8028,32],[8029,78],[8030,89],[8031,66],[8032,60],[8033,67],[8034,51],[8035,96],[8036,106],[8037,86],[8038,116],[8039,125],[8040,106],[8041,139],[8042,147],[8043,130],[8044,163],[8045,171],[8046,155],[8047,188],[8048,196],[8049,181],[8050,214],[8051,221],[8052,207],[8053,255],[8054,255],[8055,255],[8293,10],[8294,9],[8295,11],[8296,33],[8297,32],[8298,34],[8299,56],[8300,56],[8301,57],[8302,80],[8303,79],[8304,81],[8305,105],[8306,104],[8307,105],[8308,130],[8309,128],[8310,131],[8311,156],[8312,154],[8313,157],[8314,182],[8315,180],[8316,184],[8317,209],[8318,207],[8319,212],[8320,255],[8321,255],[8322,255],[8421,24],[8422,4],[8423,13],[8425,46],[8426,36],[8427,71],[8428,63],[8429,100],[8430,92],[8431,127],[8432,119],[8433,153],[8434,146],[8435,179],[8436,172],[8437,205],[8438,198],[8439,255],[8440,223],[8441,255],[8442,255],[8643,16],[8644,18],[8645,17],[8646,47],[8647,50],[8648,45],[8649,75],[8650,79],[8651,72],[8652,102],[8653,107],[8654,99],[8655,128],[8656,133],[8657,125],[8658,155],[8659,160],[8660,151],[8661,180],[8662,185],[8663,176],[8664,205],[8665,211],[8666,201],[8667,255],[8668,255],[8669,226],[8743,26],[8744,56],[8745,85],[8746,113],[8747,139],[8748,166],[8749,191],[8750,217],[8751,255],[8780,114],[8781,138],[8782,139],[8783,115],[8784,90],[8785,89],[8786,186],[8787,187],[8788,163],[8789,162],[8790,209],[8791,207],[8806,66],[8807,65],[8808,41],[8809,40],[8810,17],[8811,17],[8998,17],[8999,17],[9e3,42],[9001,42],[9002,66],[9003,67],[9004,91],[9005,93],[9006,116],[9007,118],[9008,141],[9009,143],[9010,165],[9011,167],[9012,189],[9013,191],[9014,212],[9015,214],[9194,17],[9195,17],[9196,42],[9197,43],[9198,68],[9199,70],[9200,94],[9201,96],[9202,120],[9203,122],[9204,145],[9205,148],[9206,170],[9207,173],[9208,194],[9209,197],[9210,218],[9211,221],[9310,217],[9311,214],[9312,191],[9313,193],[9314,221],[9315,196],[9316,211],[9317,209],[9318,186],[9319,188],[9320,169],[9321,167],[9322,143],[9323,145],[9324,171],[9325,147],[9326,165],[9327,164],[9328,140],[9329,142],[9330,121],[9331,119],[9332,95],[9333,97],[9334,123],[9335,99],[9336,118],[9337,116],[9338,92],[9339,94],[9340,73],[9341,71],[9342,48],[9343,49],[9344,75],[9345,51],[9346,70],[9347,68],[9348,44],[9349,46],[9350,24],[9351,1],[9352,3],[9353,26],[9354,4],[9355,28],[9356,21],[9359,22],[9492,255],[9493,213],[9494,255],[9495,214],[9496,186],[9497,158],[9498,187],[9499,159],[9500,132],[9501,106],[9502,133],[9503,107],[9504,57],[9505,81],[9506,58],[9507,82],[9508,11],[9509,34],[9510,12],[9511,35],[9542,42],[9543,19],[9544,41],[9545,18],[9548,90],[9549,66],[9550,89],[9551,65],[9582,207],[9583,206],[9584,185],[9585,184],[9586,162],[9587,162],[9588,139],[9589,138],[9590,115],[9591,114],[9599,22],[9600,20],[9602,24],[9604,5],[9605,28],[9607,49],[9608,78],[9609,77],[9610,48],[9611,50],[9612,79],[9613,53],[9614,80],[9615,108],[9616,108],[9617,139],[9618,139],[9619,109],[9620,140],[9621,110],[9622,142],[9623,255],[9624,255],[9627,255],[9629,255],[9651,47],[9652,77],[9654,19],[9656,108],[9657,138],[9658,255],[9660,127],[9661,124],[9662,144],[9663,154],[9664,129],[9665,160],[9666,100],[9667,98],[9668,101],[9669,164],[9670,186],[9671,195],[9672,173],[9673,203],[9674,183],[9675,116],[9676,135],[9677,94],[9678,179],[9679,156],[9680,40],[9681,17],[9683,89],[9684,65],[9685,59],[9686,35],[9687,11],[9688,108],[9689,83],[9718,15],[9719,10],[9720,36],[9721,32],[9983,3],[9984,8],[9986,12],[9988,2],[9989,16],[9991,7],[9992,1],[9994,7],[9995,20],[9996,21],[9998,6],[9999,20],[10027,5],[10029,18],[10086,34],[10087,37],[10088,52],[10089,55],[10090,38],[10091,57],[10092,38],[10093,57],[10099,30],[10100,49],[10101,45],[10102,25],[10103,33],[10104,53],[10238,21],[10239,41],[10243,228],[10244,203],[10245,255],[10246,210],[10268,255],[10269,255],[10270,206],[10271,184],[10272,161],[10273,137],[10276,255],[10277,255],[10278,215],[10279,189],[10280,161],[10281,218],[10282,226],[10283,113],[10284,134],[10286,113],[10287,138],[10288,89],[10289,185],[10290,162],[10291,206],[10299,64],[10300,40],[10301,17],[10359,5],[10360,19],[10378,36],[10379,55],[10399,75],[10400,71],[10401,77],[10402,78],[10404,71],[10405,96],[10406,93],[10407,67],[10408,74],[10409,99],[10410,77],[10411,101],[10412,125],[10413,122],[10414,128],[10415,158],[10416,155],[10417,160],[10418,129],[10419,161],[10420,193],[10421,189],[10422,196],[10423,228],[10424,255],[10425,220],[10426,192],[10427,212],[10428,255],[10429,255],[10430,255],[10434,255],[10448,56],[10449,83],[10450,59],[10451,85],[10452,89],[10453,63],[10454,112],[10455,115],[10456,144],[10457,147],[10458,118],[10459,151],[10460,177],[10461,181],[10462,255],[10463,255],[10464,185],[10465,255],[12340,19],[12341,77],[12343,47],[12370,139],[12373,255],[12374,108],[12415,255],[12416,215],[12417,189],[12418,161],[12419,83],[12420,35],[12421,59],[12422,108],[12423,134],[12424,11]]};var{smoothstep:Cn,clamp:Pp}=mt,Nv=atob(Bl.keep),Uu=i=>Nv.charCodeAt(i>>3)&1<<(i&7),Ip=new Uint8Array(17821);for(let[i,e]of Bl.blend)Ip[i]=e;function Lp({person:i,photo:e,still:t,origin:n,triangles:r,faceUV:s}){let o=new us(i,e,null,[0],!0);o.evaluate(fs(),0);let a=Co(o.centers).invert(),[l,c,u]=n,f=t.naturalWidth,p=t.naturalHeight,m=Math.hypot(f,p)*Math.sqrt(3)/2,g=qi(f,p),y=g.getContext("2d");y.drawImage(t,0,0);let d=y.getImageData(0,0,f,p).data;function h(Y,ie){let he=4*(Pp(Math.floor(Y*f),0,f-1)+f*Pp(Math.floor((1-ie)*p),0,p-1));return new Be().setRGB(d[he]/255,d[he+1]/255,d[he+2]/255,At)}let _=.039,b=.044,v=i==="mona",A=[],M=[],x=[],S=[],I=[],w=[],N=[],O=Bl.ring,U=O.length,L=new W;for(let Y=0;Y<17821;Y++){L.fromBufferAttribute(e.attributes.position,o.rev[Y]);let ie=s?.[2*Y]??.5+m*(l+L.x)/(u-L.z)/f,he=s?.[2*Y+1]??.5-m*(c-L.y)/(u-L.z)/p;L.applyMatrix4(a);let ce=Math.abs(L.x);ce>.024&&ce<.049&&L.y<-.025&&L.y>-.047&&L.z>-.005&&N.push(h(ie,he));let Ae=v?L.x<0?.058:.073:.069,ue=Cn(L.z,-.038,-.002)*Cn(L.y,-.103,-.077)*Cn(Ae-ce,0,v?.021:.018)*Cn(Math.min(ie,he,1-ie,1-he),0,.065);x.push(ue),M.push(ie,he);let Fe=Math.atan2(L.x,L.z+.072),We=Cn(Ip[Y]/255,0,1);L.x=mt.lerp(L.x,_*Math.sin(Fe),We),L.z=mt.lerp(L.z,-.072+b*Math.cos(Fe),We),L.y=mt.lerp(L.y,-.138,We*.44),A.push(...L.toArray())}let P=new Be;for(let Y of["r","g","b"]){let ie=N.map(he=>he[Y]).sort((he,ce)=>he-ce);P[Y]=ie[Math.floor(ie.length*.56)]??.47}v&&P.multiplyScalar(.78);let V=new zn(g);V.colorSpace=At;let k=new jt({map:V,roughness:.94,vertexColors:!0,side:vt}),D=new jt({roughness:.94,vertexColors:!0,side:vt}),C=new jt({color:13028822,roughness:.8,side:vt});for(let Y=0;Y<17821;Y++){let ie=x[Y],he=h(M[2*Y],M[2*Y+1]),ce=A[Y*3+1],Ae=.48+.52*Cn(ce,-.116,-.078);for(let ue of["r","g","b"])S.push(ie*.98+(1-ie)*Ae*P[ue]/Math.max(.025,he[ue]))}for(let Y=0;Y<r.length;Y+=3){let ie=r[Y],he=r[Y+1],ce=r[Y+2];Uu(ie)&&Uu(he)&&Uu(ce)&&(x[ie]+x[he]+x[ce]>.01?I:w).push(ie,he,ce)}let z=O.map((Y,ie)=>1.457-2*Math.PI*ie/U),Z=[[-.139,_,b],[-.148,_-.001,b-.002],[-.157,_,b-.002],[-.164,_+.004,b],[-.171,_+.014,b+.003],[-.18,.092,.063],[-.191,.133,.073],[-.201,.169,.079],[-.218,.196,.086],[-.252,.189,.089],[-.32,.146,.09],[-.39,.14,.088],[-.52,.117,.078],[-.62,.125,.08],[-.71,.146,.084]],te=[],de=O;for(let[Y,[ie,he,ce]]of Z.entries()){let Ae=[];for(let ue=0;ue<U;ue++){let Fe=Y?A.length/3:O[ue],We=z[ue],He=he*Math.sin(We),R=ce*Math.cos(We)-.072,le=Y>3&&Y<9?.006*Math.cos(29*He)*Math.max(0,Math.cos(We)):0;if(Ae.push(Fe),!Y){A.splice(Fe*3,3,He,ie,R);continue}A.push(He,ie-le+.016*Cn(Y,0,5),R),M.push(.5,.5),S.push(1,1,1),te.push([Fe,He,Cn(Y,3,8)])}if(Y)for(let ue=0;ue<U;ue++){let Fe=(ue+1)%U;w.push(de[ue],de[Fe],Ae[ue],Ae[ue],de[Fe],Ae[Fe])}de=Ae}let q=new yt,ae=new nt(A,3);q.setAttribute("position",ae),q.setIndex(I.concat(w)),q.computeVertexNormals();let Me=Array.from(q.attributes.normal.array),we=new Map,ge=new Set(I);for(let Y=0;Y<w.length;Y++){let ie=w[Y],he=ie;ge.has(ie)&&(we.has(ie)||(we.set(ie,A.length/3),A.push(...A.slice(ie*3,ie*3+3)),M.push(.5,.5),Me.push(...Me.slice(ie*3,ie*3+3)),S.push(1,1,1)),he=we.get(ie),w[Y]=he);let ce=A[he*3+1],Ae=A[he*3],ue=A[he*3+2],Fe=Math.exp(-(((ce+.122)/.048)**2)),We=Cn(Math.abs(Ae),.024,.1),He=(1-.52*Fe)*(1-.22*We)*(v?1-.48*Cn(Ae,-.04,.061):1);S[he*3]=P.r*He,S[he*3+1]=P.g*He,S[he*3+2]=P.b*He}for(let[Y,ie,he]of[["position",A,3],["normal",Me,3],["uv",M,2],["color",S,3]])q.setAttribute(Y,new nt(ie,he));q.setIndex(I.concat(w)),q.addGroup(0,I.length,0),q.addGroup(I.length,w.length,1);let Ne=new Float32Array(A.length/3*4);for(let Y of ge){let ie=A[Y*3],he=A[Y*3+1],ce=(1-.52*Math.exp(-(((he+.122)/.048)**2)))*(v?1-.48*Cn(ie,-.04,.061):1);Ne.set([P.r*ce,P.g*ce,P.b*ce,x[Y]],Y*4)}q.setAttribute("pigment",new Tt(Ne,4)),k.onBeforeCompile=Y=>{Y.vertexShader=`attribute vec4 pigment;varying vec4 vPigment;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPigment=pigment;`),Y.fragmentShader=`varying vec4 vPigment;
`+Y.fragmentShader.replace("#include <color_fragment>",`
   diffuseColor.rgb=mix(vPigment.rgb,diffuseColor.rgb*.98,vPigment.a);
  `)},D.onBeforeCompile=Y=>{Y.vertexShader=`varying vec3 vLocal;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),Y.fragmentShader=`varying vec3 vLocal;
`+Y.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 q=vLocal.xy;
   float cx=abs(q.x);
   float d=q.y+.186-.18*cx;
   float chest=smoothstep(.125,.179,-q.y);
   float dip=exp(-q.x*q.x*4225.-(q.y+.185)*(q.y+.185)*9025.);
   float light=1.+.14*exp(-d*d*4500.)-.12*exp(-(d+.014)*(d+.014)*6500.)-.22*dip;
   light*=1.-.22*smoothstep(.055,.098,cx);
   float grain=fract(sin(dot(floor(q*1700.),vec2(12.9898,78.233)))*43758.5453)-.5;
   diffuseColor.rgb*=mix(1.,light, chest)+grain*${v?".092":".024"};
  `)};let st=new Rt(q,[k,D]);st.name="Portrait",st.position.set(0,.734,.072);let Ce=q.attributes.position.array.slice(),je=new Qe().setFromMatrix4(a),Ke;function se(Y){let ie=q.attributes.position;Y&&!Ke&&(Ke=[12,16,17,18,19].map(Ae=>{let ue=fs();ue.bound=!0,ue.pose[Ae]=Ae===12?16:100;let Fe=o.evaluate(ue,0).slice(),We=e.attributes.position.array;for(let He=0;He<Fe.length;He+=3)L.set(Fe[He]-We[He],Fe[He+1]-We[He+1],Fe[He+2]-We[He+2]).applyMatrix3(je).toArray(Fe,He);return Fe}));let he=new yn(Y?.[5]||0,Y?.[6]||0,Y?.[7]||0,"YXZ"),ce=new Qe().setFromMatrix4(new rt().makeRotationFromEuler(he));for(let Ae=0;Ae<17821;Ae++){let ue=3*Ae;if(L.fromArray(Ce,ue),Y){let Fe=Cn(L.y,-.135,-.077);for(let le=0;le<5;le++){let ve=Ke[le],Ve=Y[le]*Fe;L.x+=ve[ue]*Ve,L.y+=ve[ue+1]*Ve,L.z+=ve[ue+2]*Ve}let We=L.x,He=L.y,R=L.z;L.applyMatrix3(ce),L.set(We+Fe*(L.x-We),He+Fe*(L.y-He),R+Fe*(L.z-R))}ie.setXYZ(Ae,L.x,L.y,L.z)}for(let[Ae,ue]of we)ie.setXYZ(ue,ie.getX(Ae),ie.getY(Ae),ie.getZ(Ae));return ie.needsUpdate=!0,q.computeVertexNormals(),q.boundingSphere=null,he}return{m:st,skin:P,model:C,drive:se,real:[k,D],resize(Y){let ie=q.attributes.position;for(let[he,ce,Ae]of te)ie.setX(he,ce*(1+Ae*(Y-1)));ie.needsUpdate=!0,q.boundingSphere=null},dispose(){q.dispose(),C.dispose(),k.dispose(),D.dispose(),V.dispose()}}}function Dp(i){let e=new eo().load("mona/dress.webp",i);e.colorSpace=At,e.anisotropy=4;let t=[],n=[],r=[];function s(l,c,u=64){let f=t.length/3;for(let p=0;p<=(l.length-1)*6;p++){let m=Math.min(l.length-2,Math.floor(p/6)),g=p/6-m,y=l[m].map((d,h)=>mt.lerp(d,l[m+1][h],g));for(let d=0;d<=u;d++){let h=2*Math.PI*d/u,[_,b,v,A,M]=c(y,Math.sin(h),Math.cos(h),h);t.push(_,b,v),n.push(A/1024,1-M/1536);let x=f+p*(u+1)+d;d<u&&p&&r.push(x-u-1,x,x+1,x+1,x-u,x-u-1)}}}s([[55,194,.584,.192,.108],[140,179,.511,.197,.113],[245,163,.435,.17,.121],[404,143,.3,.143,.103],[455,144,.26,.148,.105],[650,190,.109,.19,.129],[1e3,278,-.17,.254,.17],[1420,417,-.52,.35,.235],[1500,424,-.59,.364,.245]],([l,c,u,f,p],m,g,y)=>{let d=Math.max(0,1-Math.abs(m)*1.65)*Math.max(0,(245-l)/198)*(g>0?1:.28),h=Math.max(0,(l-455)/1045),_=h*(.012*Math.sin(y*18)+.005*Math.cos(y*29));return[m*(f+_),u-.134*d-.019*Math.abs(m)**3*(1-h)+.005*h*Math.cos(y*18),g*(p+_),512+m*c,l+166*d-108*h*Math.abs(m)**3]},96);for(let l of[-1,1])s([[68,.173,.563,.035,.061,244,13],[100,.187,.528,.072,.101,247,29],[181,.22,.45,.075,.093,254,45],[237,.24,.362,.081,.091,275,58]],([c,u,f,p,m,g,y],d,h)=>[l*u+d*p,f+.018*d*l,h*m,512+l*g+d*y,c-d*l*18],36);let o=new yt;o.setAttribute("position",new nt(t,3)),o.setAttribute("uv",new nt(n,2)),o.setIndex(r),o.computeVertexNormals();let a=new Rt(o,new jt({map:e,roughness:.65,side:vt}));return a.name="Jade",a}function Np(){let i=[],e=[],t=[],n=(a,l,c,u)=>{let f=i.length/3;for(let p=0;p<=l*(a.length-1);p++){let m=Math.min(a.length-2,Math.floor(p/l)),g=p/l-m,y=a[m].map((d,h)=>d+(a[m+1][h]-d)*g);for(let d=0;d<=c;d++){let h=d/c*2*Math.PI,[_,b,v,A,M]=u(...y,Math.sin(h),Math.cos(h),h,p);i.push(_,b,v),e.push(...new Be(A).multiplyScalar(M).toArray());let x=f+p*(c+1)+d;d<c&&p&&t.push(x-c-1,x,x+1,x+1,x-c,x-c-1)}}},r=(a,l)=>l===1||l===5?9595442:l===3&&Math.cos(a*88)>.27?11962950:3679766;n([[.584,.183,.112],[.565,.197,.116],[.522,.204,.123],[.458,.187,.129],[.356,.158,.114],[.278,.155,.109],[.216,.17,.118],[.09,.205,.142],[-.32,.276,.188],[-.73,.35,.248]],6,160,(a,l,c,u,f,p,m)=>{let g=.123*Math.pow(Math.max(0,1-(Math.abs(u)/.84)**2),1.65)*(f>0?1:.31),y=.53*Math.cos(p*40)+.21*Math.cos(p*61)+.26*Math.sin(p*18),d=m<6?9e-4:a<.27?.004+(.27-a)*.009:.004;return[(l+y*d)*u,a-g*Math.max(0,(a-.278)/.306)-.034*u*u*Math.max(0,(a-.44)/.144),f*(c+y*d),m<=5?r(p,m):m===27||m===31?8410667:3155997,.85+y*.38]});for(let a of[-1,1])n([[.562,.165,.022,.042],[.546,.183,.059,.078],[.516,.197,.079,.095],[.465,.214,.088,.099],[.362,.238,.07,.079],[.241,.252,.058,.068],[.21,.252,.061,.067],[.14,.258,.054,.063],[.018,.263,.042,.056],[-.006,.264,.044,.054]],5,88,(l,c,u,f,p,m,g,y)=>{let d=.5*Math.sin(g*15+l*8)+.35*Math.sin(g*9-l*9)+.15*Math.cos(l*166+g*3);return[a*c+(u+d*.004)*p,l-.011*a*p,m*(f+.005*d),y<15?3220762:y>39?r(g,y-40):y===16||y===19?9859132:6896676,.77+.33*d]});let s=new yt;s.setAttribute("position",new nt(i,3)),s.setAttribute("color",new nt(e,3)),s.setIndex(t),s.computeVertexNormals();let o=new Rt(s,new lr({vertexColors:!0,side:vt,roughness:.94,specularIntensity:.23}));return o.name="Velvet",o}var $e=i=>document.getElementById(i),kl={top:"\u4E0A\u8863",pants:"\u4E0B\u88C5",dress:"\u8FDE\u8863\u88D9",hat:"\u5E3D\u5B50",shoes:"\u978B\u5C65",glasses:"\u773C\u955C"},Ro=()=>({wide:100,tall:100,offsetX:0,offsetY:0,twist:0,pair:!1,flip:!1}),ds=i=>new jt({color:i,roughness:.78,side:vt});function Fu(i,e,t,n=0,r=0,s=0){let o=new Rt(e,t);return i.add(o),o.position.set(n,r,s),o}function Rn(i,e,t,n=1){let r=[],s=[],o=[];for(let[c,[u,f,p,m=0,g=0]]of t.entries())for(let y=0;y<=36;y++){let d=2*Math.PI*y/36;r.push(n*m+f*Math.sin(d),u,g+p*Math.cos(d)),s.push(y/36,c/(t.length-1));let h=r.length/3-1;c&&y&&o.push(h-36-2,h-1,h,h-36-2,h,h-36-1)}let l=new yt;return l.setIndex(o),l.setAttribute("position",new nt(r,3)),l.setAttribute("uv",new nt(s,2)),l.computeVertexNormals(),Fu(i,l,e)}function Uv(){let i=new qt,e={};for(let g of["top","pants","shoes","body","arms","hands","legs"])e[g]=new qt,i.add(e[g]),e[g].name=g;let{top:t,pants:n,shoes:r,body:s,arms:o,hands:a,legs:l}=e,c=ds(3758950),u=ds(2572105),f=ds(2699839),p=ds(12946800),m=ds(3681840);Rn(t,c,[[.591,.065,.061],[.569,.127,.075],[.536,.218,.094],[.462,.204,.116],[.32,.176,.102],[.15,.164,.094],[.021,.19,.113],[.005,.19,.111]]),Rn(t,u,[[.598,.064,.063],[.58,.096,.074],[.572,.118,.08]]),Rn(t,u,[[.033,.19,.114],[.005,.19,.114]]),Rn(n,f,[[.105,.154,.093],[.029,.18,.107],[-.062,.18,.105],[-.121,.157,.085]]);for(let g of[-1,1])Rn(l,p,[[.056,.058,.079,.056],[-.106,.064,.078,.078],[-.39,.048,.046,.105],[-.51,.051,.055,.108],[-.69,.032,.034,.115],[-.816,.031,.034,.118]],g),Rn(o,p,[[.538,.012,.012,.164],[.534,.041,.045,.173],[.518,.057,.067,.191],[.48,.064,.073,.206],[.36,.052,.059,.242],[.237,.041,.046,.251],[.169,.044,.05,.254],[.005,.027,.032,.263]],g),Rn(a,p,[[.018,.024,.032,.263],[-.041,.031,.043,.264],[-.067,.026,.045,.267],[-.114,.017,.031,.265],[-.129,.006,.012,.26]],g),Rn(t,c,[[.544,.043,.069,.17],[.51,.073,.094,.203],[.46,.074,.09,.219],[.334,.067,.076,.241]],g),Rn(t,u,[[.354,.069,.079,.239],[.327,.068,.078,.241]],g),Rn(n,f,[[.021,.091,.104,.088],[-.103,.094,.103,.09],[-.22,.082,.085,.1],[-.39,.064,.068,.108],[-.465,.067,.07,.109],[-.61,.054,.062,.115],[-.765,.052,.052,.119]],g),Rn(r,m,[[-.774,.041,.054,.119],[-.795,.053,.085,.119,.025],[-.813,.058,.135,.119,.056],[-.85,.058,.14,.119,.061]],g),Rn(r,u,[[-.833,.059,.141,.119,.061],[-.855,.059,.141,.119,.061],[-.86,0,0,.119,.061]],g);return{root:i,sections:e,skin:p,jersey:c}}function Fv(i,e){let t=Nu(e);if(!t)return null;let n=new zn(t);n.colorSpace=At;let r=new jt({map:n,alphaTest:.32,side:vt,roughness:.83}),s=new qt;s.name=i+"-fitted";let o=t.width/t.height,a=mt.clamp,[l,c,u,f,p]={top:[a(.59*o,.39,.72),.59,.59,.151,.091],dress:[a(1.16*o,.406,.78),1.16,.59,.147,.086],pants:[.409,.879,.106,.131,.066],shoes:[e.pair?.388:.165,.144,-.722,.218,.046],hat:[.246,a(.246/o,.098,.212),.794+a(.246/o,.098,.212),.164,.102],glasses:[.164,.164/o,.734+.082/o,.123,.034]}[i];if(i==="top"||i==="dress"){let L=t.getContext("2d").getImageData(0,0,t.width,t.height).data,P=[];for(let k=Math.floor(t.height*.36);k<Math.floor(t.height*.68);k+=3){let D=Math.floor(t.width/2),C=D;for(;D>0&&L[4*(k*t.width+D)+3]>90;)D--;for(;C<t.width&&L[4*(k*t.width+C)+3]>90;)C++;P.push((C-D)/t.width)}let V=P.sort((k,D)=>k-D)[Math.floor(P.length*.5)];V>.38&&(l=a((i==="dress"?.354:.386)/V,.39,.78))}let m=80,g=96,y=qi(m,g),d=y.getContext("2d");d.drawImage(t,0,0,m,g);let h=d.getImageData(0,0,m,g).data,_=(L,P)=>L>=0&&L<m&&P>=0&&P<g&&h[4*(P*m+L)+3]>120,b=new ar(l,c,m,g),v=b.attributes.position,A=[],M=[],x=[],S=[0,0,0],I=0,w=i==="shoes"?.06:i==="glasses"?.115:i==="hat"?-.01:0;for(let L=0;L<v.count;L++){let P=v.getX(L)*2/l,V=.5-v.getY(L)/c,k=i==="top"||i==="dress"?1-.07*Math.sin(Math.PI*V):1,D=.003*Math.cos(P*17+V)*Math.sin(V*Math.PI),C=v.getX(L)*k,z=v.getY(L),Z=i==="pants"?.047*Math.pow(Math.abs(P)*2-1,2):p*P*P,te=f-Z+D;v.setXYZ(L,C,z,te-f),x.push(C,z,te-f,C,z,w*2-te-f)}for(let L=0;L<g;L++)for(let P=0;P<m;P++){if(!_(P,L))continue;let V=L*(m+1)+P,k=V+m+1;for(let C=0;C<3;C++)S[C]+=h[4*(L*m+P)+C];I++,A.push(2*V+1,2*V+3,2*k+1,2*V+3,2*k+3,2*k+1);let D=(C,z)=>M.push(2*C,2*z,2*z+1,2*C,2*z+1,2*C+1);_(P,L-1)||D(V,V+1),_(P,L+1)||D(k+1,k),_(P-1,L)||D(k,V),_(P+1,L)||D(V+1,k+1)}let N=new yt;N.setAttribute("position",new nt(x,3)),N.setIndex([...A,...M]),N.computeVertexNormals();let O=ds(new Be().setRGB(...S.map(L=>L/Math.max(1,I)/255),At));b.computeVertexNormals();let U=i==="shoes"&&!e.pair;for(let L of U?[-1,1]:[1]){let P=Fu(s,b,r,U?L*.119:0,0,0);P.scale.x=L;let V=Fu(s,N,O,P.position.x,0,0);V.scale.x=L}return s.userData.anchor=[u,c,f],s}function Ov(i,e,t){let[n,r,s]=i.userData.anchor;i.scale.set((e.flip?-1:1)*e.wide/100*t,e.tall/100,1),i.position.set(e.offsetX*.001,n-r*i.scale.y*.5+e.offsetY*.001,s),i.rotation.z=e.twist*Math.PI/180}function Bv(i){if(i){i.removeFromParent();for(let e of i.children)e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose()}}var Up=new Promise(i=>{try{let e=indexedDB.open("GNMCloset",1);e.onupgradeneeded=()=>e.result.createObjectStore("items"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});function Fp({scene:i,portrait:e,redraw:t,notify:n}){let{root:r,sections:s,skin:o,jersey:a}=Uv(),l=Fl(),c,u=!0,f,p=Dp(t),m=Np();r.add(p,m);let g=!0;$e("classicDress").onclick=()=>{g=!0,u=!(u&&m.visible),O()};function y(D){$e("wearCut").value=D,$e("wearBangs").value=0,$e("wearLength").value=72,$e("wearDye").value="#372424",O()}$e("tryWave").onclick=()=>y("wave"),$e("tryLong").onclick=()=>y("long"),$e("tryDress").onclick=()=>{g=!1,u=!(u&&p.visible),O()};let d={},h={},_=$e("dressTools"),b=$e("maskPad");i.add(r),r.add(l.mesh),r.visible=!1;let v,A,M="top",x=!0,S=0;$e("wearCut").innerHTML=$e("cut").innerHTML;let I=()=>d[M];function w(D){try{d[D]?localStorage.setItem("wear-fit-"+D,JSON.stringify(Object.fromEntries(Object.keys(Ro()).map(C=>[C,d[D][C]])))):localStorage.removeItem("wear-fit-"+D)}catch{}}function N(D=M){let C=d[D];w(D);let z=C?{...C,src:void 0,prev:void 0,image:C.src.getContext("2d").getImageData(0,0,C.src.width,C.src.height)}:null;Up.then(Z=>{if(!Z){n("\u5F53\u524D\u6D4F\u89C8\u5668\u4EC5\u672C\u6B21\u4FDD\u7559\u8BD5\u8863\u56FE\u7247");return}let te=Z.transaction("items","readwrite");te.onabort=()=>n("\u8863\u6A71\u4FDD\u5B58\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u5F53\u524D\u9884\u89C8"),z?te.objectStore("items").put(z,D):te.objectStore("items").delete(D)}).catch(()=>n("\u65E0\u6CD5\u4FDD\u5B58\u5230\u672C\u673A"))}function O(){if(!v)return;let D=+$e("buildWidth").value/100;v.m.material=x?v.real:v.model,o.color.copy(x?v.skin:new Be(13028822)),v.resize(D),p.visible=u&&!g,m.visible=u&&g,m.scale.x=p.scale.x=D,$e("classicDress").setAttribute("aria-pressed",m.visible),$e("tryDress").setAttribute("aria-pressed",p.visible);for(let z of["top","pants","dress"])h[z]&&(h[z].visible=!u&&(z==="dress"||!h.dress));for(let[z,Z]of Object.entries(s))Z.scale.x=D;s.top.visible=!u&&!(h.top||h.dress),s.pants.visible=!u&&!(h.pants||h.dress),s.shoes.visible=!h.shoes,s.legs.visible=u||!!(h.pants||h.dress);for(let[z,Z]of Object.entries(h))Z&&Ov(Z,d[z],["hat","glasses"].includes(z)?1:D);let C={cut:$e("wearCut").value,volume:c?.volume??55,line:c?.line??0,dye:$e("wearDye").value,hairLength:+$e("wearLength").value,bangs:+$e("wearBangs").value};$e("wearLocks").hidden=!yr.includes(C.cut);for(let z of["wearLength","wearBangs"])$e(z).parentNode.querySelector("output").textContent=$e(z).value+"%";l.apply(C,new rt().makeTranslation(0,.734,.072),!!h.hat),t()}function U(D=M){Bv(h[D]),h[D]=d[D]?Fv(D,d[D]):null,h[D]?r.add(h[D]):d[D]&&n("\u6CA1\u6709\u53EF\u89C1\u533A\u57DF\uFF0C\u8BF7\u6062\u590D\u524D\u666F\u6216\u8C03\u4F4E\u53BB\u5E95\u5F3A\u5EA6"),O()}function L(){for(let C of _.querySelectorAll("[data-slot]"))C.classList.toggle("active",C.dataset.slot===M),C.classList.toggle("filled",!!d[C.dataset.slot]);let D=I();if($e("adjust").hidden=!D,$e("pick").textContent=(D?"\u66F4\u6362":"\u4E0A\u4F20")+kl[M]+"\u56FE\u7247",$e("pairLabel").hidden=M!=="shoes",$e("dressNote").hidden=!h.dress||!["top","pants"].includes(M),!!D){Ol(D,b),$e("undoMask").disabled=!D.prev;for(let C of["threshold",...Object.keys(Ro())]){let z=$e(C);z.type==="checkbox"?z.checked=D[C]:(z.value=D[C],z.parentNode.querySelector("output").textContent=z.value+z.dataset.unit)}}}function P(){U(),L(),N()}for(let[D,C]of Object.entries(kl)){let z=document.createElement("button");z.dataset.slot=D,z.textContent=C,z.onclick=()=>{M=D,L()},$e("slots").append(z)}for(let D of Object.keys(Ro())){let C=$e(D);C.oninput=()=>{let z=I();z&&(C.type==="checkbox"?z[D]=C.checked:(z[D]=+C.value,C.parentNode.querySelector("output").textContent=C.value+C.dataset.unit),w(M),D==="pair"?U():O())},C.onchange=()=>N()}$e("pick").onclick=()=>$e("garment").click();async function V(D){if(!D)return;let C=M,z=++S;try{let Z=await Cp(D);if(z!==S)return;let te=32,de=Du(Z,te);if(!Nu({src:Z,mask:de}))throw Error("\u56FE\u7247\u5B8C\u5168\u900F\u660E\uFF0C\u8BF7\u9009\u62E9\u5305\u542B\u5546\u54C1\u7684\u56FE\u7247");["top","dress","pants"].includes(C)&&(u=!1),d[C]={src:Z,mask:de,threshold:te,...Ro()},U(C),L(),N(C),n(kl[C]+"\u5DF2\u9002\u914D\uFF0C\u53EF\u62D6\u52A8\u6ED1\u5757\u5FAE\u8C03")}catch(Z){n(Z.message||"\u65E0\u6CD5\u6253\u5F00\u56FE\u7247")}}$e("garment").onchange=D=>{V(D.target.files[0]),D.target.value=""},_.ondragover=D=>D.preventDefault(),_.ondrop=D=>{D.preventDefault(),V(D.dataTransfer.files[0])},$e("threshold").oninput=D=>{D.target.parentNode.querySelector("output").textContent=D.target.value},$e("threshold").onchange=D=>{let C=I();C.prev=C.mask.slice(),C.threshold=+D.target.value,C.mask=Du(C.src,C.threshold,!0),P()},$e("undoMask").onclick=()=>{let D=I();D.prev&&([D.mask,D.prev]=[D.prev,D.mask],P())},$e("resetFit").onclick=()=>{Object.assign(I(),Ro()),P()},$e("removeItem").onclick=()=>{S++,delete d[M],P()},$e("clearCloset").onclick=()=>{S++;for(let D of Object.keys(d))delete d[D],U(D),N(D);L()},Rp(b,I,P),$e("faceType").onchange=()=>{x=$e("faceType").value==="real",O()},$e("wearLength").oninput=$e("wearBangs").oninput=O,$e("wearCut").onchange=O,$e("wearDye").oninput=O,$e("buildWidth").oninput=D=>{$e("widthText").textContent=D.target.value+"%",O()},$e("shirtColor").oninput=D=>{a.color.set(D.target.value),t()},Up.then(D=>{if(!D)return;let C=D.transaction("items").objectStore("items");for(let z of Object.keys(kl)){let Z=C.get(z);Z.onsuccess=()=>{if(!Z.result||d[z]||S)return;let{image:te,...de}=Z.result;try{Object.assign(de,JSON.parse(localStorage.getItem("wear-fit-"+z)))}catch{}["top","dress","pants"].includes(z)&&(u=!1),de.src=qi(te.width,te.height),de.src.getContext("2d").putImageData(te,0,0),d[z]=de,U(z),L()}}});function k(D){let C=e();if(C.person!==A&&(v&&(v.m.removeFromParent(),v.dispose()),A=C.person,g=A==="mona",document.body.classList.toggle("renaissance",A==="mona"),v=Lp(C),r.add(v.m)),c||(y("wave"),$e("wearDye").value="#261511",$e("wearLength").value=74),D&&f&&JSON.stringify(D)!==f)for(let[z,Z]of Object.entries({cut:"wearCut",hairLength:"wearLength",bangs:"wearBangs",dye:"wearDye"}))$e(Z).value=D[z];f=JSON.stringify(D),c=D,r.visible=!0,L(),O()}return{root:r,enter:k,drive(D){v&&(l.mesh.rotation.copy(v.drive(D)),t())}}}var kv=W,zl=mt.clamp,Hl=(i,e,t)=>mt.smoothstep(i,e,t);function Op(i,e){let t=i.pts,n=t.map((s,o)=>{let a=i.evaluate(e,o),l=A=>new kv().fromArray(a,i.rev[A]*3),[,c,u,f]=i.centers,p=u.clone().sub(f).normalize(),m=u.clone().lerp(f,.5).sub(c),g=p.clone().cross(m).normalize().applyAxisAngle(p,-.78),y=g.clone().cross(p),d=new Bt().setFromRotationMatrix(new rt().makeBasis(p,y,g)),h=A=>l(A(604)).distanceTo(l(A(4926)))*1e3,_=l(4573),b=l(10701),v=l(12282).distanceTo(l(12271))*1e3;return{time:s,q:d,left:h(A=>Ao[A]),right:h(A=>A),smile:Hl(_.distanceTo(b)*1e3,43,64),asym:zl(_.sub(b).dot(y)*100,-.5,.5),open:Math.sqrt(Hl(v,3.5,41))}}),r=n.map((s,o)=>{let a=n[o-1]||s,l=n[o+1]||s,c=(f,p)=>s[f]+p*(a[f]+l[f]-2*s[f]);return{q:s.q.clone().slerp(a.q.clone().slerp(l.q,.5),.38),smile:c("smile",.2),open:c("open",.11),asym:c("asym",.2),left:1-Hl(c("left",.075),4.25,6.6),right:1-Hl(c("right",.075),4.25,6.6)}});for(let s of[-1,1]){let o=0,a=0,l=0,c=0;for(let[u,f]of r.entries()){let p=r[u-1]||f,m=u?t[u]-t[u-1]:.04,g=p.q.clone().invert().multiply(f.q),y=zl(2*(s*g.z+.65*g.x-.55*s*g.y)/m,-4,4),d=.065*f.smile+.035*f.open-.115*y,h=Math.ceil(m*120),_=m/h;for(let b=0;b<h;b++)a+=_*(300*(d-o)-21*a),o+=a*_,c+=_*((145+s*10)*(o-l)-12*c),l+=c*_;f[s>0?"earR":"earL"]={root:zl(o,-.12,.32),flex:zl(3.4*(l-o),-1,1)}}}return r}var ku=W,It=Math.PI,{sin:ut,cos:rn,sqrt:Vl,abs:vr,exp:zv}=Math,Pn=mt.smoothstep,hs=mt.clamp,dn=(i,e=0,t=.46)=>new jt({color:i,metalness:e,roughness:t});function Bp(i,e,t=0,n=0,r=0){return i.add(e),e.position.set(t,n,r),e}var In=(i,...e)=>Bp(i,new qt,...e),ln=(i,e,t,...n)=>Bp(i,new Rt(e,t),...n),Hv=new Bi(1,28,18),Vv=new Bi(1,12,8);function _r(i,e,t,n,r,s,o,a){let l=ln(i,Math.max(s,o,a)<6?Vv:Hv,e,t,n,r);return l.scale.set(s,o,a),l}function Sr(i,e,t,...n){let r=new Jn(n.map(s=>new ku(...s)));return ln(i,new $r(r,Math.max(10,n.length+5),t,6,!1),e)}function Mr(i,e,t,n=0,r=0,s=0){return ln(i,new Ks(t.map(([o,a])=>new me(o,a)),48),e,n,r,s)}function si(i,e,t){let n=new yt,r=[],s=[],o=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){let c=l/i,u=a/e,f=a*(i+1)+l;r.push(...t(c,u)),s.push(c,u),l&&a&&o.push(f-i-2,f-i-1,f,f-i-2,f,f-1)}return n.setIndex(o),n.setAttribute("position",new nt(r,3)),n.setAttribute("uv",new nt(s,2)),n.computeVertexNormals(),n}function zu(i,e,t,n=.55){let r=document.createElement("canvas");r.width=i,r.height=e;let s=r.getContext("2d"),o=s.createImageData(i,e),a=1701,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296-.5;for(let u=0;u<e;u++)for(let f=0;f<i;f++){let p=t((f+.5)/i,1-(u+.5)/e,l());o.data.set([...p,255],(u*i+f)*4)}s.putImageData(o,0,0);let c=dn(16777215,0,n);return c.map=new zn(r),c.map.colorSpace=At,c}var Ou=(i,e)=>ut(.25*i+.17*e)+ut(.12*i-.31*e)+.56*ut(.54*i+.28*e)+.28*rn(i-e),Zi=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),kp=[255,233,216],zp=[162,78,47],_n=(i,e)=>zv(-i*i-e*e);function Bu(i){return 107*Vl(Math.max(0,1-(i/104)**2))*(1+.065*_n((i+38)/32,0)-.035*_n((i-31)/34,0))}function ps(i,e){let t=99*Vl(Math.max(0,1-(e/104)**2-(i/(Bu(e)||1))**2*(1-(e/104)**2))),n=vr(i);return t+Pn(t,0,32)*(17*_n((n-11)/26,(e+36)/21)+6*_n((n-56)/25,(e+33)/26)-6*_n((n-51)/23,e/23))}function Gv(i){let e=zu(768,384,(n,r,s)=>{let o=104*ut((r-.5)*It),a=Bu(o)*ut((n-.5)*2*It),l=vr(a),c=Ou(a,o),u=((l-66)/28)**2+((o+4)/39)**2,f=vr(n-.5)<.25?1-u:ut(.07*a)+ut(.1*o)-1.25-3*Pn(l,70,98),p=Math.max(f,1-((a-34)/25)**2-((o-100)/14)**2),m=Pn(p+.087*c+s*.12,-.07,.07),g=vr(n-.5)<.23?_n((l-65)/16,(o+33)/10):0,y=vr(n-.5)<.2?_n((l-13)/21,(o+46-4*(l/26)**2)/5):0,d=Zi(Zi(Zi(kp,zp,m),[255,111,96],.94*g),[206,93,68],.38*y),h=vr(n-.5)<.25?.32*_n((l-50)/26,o/28)+.26*_n(a/35,(o-62)/20)+.18*_n(a/16,(o+34)/7)+.2*_n((l-87)/23,(o-42)/21):0;return d.map(_=>_*(1-h)+Math.round(s*(2+10*m)))}),t=si(112,72,(n,r)=>{let s=104*ut((r-.5)*It),o=2*It*(n-.5),a=Bu(s)*ut(o);return[a,s,rn(o)>0?ps(a,s):98*rn(o)*ut(r*It)]});ln(i,t,e)}function Wv(i,e,t,n){let r=In(i,50,90,0),s=(l,c,u=0)=>{let f=.42+1.74*c,p=(23-20*c)*Vl(Math.min(1,Math.max(0,(1-c)*24)))+u;return[47*(rn(.42)-rn(f))+p*rn(f)*rn(l),54*(ut(f)-ut(.42))-p*ut(f)*rn(l),-19*c+p*ut(l)]},o=si(32,46,(l,c)=>s(-l*It*2,c));ln(r,o,e);for(let l of[.31,.55,.74,.89]){let c=Array.from({length:25},(u,f)=>s(f*It/12,l,.05));Sr(r,n,.47,...c)}let a=In(r);a.rotation.z=-.49,a.rotation.x=-.18,Mr(a,t,[[24,-7],[25,-6],[25,1],[24,3],[21,3]]),Mr(a,e,[[24,-8],[26,-7],[26,-5],[24,-4]])}function Xv(){let i=zu(256,384,(n,r,s)=>{let o=2*It*n,a=rn(o),l=r*206,c=Ou(a*27,l),u=ut(a*4+l*.06)+ut(l*.165-a*2)+.44*c+.24*Ou(a*50,l*2),f=Pn(u+s*.32,.67,.92),p=-.24+.4*ut(7*r+2),m=ut(o)>0?Pn(p-a,.045,.105)*Pn(ut(o),.06,.16):0,g=Zi(kp,zp,f*Pn(a-p,-.03,.12)),y=.25+.52*r+.13*ut(12*r)-.35*_n((a-p+.19)/.14,0),d=Zi([137,37,25],[255,154,123],y);return Zi(g,d,m).map(h=>h*(.78+.22*Pn(r,.02,.29))+Math.round(s*13))});i.side=vt;let e=(n,r,s)=>{let o=n*It*2,a=Math.pow(Math.max(0,ut(It*r)),.42),l=rn(o),c=(25+17*r)*a,u=ut(6*r+.6),f=ut(o)>0?6*_n((l+.24-.4*ut(7*r+2))/.135,0):0;return[47*ut(2.17*r)+5*ut(9*r)+c*l+34*r*r*s,-211*r+8*a*l+5*s*r*r,14+21*u+a*(14*ut(o)+20*l*l+18*l*u+f)+24*r*r*s]},t=si(44,54,(n,r)=>e(n,r,0));return t.morphAttributes.position=[-1,1].map(n=>si(44,54,(r,s)=>e(r,s,n)).attributes.position),{geo:t,fabric:i}}function qv(i){return zu(192,192,(e,t,n)=>{let r=2*e-1,s=2*t-1,o=Math.hypot(r,s),a=Math.atan2(s,r);if(Math.hypot(r+.23*i,s-.41)<.18||Math.hypot(r-.14*i,s-.28)<.054)return[255,255,254];let l=.14*ut(73*a+2*o)+.095*ut(121*a-4*o)+n*.13,c=hs((.48-.81*s+l)*Pn(o,.45,.76)*(1-Pn(o,.8,.95)),0,1),u=Zi([48,22,15],[255,162,52],c);return Zi([22,14,15],u,Pn(o,.48,.53))},.25)}function Zv(i,e,t,n,r,s){let o=In(i,53,-2,81);o.rotation.y=.35,o.scale.set(1,1,.61),_r(o,n,0,0,-4,25.2,25.4,22);let a=r(In(o),"Gaze"+s);_r(a,dn(16774639),0,0,0,24,24,24);let l=si(48,14,(u,f)=>{let p=-2*It*u,m=f*18.7;return[m*rn(p),m*ut(p),Vl(24.4**2-m*m)]});for(let u=0;u<l.attributes.position.count;u++){let f=l.attributes.position;l.attributes.uv.setXY(u,.5+f.getX(u)/37.4,.5+f.getY(u)/37.4)}l.computeVertexNormals(),ln(a,l,t);let c=[];for(let u of[1,-1]){let f=r(In(o),(u>0?"Upper":"Lower")+s);c.push(f);let p=(y,d,h)=>[h*ut(y),h*rn(y)*ut(d),h*rn(y)*rn(d)],m=si(36,12,(y,d)=>p((y-.5)*It,u*d*1.65,24.95)),g=dn(u>0?10178871:10900532);g.roughness=.76,g.side=vt,ln(f,m,g),Sr(f,n,u>0?1.25:.6,...Array.from({length:19},(y,d)=>p((d/18-.5)*It,0,25.1))),u>0&&Sr(f,n,.9,[20,0,15],[23,0,11],[26,1,6],[28,3,4])}return{globe:a,lids:c}}function Yv(i,e,t){let n=In(i,0,62,79);n.rotation.x=-.63;let r=new sr;r.moveTo(0,-23);for(let[a,l,c,u,f,p]of[[7,-10,15,-12,21,-6],[41,-10,39,20,16,15],[10,23,-10,23,-16,15],[-39,20,-41,-10,-21,-6],[-15,-12,-7,-10,0,-23]])r.bezierCurveTo(a,l,c,u,f,p);ln(n,new Qr(r,{steps:1,depth:3,bevelSize:1,bevelThickness:1,bevelSegments:2}),t);let s=new Jn(r.getPoints(10).map(a=>new ku(a.x,a.y,4)),!0);ln(n,new $r(s,96,1.2,8,!0),e);for(let a of[-1,1])Sr(n,e,1.15,[21*a,-6,4],[19*a,0,4],[23*a,3,4],[25*a,1,4],[24*a,0,4]);_r(n,e,0,4,6,8,8,6);let o=si(24,18,(a,l)=>{let c=2*a-1,u=ut(a*It)**.48;return[17*c,8*c*c+6*u*rn(2*It*l),10-6*u*ut(2*It*l)]});ln(n,o,e)}function jv(i,e,t){let n=In(i,0,-31,110),r=new sr;r.moveTo(0,-7),r.bezierCurveTo(3,-3,17,1,14,6),r.bezierCurveTo(12,10,6,5,0,5),r.bezierCurveTo(-6,5,-12,10,-14,6),r.bezierCurveTo(-17,1,-3,-3,0,-7),ln(n,new Qr(r,{depth:2,bevelSize:1.8,bevelThickness:2,bevelSegments:5}),e);for(let c of[-1,1])_r(n,dn(11358267),c*8,.4,3.7,4.3,1.3,1).rotation.z=c*.47;Sr(i,dn(9062713),.65,[0,-36,112],[0,-39,110],[0,-43,108]);function s(c,u,f,p){let m=2*c-1,g=m*(26+4*p),y=ut(It*c),d=-43-4*ut(It*vr(m))+(3+6*p)*m*m-(1.9+18*f)*y*u;return[g,d,ps(g,d)+1.85]}let o=si(32,8,(c,u)=>s(c,1-u,0,0));o.morphAttributes.position=[[1,0],[0,1]].map(([c,u])=>si(32,8,(f,p)=>s(f,1-p,c,u)).attributes.position);let a=[];for(let c=0;c<=8;c++)for(let u=0;u<=32;u++){let f=Pn(ut(It*u/32)-c*.18,.28,.66);a.push(.08+.61*f,.013+.13*f,.01+.14*f)}o.setAttribute("color",new nt(a,3));let l=dn(16777215,0,.75);return l.vertexColors=!0,t(ln(i,o,l),"Mouth","morphTargetInfluences")}function Hu(){let i=new qt;i.name="Lucky",i.scale.setScalar(.001);let e=[],t=[];function n(M,x,S="quaternion"){return M.name=x,e.push([M,S]),M}let r=n(In(i,0,8),"Face"),s=dn(16760165,.52,.31),o=dn(8736813,.49,.32),a=dn(12264735,.29,.29),l=dn(16749951,.03,.38),c=dn(3741969),u=new kn({color:16776434}),f=dn(16759964);f.emissive.set(16741201),f.emissiveIntensity=.85,Gv(r),Yv(r,s,a);let p=jv(r,l,n),m=dn(13741463,.12,.6);Mr(i,o,[[27,-119],[27,-93],[33,-90],[33,-80]]);for(let M=0;M<3;M++)Mr(i,M===1?c:s,[[26,0],[29,1],[29,3],[26,4]],0,-100-M*7);Mr(i,s,[[0,-154],[46,-154],[49,-152],[50,-149],[49,-146],[46,-145],[44,-122],[44,-117],[40,-114],[25,-114]]),Mr(i,a,[[48,-149],[50,-147],[50,-137],[48,-124],[45,-118],[41,-118]]);let g=Xv();for(let M of[-1,1]){let I=function(D,C,...z){let Z=new Jn(z.map(([te,de])=>new ku(te,de,0)));Sr(x,D,C,...Z.getPoints(22).map(({x:te,y:de})=>[te,de,ps(te,de)+.1]))},x=In(r);x.scale.x=M;let S=M>0?"R":"L";Wv(x,s,a,o),I(m,.33,[48,86],[39,69],[29,49],[23,24],[22,1],[24,-12],[20,-21]),I(m,.34,[94,-32],[83,-41],[59,-46],[45,-52],[38,-69],[22,-98]),I(s,.95,[91,-35],[84,-40],[72,-44]),I(u,.55,[88,-37.5],[83,-40.5],[75,-43.4]);let w=n(In(x,92,49,-4),"Ear"+S),N=n(ln(w,g.geo,M>0?g.fabric.clone():g.fabric),"Silk"+S,"morphTargetInfluences"),O=In(x,88,44,40);O.rotation.y=.63,_r(O,o,0,0,0,22,24,13);let U=Mr(O,s,[[0,7],[17,7],[17,14],[16,17],[14,18],[13,17],[0,17]]);U.rotation.x=It/2,ln(O,new Oi(9,9,2),a,0,0,17);let{globe:L,lids:P}=Zv(x,M,qv(M),c,n,S),V=n(In(x,52,33,ps(52,33)+3.6),"Brow"+S);V.rotation.y=.54;let k=si(20,10,(D,C)=>{let z=2.8*ut(It*D)**.55;return[(D-.5)*34,3*ut(It*D)-4*D+z*rn(C*2*It),-3*(2*D-1)**2-z*ut(C*2*It)]});ln(V,k,dn(6631453)),t.push({sign:M,ear:w,ribbon:N,globe:L,lids:P,brow:V});for(let D=0;D<3;D++){let C=60+D*5,z=-33+D*.4;_r(x,f,C,z,ps(C,z)+.5,1.5,3.9,1.6).rotation.z=.43}for(let[D,C]of[[0,0],[4,0],[-4,0],[2,4],[-2,4],[2,-4],[-2,-4]]){let z=57+D,Z=-60+C;_r(x,o,z,Z,ps(z,Z),1.3,1.3,1.3)}Sr(i,u,1.35,[M*18,-133,46.4],[M*25,-133,43],[M*32,-133,38])}let y,d,h;function _(){y=null}function b(M,x,S,I){(!y||d!==M||h!==x)&&(y=Op(M,x),d=M,h=x);let w=y[I];r.quaternion.copy(w.q),r.rotateZ(S.tilt*It/180);let N=hs(S.grin*.006+w.smile*.78,0,1);p.morphTargetInfluences[0]=w.open,p.morphTargetInfluences[1]=N;for(let{sign:O,ear:U,ribbon:L,globe:P,lids:V,brow:k}of t){let D=O>0?w.earR:w.earL,C=O>0?w.right:w.left,z=1-(1-S.blink*.01)*(1-C)*(1-.13*w.smile),Z=(S.swing??100)*.01,te=-O*.66*r.quaternion.z;V[0].rotation.x=-1.16+1.27*z,V[1].rotation.x=.83-.73*z-.13*N*(1-z),P.rotation.set(-.015+.04*w.open,-.165-.026*N-.17*O*w.q.y,0),k.rotation.set(0,.54,.13*N-.16*w.open+O*.12*w.asym),U.rotation.set(-.05+Z*D.root*.44,.05*D.flex*Z,hs(S.ear*It/180+(D.root+te)*Z,-.175,1.42)),L.morphTargetInfluences[0]=hs(-D.flex*Z,0,1),L.morphTargetInfluences[1]=hs(D.flex*Z,0,1)}}let v=e.map(([M,x])=>M[x].clone?.()??M[x].slice());function A(M,x,S,I,w){b(M,x,S,I);let N=M.pts[I+1];if(N===void 0||!(w>M.pts[I]))return;let O=hs((w-M.pts[I])/(N-M.pts[I]),0,1);e.forEach(([U,L],P)=>{L==="quaternion"?v[P].copy(U[L]):v[P].splice(0,2,...U[L])}),b(M,x,S,I+1),e.forEach(([U,L],P)=>{if(L==="quaternion")U[L].slerp(v[P],1-O);else for(let V=0;V<2;V++)U[L][V]=mt.lerp(v[P][V],U[L][V],O)})}return{root:i,update:b,sample:A,tracks:e,invalidate:_}}var be=i=>document.getElementById(i),Et=(i,e)=>be(i).hidden=!e,Ai=(i,e)=>i.classList.toggle("active",e),Vu=["pitch","yaw","roll","mix","blink","smile","brows","pucker"],Gu=["frequency","damping","kick","height","gravity","bounce"],Wu=new Promise(i=>{try{let e=indexedDB.open("GNMStudioEdits",1);e.onupgradeneeded=()=>e.result.createObjectStore("models"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function Kv(){let i=await Wu;return i?new Promise(e=>{let t=i.transaction("models").objectStore("models").getAll();t.onsuccess=()=>e(new Map(t.result.map(n=>[n.key,n.state]))),t.onerror=()=>e(new Map)}):new Map}async function Hp({scene:i,model:e,camera:t,canvas:n,play:r,seek:s,frame:o,time:a,redraw:l,resize:c,notify:u,solid:f,portrait:p,viewMaterial:m}){let g=await Kv(),y=new Map,d,h,_,b,v="view",A="raise",M=!1,x=1,S=!0,I=null,w,N,O=Fl();i.add(O.mesh);let U=()=>v==="wear",L=new ur(16774635,16767935,1.12);L.visible=!1,i.add(L);let P={tilt:10,ear:0,swing:100,blink:0,grin:40},V={tilt:"tilt",ear:"ear",swing:"swing",lambBlink:"blink",grin:"grin"};function k(B){h.sheep={...P,...h.sheep,...B}}let D=!1,C=null,z,Z,te=f.clone();te.color.set(16777215),te.vertexColors=!0;let de=()=>v==="sculpt"||v==="rig"&&M&&h.bound,q=new qt,ae=new jr(new yt,new rr({color:7726288,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}));ae.renderOrder=9,q.add(ae);let Me=Ep.map(()=>{let B=new Rt(new Bi(.004,12,8),new kn({depthTest:!1,depthWrite:!1,transparent:!0}));return B.renderOrder=10,q.add(B),B}),we=new so(.54,18,7265224,4284524);we.material.transparent=!0,we.material.opacity=.65,we.visible=q.visible=!1,i.add(we,q);let ge=new kn({vertexColors:!0,side:vt}),Ne=[2181518,5038546,16765784,16737601].map(B=>new Be(B)),st=Array.from({length:256},(B,H)=>{let Q=H/85,ne=Math.min(2,Math.floor(Q));return Ne[ne].clone().lerp(Ne[ne+1],Q-ne)});function Ce(){b.undo.push(structuredClone(h)),b.undo.length>18&&b.undo.shift(),b.redo=[]}async function je(){let B=_,H=h;g.set(B,H);let Q=await Wu,ne=K=>{_===B&&(be("saved").textContent=K)};if(!Q){ne("\u4EC5\u672C\u6B21\u4F1A\u8BDD");return}try{let K=Q.transaction("models","readwrite");K.objectStore("models").put({key:B,state:H},B),K.oncomplete=()=>ne("\u5DF2\u4FDD\u5B58\u5230\u672C\u673A"),K.onabort=()=>ne("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}catch{ne("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}}function Ke(B){let H=xr(h,B,d.pts);for(let[ne,K]of Vu.entries()){let $=be(K);if(ne<3){let[fe,_e]=x===4?[[-3,16],[-5,5],[-4,4]][ne]:x===2||x===3?[-30,30]:[[-45,45],[-65,65],[-45,45]][ne];$.min=fe,$.max=_e}$.value=H[ne>=3?12+ne:x*3+ne]??0,Y($)}let Q=h.keys.some(ne=>ne.frame===B);be("keyAdd").textContent=Q?"\u66F4\u65B0\u5173\u952E\u5E27":"\u6DFB\u52A0\u5173\u952E\u5E27",be("keyDel").disabled=be("keyMove").disabled=!Q,be("keyFrame").value=B+1,document.querySelectorAll("[data-frame]").forEach(ne=>ne.classList.toggle("selected",+ne.dataset.frame===B)),document.querySelectorAll("#keyList button").forEach(ne=>Ai(ne,+ne.dataset.frame===B))}function se(B=o()){if(!d)return;if(O.mesh.visible=!1,N&&(N.root.visible=U()),U()){e.visible=we.visible=q.visible=!1,L.visible=!0,w&&(w.root.visible=!1),l();return}if(e.visible=v!=="sheep",L.visible=!e.visible,w&&(w.root.visible=!e.visible),!e.visible){w??=Hu(),w.root.parent||i.add(w.root),w.sample(d,h,h.sheep||P,B,a()),q.visible=we.visible=!1,l();return}w?.invalidate();let H=d.geo,Q=H.attributes.position,ne=D?{...h,look:null}:h;d.evaluate(ne,B,Q.array),Q.needsUpdate=!0,H.computeVertexNormals(),H.computeBoundingSphere(),H.boundingBox=null,O.apply(ne.look,Co(d.centers));let K=v==="rig"&&M&&h.bound;if((z!==d.tint||Z!==f.color.getHex())&&(C=Tp(d,ne.look,f.color),z=d.tint,Z=f.color.getHex()),v==="look"){let $=wp(d,Ao,(h.look||bo()).target);be("ratingValue").textContent=$.value,be("metrics").textContent="\u5747\u8861 "+$.balance+" \xB7 \u8F6E\u5ED3 "+$.match+" \xB7 \u5BBD\u5EA6\u6BD4 "+$.ratio+"%"}if(K){H.attributes.color===C&&H.deleteAttribute("color"),H.attributes.color||H.setAttribute("color",new Tt(new Float32Array(Q.count*3),3));let $=H.attributes.color;for(let fe=0;fe<Q.count;fe++){let _e=st[Math.round(255*d.weight(h,d.map[fe],x))];$.setXYZ(fe,_e.r,_e.g,_e.b)}$.needsUpdate=!0}if(K||(C?H.setAttribute("color",C):H.deleteAttribute("color")),e.material=K?ge:C&&m()===f?te:m(),q.visible=h.bound&&S&&!K&&(v==="rig"||v==="keys"),q.visible){let $=d.centers;ae.geometry.setFromPoints([$[0],$[1],$[1],$[2],$[1],$[3],$[1],$[4]]),ae.geometry.computeBoundingSphere(),Me.forEach((fe,_e)=>{fe.position.copy($[_e]),fe.material.color.set(_e===x?16759909:7599829),fe.scale.setScalar(_e===x?1.45:1)})}we.visible=h.physics==="drop",we.position.y=d.floor-1e-4,(v==="rig"||v==="keys")&&Ke(B),l()}function Y(B){B.parentElement.querySelector("output").textContent=B.value+B.dataset.unit}function ie(B){r(!1),s(d.pts[B])}function he(){be("markers").replaceChildren(),be("keyList").replaceChildren();function B(H,Q){let ne=document.createElement("button");if(ne.dataset.frame=H.frame,ne.title=(Q?"\u51B2\u51FB":"\u5173\u952E\u5E27")+" \xB7 \u7B2C "+(H.frame+1)+" \u5E27",ne.setAttribute("aria-label",ne.title),ne.style.left=100*d.pts[H.frame]/d.end+"%",Q&&(ne.className="hit"),ne.onclick=()=>ie(H.frame),be("markers").append(ne),!Q){let K=document.createElement("button");K.dataset.frame=H.frame,K.textContent="\u25C6 "+(H.frame+1),K.onclick=ne.onclick,be("keyList").append(K)}}h.keys.forEach(H=>B(H,!1)),h.physics==="spring"&&h.impulses.forEach(H=>B(H,!0))}function ce(){let B=v!=="view",H=v==="sculpt",Q=v==="rig",ne=v==="keys",K=v==="physics",$=Q&&M&&h.bound;document.body.classList.toggle("editing",B),document.body.classList.toggle("timeline",d.photo&&(v==="sheep"||ne||K||h.keys.length>0||h.physics!=="off")),document.body.classList.toggle("brushing",de()),de()||Et("ring",!1);for(let _e of be("toolbox").children)Ai(_e,_e.dataset.tool===v),_e.dataset.tool===v&&(be("toolName").textContent=_e.textContent.trim());document.body.classList.toggle("trying",U()),Et("dressTools",U()),U()&&(N??=Fp({scene:i,portrait:p,redraw:l,notify:u}),et(),N.enter(h.look));let fe=v==="sheep";if(fe&&(w??=Hu()),document.body.classList.toggle("lamb",fe),Et("sheepTools",fe),Et("lambPlay",fe),fe)for(let[_e,G]of Object.entries(V))be(_e).value=h.sheep?.[G]??P[G],Y(be(_e));Et("clearEdit",!fe),Et("lookTools",v==="look"),v==="look"&&et(),Et("editor",B),Et("brushTools",H||$),Et("brushType",H),Et("symLabel",H),Et("clearSculpt",H),Et("rigTools",Q||ne),Et("bind",Q),Et("bound",h.bound||ne),Et("boneMode",Q),Et("rotations",!$),Et("weightInfo",$),Et("mixLabel",!d.photo),Et("keyTools",ne),Et("physicsTools",K),Et("spring",h.physics==="spring"),Et("drop",h.physics==="drop"),Et("simPlay",h.physics!=="off"),be("skinExport").disabled=fe||!h.bound,be("bind").textContent=h.bound?"\u5DF2\u7ED1\u5B9A \xB7 \u89E3\u9664\u7ED1\u5B9A":"\u81EA\u52A8\u7ED1\u5B9A 5 \u6839\u9AA8\u9ABC",Ai(be("bind"),h.bound),Ai(be("poseMode"),!M),Ai(be("weightMode"),M),Ai(be("showBones"),S),be("showBones").textContent=S?"\u9690\u85CF\u9AA8\u67B6":"\u663E\u793A\u9AA8\u67B6";for(let _e of be("simMode").children)Ai(_e,_e.dataset.sim===h.physics);for(let _e of Gu)be(_e).value=h[_e],Y(be(_e));be("curve").value=h.curve,be("joint").value=x,be("keyFrame").max=d.pts.length,be("undo").disabled=!b.undo.length,be("redo").disabled=!b.redo.length,be("guide").textContent=fe?"\u5C0F\u7F8A\u8DDF\u968F\u5F53\u524D\u5934\u50CF\u8F6C\u5934\u3001\u7728\u773C\u548C\u5F20\u5634\u3002\u53EF\u901A\u8FC7\u52A8\u753B\u5173\u952E\u5E27\u81EA\u5B9A\u4E49\u52A8\u4F5C\uFF0C\u6216\u5BFC\u51FA\u5C0F\u7F8A\u52A8\u753B GLB\u3002":v==="look"?"\u53C2\u6570\u4F5C\u7528\u4E8E\u6240\u6709\u5E27\u3002\u53D1\u675F\u4F1A\u8DDF\u968F\u5934\u90E8\u8FD0\u52A8\uFF0C\u5E74\u9F84\u6ED1\u5757\u8868\u793A\u6548\u679C\u5F3A\u5EA6\u3002\u957F\u6309\u5BF9\u6BD4\u53EF\u6682\u65F6\u9690\u85CF\u9020\u578B\u3002":H?"\u5DE6\u952E\u6D82\u62B9\uFF0CAlt \u62D6\u52A8\u65CB\u8F6C\u3002\u96D5\u523B\u504F\u79FB\u5E94\u7528\u4E8E\u6B64\u6A21\u578B\u7684\u6240\u6709\u5E27\u3002":$?"\u5728\u8868\u9762\u6D82\u62B9\u589E\u52A0\u6240\u9009\u9AA8\u9ABC\u7684\u5F71\u54CD\uFF0C\u5176\u4ED6\u6743\u91CD\u81EA\u52A8\u5F52\u4E00\u5316\u3002":Q?"\u81EA\u52A8\u6620\u5C04\u9888\u90E8\u3001\u5934\u90E8\u3001\u53CC\u773C\u53CA\u4F30\u7B97\u7684\u4E0B\u988C\u3002\u6A59\u8272\u4E3A\u5F53\u524D\u9AA8\u9ABC\uFF0C\u53EF\u70B9\u51FB\u5207\u6362\u3002":ne?"\u5728\u65F6\u95F4\u8F74\u5B9A\u4F4D\uFF0C\u8C03\u6574\u59FF\u6001\u5E76\u6DFB\u52A0\u9996\u4E2A\u5173\u952E\u5E27\u3002\u4E4B\u540E\u8C03\u6574\u4F1A\u81EA\u52A8\u63D2\u5165\u6216\u66F4\u65B0\u5173\u952E\u5E27\u3002":h.physics==="drop"?"\u6CBF\u7AD6\u76F4\u65B9\u5411\u81EA\u7531\u843D\u4F53\uFF0C\u6700\u4F4E\u70B9\u78B0\u649E\u5730\u9762\u540E\u53CD\u5F39\u3002":h.physics==="spring"?"\u5728\u5F53\u524D\u5E27\u65BD\u52A0\u51B2\u51FB\uFF0C\u9762\u988A\u6309\u963B\u5C3C\u5F39\u7C27\u6A21\u578B\u56DE\u5F39\u3002\u84DD\u70B9\u6807\u8BB0\u51B2\u51FB\u65F6\u523B\u3002":"\u9009\u62E9\u4E00\u79CD\u4EFF\u771F\uFF0C\u7ED3\u679C\u53EF\u9010\u5E27\u67E5\u770B\u6216\u70D8\u7119\u4E3A\u52A8\u753B GLB\u3002",be("hint").textContent=de()?"\u5DE6\u952E\u6D82\u62B9 \xB7 Alt \u62D6\u52A8\u65CB\u8F6C \xB7 Ctrl+Z \u64A4\u9500":"\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB",he(),c(),se()}function Ae(){ce(),je()}function ue(B){r(!1),Ce(),B(),Ae()}function Fe(B){let H=B?b.redo:b.undo,Q=B?b.undo:b.redo;H.length&&(r(!1),Q.push(h),h=H.pop(),M=!1,Ae())}be("undo").onclick=()=>Fe(!1),be("redo").onclick=()=>Fe(!0),window.addEventListener("keydown",B=>{(B.ctrlKey||B.metaKey)&&B.code==="KeyZ"&&!I&&!U()&&B.target.type!=="number"&&(B.preventDefault(),Fe(B.shiftKey))}),be("clearEdit").onclick=()=>ue(()=>{h=fs(),M=!1}),be("clearSculpt").onclick=()=>ue(()=>h.offset.fill(0)),be("resetWeight").onclick=()=>ue(()=>h.weights.clear()),be("bind").onclick=()=>ue(()=>{h.bound=!h.bound,M=!1}),be("poseMode").onclick=()=>{M=!1,ce()},be("weightMode").onclick=()=>{r(!1),M=!0,ce()},be("showBones").onclick=()=>{S=!S,ce()};function We(B){x=B,be("joint").value=B,se()}be("joint").onchange=()=>{We(+be("joint").value),be("joint").blur()};for(let B of be("toolbox").children)B.onclick=()=>{let H=U();D=!1,r(!1),v=B.dataset.tool,U()!==H&&be("reset").click(),v==="look"&&be("modes").firstElementChild.click(),M=!1,v==="keys"&&!h.bound&&(Ce(),h.bound=!0,je()),ce(),document.querySelector("aside").scrollTop=0};for(let B of be("brushType").children)B.onclick=()=>{A=B.dataset.brush;for(let H of be("brushType").children)Ai(H,H===B)};for(let B of["radius","pressure"])be(B).oninput=()=>Y(be(B)),Y(be(B));function He(B,H){h.keys=h.keys.filter(Q=>Q.frame!==B),h.keys.push({frame:B,pose:H}),h.keys.sort((Q,ne)=>Q.frame-ne.frame)}function R(B){h.keys.length?He(o(),B):h.pose=B}for(let B of[...Vu,...Gu]){let H=be(B),Q=!1;H.oninput=()=>{if(r(!1),Q||(Ce(),Q=!0),Gu.includes(B))h[B]=+H.value;else{let ne=xr(h,o(),d.pts),K=Vu.indexOf(B);ne[K>=3?12+K:x*3+K]=+H.value,h.bound=!0,R(ne)}Y(H),B==="height"&&c(),se()},H.onchange=()=>{Q&&(Q=!1,Ae())}}be("zero").onclick=()=>ue(()=>R(Ul())),be("keyAdd").onclick=()=>ue(()=>{h.bound=!0,He(o(),xr(h,o(),d.pts))}),be("keyDel").onclick=()=>ue(()=>{h.keys=h.keys.filter(B=>B.frame!==o()),h.keys.length||(h.pose=Ul())}),be("curve").onchange=()=>ue(()=>h.curve=be("curve").value),be("keyMove").onclick=()=>{let B=+be("keyFrame").value-1;if(!Number.isInteger(B)||B<0||B>=d.pts.length||h.keys.some(H=>H.frame===B))return u("\u8BF7\u8F93\u5165\u8303\u56F4\u5185\u672A\u5360\u7528\u7684\u5E27\u53F7");ue(()=>{h.keys.find(H=>H.frame===o()).frame=B,h.keys.sort((H,Q)=>H.frame-Q.frame)}),ie(B)},be("keyPrev").onclick=()=>ie(h.keys.filter(B=>B.frame<o()).at(-1)?.frame??0),be("keyNext").onclick=()=>ie(h.keys.find(B=>B.frame>o())?.frame??d.pts.length-1);for(let B of be("simMode").children)B.onclick=()=>{ue(()=>{h.physics=B.dataset.sim,h.physics==="spring"&&!h.impulses.length&&h.impulses.push({frame:0,kick:h.kick})}),ie(0)};be("impulse").onclick=()=>{o()===d.pts.length-1&&ie(0),ue(()=>{h.impulses=h.impulses.filter(B=>B.frame!==o()),h.impulses.push({frame:o(),kick:h.kick})}),r(!0)},be("clearHits").onclick=()=>ue(()=>h.impulses=[]),be("simPlay").onclick=()=>{ie(0),r(!0)};for(let[B,H]of Object.entries(V)){let Q=be(B),ne=!1;Q.oninput=()=>{ne||(Ce(),ne=!0),k({[H]:+Q.value}),Y(Q),se()},Q.onchange=()=>{ne&&(ne=!1,Ae())}}let le={cute:{tilt:18,ear:7,blink:0,grin:80},laugh:{tilt:-6,ear:24,blink:90,grin:100},listen:{tilt:0,ear:65,blink:0,grin:20}};for(let B of document.querySelectorAll("[data-lamb]"))B.onclick=()=>ue(()=>k(le[B.dataset.lamb]));be("lambReset").onclick=()=>ue(()=>delete h.sheep),be("lambPlay").onclick=()=>{ie(0),r(!0)};let ve={slim:{width:-75},full:{width:75},pretty:{beauty:78},young:{age:-85},old:{age:90}},Ve=["#201c21","#654031","#bb7942","#ead5af","#a73645","#6652aa"],pe=B=>h.look={...bo(),...h.look,...B};function et(){let B={...bo(),...h.look};for(let H in B){let Q=be(H);Q.value=B[H],Q.type==="range"&&Y(Q)}Et("lengthRow",yr.includes(B.cut)),Et("bangsRow",yr.includes(B.cut)),Et("hairOptions",B.cut!=="none");for(let H of document.querySelectorAll("[data-dye]"))Ai(H,H.dataset.dye===B.dye)}for(let B of document.querySelectorAll("[data-preset]"))B.onclick=()=>ue(()=>pe(ve[B.dataset.preset]));for(let B of Ve){let H=document.createElement("button");H.dataset.dye=B,H.title=B,H.style.background=B,H.onclick=()=>ue(()=>pe({dye:B})),be("dyes").insertBefore(H,be("dye"))}for(let B of Object.keys(bo())){let H=be(B),Q=!1;if(B==="cut"){H.onchange=()=>ue(()=>pe({cut:H.value}));continue}H.oninput=()=>{Q||(r(!1),Ce(),Q=!0),pe({[B]:B==="dye"?H.value:+H.value}),H.type==="range"&&Y(H),B==="hairLength"&&c(),se()},H.onchange=()=>{Q&&(Q=!1,Ae())}}be("repair").onclick=()=>ue(()=>pe({cut:"part",line:6,volume:65})),be("shuffleLook").onclick=()=>ue(()=>{let B=H=>H[Math.floor(Math.random()*H.length)];pe({cut:B(["crop","back","fringe","part",...yr]),dye:B(Ve),width:B([-50,0,50]),beauty:B([20,60,90]),age:B([-60,0,60])})}),be("resetLook").onclick=()=>ue(()=>delete h.look),be("compareLook").onpointerdown=B=>{B.target.setPointerCapture(B.pointerId),D=!0,se()},be("compareLook").onlostpointercapture=()=>{D=!1,se()};let Oe=new ro,qe=new me,F=be("ring");function T(B){let H=n.getBoundingClientRect(),Q=B.clientX-H.left,ne=B.clientY-H.top;if(qe.set(Q/H.width*2-1,1-2*ne/H.height),Oe.setFromCamera(qe,t),de()){let K=2*+be("radius").value*.001*H.height*t.zoom/(t.top-t.bottom);Object.assign(F.style,{left:Q+"px",top:ne+"px",height:K+"px",width:K+"px"}),Et("ring",!B.altKey)}}function j(B,H){let Q=+be("pressure").value/100;d.brush(h,B,M?"weight":A,+be("radius").value*.001,Q,!M&&be("sym").checked,x,H),se()}n.addEventListener("pointerdown",B=>{if(B.button!==0||B.altKey||I)return;if(T(B),q.visible){let Q=Oe.intersectObjects(Me,!1)[0];if(Q){B.stopImmediatePropagation(),We(Me.indexOf(Q.object));return}}if(!de())return;let H=Oe.intersectObject(e,!1)[0];H&&(B.stopImmediatePropagation(),B.preventDefault(),r(!1),n.setPointerCapture(B.pointerId),Ce(),I={id:B.pointerId,point:H.point,plane:new on().setFromNormalAndCoplanarPoint(Oe.ray.direction,H.point)},(A!=="grab"||M)&&j(H.point))},!0),n.addEventListener("pointermove",B=>{if(de()&&(T(B),!(!I||I.id!==B.pointerId)))if(B.stopImmediatePropagation(),A==="grab"&&!M){let H=Oe.ray.intersectPlane(I.plane,new W);if(!H)return;j(I.point,H.clone().sub(I.point).toArray()),I.point=H}else{let H=Oe.intersectObject(e,!1)[0];H&&j(H.point)}},!0),n.addEventListener("pointerleave",()=>Et("ring",!1));for(let B of["pointerup","lostpointercapture","pointercancel"])n.addEventListener(B,H=>{I?.id===H.pointerId&&(I=null,H.stopImmediatePropagation(),Ae())},!0);return{attach(B,H,Q,ne,K,$){D=!1,_=B+(H?"-photo":"-motion"),h=g.get(_)||fs(),y.has(_)||y.set(_,{undo:[],redo:[]}),b=y.get(_),x=1;for(let fe of[h.pose,...h.keys.map(_e=>_e.pose)]){for(;fe.length<20;)fe.push(0);fe[12]=mt.clamp(fe[12],-3,16),fe[13]=mt.clamp(fe[13],-5,5),fe[14]=mt.clamp(fe[14],-4,4)}d=new us(B,Q,ne,K,H),d.end=$,M=!1,be("saved").textContent=g.has(_)?"\u5DF2\u6062\u590D\u7F16\u8F91":"\u672A\u4FEE\u6539",v==="keys"&&!h.bound&&(v="view"),ce()},render:se,drive:B=>N?.drive(B),async forget(B){let H=B+"-photo";y.delete(H),g.delete(H);let Q=await Wu;Q&&await new Promise((ne,K)=>{let $=Q.transaction("models","readwrite");$.objectStore("models").delete(H),$.oncomplete=ne,$.onabort=K})},colors:()=>C,sheep:()=>v==="sheep"?w.root:null,lambClip(){let B=w.tracks.map(()=>[]);for(let H=0;H<d.pts.length;H++)w.update(d,h,h.sheep||P,H),w.tracks.forEach(([Q,ne],K)=>B[K].push(...Q[ne].toArray?.()??Q[ne]));return se(),new cr("Lucky",d.end,w.tracks.map(([H,Q],ne)=>{let K=Q==="quaternion"?$n:zi;return new K(H.name+"."+Q,[...d.pts,d.end],[...B[ne],...B[ne].slice(-B[ne].length/d.pts.length)])}))},painting:de,allowPlay:()=>!U()&&(!d.photo||document.body.classList.contains("timeline")),wear:()=>U()?N.root:null,hair:()=>O.mesh.visible?O.mesh:null,padding:()=>v==="sheep"||U()?0:(h?.physics==="drop"?h.height*.001:0)+(h?.look&&h.look.cut!=="none"?.035:0),extraLength:()=>!U()&&v!=="sheep"&&["long","wave","pony"].includes(h.look?.cut)?Math.max(.02,(h.look.cut==="long"?.115:h.look.cut==="wave"?.068:.035)+((h.look.hairLength??50)-50)*.0014):0,bake(){let B=new Float32Array(d.stride*d.pts.length),H=O.mesh.visible?{mesh:O.mesh,translations:[],rotations:[]}:null;for(let Q=0;Q<d.pts.length;Q++)if(d.evaluate(h,Q,B.subarray(Q*d.stride,(Q+1)*d.stride)),H){let ne=Co(d.centers);H.translations.push(...new W().setFromMatrixPosition(ne).toArray()),H.rotations.push(...new Bt().setFromRotationMatrix(ne).toArray())}return se(),{all:B,piece:H}},skin(){let B=d.skinned(h,o(),e.material===ge?m():e.material);return O.mesh.visible&&B.skeleton.bones[1].attach(O.mesh.clone()),B}}}var Vp={type:"change"},qu={type:"start"},Wp={type:"end"},Gl=new xi,Gp=new on,Jv=Math.cos(70*mt.DEG2RAD),Wt=new W,hn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xu=1e-6,Wl=class extends oo{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Bt,this._lastTargetPosition=new W,this._quat=new Bt().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ns,this._sphericalDelta=new ns,this._scale=1,this._panOffset=new W,this._rotateStart=new me,this._rotateEnd=new me,this._rotateDelta=new me,this._panStart=new me,this._panEnd=new me,this._panDelta=new me,this._dollyStart=new me,this._dollyEnd=new me,this._dollyDelta=new me,this._dollyDirection=new W,this._mouse=new me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$v.bind(this),this._onPointerDown=Qv.bind(this),this._onPointerUp=eM.bind(this),this._onContextMenu=aM.bind(this),this._onMouseWheel=iM.bind(this),this._onKeyDown=rM.bind(this),this._onTouchStart=sM.bind(this),this._onTouchMove=oM.bind(this),this._onMouseDown=tM.bind(this),this._onMouseMove=nM.bind(this),this._interceptControlDown=lM.bind(this),this._interceptControlUp=cM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_t.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vp),this.update(),this.state=_t.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),r<-Math.PI?r+=hn:r>Math.PI&&(r-=hn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new W(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Jv?this.object.lookAt(this.target):(Gp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(Gp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xu||this._lastTargetPosition.distanceToSquared(this.target)>Xu?(this.dispatchEvent(Vp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hn/60*this.autoRotateSpeed*e:hn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wt.copy(r).sub(this.target);let s=Wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/t.clientHeight),this._rotateUp(hn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Qv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function $v(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function eM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wp),this.state=_t.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function tM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case Hi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case Hi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(qu)}function nM(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function iM(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wp))}function rM(i){this.enabled!==!1&&this._handleKeyDown(i)}function sM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=_t.NONE;break}this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=_t.NONE;break}this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(qu)}function oM(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function aM(i){this.enabled!==!1&&i.preventDefault()}function lM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},oi=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new Ju(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new ff(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let s=new Ku,o=[];for(let a=0,l=this.pluginCallbacks.length;a<l;a++)o.push(this.pluginCallbacks[a](s));s.setPlugins(o),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,r,s,t)})}},ht={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Zu="KHR_mesh_quantization",Sn={};Sn[Dt]=ht.NEAREST;Sn[ss]=ht.NEAREST_MIPMAP_NEAREST;Sn[uo]=ht.NEAREST_MIPMAP_LINEAR;Sn[Zt]=ht.LINEAR;Sn[Ga]=ht.LINEAR_MIPMAP_NEAREST;Sn[Si]=ht.LINEAR_MIPMAP_LINEAR;Sn[wn]=ht.CLAMP_TO_EDGE;Sn[kr]=ht.REPEAT;Sn[zr]=ht.MIRRORED_REPEAT;var qp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},uM=new Be,Zp=12,fM=1179937895,dM=2,Yp=8,hM=1313821514,pM=5130562;function Ti(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function mM(i){return new TextEncoder().encode(i).buffer}function gM(i){return Ti(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function xM(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<i.itemSize;s++){let o;i.itemSize>4?o=i.array[r*i.itemSize+s]:(s===0?o=i.getX(r):s===1?o=i.getY(r):s===2?o=i.getZ(r):s===3&&(o=i.getW(r)),i.normalized===!0&&(o=mt.normalize(o,i.array))),n.min[s]=Math.min(n.min[s],o),n.max[s]=Math.max(n.max[s],o)}return n}function jp(i){return Math.ceil(i/4)*4}function Yu(i,e=0){let t=jp(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function ju(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function yM(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var Ku=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,o=r.json;n=r.options;let a=r.extensionsUsed,l=r.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),u=Object.keys(a),f=Object.keys(l);if(u.length>0&&(o.extensionsUsed=u),f.length>0&&(o.extensionsRequired=f),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=c.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let p=new FileReader;p.readAsArrayBuffer(c),p.onloadend=function(){let m=Yu(p.result),g=new DataView(new ArrayBuffer(Yp));g.setUint32(0,m.byteLength,!0),g.setUint32(4,pM,!0);let y=Yu(mM(JSON.stringify(o)),32),d=new DataView(new ArrayBuffer(Yp));d.setUint32(0,y.byteLength,!0),d.setUint32(4,hM,!0);let h=new ArrayBuffer(Zp),_=new DataView(h);_.setUint32(0,fM,!0),_.setUint32(4,dM,!0);let b=Zp+d.byteLength+y.byteLength+g.byteLength+m.byteLength;_.setUint32(8,b,!0);let v=new Blob([h,d,y,g,m],{type:"application/octet-stream"}),A=new FileReader;A.readAsArrayBuffer(v),A.onloadend=function(){t(A.result)}}}else if(o.buffers&&o.buffers.length>0){let p=new FileReader;p.readAsDataURL(c),p.onloadend=function(){let m=p.result;o.buffers[0].uri=m,t(o)}}else t(o)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let o in s.gltfExtensions)t.extensions[o]=s.gltfExtensions[o],r[o]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new W;for(let r=0,s=e.count;r<s;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new W;for(let s=0,o=n.count;s<o;s++)r.fromBufferAttribute(n,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(m){return m.colorSpace===At?function(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}:function(y){return y}}e instanceof Fi&&(e=await this.decompressTextureAsync(e)),t instanceof Fi&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,o=Math.max(r?r.width:0,s?s.width:0),a=Math.max(r?r.height:0,s?s.height:0),l=ju();l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,o,a);let u=c.getImageData(0,0,o,a);if(r){c.drawImage(r,0,0,o,a);let m=n(e),g=c.getImageData(0,0,o,a).data;for(let y=2;y<g.length;y+=4)u.data[y]=m(g[y]/256)*256}if(s){c.drawImage(s,0,0,o,a);let m=n(t),g=c.getImageData(0,0,o,a).data;for(let y=1;y<g.length;y+=4)u.data[y]=m(g[y]/256)*256}c.putImageData(u,0,0);let p=(e||t).clone();return p.source=new pi(l),p.colorSpace=Gn,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async buildNormalMapTextureAsync(e,t,n){e instanceof Fi&&(e=await this.decompressTextureAsync(e));let r=e.image,s=ju();s.width=r.width,s.height=r.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(r,0,0,s.width,s.height);let a=o.getImageData(0,0,s.width,s.height),l=a.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),n&&(l[u+1]=255-l[u+1]);o.putImageData(a,0,0);let c=e.clone();return c.source=new pi(s),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,s){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(t){case ht.BYTE:case ht.UNSIGNED_BYTE:a=1;break;case ht.SHORT:case ht.UNSIGNED_SHORT:a=2;break;default:a=4}let l=e.itemSize*a;s===ht.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=jp(r*l),u=new DataView(new ArrayBuffer(c)),f=0;for(let g=n;g<n+r;g++){for(let y=0;y<e.itemSize;y++){let d;e.itemSize>4?d=e.array[g*e.itemSize+y]:(y===0?d=e.getX(g):y===1?d=e.getY(g):y===2?d=e.getZ(g):y===3&&(d=e.getW(g)),e.normalized===!0&&(d=mt.normalize(d,e.array))),t===ht.FLOAT?u.setFloat32(f,d,!0):t===ht.INT?u.setInt32(f,d,!0):t===ht.UNSIGNED_INT?u.setUint32(f,d,!0):t===ht.SHORT?u.setInt16(f,d,!0):t===ht.UNSIGNED_SHORT?u.setUint16(f,d,!0):t===ht.BYTE?u.setInt8(f,d):t===ht.UNSIGNED_BYTE&&u.setUint8(f,d),f+=a}f%l!==0&&(f+=l-f%l)}let p={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(p.target=s),s===ht.ARRAY_BUFFER&&(p.byteStride=l),this.byteOffset+=c,o.bufferViews.push(p),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let o=Yu(s.result),a={buffer:t.processBuffer(o),byteOffset:t.byteOffset,byteLength:o.byteLength};t.byteOffset+=o.byteLength,r(n.bufferViews.push(a)-1)}})}processAccessor(e,t,n,r){let s=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(e.array.constructor===Float32Array)a=ht.FLOAT;else if(e.array.constructor===Int32Array)a=ht.INT;else if(e.array.constructor===Uint32Array)a=ht.UNSIGNED_INT;else if(e.array.constructor===Int16Array)a=ht.SHORT;else if(e.array.constructor===Uint16Array)a=ht.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)a=ht.BYTE;else if(e.array.constructor===Uint8Array)a=ht.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let l=xM(e,n,r),c;t!==void 0&&(c=e===t.index?ht.ELEMENT_ARRAY_BUFFER:ht.ARRAY_BUFFER);let u=this.processBufferView(e,a,n,r,c),f={bufferView:u.id,byteOffset:u.byteOffset,componentType:a,count:r,max:l.max,min:l.min,type:o[e.itemSize]};return e.normalized===!0&&(f.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(f)-1}processImage(e,t,n,r="image/png"){if(e!==null){let s=this,o=s.cache,a=s.json,l=s.options,c=s.pending;o.images.has(e)||o.images.set(e,{});let u=o.images.get(e),f=r+":flipY/"+n.toString();if(u[f]!==void 0)return u[f];a.images||(a.images=[]);let p={mimeType:r},m=ju();m.width=Math.min(e.width,l.maxTextureSize),m.height=Math.min(e.height,l.maxTextureSize);let g=m.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,m.height),g.scale(1,-1)),e.data!==void 0){t!==fn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let d=new Uint8ClampedArray(e.height*e.width*4);for(let h=0;h<d.length;h+=4)d[h+0]=e.data[h+0],d[h+1]=e.data[h+1],d[h+2]=e.data[h+2],d[h+3]=e.data[h+3];g.putImageData(new ImageData(d,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,m.width,m.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(yM(m,r).then(d=>s.processBufferViewImage(d)).then(d=>{p.bufferView=d})):p.uri=Xr.getDataURL(m,r);let y=a.images.push(p)-1;return u[f]=y,y}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:Sn[e.magFilter],minFilter:Sn[e.minFilter],wrapS:Sn[e.wrapS],wrapT:Sn[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof Fi&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let o=e.userData.mimeType,a=this.processImage(e.image,e.format,e.flipY,o),l={sampler:this.processSampler(e)};o==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=a,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=s.textures.push(l)-1;return r.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,r=this.json,s=t!==void 0&&t.hasAttribute("tangent"),o=e.normalMap?e.uuid+":"+s:e.uuid;if(n.materials.has(o))return n.materials.get(o);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);let a={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Ti(l,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=e.metalness,a.pbrMetallicRoughness.roughnessFactor=e.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),f={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(f,u),a.pbrMetallicRoughness.metallicRoughnessTexture=f}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),a.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(a.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),a.emissiveTexture=p}}if(e.normalMap){let u=e.normalScale,f=u.x<0,p=s?u.y<0:u.y>0,m=e.normalMap;if(f||p){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let y=n.normalMaps.get(e.normalMap),d=`${f}:${p}`;y[d]===void 0&&(y[d]=await this.buildNormalMapTextureAsync(e.normalMap,f,p)),m=y[d]}let g={index:await this.processTextureAsync(m),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(g.scale=Math.abs(u.x)),this.applyTextureTransform(g,e.normalMap),a.normalTexture=g}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),a.occlusionTexture=u}e.transparent?a.alphaMode="BLEND":e.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=e.alphaTest),e.side===vt&&(a.doubleSided=!0),e.name!==""&&(a.name=e.name),this.serializeUserData(e,a),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,a)});let c=r.materials.push(a)-1;return n.materials.set(o,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,A=e.material.length;v<A;v++)r.push(e.material[v].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let o=e.geometry,a;e.isLineSegments?a=ht.LINES:e.isLineLoop?a=ht.LINE_LOOP:e.isLine?a=ht.LINE_STRIP:e.isPoints?a=ht.POINTS:a=e.material.wireframe?ht.LINES:ht.TRIANGLES;let l={},c={},u=[],f=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},m=o.getAttribute("normal");m!==void 0&&!this.isNormalizedNormalAttribute(m)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(m)));let g=null;for(let v in o.attributes){if(v.slice(0,5)==="morph")continue;let A=o.attributes[v];if(v=p[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(A))){c[v]=t.attributes.get(this.getUID(A));continue}g=null;let x=A.array;v==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=oi.Utils.toTypedBufferAttribute(A,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=oi.Utils.toTypedBufferAttribute(A,Float32Array));let S=this.processAccessor(g||A,o);S!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,A),c[v]=S,t.attributes.set(this.getUID(A),S))}if(m!==void 0&&o.setAttribute("normal",m),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],A=[],M={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)M[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let S={},I=!1;for(let w in o.morphAttributes){if(w!=="position"&&w!=="normal"){I||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),I=!0);continue}let N=o.morphAttributes[w][x],O=w.toUpperCase(),U=o.attributes[w];if(t.attributes.has(this.getUID(N,!0))){S[O]=t.attributes.get(this.getUID(N,!0));continue}let L=N.clone();if(!o.morphTargetsRelative)for(let P=0,V=N.count;P<V;P++)for(let k=0;k<N.itemSize;k++)k===0&&L.setX(P,N.getX(P)-U.getX(P)),k===1&&L.setY(P,N.getY(P)-U.getY(P)),k===2&&L.setZ(P,N.getZ(P)-U.getZ(P)),k===3&&L.setW(P,N.getW(P)-U.getW(P));S[O]=this.processAccessor(L,o),t.attributes.set(this.getUID(U,!0),S[O])}f.push(S),v.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&A.push(M[x])}l.weights=v,A.length>0&&(l.extras={},l.extras.targetNames=A)}let y=Array.isArray(e.material);if(y&&o.groups.length===0)return null;let d=!1;if(y&&o.index===null){let v=[];for(let A=0,M=o.attributes.position.count;A<M;A++)v[A]=A;o.setIndex(v),d=!0}let h=y?e.material:[e.material],_=y?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,A=_.length;v<A;v++){let M={mode:a,attributes:c};if(this.serializeUserData(o,M),f.length>0&&(M.targets=f),o.index!==null){let S=this.getUID(o.index);(_[v].start!==void 0||_[v].count!==void 0)&&(S+=":"+_[v].start+":"+_[v].count),t.attributes.has(S)?M.indices=t.attributes.get(S):(M.indices=this.processAccessor(o.index,o,_[v].start,_[v].count),t.attributes.set(S,M.indices)),M.indices===null&&delete M.indices}let x=await this.processMaterialAsync(h[_[v].materialIndex],o);x!==null&&(M.material=x),u.push(M)}d===!0&&o.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(s,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[Zu])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];Xp[r]&&Xp[r].includes(n)&&(this.extensionsUsed[Zu]=!0,this.extensionsRequired[Zu]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:mt.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.name),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=oi.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,o=[],a=[];for(let c=0;c<s.length;++c){let u=s[c],f=St.parseTrackName(u.name),p=St.findNode(t,f.nodeName),m=qp[f.propertyName];if(f.objectName==="bones"&&(p.isSkinnedMesh===!0?p=p.skeleton.getBoneByName(f.objectIndex):p=void 0),!p||!m){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,y=u.values.length/u.times.length;m===qp.morphTargetInfluences&&(y/=p.morphTargetInfluences.length);let d;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(d="CUBICSPLINE",y/=3):u.getInterpolation()===hi?d="STEP":d="LINEAR",a.push({input:this.processAccessor(new Tt(u.times,g)),output:this.processAccessor(new Tt(u.values,y)),interpolation:d}),o.push({sampler:a.length-1,target:{node:r.get(p),path:m}})}let l={name:e.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let o=e.skeleton.bones[0];if(o===void 0)return null;let a=[],l=new Float32Array(s.bones.length*16),c=new rt;for(let f=0;f<s.bones.length;++f)a.push(n.get(s.bones[f])),c.copy(s.boneInverses[f]),c.multiply(e.bindMatrix).toArray(l,f*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Tt(l,16)),joints:a,skeleton:n.get(o)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(n.trs){let a=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Ti(a,[0,0,0,1])||(s.rotation=a),Ti(l,[0,0,0])||(s.translation=l),Ti(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),gM(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let a=await this.processMeshAsync(e);a!==null&&(s.mesh=a)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let o=t.nodes.push(s)-1;if(r.set(e,o),e.children.length>0){let a=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let f=await this.processNodeAsync(u);f!==null&&a.push(f)}}a.length>0&&(s.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(e,s)}),o}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,s=e.pivot,o={},a=e.quaternion.toArray(),l=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],c=e.scale.toArray();Ti(a,[0,0,0,1])||(o.rotation=a),Ti(l,[0,0,0])||(o.translation=l),Ti(c,[1,1,1])||(o.scale=c),o.extras={pivot:s.toArray()},e.name!==""&&(o.name=String(e.name)),this.serializeUserData(e,o);let u=t.nodes.push(o)-1;r.set(e,u);let f={},p=[-s.x,-s.y,-s.z];if(Ti(p,[0,0,0])||(f.translation=p),e.isMesh||e.isLine||e.isPoints){let y=await this.processMeshAsync(e);y!==null&&(f.mesh=y)}else e.isCamera&&(f.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let g=[t.nodes.push(f)-1];if(e.children.length>0){let y=[];for(let d=0,h=e.children.length;d<h;d++){let _=e.children[d];if(_.visible||n.onlyVisible===!1){let b=await this.processNodeAsync(_);b!==null&&y.push(b)}}y.length>0&&(f.children=y)}return o.children=g,await this._invokeAllAsync(function(y){y.writeNode&&y.writeNode(e,o)}),u}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let o=0,a=e.children.length;o<a;o++){let l=e.children[o];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new Ni;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof Ni?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);if(e.length===1)for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);else for(let r=0;r<e.length;r++){let s=t.animations[r]||[];for(let o=0;o<s.length;++o)this.processAnimation(s[o],e[r])}await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},Ju=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,s=n.extensionsUsed,o={};e.name&&(o.name=e.name),o.color=e.color.toArray(),o.intensity=e.intensity,e.isDirectionalLight?o.type="directional":e.isPointLight?(o.type="point",e.distance>0&&(o.range=e.distance)):e.isSpotLight&&(o.type="spot",e.distance>0&&(o.range=e.distance),o.spot={},o.spot.innerConeAngle=(1-e.penumbra)*e.angle,o.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let a=r.extensions[this.name].lights;a.push(o),t.extensions=t.extensions||{},t.extensions[this.name]={light:a.length-1}}},Qu=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},$u=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let o={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(o,e.clearcoatMap),s.clearcoatTexture=o}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=o}if(e.clearcoatNormalMap){let o={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(o.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(o,e.clearcoatNormalMap),s.clearcoatNormalTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},ef=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},tf=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let o={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(o,e.iridescenceMap),s.iridescenceTexture=o}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let o={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(o,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},nf=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let o={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(o,e.transmissionMap),s.transmissionTexture=o}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},rf=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let o={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(o,e.thicknessMap),s.thicknessTexture=o}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},sf=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},of=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(uM)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.specularIntensityMap){let o={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(o,e.specularIntensityMap),s.specularTexture=o}if(e.specularColorMap){let o={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(o,e.specularColorMap),s.specularColorTexture=o}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},af=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let o={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(o,e.sheenRoughnessMap),s.sheenRoughnessTexture=o}if(e.sheenColorMap){let o={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(o,e.sheenColorMap),s.sheenColorTexture=o}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},lf=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.anisotropyMap){let o={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(o,e.anisotropyMap),s.anisotropyTexture=o}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},cf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},uf=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.bumpMap){let o={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(o,e.bumpMap),s.bumpTexture=o}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},ff=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,s=new Float32Array(r.count*3),o=new Float32Array(r.count*4),a=new Float32Array(r.count*3),l=r.instanceColor?new Float32Array(r.count*3):null,c=new rt,u=new W,f=new Bt,p=new W,m=new Be;for(let y=0;y<r.count;y++)r.getMatrixAt(y,c),c.decompose(u,f,p),u.toArray(s,y*3),f.toArray(o,y*4),p.toArray(a,y*3),l!==null&&(r.getColorAt(y,m),m.toArray(l,y*3));let g={TRANSLATION:n.processAccessor(new Tt(s,3)),ROTATION:n.processAccessor(new Tt(o,4)),SCALE:n.processAccessor(new Tt(a,3))};l!==null&&(g._COLOR_0=n.processAccessor(new Tt(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:g},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};oi.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),s=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){r[0]=e;for(let l=0;l<n;l++)s[l]=0;a=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),s.set(o.evaluate(e),0),s.set(i.values,n),a=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),s.set(i.values,0),s.set(o.evaluate(e),i.values.length),a=r.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){r.set(i.times.slice(0,l+1),0),r[l+1]=e,r.set(i.times.slice(l+1),l+2),s.set(i.values.slice(0,(l+1)*n),0),s.set(o.evaluate(e),(l+1)*n),s.set(i.values.slice((l+1)*n),(l+2)*n),a=l+1;break}}return i.times=r,i.values=s,a},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let s=0;s<r.length;++s){let o=r[s],a=St.parseTrackName(o.name),l=St.findNode(e,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){t.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Di)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[a.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let f;if(n[l.uuid]===void 0){f=o.clone();let m=new f.ValueBufferType(c*f.times.length);for(let g=0;g<f.times.length;g++)m[g*c+u]=f.values[g];f.name=(a.nodeName||"")+".morphTargetInfluences",f.values=m,n[l.uuid]=f,t.push(f);continue}let p=o.createInterpolant(new o.ValueBufferType(1));f=n[l.uuid];for(let m=0;m<f.times.length;m++)f.values[m*c+u]=p.evaluate(f.times[m]);for(let m=0;m<o.times.length;m++){let g=this.insertKeyframe(f,o.times[m]);f.values[g*c+u]=o.values[m]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new Tt(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,r=i.count;n<r;n++)for(let s=0;s<i.itemSize;s++)t.setComponent(n,s,i.getComponent(n,s));return t}};var Xl=class{parse(e){let t="",n=0,r=0,s=0,o=new W,a=new Be,l=new W,c=new me,u=[];function f(g){let y=0,d=0,h=0,_=g.geometry,b=new Qe,v=_.getAttribute("position"),A=_.getAttribute("normal"),M=_.getAttribute("uv"),x=_.getAttribute("color"),S=_.getIndex();if(t+="o "+g.name+`
`,g.material&&g.material.name&&(t+="usemtl "+g.material.name+`
`),v!==void 0)for(let I=0,w=v.count;I<w;I++,y++)o.fromBufferAttribute(v,I),o.applyMatrix4(g.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z,x!==void 0&&(a.fromBufferAttribute(x,I),ft.workingToColorSpace(a,At),t+=" "+a.r+" "+a.g+" "+a.b),t+=`
`;if(M!==void 0)for(let I=0,w=M.count;I<w;I++,h++)c.fromBufferAttribute(M,I),t+="vt "+c.x+" "+c.y+`
`;if(A!==void 0){b.getNormalMatrix(g.matrixWorld);for(let I=0,w=A.count;I<w;I++,d++)l.fromBufferAttribute(A,I),l.applyMatrix3(b).normalize(),t+="vn "+l.x+" "+l.y+" "+l.z+`
`}if(S!==null)for(let I=0,w=S.count;I<w;I+=3){for(let N=0;N<3;N++){let O=S.getX(I+N)+1;u[N]=n+O+(A||M?"/"+(M?r+O:"")+(A?"/"+(s+O):""):"")}t+="f "+u.join(" ")+`
`}else for(let I=0,w=v.count;I<w;I+=3){for(let N=0;N<3;N++){let O=I+N+1;u[N]=n+O+(A||M?"/"+(M?r+O:"")+(A?"/"+(s+O):""):"")}t+="f "+u.join(" ")+`
`}n+=y,r+=h,s+=d}function p(g){let y=0,d=g.geometry,h=g.type,_=d.getAttribute("position"),b=d.getIndex();if(t+="o "+g.name+`
`,_!==void 0)for(let v=0,A=_.count;v<A;v++,y++)o.fromBufferAttribute(_,v),o.applyMatrix4(g.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z+`
`;if(h==="Line"){if(t+="l ",b!==null)for(let v=0,A=b.count;v<A;v++){let M=b.getX(v)+1;t+=n+M+" "}else for(let v=1,A=_.count;v<=A;v++)t+=n+v+" ";t+=`
`}if(h==="LineSegments")if(b!==null)for(let v=0,A=b.count-1;v<A;v+=2){let M=b.getX(v)+1,x=b.getX(v+1)+1;t+="l "+(n+M)+" "+(n+x)+`
`}else for(let v=1,A=v+1,M=_.count;v<M;v+=2,A=v+1)t+="l "+(n+v)+" "+(n+A)+`
`;n+=y}function m(g){let y=0,d=g.geometry,h=d.getAttribute("position"),_=d.getAttribute("color");if(t+="o "+g.name+`
`,h!==void 0){for(let b=0,v=h.count;b<v;b++,y++)o.fromBufferAttribute(h,b),o.applyMatrix4(g.matrixWorld),t+="v "+o.x+" "+o.y+" "+o.z,_!==void 0&&(a.fromBufferAttribute(_,b),ft.workingToColorSpace(a,At),t+=" "+a.r+" "+a.g+" "+a.b),t+=`
`;t+="p ";for(let b=1,v=h.count;b<=v;b++)t+=n+b+" ";t+=`
`}n+=y}return e.traverse(function(g){g.isMesh===!0&&f(g),g.isLine===!0&&p(g),g.isPoints===!0&&m(g)}),t}};var df=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"}]];var hf=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var pf=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];var mf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var gf=[["path",{d:"m6 9 6 6 6-6"}]];var Po=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var xf=[["circle",{cx:"12",cy:"12",r:"10"}]];var yf=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];var vf=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Mf=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];var _f=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Sf=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var bf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var wf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var Af=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Tf=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"}]];var Ef=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Cf=[["path",{d:"M22 17a10 10 0 0 0-20 0"}],["path",{d:"M6 17a6 6 0 0 1 12 0"}],["path",{d:"M10 17a2 2 0 0 1 4 0"}]];var Rf=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var Pf=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];var If=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Lf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]];var Df=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var Nf=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var Uf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var ql=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Ff=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];var Of=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var Bf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var kf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Zl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var zf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var Hf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var vM={Shirt:Nf,PawPrint:Tf,Sparkles:ql,Brush:pf,Bone:df,Diamond:yf,Waves:Zl,MousePointer2:Sf,Undo2:Bf,Redo2:Rf,RotateCcw:If,Users:kf,Box:hf,ChevronDown:gf,CircleHelp:Po,Camera:mf,Download:vf,ZoomIn:zf,ZoomOut:Hf,Scan:Df,Maximize:_f,Mouse:bf,ScanFace:Lf,Orbit:wf,SlidersHorizontal:Uf,Circle:xf,Hexagon:Mf,Rainbow:Cf,StepBack:Ff,Play:Ef,Pause:Af,StepForward:Of,Repeat:Pf},Pe=i=>document.getElementById(i);function Jp(i){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24");for(let[t,n]of Object.entries({fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round"}))e.setAttribute(t,n);for(let[t,n]of vM[i]){let r=document.createElementNS(e.namespaceURI,t);for(let[s,o]of Object.entries(n))r.setAttribute(s,o);e.append(r)}return e}document.querySelectorAll("[data-i]").forEach(i=>i.replaceWith(Jp(i.dataset.i)));var Kp;function ms(i){Pe("toast").hidden=!1,Pe("toast").textContent=i,clearTimeout(Kp),Kp=setTimeout(()=>Pe("toast").hidden=!0,2800)}function br(i,e){if(window.Android6M){let n=new FileReader;n.onload=()=>Android6M.save(e,n.result.split(",")[1]),n.readAsDataURL(i);return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function MM(){let i=new Il({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2));let e=Pe("viewport"),t=new Ni,n=new fr(-1,1,1,-1,.01,8);e.append(i.domElement),n.position.set(0,0,1);let r=new Wl(n,i.domElement);r.minZoom=.35,r.maxZoom=8,r.zoomSpeed=.85,r.rotateSpeed=.65;let s=new qt;t.add(s),s.add(new ur(15332607,16377046,.52));for(let[R,le,ve,Ve,pe]of[[-3,4,4,2.1,16774893],[4,1,2,.58,12179711],[2,2,-3,3.4,14152703],[-2,-1,-2,1.2,11258351]]){let et=new io(pe,Ve);et.position.set(R,le,ve),s.add(et)}s.children.forEach(R=>R.userData.base=R.intensity);let o=new jt({roughness:.73,side:vt}),a=new kn({color:7791826,wireframe:!0}),l=new Js({side:vt}),c={solid:o,wire:a,normal:l},u=async R=>{let le=await fetch(R);if(!le.ok)throw Error(R);return le.arrayBuffer()},f=async R=>{let le=new Image;return le.src=R,await le.decode(),le},p,m,g,y,d,h=o,_,b,v,A,M,x,S,I,w,N,O,U,L=new Rt(new yt,o);t.add(L),L.frustumCulled=!1;async function P(R){let[le,ve,Ve]=await Promise.all([u("mona/head.bin"),u("index.bin"),f("mona/portrait.webp")]),pe=Float32Array.from(new Int16Array(le,12,17821*3),et=>et/12e4);if(pe.length!==17821*3)throw Error("\u793A\u4F8B\u7F51\u683C\u4E0D\u5B8C\u6574");p=Float32Array.from(new Uint16Array(le,12+17821*6),et=>et/65535),m=Array.from(new Float32Array(le,0,3)),x?.dispose(),I?.dispose(),x=new yt,x.setAttribute("position",new Tt(pe,3)),x.setIndex(new Tt(new Uint16Array(ve),1)),x.computeVertexNormals(),I=x.clone(),M=pe,w=Ve,N=[],U=R,Pe("person").value=R,Pe("source").value="photo",Pe("source").disabled=!0}await P("mona");let V={xyz:M,picture:w,origin:m,uv:p},k=Pe("ref").getContext("2d"),D=Pe("cube").firstElementChild.getContext("2d"),C=!0,z=-1,Z=!1,te=!0,de=0,q,ae=!0;function Me(){s.quaternion.copy(n.quaternion),i.render(t,n),ae=!1,D.clearRect(0,0,176,176);let R=["X","Y","Z"].map((le,ve)=>{let Ve=new W().setComponent(ve,1).applyQuaternion(n.quaternion.clone().invert());return{name:le,x:88+Ve.x*56,y:88-Ve.y*56,z:Ve.z,c:["#fa9092","#81e8b3","#83beff"][ve]}}).sort((le,ve)=>le.z-ve.z);for(let{x:le,y:ve,name:Ve,c:pe}of R)D.strokeStyle=D.fillStyle=pe,D.lineWidth=3,D.beginPath(),D.moveTo(88,88),D.lineTo(le,ve),D.stroke(),D.beginPath(),D.arc(le,ve,15,0,7),D.fill(),D.fillStyle="#121a24",D.font="bold 19px sans-serif",D.textAlign="center",D.fillText(Ve,le,ve+7)}function we(){let R=e.clientWidth,le=e.clientHeight;if(!R||!le)return;i.setSize(R,le,!1);let ve=R/le,Ve=g?.padding()||0,pe=g?.extraLength()||0,et=g?.wear?.()?Math.max(R<741?1.29:1.02,.48/ve):g?.sheep?.()?Math.max(R<741?.24:.195,.211/ve):(Ve+pe)/2+Math.max(U==="xc"?.226:.198,.171/ve);Object.assign(n,{left:-et*ve,right:et*ve,top:et+(Ve-pe)/2,bottom:-et+(Ve-pe)/2}),n.updateProjectionMatrix(),ae=!0}new ResizeObserver(we).observe(e),we(),Pe("wearFaceZoom").onclick=()=>{Pe("reset").click(),r.target.y=.675,n.position.y=.675,n.zoom=3.6,U==="mona"&&(n.position.x=.225,n.position.z=.974,Pe("view").textContent="\u8096\u50CF\u89C6\u56FE"),n.updateProjectionMatrix(),r.update(),ae=!0},Pe("wearFull").onclick=()=>Pe("reset").click(),r.addEventListener("change",()=>ae=!0),r.addEventListener("start",()=>{Pe("view").textContent="\u81EA\u7531\u89C6\u89D2",Pe("angles").querySelectorAll("button").forEach(R=>R.classList.remove("active"))});function ge(R,le){Pe(R).querySelectorAll("button").forEach(ve=>ve.classList.toggle("active",ve===le))}function Ne(R){let le=+R.dataset.angle*Math.PI/180;r.target.set(0,0,0),n.position.set(Math.sin(le),0,Math.cos(le)),n.zoom=1,n.updateProjectionMatrix(),r.update(),ae=!0,Pe("view").textContent=R.textContent+"\u89C6\u56FE",ge("angles",R)}Pe("angles").querySelectorAll("button").forEach(R=>R.onclick=()=>Ne(R)),Pe("reset").onclick=()=>Ne(Pe("angles").firstElementChild),i.domElement.ondblclick=()=>{g?.painting()||Pe("reset").click()};for(let[R,le]of[["plus",1.22],["minus",1/1.22]])Pe(R).onclick=()=>{n.zoom=mt.clamp(n.zoom*le,.35,8),n.updateProjectionMatrix(),ae=!0};Pe("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),Pe("modes").querySelectorAll("button").forEach(R=>R.onclick=()=>{L.material=h=c[R.dataset.mode],ge("modes",R),g?.render(),ae=!0});for(let[R,le]of[["\u74F7\u767D","#dce4f0"],["\u9676\u571F","#cd9579"],["\u9752\u7389","#83cfb5"],["\u96FE\u84DD","#8aaed6"],["\u77F3\u58A8","#657284"]]){let ve=document.createElement("button");ve.style.background=le,ve.title=R,ve.setAttribute("aria-label",R),ve.onclick=()=>{o.color.set(le),Pe("modes").firstElementChild.click(),ge("colors",ve),ae=!0},Pe("colors").append(ve)}Pe("colors").firstElementChild.click(),Pe("light").oninput=()=>{let R=Pe("light").value;Pe("value").textContent=R+"%",s.children.forEach(le=>le.intensity=le.userData.base*R/100),ae=!0},Pe("grid").onclick=()=>{let R=Pe("grid").classList.toggle("active");Pe("grid").setAttribute("aria-checked",R),Pe("stage").classList.toggle("plain",!R)};function st(R){let le=0,ve=v;for(;ve-le>1;){let Ve=le+ve>>1;_[Ve]<=R?le=Ve:ve=Ve}return le}function Ce(R,le,ve,Ve,pe=!1,et=0){let qe=pe?Math.min(O,300*Ve/ve):O;R.drawImage(N[Math.floor(le/25)],le%5*300,Math.floor(le%25/5)*O+(O-qe)*.4,300,qe,et,0,ve,Ve)}function je(R){return"00:"+R.toFixed(2).padStart(5,"0")}function Ke(R){de=Math.max(0,Math.min(b,R));let le=st(de),ve=le!==z;(ve||g.sheep())&&(z=le,g.render(le)),ve&&(C||Ce(k,le,300,O),Pe("frame").textContent=le+1+" / "+v+" \u5E27"),Pe("time").innerHTML=je(de)+" <span>/ "+je(b)+"</span>",Pe("pin").style.left=100*de/b+"%",Pe("seek").value=1e4*de/b}function se(R){Z=R&&g.allowPlay(),Z&&de>=b&&Ke(0),q=performance.now(),Pe("play").replaceChildren(Jp(Z?"Pause":"Play")),Pe("play").setAttribute("aria-label",Z?"\u6682\u505C":"\u64AD\u653E")}Pe("play").onclick=()=>se(!Z),Pe("loop").onclick=()=>{te=!te,Pe("loop").classList.toggle("active",te)},Pe("seek").oninput=()=>{se(!1),Ke(b*Pe("seek").value/1e4)};for(let[R,le]of[["prev",-1],["next",1]])Pe(R).onclick=()=>{se(!1),Ke(_[Math.max(0,Math.min(v-1,z+le))])};function Y(){let R=Pe("strip"),le=R.clientWidth;if(!le)return;R.width=le*2,R.height=92;let ve=R.getContext("2d"),Ve=Math.max(3,Math.round(le/54));for(let et=0;et<Ve;et++){let Oe=Math.round(R.width*et/Ve),qe=Math.round(R.width*(et+1)/Ve)-Oe-2;C?ve.drawImage(w,0,0,w.width,w.width,Oe,0,qe,92):Ce(ve,st((et+.5)*b/Ve),qe,92,!0,Oe)}Pe("ticks").replaceChildren();let pe=Math.min(Math.floor(b),le<520?4:7);for(let et=0;et<=pe;et++){let Oe=document.createElement("span");Oe.textContent=je(Math.round(b*et/pe)).slice(0,5),Pe("ticks").append(Oe)}}new ResizeObserver(Y).observe(Pe("strip"));function ie(){se(!1),C=Pe("source").value==="photo",document.body.classList.toggle("photo",C),L.geometry!==x&&L.geometry.dispose(),L.geometry=C?I.clone():x,_=C?Array.from({length:120},(le,ve)=>ve/30):y,v=_.length,b=C?4:d,z=0,de=0;let R=L.geometry;Pe("stats").textContent=R.attributes.position.count.toLocaleString()+" \u9876\u70B9   \xB7   "+((R.index?.count||R.attributes.position.count)/3).toLocaleString()+" \u4E09\u89D2\u9762",Pe("badge").textContent=C?"\u9759\u6001":"\u540C\u6B65",k.canvas.height=C?Math.round(300*w.height/w.width):O,C&&k.drawImage(w,0,0,300,k.canvas.height),g.attach(U,C,R,M,_,b),z=-1,Ke(0),Y(),Pe("reset").click(),ae=!0}g=await Hp({scene:t,model:L,camera:n,canvas:i.domElement,play:se,seek:Ke,frame:()=>Math.max(z,0),time:()=>de,redraw:()=>ae=!0,resize:we,notify:ms,solid:o,portrait:()=>({person:U,photo:I,still:w,origin:m,faceUV:p,triangles:x.index.array}),viewMaterial:()=>h}),ie(),Y();let he=td({template:V,editor:g,notify:ms,replace(R,le,ve){g.wear()||document.querySelector("[data-tool=wear]").click(),U=R,w=le,p=ve.uv,M=ve.xyz,m=ve.origin,I.dispose(),I=x.clone(),I.attributes.position.array.set(M),I.computeVertexNormals(),Pe("faceType").value="real",ie(),Pe("faceType").dispatchEvent(new Event("change")),Pe("linCaption").textContent=R==="mona"?"\u8499\u5A1C\u4E3D\u838E":"\u6211\u7684\u5F62\u8C61",document.querySelector("aside").scrollTop=0}});nd({faces:he,source:i.domElement,paint:Me,save:br,wear:()=>!!g.wear(),rotate:R=>{n.position.sub(r.target).applyAxisAngle(n.up,R).add(r.target),r.update()}});function ce(){let R=location.hash.slice(1);([...document.querySelectorAll("[data-tool]")].find(ve=>ve.dataset.tool===R)||document.querySelector("[data-tool=wear]")).click()}ce(),g.wear()&&Pe("wearFaceZoom").click(),window.addEventListener("hashchange",ce),window.Android6M&&Pe("apk").remove();for(let R of["support","wechat"])Pe(R).onclick=()=>{Pe("qrTitle").textContent=R==="support"?"\u6253\u8D4F \xB7 \u5FAE\u4FE1 / \u652F\u4ED8\u5B9D":"\u5FAE\u4FE1 \xB7 Spinor_T",Pe("qrImage").src=R+".jpg",Pe("qr").showModal()};Pe("help").onclick=()=>document.querySelector("dialog").showModal(),Pe("close").onclick=()=>document.querySelector("dialog").close(),document.addEventListener("keydown",R=>{if(document.querySelector("dialog[open]")||R.ctrlKey||R.altKey||R.metaKey||["SELECT","INPUT"].includes(R.target.tagName)&&R.target.id!=="seek")return;let le={KeyR:"reset",KeyF:"full",Space:"play",ArrowLeft:"prev",ArrowRight:"next"}[R.code];le&&(g.allowPlay()||["reset","full"].includes(le))&&(R.preventDefault(),Pe(le).click())}),Pe("export").onclick=()=>{Pe("menu").hidden=!Pe("menu").hidden},document.addEventListener("click",R=>{R.target.closest("#export")||(Pe("menu").hidden=!0)});let Ae=()=>"6M-",ue=()=>Ae()+(g.wear()?"\u8BD5\u8863\u642D\u914D":g.sheep()?"\u798F\u6C14\u5C0F\u7F8A-"+(z+1):C?U==="mona"?"\u8499\u5A1C\u4E3D\u838E":"\u6211\u7684\u5F62\u8C61":"\u8868\u60C5-"+(z+1));Pe("shot").onclick=()=>{Me();let R=ue();i.domElement.toBlob(le=>br(le,R+".png"))};function Fe(R){let le=g.colors();return R.material=o.clone(),le&&(R.geometry.setAttribute("color",le.clone()),R.material.color.set(16777215),R.material.vertexColors=!0),R}function We(){if(se(!1),g.wear())return g.wear().clone();if(g.sheep())return g.sheep().clone();let R=L.geometry.clone();R.deleteAttribute("color");let le=Fe(new Rt(R,o));if(g.hair()){let ve=g.hair().clone();ve.material=ve.material.clone(),ve.material.map=null,le.add(ve)}return le}Pe("skinExport").onclick=async()=>{se(!1);let R=ue();try{let le=Fe(g.skin()),ve=await new oi().parseAsync(le,{binary:!0,animations:le.animations});br(new Blob([ve]),R+"-\u7ED1\u5B9A.glb"),ms("\u5DF2\u5BFC\u51FA\u9AA8\u9ABC\u4E0E\u8499\u76AE")}catch(le){console.error(le),ms("\u7ED1\u5B9A\u5BFC\u51FA\u5931\u8D25")}},Pe("obj").onclick=()=>{let R=We();g.sheep()?(R.scale.setScalar(1),R.updateMatrixWorld(!0)):(R.scale.setScalar(1e3),R.updateMatrixWorld(!0)),br(new Blob([new Xl().parse(R)]),ue()+"-\u6BEB\u7C73.obj")},Pe("glb").onclick=async()=>{let R=ue();br(new Blob([await new oi().parseAsync(We(),{binary:!0})]),R+".glb")},Pe("anim").onclick=async()=>{if(se(!1),g.sheep()){let R=g.lambClip(),le=await new oi().parseAsync(g.sheep(),{binary:!0,animations:[R]});br(new Blob([le]),Ae()+"\u798F\u6C14\u5C0F\u7F8A\u52A8\u753B.glb");return}ms("\u6B63\u5728\u751F\u6210\u52A8\u753B GLB\u2026"),setTimeout(()=>{br(_M(g.bake(),L.geometry.index.array,_,b,o.color,g.colors()),Ae()+(C?"\u9759\u6001\u59FF\u6001\u52A8\u753B.glb":"\u8868\u60C5\u52A8\u753B.glb")),ms("\u5DF2\u751F\u6210\u5B8C\u6574\u52A8\u753B")},60)};function He(R){if(Z){let le=de+Math.max(0,R-q)*parseFloat(Pe("speed").value)/1e3;q=R,le>=b&&(te?le%=b:se(!1)),Ke(le)}ae&&Me(),requestAnimationFrame(He)}Pe("loading").hidden=!0,requestAnimationFrame(He)}MM().catch(i=>{console.error(i),Pe("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u548C\u672C\u5730\u6587\u4EF6\uFF1A"+i.message});function _M({all:i,piece:e},t,n,r,s,o){let a=n.length,l=i.length/a,c=[],u=[],f=[],p=0;function m(M,x,S,I){let w=u.length;u.push({buffer:0,byteOffset:p,byteLength:M.byteLength,target:I});let N={bufferView:w,componentType:M instanceof Uint16Array?5123:5126,count:M.length/S,type:x};if(S===3){N.min=[1/0,1/0,1/0],N.max=[-1/0,-1/0,-1/0];for(let U=0;U<M.length;U++){let L=U%3;N.min[L]=Math.min(N.min[L],M[U]),N.max[L]=Math.max(N.max[L],M[U])}}c.push(M),p+=M.byteLength;let O=(4-p%4)%4;return O&&(c.push(new Uint8Array(O)),p+=O),f.push(N)-1}let g=i.slice(0,l),y={attributes:{POSITION:m(g,"VEC3",3,34962)},indices:m(t,"SCALAR",1,34963),material:0,targets:[]};o&&(y.attributes.COLOR_0=m(o.array,"VEC3",3,34962),s=new Be(16777215));let d=new Float32Array((a+1)*(a-1));for(let M=1;M<a;M++){let x=i.slice(M*l,(M+1)*l);for(let S=0;S<l;S++)x[S]-=g[S];y.targets.push({POSITION:m(x,"VEC3",3,34962)}),d[M*(a-1)+M-1]=1}d[d.length-1]=1;let h=new Float32Array([...n,r]),_=m(h,"SCALAR",1),b=m(d,"SCALAR",1);Object.assign(f[_],{min:[0],max:[h[a]]});let v={asset:{version:"2.0",generator:"6M"},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:"GNM Head"}],meshes:[{primitives:[y],weights:Array(a-1).fill(0)}],materials:[{doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:[...s.toArray(),1],metallicFactor:0,roughnessFactor:.73}}],animations:[{name:"Expression",samplers:[{input:_,output:b,interpolation:"STEP"}],channels:[{sampler:0,target:{node:0,path:"weights"}}]}],buffers:[{byteLength:p}],bufferViews:u,accessors:f};if(e){let M=e.mesh.geometry,x=M.attributes,S={POSITION:m(x.position.array,"VEC3",3,34962),NORMAL:m(x.normal.array,"VEC3",3,34962),COLOR_0:m(x.color.array,"VEC3",3,34962)};if(!(M.index.array instanceof Uint16Array))throw Error("\u53D1\u675F\u9876\u70B9\u8D85\u51FA\u7D22\u5F15\u8303\u56F4");v.meshes.push({primitives:[{attributes:S,indices:m(M.index.array,"SCALAR",1,34963),material:1}]}),v.materials.push({doubleSided:!0,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.64}}),v.nodes.push({name:"Hair",mesh:1,translation:e.translations.slice(0,3),rotation:e.rotations.slice(0,4)}),v.scenes[0].nodes.push(1);for(let[I,w,N]of[["translation",e.translations,3],["rotation",e.rotations,4]]){let O=m(new Float32Array([...w,...w.slice(-N)]),"VEC"+N,N),U=v.animations[0],L=U.samplers.length;U.samplers.push({input:_,output:O,interpolation:"STEP"}),U.channels.push({sampler:L,target:{node:1,path:I}})}v.buffers[0].byteLength=p}let A=JSON.stringify(v);for(;A.length%4;)A+=" ";return new Blob([new Uint32Array([1179937895,2,28+A.length+p,A.length,1313821514]),A,new Uint32Array([p,5130562]),...c],{type:"model/gltf-binary"})}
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
