var Qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function ec(i){let n=(i[99]+i[789])/2,r=(i[100]+i[790])/2,s=i[789]-i[99],a=i[790]-i[100],o=Math.hypot(s,a),l=s/o,c=a/o,u=(m,g)=>[((m-n)*l+(g-r)*c)/o,((g-r)*l-(m-n)*c)/o];return{d:o,c:l,s:c,local:u,point:m=>u(i[m*3],i[m*3+1]),world:(m,g)=>[n+o*(l*m-c*g),r+o*(c*m+l*g)]}}var Fa;async function sd(i,e,t,n,r){Fa??=new Float32Array(await(await fetch("face/reference.bin")).arrayBuffer());let s=ec(Fa),a=ec(t);if(a.d<44||a.c<.84||Math.abs(a.point(1)[0])>.23)throw Error("\u8BF7\u6B63\u5BF9\u955C\u5934\uFF0C\u9760\u8FD1\u4E00\u4E9B\u5E76\u4FDD\u6301\u53CC\u773C\u6C34\u5E73");let o=[];for(let y=0;y<468;y++){let[d,h]=s.point(y),[_,b]=a.point(y);o.push([d,h,_-d,b-h,(t[y*3+2]-t[101])/a.d-(Fa[y*3+2]-Fa[101])/s.d])}let[l,c,u]=e,f=1254,p=f*Math.sqrt(1.5),m=new Float32Array(i.length/3*2),g=i.slice();for(let y=0,d=0;y<g.length;y+=3,d+=2){let h=(u-i[y+2])/p,[_,b]=s.local(f/2+(l+i[y])/h,f/2+(c-i[y+1])/h),v=0,A=0,S=0,x=0;for(let I of o){let O=(_-I[0])**2+(b-I[1])**2;if(O>.2)continue;let C=(1-O*5)**2/(O+.003)**2;v+=C*I[2],A+=C*I[3],S+=C*I[4],x+=C}let M=1/(x+40);v*=M,A*=M,S*=M;let[R,w]=a.world(_+v,b+A);m[d]=Qt(R/n),m[d+1]=Qt(1-w/r);let P=Qt((i[y+2]-.003)/.055)*Qt((1.42-b)*4)*Qt((1.06-Math.abs(_))*4),N=s.d*h*P;g[y]+=N*Qt(v,-.16,.16)*.83,g[y+1]-=N*Qt(A,-.19,.19)*.83,g[y+2]-=N*Qt(S,-.15,.15)*.52}return{xyz:g,uv:m}}function Ua(i){let{point:e}=ec(i),t=(o,l)=>e(o)[1]-e(l)[1],n=(o,l)=>e(o)[0]-e(l)[0],r=(t(145,159)+t(374,386))*.5,s=(t(159,105)+t(386,334))*.5,a=e(1);return[Qt(t(14,13)*4.8),Qt((.077-r)*19),Qt((n(291,61)-.525)*4.1+(t(13,61)+t(13,291)-.06)*2),Qt((s-.22)*11),Qt((.405-n(291,61))*8),Qt((a[1]-.49)*1.2,-.22,.22),Qt(a[0]*1.05,-.38,.38),Qt(-Math.atan2(i[790]-i[100],i[789]-i[99]),-.32,.32)]}var At=i=>document.getElementById(i),cm=(i,e)=>Object.assign(document.createElement("canvas"),{width:i,height:e}),um=i=>new Promise((e,t)=>i.toBlob(n=>n?e(n):t(Error("\u65E0\u6CD5\u4FDD\u5B58\u56FE\u50CF")),"image/jpeg",.94));async function ad(i){let e=URL.createObjectURL(i);try{let t=new Image;return t.src=e,await t.decode(),t}finally{URL.revokeObjectURL(e)}}function fm(){return new Promise(i=>{try{let e=indexedDB.open("SixMLocalFaces",1);e.onupgradeneeded=()=>e.result.createObjectStore("media",{keyPath:"id"}),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}})}function od({template:i,replace:e,editor:t,notify:n}){let r=fm(),s=new Map,a=At("myFaces"),o=At("liveFeed"),l=At("faceStatus"),c,u,f="mona",p=!1,m=0,g=!1,y=0,d,h,_=0;async function b(C,...B){let U=await r;if(!U)throw Error("\u672C\u673A\u5B58\u50A8\u4E0D\u53EF\u7528");return new Promise((V,D)=>{let q=U.transaction("media",C==="getAll"?"readonly":"readwrite"),Y=q.objectStore("media")[C](...B);q.oncomplete=()=>V(Y.result),q.onabort=()=>D(Error("\u672C\u673A\u5B58\u50A8\u4E0D\u8DB3"))})}function v(C,B){return new Promise((U,V)=>{c??=new Worker("face/tracker.js");let D=()=>{clearTimeout(Y),u=null,c.onmessage=c.onerror=null},q=H=>{D(),c.terminate(),c=null,V(Error(H))},Y=setTimeout(()=>q("\u68C0\u6D4B\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5"),18e3);u=()=>q("\u5DF2\u505C\u6B62\u8DDF\u968F"),c.onmessage=H=>{H.data.error?q("\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u7F51\u9875"):(D(),U(H.data.a))},c.onerror=()=>q("\u65E0\u6CD5\u52A0\u8F7D\u4EBA\u8138\u68C0\u6D4B\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668"),c.postMessage({image:C,reset:B},[C])})}function A(){let C=s.get(f);a.replaceChildren(new Option("\u8499\u5A1C\u4E3D\u838E \xB7 \u793A\u4F8B","mona"),...Array.from(s.values(),B=>new Option(B.label,B.id))),a.value=f,At("eraseFace").hidden=!C,At("videoDrive").hidden=!C?.video,At("videoDrive").textContent=g&&d?"\u505C\u6B62\u89C6\u9891":"\u89C6\u9891\u9A71\u52A8",At("liveDrive").textContent=g&&!d?"\u505C\u6B62\u8DDF\u968F":"\u5B9E\u65F6\u8868\u60C5",At("linCaption").textContent=C?"\u4E2A\u4EBA\u7D20\u6750\u4EC5\u5728\u672C\u673A\u4FDD\u5B58\uFF0C\u53EF\u968F\u65F6\u5220\u9664":document.body.classList.contains("seated")?"\u8499\u5A1C\u4E3D\u838E \xB7 \u62D6\u52A8\u65CB\u8F6C\uFF0C\u6362\u88C5\u5207\u6362\u81F3\u7AD9\u59FF":"\u8499\u5A1C\u4E3D\u838E \xB7 \u5168\u8EAB\u8BD5\u8863",document.querySelector(".persona").textContent=C?"\u6211\u7684\u5F62\u8C61":"\u8499\u5A1C\u4E3D\u838E";for(let B of[a,At("eraseFace"),At("importFace"),At("liveDrive"),At("videoDrive"),At("shoot")])B.disabled=p}function S(){++m,o.cancelVideoFrameCallback?o.cancelVideoFrameCallback(y):cancelAnimationFrame(y),g&&u?.(),o.pause(),o.srcObject?.getTracks().forEach(C=>C.stop()),o.srcObject=null,o.removeAttribute("src"),o.load(),d&&URL.revokeObjectURL(d),d=null,At("livePane").hidden=!0,h=null,g&&(t.drive(null),l.textContent="\u5DF2\u505C\u6B62\u9A71\u52A8"),g=!1,A()}function x(C){l.textContent=C.message||"\u5904\u7406\u5931\u8D25\uFF0C\u8BF7\u66F4\u6362\u7D20\u6750",n(l.textContent)}async function M(C){let B=C?await ad(C.photo):i.picture,U=i;if(C){let D=await(await fetch("face/base.bin")).arrayBuffer(),q=Float32Array.from(new Int16Array(D,12),H=>H/12e4),Y=Array.from(new Float32Array(D,0,3));U=await sd(q,Y,C.points,B.width,B.height),U.origin=Y}let V=C?.id||"mona";e(V,B,U),f=V;try{localStorage.setItem("6m-current",f)}catch{}A(),l.textContent=C?"\u5DF2\u62DF\u5408 468 \u4E2A\u9762\u90E8\u70B9 \xB7 \u53EF\u6362\u53D1\u578B\u548C\u8BD5\u8863":""}let R=async C=>{if(!p){p=!0,S();try{await C()}catch(B){x(B)}finally{p=!1,A()}}};function w(C,B){let U=C.videoWidth||C.width,V=C.videoHeight||C.height,D=Math.min(1,B/Math.max(U,V)),q=cm(Math.max(1,Math.round(U*D)),Math.max(1,Math.round(V*D)));return q.getContext("2d").drawImage(C,0,0,q.width,q.height),q}function P(C,B,U){return new Promise((V,D)=>{let q=setTimeout(re,1e4);function Y(){clearTimeout(q),C.removeEventListener(B,H),C.removeEventListener("error",re)}function H(){Y(),V()}function re(){Y(),D(Error("\u65E0\u6CD5\u8BFB\u53D6\u89C6\u9891\uFF0C\u8BF7\u5C1D\u8BD5 MP4 \u6216 WebM"))}C.addEventListener(B,H),C.addEventListener("error",re),U()})}async function N(C,B){let U,V;try{B?(U=document.createElement("video"),U.muted=!0,U.playsInline=!0,V=URL.createObjectURL(C),await P(U,"loadeddata",()=>U.src=V)):U=await ad(C);let D,q=U.duration;for(let Y of B&&Number.isFinite(q)&&q>.2?[0,.25,.55,.8]:[0]){Y&&await P(U,"seeked",()=>U.currentTime=q*Y);let H=w(U,1440),re=await v(await createImageBitmap(H),!0);if(!re)continue;let X=Ua(re),ae=Math.abs(X[6])+Math.abs(X[7])+X[1]*.3+X[0]*.2;if((!D||ae<D.quality)&&(D={points:re,photo:await um(H),quality:ae}),ae<.08)break}if(!D)throw Error("\u672A\u68C0\u6D4B\u5230\u6E05\u6670\u4EBA\u8138\uFF0C\u8BF7\u6B63\u5BF9\u955C\u5934\u3001\u4FDD\u6301\u5149\u7EBF\u5145\u8DB3");return D}finally{V&&(U.removeAttribute("src"),U.load(),URL.revokeObjectURL(V))}}function I(C){return R(async()=>{l.textContent="\u6B63\u5728\u672C\u673A\u8BC6\u522B\u4EBA\u8138\u5E76\u62DF\u5408\u7F51\u683C\u2026";let B=C.type.startsWith("video/"),{points:U,photo:V}=await N(C,B),D="me-"+crypto.randomUUID(),q=(B?"\u89C6\u9891":"\u7167\u7247")+" \xB7 "+new Date().toLocaleString("zh-CN",{hour12:!1}),Y={id:D,label:q,photo:V,points:U,video:B?C:null};s.set(D,Y);try{await M(Y)}catch(H){throw s.delete(D),H}try{await b("put",Y)}catch{l.textContent="\u5DF2\u91CD\u5EFA\uFF0C\u5B58\u50A8\u4E0D\u53EF\u7528\uFF0C\u4EC5\u672C\u6B21\u4FDD\u7559"}At("wearFaceZoom").click(),B&&setTimeout(()=>{D===f&&!p&&!g&&O(C)},0)})}function O(C,B){if(p)return;S();let U=m;g=!0,l.textContent="\u6B63\u5728\u542F\u52A8\u8868\u60C5\u8DDF\u968F\u2026";let V=async()=>{if(C)d=URL.createObjectURL(C),o.src=d,o.loop=!0;else{let ve=await navigator.mediaDevices.getUserMedia({video:{...B?{deviceId:{exact:B}}:{facingMode:{ideal:"user"}},width:{ideal:640},height:{ideal:480}},audio:!1});if(U!==m){ve.getTracks().forEach(Le=>Le.stop());return}o.srcObject=ve,ve.getVideoTracks()[0].onended=()=>{U===m&&S()}}if(At("livePane").hidden=!1,o.classList.toggle("selfie",!C),A(),await o.play(),U!==m)return;At("wearFaceZoom").click();let D=s.get(f),q=D?Ua(D.points):null,Y=!0,H=0,re=performance.now(),X=0,ae=-1,pe=()=>o.requestVideoFrameCallback?o.requestVideoFrameCallback(ge):requestAnimationFrame(ge),ge=async(ve,Le)=>{if(U===m)try{let st=Le?.presentedFrames||o.getVideoPlaybackQuality?.().totalVideoFrames||o.currentTime;if(o.readyState>=2&&st!==ae){ae=st;let Ee=await createImageBitmap(o);if(U!==m){Ee.close();return}let Je=await v(Ee,Y);if(U!==m)return;if(Y=!1,Je){let tt=Ua(Je);if(q)for(let de of[0,2,3,4])tt[de]=Math.max(0,tt[de]-Math.min(.5,q[de]));h=tt.map((de,me)=>h?h[me]+(de-h[me])*(me===1?.86:.52):de),t.drive(h),X++,H=0;let le=performance.now();le-re>800&&(l.textContent=(C?"\u89C6\u9891":"\u76F8\u673A")+"\u8DDF\u968F \xB7 "+Math.round(X*1e3/(le-re))+" \u5E27/\u79D2",re=le,X=0)}else++H===4&&(t.drive(null),h=null,l.textContent="\u672A\u68C0\u6D4B\u5230\u4EBA\u8138\uFF0C\u8BF7\u6B63\u5BF9\u955C\u5934")}y=pe()}catch(st){U===m&&(S(),x(st))}};y=pe()};A(),V().catch(D=>{U===m&&(S(),x(Error(C?"\u65E0\u6CD5\u64AD\u653E\u8BE5\u89C6\u9891":"\u8BF7\u5141\u8BB8\u76F8\u673A\u6743\u9650\u5E76\u68C0\u67E5\u8BBE\u5907")))})}return At("liveDrive").onclick=()=>g&&!d?S():O(null,_),At("videoDrive").onclick=()=>g&&d?S():O(s.get(f)?.video),At("stopDrive").onclick=S,At("importFace").onclick=()=>At("mediaFile").click(),At("mediaFile").onchange=C=>{let B=C.target.files[0];C.target.value="",B&&I(B)},a.onchange=()=>{let C=a.value;R(()=>M(s.get(C)))},At("eraseFace").onclick=()=>{s.get(f)&&At("eraseDialog").showModal()},At("confirmErase").onclick=()=>{At("eraseDialog").close(),R(async()=>{let C=f;s.has(C)&&(await r&&await b("delete",C),s.delete(C),await M(null),await t.forget(C),c?.terminate(),c=null,l.textContent="\u672C\u673A\u7D20\u6750\u548C\u91CD\u5EFA\u7F16\u8F91\u5DF2\u5220\u9664\uFF0C\u5DF2\u6062\u590D\u793A\u4F8B")})},At("toolbox").addEventListener("click",C=>{g&&C.target.closest("[data-tool]")?.dataset.tool!=="wear"&&S()},!0),At("shoot").addEventListener("click",()=>{g&&S()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&g&&S()}),window.addEventListener("pagehide",S),A(),R(async()=>{let C;try{C=await b("getAll")}catch{return}for(let U of C)s.set(U.id,U);let B;try{B=s.get(localStorage.getItem("6m-current"))}catch{}B&&await M(B)}),{add:I,live:C=>{_=C,O(null,C)}}}function ld({faces:i,source:e,paint:t,save:n,wear:r,rotate:s}){let a=D=>document.getElementById(D),o=a("studio"),l=a("monitor"),c=a("cameraFeed"),u=l.getContext("2d",{alpha:!1}),f=a("shootNote"),p,m=0,g="user",y=!1,d,h,_=0,b,v,A=a("camList"),S="",x="",M=[],R=()=>a("shootSource").value==="model";function w(){let D=!!d;a("shootSource").disabled=D,A.hidden=R()||M.length<2,A.disabled=D,a("flipCam").hidden=R()||!y||!x&&M.length<2,a("flipCam").disabled=D,a("flipCam").textContent=x==="user"?"\u5207\u6362\u540E\u7F6E":x==="environment"?"\u5207\u6362\u524D\u7F6E":"\u4E0B\u4E2A\u6444\u50CF\u5934",a("retryCam").hidden=R()||y||D,a("cameraActions").hidden=R(),a("reconstruct").disabled=a("followCam").disabled=!y||D,a("snap").textContent=R()?"\u4FDD\u5B58\u622A\u56FE":"\u4EC5\u4FDD\u5B58\u7167\u7247",a("turntable").parentElement.hidden=!R(),a("toCloset").hidden=R()||!r(),a("toCloset").disabled=a("snap").disabled=!y||D,a("record").disabled=!y&&!D||!window.MediaRecorder||!l.captureStream,a("record").textContent=D?"\u505C\u6B62\u5F55\u50CF":"\u5F00\u59CB\u5F55\u50CF",a("record").classList.toggle("live",D)}function P(D){if(h=requestAnimationFrame(P),!y||D-_<32)return;R()&&(a("turntable").checked&&s(Math.min(60,D-_)*55e-5),t()),_=D;let q=R()?e:c;u.fillStyle="#1b242e",u.fillRect(0,0,l.width,l.height),(R()||c.readyState>=2)&&u.drawImage(q,0,0,l.width,l.height)}function N(){++m,y=!1,p?.getTracks().forEach(D=>D.stop()),p=null,c.srcObject=null,u.clearRect(0,0,l.width,l.height)}function I(){a("clip").pause(),a("clip").removeAttribute("src"),a("clip").load(),v&&URL.revokeObjectURL(v),v=null,a("result").hidden=!0,a("liveBox").hidden=!1}async function O(D,q){let Y=[];try{Y=(await navigator.mediaDevices.enumerateDevices()).filter(H=>H.kind==="videoinput"&&H.deviceId)}catch{}D===m&&(M=Y,A.replaceChildren(...M.map((H,re)=>new Option(H.label||"\u6444\u50CF\u5934 "+(re+1),H.deviceId))),A.value=q.getSettings().deviceId||M.find(H=>H.label===q.label)?.deviceId||"",w())}async function C(D=!1){let q=A.value;N(),w();let Y=m;a("retryCam").hidden=!0;let H=e.width,re=e.height;if(!R()){f.textContent="\u6B63\u5728\u8BF7\u6C42\u76F8\u673A\u6743\u9650\u2026";try{if(!navigator.mediaDevices?.getUserMedia)throw Error();let ae=Ee=>navigator.mediaDevices.getUserMedia({video:{...Ee,width:{ideal:1920},height:{ideal:1080}},audio:!1}),pe=Ee=>({deviceId:{exact:Ee}}),ge=M[(M.findIndex(Ee=>Ee.deviceId===q)+1)%M.length],ve;try{let Ee=D&&x?{facingMode:{exact:g}}:D&&ge?pe(ge.deviceId):S?pe(S):{facingMode:{ideal:g}};ve=await ae(Ee)}catch(Ee){if(Y!==m||!["OverconstrainedError","NotFoundError"].includes(Ee.name))throw Ee;if(D&&ge&&ge.deviceId!==q)ve=await ae(pe(ge.deviceId));else if(S&&!D)S="",ve=await ae({facingMode:{ideal:g}});else throw Ee}if(Y!==m||document.hidden){ve.getTracks().forEach(Ee=>Ee.stop()),Y===m&&w();return}p=ve;let Le=ve.getVideoTracks()[0],st=Le.getSettings();if(D&&q&&q===st.deviceId)throw new Error("same");if(x=st.facingMode||"",(x==="environment"||x==="user")&&(g=x),S=st.deviceId||"",c.srcObject=p,await c.play(),Y!==m)return;H=c.videoWidth,re=c.videoHeight,Le.onended=()=>{Y===m&&(B(),N(),w(),f.textContent="\u76F8\u673A\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")},O(Y,Le)}catch(ae){let pe=ae.name==="NotAllowedError";if(!pe)try{pe=(await navigator.permissions.query({name:"camera"})).state==="denied"}catch{}Y===m&&(N(),w(),f.textContent=pe?"\u8BF7\u5141\u8BB8\u76F8\u673A\u6743\u9650\u540E\u91CD\u65B0\u5F00\u542F\u3002":ae.name==="NotReadableError"?"\u6444\u50CF\u5934\u6B63\u88AB\u5360\u7528\u6216\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002":D?"\u672A\u627E\u5230\u53E6\u4E00\u679A\u53EF\u7528\u955C\u5934\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F\u76F8\u673A\u3002":"\u65E0\u6CD5\u5F00\u542F\u76F8\u673A\uFF0C\u8BF7\u68C0\u67E5\u8BBE\u5907\u548C HTTPS\u3002");return}}let X=Math.min(1,1280/Math.max(H,re));l.width=2*Math.max(1,Math.round(H*X/2)),l.height=2*Math.max(1,Math.round(re*X/2)),R()||u.drawImage(c,0,0,l.width,l.height),y=!0,w(),f.textContent=window.MediaRecorder&&l.captureStream?"\u4EC5\u5728\u672C\u673A\u5904\u7406 \xB7 \u65E0\u58F0\u5F55\u50CF\uFF0C\u6700\u957F 60 \u79D2":"\u6B64\u6D4F\u89C8\u5668\u4EC5\u652F\u6301\u62CD\u7167"}function B(){d?.state==="recording"&&d.stop(),clearInterval(b)}function U(){if(d){B();return}let D=[],q=l.captureStream(30),Y=performance.now(),H;try{let re=["video/mp4;codecs=avc1.42E01E","video/webm;codecs=vp8","video/webm","video/mp4"].find(ae=>MediaRecorder.isTypeSupported(ae));H=new MediaRecorder(q,{...re?{mimeType:re}:{},videoBitsPerSecond:25e5}),H.ondataavailable=ae=>{ae.data.size&&D.push(ae.data)},H.onstop=()=>{if(clearInterval(b),q.getTracks().forEach(ge=>ge.stop()),d=null,w(),!o.open)return;if(!D.length){f.textContent="\u672A\u5F55\u5230\u753B\u9762\uFF0C\u8BF7\u91CD\u8BD5";return}let ae=D[0].type||H.mimeType,pe=new Blob(D,{type:ae});N(),a("result").hidden=!1,a("liveBox").hidden=!0,v=URL.createObjectURL(pe),a("clip").src=v,a("buildVideo").hidden=R(),a("buildVideo").onclick=()=>{o.close(),i.add(pe)},a("saveVideo").onclick=()=>n(pe,"6M-"+Date.now()+(ae.includes("mp4")?".mp4":".webm"))},H.start(500),d=H,w();let X=()=>{let ae=Math.floor((performance.now()-Y)/1e3);f.textContent="\u25CF \u5F55\u50CF\u4E2D  "+ae+" / 60 \u79D2",ae>=60&&B()};b=setInterval(X,250),X()}catch{q.getTracks().forEach(re=>re.stop()),f.textContent="\u5F55\u50CF\u542F\u52A8\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7F16\u7801\u652F\u6301"}}a("shoot").onclick=()=>{d||(a("shootSource").value="camera",S="",x="",g="user",M=[],o.showModal(),C(),h=requestAnimationFrame(P))},a("shootSource").onchange=()=>C(),a("retryCam").onclick=()=>{S="",g="user",C()},A.onchange=()=>{S=A.value,C()},a("flipCam").onclick=()=>{g=x==="user"?"environment":"user",C(!0)};function V(D){if(!y||d)return;if(R())return l.toBlob(D);if(c.readyState<2||!c.videoWidth){f.textContent="\u8BF7\u7B49\u5F85\u76F8\u673A\u753B\u9762\u7A33\u5B9A\u540E\u91CD\u8BD5";return}let q=document.createElement("canvas");q.width=c.videoWidth,q.height=c.videoHeight,q.getContext("2d").drawImage(c,0,0),q.toBlob(D,"image/png")}a("reconstruct").onclick=()=>V(D=>{!D||!o.open||(o.close(),i.add(D))}),a("followCam").onclick=()=>{o.close(),N(),document.querySelector("[data-tool=wear]").click(),i.live(S)},a("snap").onclick=()=>V(D=>{D&&n(D,"6M-"+Date.now()+".png")}),a("toCloset").onclick=()=>V(D=>{if(!D||!o.open)return;let q=new DataTransfer;q.items.add(new File([D],"camera.png",{type:"image/png"})),a("garment").files=q.files,a("garment").dispatchEvent(new Event("change")),o.close()}),a("record").onclick=U,a("reshoot").onclick=()=>{I(),a("buildVideo").onclick=a("saveVideo").onclick=null,C()},o.oncancel=D=>{d&&(D.preventDefault(),B())},a("endShoot").onclick=()=>d?B():o.close(),o.onclose=()=>{B(),cancelAnimationFrame(h),N(),I(),a("buildVideo").onclick=a("saveVideo").onclick=null},document.addEventListener("visibilitychange",()=>{document.hidden&&o.open&&!R()&&p&&(B(),N(),w(),f.textContent="\u76F8\u673A\u5DF2\u6682\u505C\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F")}),window.addEventListener("pagehide",()=>{B(),N()})}var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},th=0,Hc=1,nh=2;var ca=1,ih=2,as=3,Wi=0,ln=1,xt=2,mr=0,os=1,Gc=2,Vc=3,qc=4,rh=5;var gr=100,sh=101,ah=102,oh=103,lh=104,ch=200,uh=201,fh=202,dh=203,Wc=204,Xc=205,hh=206,ph=207,mh=208,gh=209,xh=210,yh=211,vh=212,Sh=213,Mh=214,xo=0,yo=1,vo=2,Hr=3,So=4,Mo=5,_o=6,bo=7,Kc=0,_h=1,bh=2,ti=0,Zc=1,Yc=2,jc=3,Jc=4,Qc=5,$c=6,eu=7,Rc="attached",wh="detached",tu=300,bi=301,Xi=302,ua=303,fa=304,Gr=1e3,En=1001,Vr=1002,Dt=1003,ls=1004;var da=1005;var Kt=1006,Ko=1007;var wi=1008;var fn=1009,nu=1010,iu=1011,cs=1012,Zo=1013,Hn=1014,bn=1015,Gn=1016,Yo=1017,jo=1018,xr=1020,ru=35902,su=35899,au=1021,ou=1022,dn=1023,jn=1026,ni=1027,lu=1028,Jo=1029,Ki=1030,Qo=1031;var $o=1033,ha=33776,pa=33777,ma=33778,ga=33779,el=35840,tl=35841,nl=35842,il=35843,rl=36196,sl=37492,al=37496,ol=37488,ll=37489,xa=37490,cl=37491,ul=37808,fl=37809,dl=37810,hl=37811,pl=37812,ml=37813,gl=37814,xl=37815,yl=37816,vl=37817,Sl=37818,Ml=37819,_l=37820,bl=37821,wl=36492,Al=36494,Tl=36495,El=36283,Cl=36284,ya=36285,Rl=36286;var mi=2300,Oi=2301,po=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402,Ah=2500;var Th=3200;var va=0,Eh=1,Vn="",bt="srgb",Ds="srgb-linear",Ns="linear",wt="srgb";var mo=7680;var Ch=519,Rh=512,Ph=513,Ih=514,cu=515,Lh=516,Dh=517,uu=518,fu=519,Nh=35044;var du="300 es",Cn=2e3,qr=2001;function dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var hm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hm.Float16Array=Float16Array);function pm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){let i=Wr("canvas");return i.style.display="block",i}var cd={},Xr=null;function hu(...i){let e="THREE."+i.shift();Xr?Xr("log",e,...i):console.log(e,...i)}function Fh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Fh(i);let e="THREE."+i.shift();if(Xr)Xr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Fh(i);let e="THREE."+i.shift();if(Xr)Xr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rn(...i){let e=i.join(" ");e in cd||(cd[e]=!0,Ze(...i))}function Uh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Bh={[xo]:xo,[vo]:_o,[So]:So,[Hr]:Mo,[yo]:yo,[_o]:vo,[bo]:bo,[Mo]:Hr},kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Rs=Math.PI/180,Kr=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function mm(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function gm(i,e,t){return i!==e?(t-i)/(e-i):0}function Ps(i,e,t){return(1-t)*i+t*e}function xm(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))}function ym(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _m(i,e){return i+Math.random()*(e-i)}function bm(i){return i*(.5-Math.random())}function wm(i){i!==void 0&&(ud=i);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Am(i){return i*Rs}function Tm(i){return i*Kr}function Em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Cm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rm(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),p=a((e-n)/2),m=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*u,l*f,l*p,o*c);break;case"YZY":i.set(l*p,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*p,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*u,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dt={DEG2RAD:Rs,RAD2DEG:Kr,generateUUID:Ai,clamp:at,euclideanModulo:pu,mapLinear:mm,inverseLerp:gm,lerp:Ps,damp:xm,pingpong:ym,smoothstep:vm,smootherstep:Sm,randInt:Mm,randFloat:_m,randFloatSpread:bm,seededRandom:wm,degToRad:Am,radToDeg:Tm,isPowerOfTwo:Em,ceilPowerOfTwo:Cm,floorPowerOfTwo:Sa,setQuaternionFromProperEuler:Rm,normalize:zh,denormalize:kh},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[a+0],m=s[a+1],g=s[a+2],y=s[a+3];if(f!==y||l!==p||c!==m||u!==g){let d=l*p+c*m+u*g+f*y;d<0&&(p=-p,m=-m,g=-g,y=-y,d=-d);let h=1-o;if(d<.9995){let _=Math.acos(d),b=Math.sin(_);h=Math.sin(h*_)/b,o=Math.sin(o*_)/b,l=l*h+p*o,c=c*h+m*o,u=u*h+g*o,f=f*h+y*o}else{l=l*h+p*o,c=c*h+m*o,u=u*h+g*o,f=f*h+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+u*f+l*m-c*p,e[t+1]=l*g+u*p+c*f-o*m,e[t+2]=c*g+u*m+o*p-l*f,e[t+3]=u*g-o*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),p=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"YZX":this._x=p*u*f+c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f-p*m*g;break;case"XZY":this._x=p*u*f-c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f+p*m*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new W,fd=new Bt,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],m=n[5],g=n[8],y=r[0],d=r[3],h=r[6],_=r[1],b=r[4],v=r[7],A=r[2],S=r[5],x=r[8];return s[0]=a*y+o*_+l*A,s[3]=a*d+o*b+l*S,s[6]=a*h+o*v+l*x,s[1]=c*y+u*_+f*A,s[4]=c*d+u*b+f*S,s[7]=c*h+u*v+f*x,s[2]=p*y+m*_+g*A,s[5]=p*d+m*b+g*S,s[8]=p*h+m*v+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,p=o*l-u*s,m=c*s-a*l,g=t*f+n*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(o*n-r*a)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nc=new $e,dd=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vn?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:dd,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:dd,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),i}var ft=Pm();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Er,Zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=Wr("canvas")),Er.width=e.width,Er.height=e.height;let r=Er.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,gi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ic(r[a].image)):s.push(ic(r[a]))}else s=ic(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Lm=0,rc=new W,Zt=class i extends kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=En,r=En,s=Kt,a=wi,o=dn,l=fn,c=i.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ai(),this.name="",this.source=new gi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gr:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gr:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=tu;Zt.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],g=l[9],y=l[2],d=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(m+1)/2,A=(h+1)/2,S=(u+p)/4,x=(f+y)/4,M=(g+d)/4;return b>v&&b>A?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=S/n,s=x/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=M/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=x/s,r=M/s),this.set(n,r,s,t),this}let _=Math.sqrt((d-g)*(d-g)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(d-g)/_,this.y=(f-y)/_,this.z=(p-u)/_,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Zt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new gi(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends Zt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,a,o,l,c,u,f,p,m,g,y,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,p,m,g,y,d)}set(e,t,n,r,s,a,o,l,c,u,f,p,m,g,y,d){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=y,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Cr.setFromMatrixColumn(e,0).length(),s=1/Cr.setFromMatrixColumn(e,1).length(),a=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=a*u,m=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=p-y*c,t[9]=-o*l,t[2]=y-p*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p+y*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,m=l*f,g=c*u,y=c*f;t[0]=p-y*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=y-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,m=a*f,g=o*u,y=o*f;t[0]=l*u,t[4]=g*c-m,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-p*f,t[8]=g*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*f+g,t[10]=p-y*f}else if(e.order==="XZY"){let p=a*l,m=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=a*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Nm)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Pi.crossVectors(n,gn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Pi.crossVectors(n,gn)),Pi.normalize(),Ba.crossVectors(gn,Pi),r[0]=Pi.x,r[4]=Ba.x,r[8]=gn.x,r[1]=Pi.y,r[5]=Ba.y,r[9]=gn.y,r[2]=Pi.z,r[6]=Ba.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],m=n[13],g=n[2],y=n[6],d=n[10],h=n[14],_=n[3],b=n[7],v=n[11],A=n[15],S=r[0],x=r[4],M=r[8],R=r[12],w=r[1],P=r[5],N=r[9],I=r[13],O=r[2],C=r[6],B=r[10],U=r[14],V=r[3],D=r[7],q=r[11],Y=r[15];return s[0]=a*S+o*w+l*O+c*V,s[4]=a*x+o*P+l*C+c*D,s[8]=a*M+o*N+l*B+c*q,s[12]=a*R+o*I+l*U+c*Y,s[1]=u*S+f*w+p*O+m*V,s[5]=u*x+f*P+p*C+m*D,s[9]=u*M+f*N+p*B+m*q,s[13]=u*R+f*I+p*U+m*Y,s[2]=g*S+y*w+d*O+h*V,s[6]=g*x+y*P+d*C+h*D,s[10]=g*M+y*N+d*B+h*q,s[14]=g*R+y*I+d*U+h*Y,s[3]=_*S+b*w+v*O+A*V,s[7]=_*x+b*P+v*C+A*D,s[11]=_*M+b*N+v*B+A*q,s[15]=_*R+b*I+v*U+A*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],m=e[14],g=e[3],y=e[7],d=e[11],h=e[15],_=l*m-c*p,b=o*m-c*f,v=o*p-l*f,A=a*m-c*u,S=a*p-l*u,x=a*f-o*u;return t*(y*_-d*b+h*v)-n*(g*_-d*A+h*S)+r*(g*b-y*A+h*x)-s*(g*v-y*S+d*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],m=e[11],g=e[12],y=e[13],d=e[14],h=e[15],_=t*o-n*a,b=t*l-r*a,v=t*c-s*a,A=n*l-r*o,S=n*c-s*o,x=r*c-s*l,M=u*y-f*g,R=u*d-p*g,w=u*h-m*g,P=f*d-p*y,N=f*h-m*y,I=p*h-m*d,O=_*I-b*N+v*P+A*w-S*R+x*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/O;return e[0]=(o*I-l*N+c*P)*C,e[1]=(r*N-n*I-s*P)*C,e[2]=(y*x-d*S+h*A)*C,e[3]=(p*S-f*x-m*A)*C,e[4]=(l*w-a*I-c*R)*C,e[5]=(t*I-r*w+s*R)*C,e[6]=(d*v-g*x-h*b)*C,e[7]=(u*x-p*v+m*b)*C,e[8]=(a*N-o*w+c*M)*C,e[9]=(n*w-t*N-s*M)*C,e[10]=(g*S-y*v+h*_)*C,e[11]=(f*v-u*S-m*_)*C,e[12]=(o*R-a*P-l*M)*C,e[13]=(t*P-n*R+r*M)*C,e[14]=(y*b-g*A-d*_)*C,e[15]=(u*A-f*b+p*_)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,p=s*c,m=s*u,g=s*f,y=a*u,d=a*f,h=o*f,_=l*c,b=l*u,v=l*f,A=n.x,S=n.y,x=n.z;return r[0]=(1-(y+h))*A,r[1]=(m+v)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(m-v)*S,r[5]=(1-(p+h))*S,r[6]=(d+_)*S,r[7]=0,r[8]=(g+b)*x,r[9]=(d-_)*x,r[10]=(1-(p+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Cr.set(r[0],r[1],r[2]).length(),o=Cr.set(r[4],r[5],r[6]).length(),l=Cr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),On.copy(this);let c=1/a,u=1/o,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Cn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),m=(n+r)/(n-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===Cn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===qr)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Cn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),m=-(n+r)/(n-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===Cn)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===qr)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new W,On=new rt,Dm=new W(0,0,0),Nm=new W(1,1,1),Pi=new W,Ba=new W,gn=new W,pd=new rt,md=new Bt,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Om=0,gd=new W,Rr=new Bt,ci=new rt,ka=new W,Ss=new W,Fm=new W,Um=new Bt,xd=new W(1,0,0),yd=new W(0,1,0),vd=new W(0,0,1),Sd={type:"added"},Bm={type:"removed"},Pr={type:"childadded",child:null},sc={type:"childremoved",child:null},ac=!0,oc=!0,tn=class i extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Sn,n=new Bt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new $e}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(xd,e)}rotateY(e){return this.rotateOnAxis(yd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xd,e)}translateY(e){return this.translateOnAxis(yd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ka.copy(e):ka.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Ss,ka,this.up):ci.lookAt(ka,Ss,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),Rr.setFromRotationMatrix(ci),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bm),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oc=e}};tn.DEFAULT_UP=new W(0,1,0);var Gt=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let d=t.getJointPose(y,n),h=this._getHandJoint(c,y);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},$i={h:0,s:0,l:0};function lc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=pu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=lc(a,s,e+1/3),this.g=lc(a,s,e),this.b=lc(a,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Hh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return ft.workingToColorSpace(en.copy(this),e),Math.round(at(en.r*255,0,255))*65536+Math.round(at(en.g*255,0,255))*256+Math.round(at(en.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(en.copy(this),t);let n=en.r,r=en.g,s=en.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=bt){ft.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,r=en.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL($i),Fn.s===0&&(Fn.h=$i.h),$i.s===0&&($i.h=Fn.h);let n=Ps(Fn.h,$i.h,t),r=Ps(Fn.s,$i.s,t),s=Ps(Fn.l,$i.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new He;He.NAMES=Hh;var Fi=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new W,ui=new W,cc=new W,fi=new W,Ir=new W,Lr=new W,Md=new W,uc=new W,fc=new W,dc=new W,hc=new vt,pc=new vt,mc=new vt,Fs=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),ui.subVectors(n,t),cc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ui),l=Un.dot(cc),c=ui.dot(ui),u=ui.dot(cc),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let p=1/f,m=(c*l-o*u)*p,g=(a*u-o*l)*p;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return hc.setScalar(0),pc.setScalar(0),mc.setScalar(0),hc.fromBufferAttribute(e,t),pc.fromBufferAttribute(e,n),mc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hc,s.x),a.addScaledVector(pc,s.y),a.addScaledVector(mc,s.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),ui.subVectors(e,t),Un.cross(ui).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Un.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Ir.subVectors(r,n),Lr.subVectors(s,n),uc.subVectors(e,n);let l=Ir.dot(uc),c=Lr.dot(uc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,r);let u=Ir.dot(fc),f=Lr.dot(fc);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ir,a);dc.subVectors(e,s);let m=Ir.dot(dc),g=Lr.dot(dc);if(g>=0&&m<=g)return t.copy(s);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Lr,o);let d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return Md.subVectors(s,r),o=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(Md,o);let h=1/(d+y+p);return a=y*h,o=p*h,t.copy(n).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(s,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(e.matrixWorld),this.union(za)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ms),Ha.subVectors(this.max,Ms),Dr.subVectors(e.a,Ms),Nr.subVectors(e.b,Ms),Or.subVectors(e.c,Ms),!gc(zm,Dr,Nr,Or,Ha)))return!1;Ii.subVectors(Nr,Dr),Li.subVectors(Or,Nr),er.subVectors(Dr,Or);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-er.z,er.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,er.z,0,-er.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-er.y,er.x,0];return gc(t,Dr,Nr,Or,Ha)?(Ga.crossVectors(Ii,Li),t=[Ga.x,Ga.y,Ga.z],gc(t,Dr,Nr,Or,Ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new W,new W,new W,new W,new W,new W,new W,new W],Bn=new W,za=new xi,Dr=new W,Nr=new W,Or=new W,Ii=new W,Li=new W,er=new W,Ms=new W,Ha=new W,Ga=new W,tr=new W,zm=[1,0,0,0,1,0,0,0,1];function gc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){tr.fromArray(i,s);let o=r.x*Math.abs(tr.x)+r.y*Math.abs(tr.y)+r.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=n.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var zt=new W,Va=new ye,Hm=0,Et=class extends kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zh(e,this.array)}};var sr=class extends Et{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Us=class extends Et{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gm=new xi,_s=new W,xc=new W,yi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_s,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(xc)),this.expandByPoint(_s.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vm=0,Tn=new rt,yc=new tn,Fr=new W,xn=new xi,bs=new xi,Zn=new W,qa=new W,Wa=new W,gt=class i extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dm(e)?Us:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,xn.min),Wa.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(qa.addVectors(xn.min,bs.min),Wa.addVectors(xn.max,bs.max),xn.expandByPoint(qa),xn.expandByPoint(Wa)):(xn.expandByPoint(bs.min),xn.expandByPoint(bs.max))}xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Zn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zn.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(e,c),Zn.add(Fr)),r=Math.max(r,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Et(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new W,l[R]=new W;let u=new W,f=new W,p=new W,m=new ye,g=new ye,y=new ye,d=new W,h=new W;function _(R,w,P){c[R]=c[w]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),p.fromBufferAttribute(n,P),m.fromBufferAttribute(s,R),g.fromBufferAttribute(s,w),y.fromBufferAttribute(s,P),f.sub(u),p.sub(u),g.sub(m),y.sub(m);let N=1/(g.x*y.y-y.x*g.y);isFinite(N)&&(d.copy(f).multiplyScalar(y.y).addScaledVector(p,-g.y).multiplyScalar(N),h.copy(p).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(N),o[R].add(d),o[w].add(d),o[P].add(d),l[R].add(h),l[w].add(h),l[P].add(h))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,w=b.length;R<w;++R){let P=b[R],N=P.start,I=P.count;for(let O=N,C=Math.min(e.count,N+I);O<C;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new W,A=new W,S=new W,x=new W;function M(R){S.fromBufferAttribute(r,R),x.copy(S);let w=o[R];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,w);let N=A.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,N)}for(let R=0,w=n.count;R<w;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),y=e.getX(p+1),d=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,d),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,f=o.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let y=0,d=l.length;y<d;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new Et(p,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){let p=c[u],m=e(p,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vc=new W,qm=new W,Wm=new $e,on=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vc.subVectors(n,t).cross(qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(vc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),r=this.coplanarPoint(vc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,Jn=class extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=os,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new on().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var hi=new W,Sc=new W,Xa=new W,Ka=new W,vi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sc.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Sc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Xa),o=Ka.dot(this.direction),l=-Ka.dot(Xa),c=Ka.lengthSq(),u=Math.abs(1-a*a),f,p,m,g;if(u>0)if(f=a*l-o,p=a*o-l,g=s*u,f>=0)if(p>=-g)if(p<=g){let y=1/u;f*=y,p*=y,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-s,-l),s),m=p*(p+2*l)+c):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+p*(p+2*l)+c);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Sc).addScaledVector(Xa,p),m}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),r=hi.dot(hi)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,p=e.y-a.y,m=e.z-a.z,g=t.x-a.x,y=t.y-a.y,d=t.z-a.z,h=n.x-a.x,_=n.y-a.y,b=n.z-a.z,v=Math.abs(l),A=Math.abs(c),S=Math.abs(u),x,M,R,w,P,N,I,O,C,B,U,V;if(v>=A&&v>=S?(R=l,N=f,C=g,V=h,l>=0?(x=c,M=u,w=p,P=m,I=y,O=d,B=_,U=b):(x=u,M=c,w=m,P=p,I=d,O=y,B=b,U=_)):A>=S?(R=c,N=p,C=y,V=_,c>=0?(x=u,M=l,w=m,P=f,I=d,O=g,B=b,U=h):(x=l,M=u,w=f,P=m,I=g,O=d,B=h,U=b)):(R=u,N=m,C=d,V=b,u>=0?(x=l,M=c,w=f,P=p,I=g,O=y,B=h,U=_):(x=c,M=l,w=p,P=f,I=y,O=g,B=_,U=h)),R===0)return null;let D=x/R,q=M/R,Y=1/R,H=w-D*N,re=P-q*N,X=I-D*C,ae=O-q*C,pe=B-D*V,ge=U-q*V,ve=pe*ae-ge*X,Le=H*ge-re*pe,st=X*re-ae*H;if(r){if(ve<0||Le<0||st<0)return null}else if((ve<0||Le<0||st<0)&&(ve>0||Le>0||st>0))return null;let Ee=ve+Le+st;if(Ee===0)return null;let Je=Y*(ve*N+Le*C+st*V);return(Ee>0?Je<0:Je>0)?null:this.at(Je/Ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_d=new rt,nr=new vi,Za=new yi,bd=new W,Ya=new W,ja=new W,Ja=new W,wd=new W,Ad=new W,Td=new W,Qa=new ye,$a=new ye,eo=new ye,Mc=new vt,to=new vt,Ed=new W,no=new W,Tt=class extends tn{constructor(e=new gt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Mc.fromBufferAttribute(a[c],t),o?to.addScaledVector(Mc,f):to.addScaledVector(Mc.sub(n),f))}n.add(to)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),nr.copy(e.ray).recast(e.near),!(Za.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Za,bd)===null||nr.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(_d.copy(s).invert(),nr.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,A=b;v<A;v+=3){let S=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);r=io(this,h,e,n,c,u,f,S,x,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let _=o.getX(d),b=o.getX(d+1),v=o.getX(d+2);r=io(this,a,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=p.length;g<y;g++){let d=p[g],h=a[d.materialIndex],_=Math.max(d.start,m.start),b=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let v=_,A=b;v<A;v+=3){let S=v,x=v+1,M=v+2;r=io(this,h,e,n,c,u,f,S,x,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let d=g,h=y;d<h;d+=3){let _=d,b=d+1,v=d+2;r=io(this,a,e,n,c,u,f,_,b,v),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}};function Km(i,e,t,n,r,s,a,o){let l;if(e.side===ln?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Wi,o),l===null)return null;no.copy(o),no.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:i}}function io(i,e,t,n,r,s,a,o,l,c){i.getVertexAttribute("position",o,Ya),i.getVertexAttribute("position",l,ja),i.getVertexAttribute("position",c,Ja);let u=Km(i,e,t,n,Ya,ja,Ja,Ed);if(u){let f=new W;Fs.getBarycoord(Ed,Ya,ja,Ja,f),r&&(i.getVertexAttribute("uv",o,Qa),i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,eo),u.uv=new ye().addScaledVector(Qa,f.x).addScaledVector($a,f.y).addScaledVector(eo,f.z)),s&&(i.getVertexAttribute("uv1",o,Qa),i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,eo),u.uv1=new ye().addScaledVector(Qa,f.x).addScaledVector($a,f.y).addScaledVector(eo,f.z)),a&&(i.getVertexAttribute("normal",o,wd),i.getVertexAttribute("normal",l,Ad),i.getVertexAttribute("normal",c,Td),u.normal=new W().addScaledVector(wd,f.x).addScaledVector(Ad,f.y).addScaledVector(Td,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new W,materialIndex:0};Fs.getNormal(Ya,ja,Ja,p.normal),u.face=p,u.barycoord=f}return u}var ws=new vt,Cd=new vt,Rd=new vt,Pd=new vt,As=new vt,ro=new W,_c=new yi,Id=new rt,bc=new vi,Bs=class extends Tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rc,this.bindMatrix=new rt,this.bindMatrixInverse=new rt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ro),this.boundingSphere.expandByPoint(ro)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(r),e.ray.intersectsSphere(_c)!==!1&&(Id.copy(r).invert(),bc.copy(e.ray).applyMatrix4(Id),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(As.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,As),n.x=As.x,n.y=As.y,n.z=As.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Cd.fromBufferAttribute(r.attributes.skinIndex,e),Rd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ws.copy(t),t.set(0,0,0,0)):(ws.set(t.x,t.y,t.z,1),t.set(0,0,0)),ws.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Rd.getComponent(s);if(a!==0){let o=Cd.getComponent(s);Pd.copy(ws).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Pd,a)}}return t.isVector4&&(t.w=ws.w),t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends tn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ks=class extends Zt{constructor(e=null,t=1,n=1,r,s,a,o,l,c=Dt,u=Dt,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ld=new rt,Zm=new rt,zs=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new rt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new rt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Zm;Ld.multiplyMatrices(o,t[s]),Ld.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ks(t,e,e,dn,bn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ze("Skeleton: No bone found with UUID:",s),a=new Jr),this.bones.push(a),this.boneInverses.push(new rt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let a=t[r];e.bones.push(a.uuid);let o=n[r];e.boneInverses.push(o.toArray())}return e}};var ir=new yi,Ym=new ye(.5,.5),so=new W,Ui=class{constructor(e=new on,t=new on,n=new on,r=new on,s=new on,a=new on){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],m=s[7],g=s[8],y=s[9],d=s[10],h=s[11],_=s[12],b=s[13],v=s[14],A=s[15];if(r[0].setComponents(c-a,m-u,h-g,A-_).normalize(),r[1].setComponents(c+a,m+u,h+g,A+_).normalize(),r[2].setComponents(c+o,m+f,h+y,A+b).normalize(),r[3].setComponents(c-o,m-f,h-y,A-b).normalize(),n)r[4].setComponents(l,p,d,v).normalize(),r[5].setComponents(c-l,m-p,h-d,A-v).normalize();else if(r[4].setComponents(c-l,m-p,h-d,A-v).normalize(),t===Cn)r[5].setComponents(c+l,m+p,h+d,A+v).normalize();else if(t===qr)r[5].setComponents(l,p,d,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Ym.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(so.x=r.normal.x>0?e.max.x:e.min.x,so.y=r.normal.y>0?e.max.y:e.min.y,so.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new rt,To=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Dd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ui),n[r].setFromProjectionMatrix(Dd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ui),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ar=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eo=new W,Co=new W,Nd=new rt,Ts=new vi,ao=new yi,wc=new W,Od=new W,Ro=class extends tn{constructor(e=new gt,t=new ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Eo.fromBufferAttribute(t,r-1),Co.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Eo.distanceTo(Co);e.setAttribute("lineDistance",new je(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),ao.radius+=s,e.ray.intersectsSphere(ao)===!1)return;Nd.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Nd);let o=s/r.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let m=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=m,d=g-1;y<d;y+=c){let h=u.getX(y),_=u.getX(y+1),b=oo(this,e,Ts,l,h,_,y);b&&t.push(b)}if(this.isLineLoop){let y=u.getX(g-1),d=u.getX(m),h=oo(this,e,Ts,l,y,d,g-1);h&&t.push(h)}}else{let m=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let y=m,d=g-1;y<d;y+=c){let h=oo(this,e,Ts,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=oo(this,e,Ts,l,g-1,m,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function oo(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,r),Co.fromBufferAttribute(o,s),t.distanceSqToSegment(Eo,Co,wc,Od)>n)return;wc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:Od.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Fd=new W,Ud=new W,Qr=class extends Ro{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Fd.fromBufferAttribute(t,r),Ud.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Fd.distanceTo(Ud);e.setAttribute("lineDistance",new je(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bi=class extends Zt{constructor(e=[],t,n,r,s,a,o,l,c,u,f,p){super(null,a,o,l,c,u,r,s,f,p),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}};var Hs=class extends Zt{constructor(e=[],t=bi,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zn=class extends Zt{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Zt{constructor(e,t,n=Hn,r,s,a,o=Dt,l=Dt,c,u=jn,f=1){if(u!==jn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gs=class extends Si{constructor(e,t=Hn,n=bi,r,s,a=Dt,o=Dt,l,c=jn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vs=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends gt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],f=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(f,2));function g(y,d,h,_,b,v,A,S,x,M,R){let w=v/x,P=A/M,N=v/2,I=A/2,O=S/2,C=x+1,B=M+1,U=0,V=0,D=new W;for(let q=0;q<B;q++){let Y=q*P-I;for(let H=0;H<C;H++){let re=H*w-N;D[y]=re*_,D[d]=Y*b,D[h]=O,c.push(D.x,D.y,D.z),D[y]=0,D[d]=0,D[h]=S>0?1:-1,u.push(D.x,D.y,D.z),f.push(H/x),f.push(1-q/M),U+=1}}for(let q=0;q<M;q++)for(let Y=0;Y<x;Y++){let H=p+Y+C*q,re=p+Y+C*(q+1),X=p+(Y+1)+C*(q+1),ae=p+(Y+1)+C*q;l.push(H,re,ae),l.push(re,X,ae),V+=6}o.addGroup(m,V,R),m+=V,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let u=n[r],p=n[r+1]-u,m=(a-u)/p;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ye:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],a=[],o=new W,l=new rt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(at(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(at(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$r=class extends _n{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*f+this.aX,c=p*f+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Po=class extends $r{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gu(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,f){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+f)+(l-o)/f;p*=u,m*=u,r(a,o,p,m)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Bd=new W,kd=new W,Ac=new gu,Tc=new gu,Ec=new gu,Qn=class extends _n{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(kd.subVectors(r[0],r[1]).add(r[0]),c=kd);let f=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Bd.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),y=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(u),m);y<1e-4&&(y=1),g<1e-4&&(g=y),d<1e-4&&(d=y),Ac.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,y,d),Tc.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,y,d),Ec.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,y,d)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),Tc.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Ec.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Ac.calc(l),Tc.calc(l),Ec.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function jm(i,e){let t=1-i;return t*t*e}function Jm(i,e){return 2*(1-i)*i*e}function Qm(i,e){return i*i*e}function Is(i,e,t,n){return jm(i,e)+Jm(i,t)+Qm(i,n)}function $m(i,e){let t=1-i;return t*t*t*e}function e0(i,e){let t=1-i;return 3*t*t*i*e}function t0(i,e){return 3*(1-i)*i*i*e}function n0(i,e){return i*i*i*e}function Ls(i,e,t,n,r){return $m(i,e)+e0(i,t)+t0(i,n)+n0(i,r)}var qs=class extends _n{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ls(e,r.x,s.x,a.x,o.x),Ls(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends _n{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(Ls(e,r.x,s.x,a.x,o.x),Ls(e,r.y,s.y,a.y,o.y),Ls(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends _n{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends _n{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xs=class extends _n{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends _n{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(Is(e,r.x,s.x,a.x),Is(e,r.y,s.y,a.y),Is(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(zd(o,l.x,c.x,u.x,f.x),zd(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Do=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:Qn,CubicBezierCurve:qs,CubicBezierCurve3:Io,EllipseCurve:$r,LineCurve:Ws,LineCurve3:Lo,QuadraticBezierCurve:Xs,QuadraticBezierCurve3:Ks,SplineCurve:Zs}),No=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Do[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Do[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ys=class extends No{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ws(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Xs(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new qs(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new $r(e,t,n,r,s,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},or=class extends Ys{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ys().fromJSON(r))}return this}};function i0(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Gh(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=l0(i,e,s,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let p=t;p<r;p+=t){let m=i[p],g=i[p+1];m<o&&(o=m),g<l&&(l=g),m>u&&(u=m),g>f&&(f=g)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return js(s,a,t,o,l,c,0),a}function Gh(i,e,t,n,r){let s;if(r===v0(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Hd(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Hd(a/n|0,i[a],i[a+1],s);return s&&es(s,s.next)&&(Qs(s),s=s.next),s}function lr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(es(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,r,s,a){if(!i)return;!a&&s&&h0(i,n,r,s);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?s0(i,n,r,s):r0(i)){e.push(l.i,i.i,c.i),Qs(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=a0(lr(i),e),js(i,e,t,n,r,s,2)):a===2&&o0(i,e,t,n,r,s):js(lr(i),e,t,n,r,s,1);break}}}function r0(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(r,s,a),f=Math.min(o,l,c),p=Math.max(r,s,a),m=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=m&&Es(r,o,s,l,a,c,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function s0(i,e,t,n){let r=i.prev,s=i,a=i.next;if(Ot(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,f=s.y,p=a.y,m=Math.min(o,l,c),g=Math.min(u,f,p),y=Math.max(o,l,c),d=Math.max(u,f,p),h=Nc(m,g,e,t,n),_=Nc(y,d,e,t,n),b=i.prevZ,v=i.nextZ;for(;b&&b.z>=h&&v&&v.z<=_;){if(b.x>=m&&b.x<=y&&b.y>=g&&b.y<=d&&b!==r&&b!==a&&Es(o,u,l,f,c,p,b.x,b.y)&&Ot(b.prev,b,b.next)>=0||(b=b.prevZ,v.x>=m&&v.x<=y&&v.y>=g&&v.y<=d&&v!==r&&v!==a&&Es(o,u,l,f,c,p,v.x,v.y)&&Ot(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;b&&b.z>=h;){if(b.x>=m&&b.x<=y&&b.y>=g&&b.y<=d&&b!==r&&b!==a&&Es(o,u,l,f,c,p,b.x,b.y)&&Ot(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;v&&v.z<=_;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=d&&v!==r&&v!==a&&Es(o,u,l,f,c,p,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function a0(i,e){let t=i;do{let n=t.prev,r=t.next.next;!es(n,r)&&qh(n,t,t.next,r)&&Js(n,r)&&Js(r,n)&&(e.push(n.i,t.i,r.i),Qs(t),Qs(t.next),t=i=r),t=t.next}while(t!==i);return lr(t)}function o0(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&g0(a,o)){let l=Wh(a,o);a=lr(a,a.next),l=lr(l,l.next),js(a,e,t,n,r,s,0),js(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function l0(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=Gh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),r.push(m0(c))}r.sort(c0);for(let s=0;s<r.length;s++)t=u0(r[s],t);return t}function c0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function u0(i,e){let t=f0(i,e);if(!t)return e;let n=Wh(t,i);return lr(n,n.next),lr(t,t.next)}function f0(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(es(i,t))return t;do{if(es(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vh(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Js(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&d0(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function d0(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function h0(i,e,t,n){let r=i;do r.z===0&&(r.z=Nc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,p0(r)}function p0(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Nc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function m0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Vh(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function Es(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Vh(i,e,t,n,r,s,a,o)}function g0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!x0(i,e)&&(Js(i,e)&&Js(e,i)&&y0(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||es(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function es(i,e){return i.x===e.x&&i.y===e.y}function qh(i,e,t,n){let r=co(Ot(i,e,t)),s=co(Ot(i,e,n)),a=co(Ot(t,n,i)),o=co(Ot(t,n,e));return!!(r!==s&&a!==o||r===0&&lo(i,t,e)||s===0&&lo(i,n,e)||a===0&&lo(t,i,n)||o===0&&lo(t,e,n))}function lo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function co(i){return i>0?1:i<0?-1:0}function x0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&qh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Js(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function y0(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wh(i,e){let t=Oc(i.i,i.x,i.y),n=Oc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Hd(i,e,t,n){let r=Oc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v0(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var Fc=class{static triangulate(e,t,n=2){return i0(e,t,n)}},rr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Gd(e),Vd(n,e);let a=e.length;t.forEach(Gd);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Vd(n,t[l]);let o=Fc.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Gd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ts=class i extends gt{constructor(e=new or([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:S0,b,v=!1,A,S,x,M;if(h){b=h.getSpacedPoints(u),v=!0,p=!1;let le=h.isCatmullRomCurve3?h.closed:!1;A=h.computeFrenetFrames(u,le),S=new W,x=new W,M=new W}p||(d=0,m=0,g=0,y=0);let R=o.extractPoints(c),w=R.shape,P=R.holes;!rr.isClockWise(w)&&(w=w.reverse());for(let le=0,de=P.length;le<de;le++){let me=P[le];rr.isClockWise(me)&&(P[le]=me.reverse())}function I(le){let me=10000000000000001e-36,Be=le[0];for(let j=1;j<=le.length;j++){let xe=j%le.length,ue=le[xe],Oe=ue.x-Be.x,Ue=ue.y-Be.y,ze=Oe*Oe+Ue*Ue,G=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(Be.x),Math.abs(Be.y)),ne=me*G*G;if(ze<=ne){le.splice(xe,1),j--;continue}Be=ue}}I(w),P.forEach(I);let O=P.length,C=w;for(let le=0;le<O;le++){let de=P[le];w=w.concat(de)}function B(le,de,me){return de||Qe("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(de,me)}let U=w.length;function V(le,de,me){let Be,j,xe,ue=le.x-de.x,Oe=le.y-de.y,Ue=me.x-le.x,ze=me.y-le.y,G=ue*ue+Oe*Oe,ne=ue*ze-Oe*Ue;if(Math.abs(ne)>Number.EPSILON){let se=Math.sqrt(G),_e=Math.sqrt(Ue*Ue+ze*ze),fe=de.x-Oe/se,nt=de.y+ue/se,Ae=me.x-ze/_e,Ke=me.y+Ue/_e,L=((Ae-fe)*ze-(Ke-nt)*Ue)/(ue*ze-Oe*Ue);Be=fe+ue*L-le.x,j=nt+Oe*L-le.y;let T=Be*Be+j*j;if(T<=2)return new ye(Be,j);xe=Math.sqrt(T/2)}else{let se=!1;ue>Number.EPSILON?Ue>Number.EPSILON&&(se=!0):ue<-Number.EPSILON?Ue<-Number.EPSILON&&(se=!0):Math.sign(Oe)===Math.sign(ze)&&(se=!0),se?(Be=-Oe,j=ue,xe=Math.sqrt(G)):(Be=ue,j=Oe,xe=Math.sqrt(G/2))}return new ye(Be/xe,j/xe)}let D=[];for(let le=0,de=C.length,me=de-1,Be=le+1;le<de;le++,me++,Be++)me===de&&(me=0),Be===de&&(Be=0),D[le]=V(C[le],C[me],C[Be]);let q=[],Y,H=D.concat();for(let le=0,de=O;le<de;le++){let me=P[le];Y=[];for(let Be=0,j=me.length,xe=j-1,ue=Be+1;Be<j;Be++,xe++,ue++)xe===j&&(xe=0),ue===j&&(ue=0),Y[Be]=V(me[Be],me[xe],me[ue]);q.push(Y),H=H.concat(Y)}let re;if(d===0)re=rr.triangulateShape(C,P);else{let le=[],de=[];for(let me=0;me<d;me++){let Be=me/d,j=m*Math.cos(Be*Math.PI/2),xe=g*Math.sin(Be*Math.PI/2)+y;for(let ue=0,Oe=C.length;ue<Oe;ue++){let Ue=B(C[ue],D[ue],xe);Le(Ue.x,Ue.y,-j),Be===0&&le.push(Ue)}for(let ue=0,Oe=O;ue<Oe;ue++){let Ue=P[ue];Y=q[ue];let ze=[];for(let G=0,ne=Ue.length;G<ne;G++){let se=B(Ue[G],Y[G],xe);Le(se.x,se.y,-j),Be===0&&ze.push(se)}Be===0&&de.push(ze)}}re=rr.triangulateShape(le,de)}let X=re.length,ae=g+y;for(let le=0;le<U;le++){let de=p?B(w[le],H[le],ae):w[le];v?(x.copy(A.normals[0]).multiplyScalar(de.x),S.copy(A.binormals[0]).multiplyScalar(de.y),M.copy(b[0]).add(x).add(S),Le(M.x,M.y,M.z)):Le(de.x,de.y,0)}for(let le=1;le<=u;le++)for(let de=0;de<U;de++){let me=p?B(w[de],H[de],ae):w[de];v?(x.copy(A.normals[le]).multiplyScalar(me.x),S.copy(A.binormals[le]).multiplyScalar(me.y),M.copy(b[le]).add(x).add(S),Le(M.x,M.y,M.z)):Le(me.x,me.y,f/u*le)}for(let le=d-1;le>=0;le--){let de=le/d,me=m*Math.cos(de*Math.PI/2),Be=g*Math.sin(de*Math.PI/2)+y;for(let j=0,xe=C.length;j<xe;j++){let ue=B(C[j],D[j],Be);Le(ue.x,ue.y,f+me)}for(let j=0,xe=P.length;j<xe;j++){let ue=P[j];Y=q[j];for(let Oe=0,Ue=ue.length;Oe<Ue;Oe++){let ze=B(ue[Oe],Y[Oe],Be);v?Le(ze.x,ze.y+b[u-1].y,b[u-1].x+me):Le(ze.x,ze.y,f+me)}}}pe(),ge();function pe(){let le=r.length/3;if(p){let de=0,me=U*de;for(let Be=0;Be<X;Be++){let j=re[Be];st(j[2]+me,j[1]+me,j[0]+me)}de=u+d*2,me=U*de;for(let Be=0;Be<X;Be++){let j=re[Be];st(j[0]+me,j[1]+me,j[2]+me)}}else{for(let de=0;de<X;de++){let me=re[de];st(me[2],me[1],me[0])}for(let de=0;de<X;de++){let me=re[de];st(me[0]+U*u,me[1]+U*u,me[2]+U*u)}}n.addGroup(le,r.length/3-le,0)}function ge(){let le=r.length/3,de=0;ve(C,de),de+=C.length;for(let me=0,Be=P.length;me<Be;me++){let j=P[me];ve(j,de),de+=j.length}n.addGroup(le,r.length/3-le,1)}function ve(le,de){let me=le.length;for(;--me>=0;){let Be=me,j=me-1;j<0&&(j=le.length-1);for(let xe=0,ue=u+d*2;xe<ue;xe++){let Oe=U*xe,Ue=U*(xe+1),ze=de+Be+Oe,G=de+j+Oe,ne=de+j+Ue,se=de+Be+Ue;Ee(ze,G,ne,se)}}}function Le(le,de,me){l.push(le),l.push(de),l.push(me)}function st(le,de,me){Je(le),Je(de),Je(me);let Be=r.length/3,j=_.generateTopUV(n,r,Be-3,Be-2,Be-1);tt(j[0]),tt(j[1]),tt(j[2])}function Ee(le,de,me,Be){Je(le),Je(de),Je(Be),Je(de),Je(me),Je(Be);let j=r.length/3,xe=_.generateSideWallUV(n,r,j-6,j-3,j-2,j-1);tt(xe[0]),tt(xe[1]),tt(xe[3]),tt(xe[1]),tt(xe[2]),tt(xe[3])}function Je(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function tt(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return M0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Do[r.type]().fromJSON(r)),new i(n,e.options)}},S0={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new ye(s,a),new ye(o,l),new ye(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],p=e[r*3],m=e[r*3+1],g=e[r*3+2],y=e[s*3],d=e[s*3+1],h=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-f),new ye(p,1-g),new ye(y,1-h)]:[new ye(o,1-l),new ye(u,1-f),new ye(m,1-g),new ye(d,1-h)]}};function M0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $s=class i extends gt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,f=new W,p=new ye,m=new W,g=new W,y=new W,d=0,h=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:d=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,m.x=h*1,m.y=-d,m.z=h*0,y.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:d=e[_+1].x-e[_].x,h=e[_+1].y-e[_].y,m.x=h*1,m.y=-d,m.z=h*0,g.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),l.push(m.x,m.y,m.z),y.copy(g)}for(let _=0;_<=t;_++){let b=n+_*u*r,v=Math.sin(b),A=Math.cos(b);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*v,f.y=e[S].y,f.z=e[S].x*A,a.push(f.x,f.y,f.z),p.x=_/t,p.y=S/(e.length-1),o.push(p.x,p.y);let x=l[3*S+0]*v,M=l[3*S+1],R=l[3*S+0]*A;c.push(x,M,R)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let v=b+_*e.length,A=v,S=v+e.length,x=v+e.length+1,M=v+1;s.push(A,S,M),s.push(x,M,S)}this.setIndex(s),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var cr=class i extends gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,p=t/l,m=[],g=[],y=[],d=[];for(let h=0;h<u;h++){let _=h*p-a;for(let b=0;b<c;b++){let v=b*f-s;g.push(v,-_,0),y.push(0,0,1),d.push(b/o),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let _=0;_<o;_++){let b=_+c*h,v=_+c*(h+1),A=_+1+c*(h+1),S=_+1+c*h;m.push(b,v,S),m.push(v,A,S)}this.setIndex(m),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zi=class i extends gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new W,p=new W,m=[],g=[],y=[],d=[];for(let h=0;h<=n;h++){let _=[],b=h/n,v=a+b*o,A=e*Math.cos(v),S=Math.sqrt(e*e-A*A),x=0;h===0&&a===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let R=M/t,w=r+R*s;f.x=-S*Math.cos(w),f.y=A,f.z=S*Math.sin(w),g.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),d.push(R+x,1-b),_.push(c++)}u.push(_)}for(let h=0;h<n;h++)for(let _=0;_<t;_++){let b=u[h][_+1],v=u[h][_],A=u[h+1][_],S=u[h+1][_+1];(h!==0||a>0)&&m.push(b,v,S),(h!==n-1||l<Math.PI)&&m.push(v,A,S)}this.setIndex(m),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(y,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class i extends gt{constructor(e=new Ks(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new ye,u=new W,f=[],p=[],m=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(p,3)),this.setAttribute("uv",new je(m,2));function y(){for(let b=0;b<t;b++)d(b);d(s===!1?t:0),_(),h()}function d(b){u=e.getPointAt(b/t,u);let v=a.normals[b],A=a.binormals[b];for(let S=0;S<=r;S++){let x=S/r*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*v.x+M*A.x,l.y=R*v.y+M*A.y,l.z=R*v.z+M*A.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function h(){for(let b=1;b<=t;b++)for(let v=1;v<=r;v++){let A=(r+1)*(b-1)+(v-1),S=(r+1)*b+(v-1),x=(r+1)*b+v,M=(r+1)*(b-1)+v;g.push(A,S,M),g.push(S,x,M)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=r;v++)c.x=b/t,c.y=v/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Do[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(qd(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(qd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let r in n)e[r]=n[r]}return e}function qd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Xh={clone:yr,merge:nn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=_0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(r.value);break;case"v2":this.uniforms[n].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oo=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yt=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ur=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ea=class extends Jn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var Fo=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uo=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function A0(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Wd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)r[a++]=i[o+l]}return r}function T0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=i[r++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=i[r++];while(s!==void 0)}var Hi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bo=class extends Hi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:s=e,o=2*t-n;break;case Dc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*n-t;break;case Dc:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),y=g*g,d=y*g,h=-p*d+2*p*y-p*g,_=(1+p)*d+(-1.5-2*p)*y+(-.5+p)*g+1,b=(-1-m)*d+(1.5+m)*y+.5*g,v=m*d-m*y;for(let A=0;A!==o;++A)s[A]=h*a[u+A]+_*a[c+A]+b*a[l+A]+v*a[f+A];return s}},ko=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==o;++p)s[p]=a[c+p]*f+a[l+p]*u;return s}},zo=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Hi{interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-t)/(r-t),y=1-g;for(let d=0;d!==o;++d)s[d]=a[c+d]*y+a[l+d]*g;return s}let p=o*2,m=e-1;for(let g=0;g!==o;++g){let y=a[c+g],d=a[l+g],h=m*p+g*2,_=f[h],b=f[h+1],v=e*p+g*2,A=u[v],S=u[v+1],x=C0(n,t,_,A,r);s[g]=Kh(x,y,b,S,d)}return s}};function Kh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function E0(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function C0(i,e,t,n,r){let s=(i-e)/(r-e);for(let a=0;a<8;a++){let o=Kh(s,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=E0(s,e,t,n,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var un=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Cs(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mi:t=this.InterpolantFactoryMethodDiscrete;break;case Oi:t=this.InterpolantFactoryMethodLinear;break;case po:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mi;case this.InterpolantFactoryMethodLinear:return Oi;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Cs(this.settings)&&(Xd(this.settings.inTangents,e),Xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Cs(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&pm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===po,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*n,p=f-n,m=f+n;for(let g=0;g!==n;++g){let y=t[f+g];if(y!==t[p+g]||y!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Cs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Xd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Oi;var Mi=class extends un{constructor(e,t,n){super(e,t,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=mi;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName="color";var Gi=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName="number";var Go=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)Bt.slerpFlat(s,0,a,c-o,a,c,l);return s}},ei=class extends un{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};ei.prototype.ValueTypeName="quaternion";ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends un{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=mi;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends un{constructor(e,t,n,r){super(e,t,n,r)}};na.prototype.ValueTypeName="vector";var fr=class{constructor(e="",t=-1,n=[],r=Ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(P0(n[a]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(un.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let u=A0(l);l=Wd(l,1,u),c=Wd(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(s);if(u&&u.length>1){let f=u[1],p=r[f];p||(r[f]=p=[]),p.push(c)}}let a=[];for(let o in r)a.push(this.CreateFromMorphTargetSequence(o,r[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function R0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return na;case"color":return ta;case"quaternion":return ei;case"bool":case"boolean":return Mi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function P0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=R0(i.type);if(i.times===void 0){let n=[],r=[];T0(i.keys,n,r,"value"),i.times=n,i.values=r}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Cs(i.settings)&&(t.settings={inTangents:Ni(i.settings.inTangents,Float32Array),outTangents:Ni(i.settings.outTangents,Float32Array)}),t}var go={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vo=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zh=new Vo,is=class{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ur=new WeakMap,qo=class extends is{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=go.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=Ur.get(a);f===void 0&&(f=[],Ur.set(a,f)),f.push({onLoad:t,onError:r})}return a}let o=Wr("img");function l(){u(),t&&t(this);let f=Ur.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onLoad&&m.onLoad(this)}Ur.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),go.remove(`image:${e}`);let p=Ur.get(this)||[];for(let m=0;m<p.length;m++){let g=p[m];g.onError&&g.onError(f)}Ur.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),go.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var dr=class extends is{constructor(e){super(e)}load(e,t,n,r){let s=new Zt,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ia=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hr=class extends ia{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cc=new rt,Yd=new W,jd=new W,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uo=new W,fo=new Bt,Yn=new W,ra=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uo,fo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uo,fo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,Yn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Di=new W,Jd=new ye,Qd=new ye,yn=class extends ra{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,Qd),t.subVectors(Qd,Jd)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends ra{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uc=class extends Wo{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Uc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Br=-90,kr=1,rs=class extends tn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new yn(Br,kr,e,t);r.layers=this.layers,this.add(r);let s=new yn(Br,kr,e,t);s.layers=this.layers,this.add(s);let a=new yn(Br,kr,e,t);a.layers=this.layers,this.add(a);let o=new yn(Br,kr,e,t);o.layers=this.layers,this.add(o);let l=new yn(Br,kr,e,t);l.layers=this.layers,this.add(l);let c=new yn(Br,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,p,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yu="\\[\\]\\.:\\/",I0=new RegExp("["+yu+"]","g"),vu="[^"+yu+"]",L0="[^"+yu.replace("\\.","")+"]",D0=/((?:WC+[\/:])*)/.source.replace("WC",vu),N0=/(WCOD+)?/.source.replace("WCOD",L0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),U0=new RegExp("^"+D0+N0+O0+F0+"$"),B0=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Bc=class{constructor(e,t,n){let r=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(I0,"")}static parseTrackName(e){let t=U0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);B0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(t.objectIndex)||ho.includes(r)||ho.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Bc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DS=new Float32Array(1);var $d=new rt,aa=class{constructor(e,t,n=0,r=1/0){this.ray=new vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($d),this}intersectObject(e,t=!0,n=[]){return kc(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)kc(e[r],this,n,t);return n.sort(eh),n}};function eh(i,e){return i.distance-e.distance}function kc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)kc(s[a],e,t,!0)}}var ss=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var oa=class extends Qr{constructor(e=10,t=10,n=4473924,r=8947848){n=new He(n),r=new He(r);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,m=0,g=-o;p<=t;p++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);let y=p===s?n:r;y.toArray(c,m),m+=3,y.toArray(c,m),m+=3,y.toArray(c,m),m+=3,y.toArray(c,m),m+=3}let u=new gt;u.setAttribute("position",new je(l,3)),u.setAttribute("color",new je(c,3));let f=new ar({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var la=class extends kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Su(i,e,t,n){let r=k0(n);switch(t){case au:return i*e;case lu:return i*e/r.components*r.byteLength;case Jo:return i*e/r.components*r.byteLength;case Ki:return i*e*2/r.components*r.byteLength;case Qo:return i*e*2/r.components*r.byteLength;case ou:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case $o:return i*e*4/r.components*r.byteLength;case ha:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case rl:case sl:case ol:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case xa:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wl:case Al:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case El:case Cl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(i){switch(i){case fn:case nu:return{byteLength:1,components:1};case cs:case iu:case Gn:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case Hn:case Zo:case bn:return{byteLength:4,components:1};case ru:case su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gp(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function z0(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,p=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,f),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,u){let f=c.array,p=c.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,f);else{p.sort(r);let m=0;for(let g=1;g<p.length;g++){let y=p[m],d=p[g];d.start<=y.start+y.count+1?y.count=Math.max(y.count,d.start+d.count-y.start):(++m,p[m]=d)}p.length=m+1;for(let g=0,y=p.length;g<y;g++){let d=p[g];i.bufferSubData(u,d.start*f.BYTES_PER_ELEMENT,f,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:a,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y0=`#ifdef USE_BATCHING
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
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eg=`#ifdef USE_IRIDESCENCE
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
#endif`,tg=`#ifdef USE_BUMPMAP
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ug=`#define PI 3.141592653589793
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
} // validated`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",xg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lg=`#ifdef USE_ANISOTROPY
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,kg=`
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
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
#endif`,tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,ix=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ax=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform float backgroundBlurriness;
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,Zx=`#define DISTANCE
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
}`,Yx=`#define DISTANCE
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,o1=`#define NORMAL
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
}`,l1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,h1=`#define TOON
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,x1=`uniform vec3 color;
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
}`,y1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:V0,alphamap_pars_fragment:q0,alphatest_fragment:W0,alphatest_pars_fragment:X0,aomap_fragment:K0,aomap_pars_fragment:Z0,batching_pars_vertex:Y0,batching_vertex:j0,begin_vertex:J0,beginnormal_vertex:Q0,bsdfs:$0,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:rg,clipping_planes_vertex:sg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:lg,color_vertex:cg,common:ug,defaultnormal_vertex:fg,displacementmap_pars_vertex:dg,displacementmap_vertex:hg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:xg,envmap_fragment:yg,envmap_common_pars_fragment:vg,envmap_pars_fragment:Sg,envmap_pars_vertex:Mg,envmap_physical_pars_fragment:Lg,envmap_vertex:_g,fog_vertex:bg,fog_pars_vertex:wg,fog_fragment:Ag,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Cg,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Pg,lights_pars_begin:Ig,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Og,lights_phong_pars_fragment:Fg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Bg,lights_fragment_begin:kg,lights_fragment_maps:zg,lights_fragment_end:Hg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:qg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:Kg,map_pars_fragment:Zg,map_particle_fragment:Yg,map_particle_pars_fragment:jg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Qg,morphinstance_vertex:$g,morphcolor_vertex:ex,morphnormal_vertex:tx,morphtarget_pars_vertex:nx,morphtarget_vertex:ix,normal_fragment_begin:rx,normal_fragment_maps:sx,normal_pars_fragment:ax,normal_pars_vertex:ox,normal_vertex:lx,normalmap_pars_fragment:cx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:hx,opaque_fragment:px,packing:mx,premultiplied_alpha_fragment:gx,project_vertex:xx,dithering_fragment:yx,dithering_pars_fragment:vx,roughnessmap_fragment:Sx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:bx,shadowmap_vertex:wx,shadowmask_pars_fragment:Ax,skinbase_vertex:Tx,skinning_pars_vertex:Ex,skinning_vertex:Cx,skinnormal_vertex:Rx,specularmap_fragment:Px,specularmap_pars_fragment:Ix,tonemapping_fragment:Lx,tonemapping_pars_fragment:Dx,transmission_fragment:Nx,transmission_pars_fragment:Ox,uv_pars_fragment:Fx,uv_pars_vertex:Ux,uv_vertex:Bx,worldpos_vertex:kx,background_vert:zx,background_frag:Hx,backgroundCube_vert:Gx,backgroundCube_frag:Vx,cube_vert:qx,cube_frag:Wx,depth_vert:Xx,depth_frag:Kx,distance_vert:Zx,distance_frag:Yx,equirect_vert:jx,equirect_frag:Jx,linedashed_vert:Qx,linedashed_frag:$x,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:r1,meshmatcap_frag:s1,meshnormal_vert:a1,meshnormal_frag:o1,meshphong_vert:l1,meshphong_frag:c1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:h1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:x1,sprite_vert:y1,sprite_frag:v1},ba=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ki(5,5,5),s=new $n({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:mr});s.uniforms.tEquirect.value=t;let a=new Tt(r,s),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Kt),new rs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Ll=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rs(1,10,null),this._boxMesh=new Tt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bi||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(i,e,t){return new ba(i,{minFilter:wi,generateMipmaps:e,type:Gn,colorSpace:Ds,depthBuffer:t})}function fs(i,e,t){return new $n({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:ln,blending:mr,depthTest:!1,depthWrite:!1})}function Yh(i){return fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jh(i){return fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var S1=256,Jh=256,M1=512,bu=class{constructor(e){this._cubeMapGenerator=new Ll(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Sa(6/s),16),S1),o=Math.min(2*a,Jh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dl(a,!1,!1),n.texture.minFilter=Kt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_1());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===bi||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sa(r),Jh),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _1(){return fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},ri={basic:{uniforms:nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:nn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:nn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:nn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new He(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:nn([Fe.points,Fe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:nn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:nn([Fe.common,Fe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:nn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:nn([Fe.sprite,Fe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:nn([Fe.common,Fe.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:nn([Fe.lights,Fe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ri.physical={uniforms:nn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Pl={r:0,b:0,g:0},b1=new rt,xp=new $e;xp.set(-1,0,0,0,1,0,0,0,1);function w1(i,e,t,n,r,s){let a=new He(0),o=r===!0?0:1,l,c,u=null,f=0,p=null,m=new WeakMap,g=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let x=S.mapping;(x===bi||x===Xi||x===ua||x===fa)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=d(A):S=e.get(S)}return S}function d(A){let S=A.background,x=m.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new bu(i)),x.renderTarget=g.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function h(A){let S=!1,x=y(A);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,S){let x=y(S);x&&x.isCubeTexture?(c===void 0&&(c=new Tt(new ki(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:yr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Tt(new cr(2,2),new $n({name:"BackgroundMaterial",uniforms:yr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function b(A,S){A.getRGB(Pl,xu(i)),t.buffers.color.setClear(Pl.r,Pl.g,Pl.b,S,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,b(a,o)},render:h,addToRenderList:_,dispose:v}}function A1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,a=!1;function o(P,N,I,O,C){let B=!1,U=f(P,O,I,N);s!==U&&(s=U,c(s.object)),B=m(P,O,I,C),B&&g(P,O,I,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(P,N,I,O),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,N,I,O){let C=O.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let U=P.isInstancedMesh===!0?P.id:0,V=B[U];V===void 0&&(V={},B[U]=V);let D=V[I.id];D===void 0&&(D={},V[I.id]=D);let q=D[C];return q===void 0&&(q=p(l()),D[C]=q),q}function p(P){let N=[],I=[],O=[];for(let C=0;C<t;C++)N[C]=0,I[C]=0,O[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:O,object:P,attributes:{},index:null}}function m(P,N,I,O){let C=s.attributes,B=N.attributes,U=0,V=I.getAttributes();for(let D in V)if(V[D].location>=0){let Y=C[D],H=B[D];if(H===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),Y===void 0||Y.attribute!==H||H&&Y.data!==H.data)return!0;U++}return s.attributesNum!==U||s.index!==O}function g(P,N,I,O){let C={},B=N.attributes,U=0,V=I.getAttributes();for(let D in V)if(V[D].location>=0){let Y=B[D];Y===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let H={};H.attribute=Y,Y&&Y.data&&(H.data=Y.data),C[D]=H,U++}s.attributes=C,s.attributesNum=U,s.index=O}function y(){let P=s.newAttributes;for(let N=0,I=P.length;N<I;N++)P[N]=0}function d(P){h(P,0)}function h(P,N){let I=s.newAttributes,O=s.enabledAttributes,C=s.attributeDivisors;I[P]=1,O[P]===0&&(i.enableVertexAttribArray(P),O[P]=1),C[P]!==N&&(i.vertexAttribDivisor(P,N),C[P]=N)}function _(){let P=s.newAttributes,N=s.enabledAttributes;for(let I=0,O=N.length;I<O;I++)N[I]!==P[I]&&(i.disableVertexAttribArray(I),N[I]=0)}function b(P,N,I,O,C,B,U){U===!0?i.vertexAttribIPointer(P,N,I,C,B):i.vertexAttribPointer(P,N,I,O,C,B)}function v(P,N,I,O){y();let C=O.attributes,B=I.getAttributes(),U=N.defaultAttributeValues;for(let V in B){let D=B[V];if(D.location>=0){let q=C[V];if(q===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let Y=q.normalized,H=q.itemSize,re=e.get(q);if(re===void 0)continue;let X=re.buffer,ae=re.type,pe=re.bytesPerElement,ge=ae===i.INT||ae===i.UNSIGNED_INT||q.gpuType===Zo;if(q.isInterleavedBufferAttribute){let ve=q.data,Le=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,st=q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ee=0;Ee<D.locationSize;Ee++)h(D.location+Ee,ve.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ee=0;Ee<D.locationSize;Ee++)d(D.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Ee=0;Ee<D.locationSize;Ee++)b(D.location+Ee,H/D.locationSize,ae,Y,Le*pe,(st+H/D.locationSize*Ee)*pe,ge)}else{if(q.isInstancedBufferAttribute){for(let ve=0;ve<D.locationSize;ve++)h(D.location+ve,q.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<D.locationSize;ve++)d(D.location+ve);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ve=0;ve<D.locationSize;ve++)b(D.location+ve,H/D.locationSize,ae,Y,H*pe,H/D.locationSize*ve*pe,ge)}}else if(U!==void 0){let Y=U[V];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(D.location,Y);break;case 3:i.vertexAttrib3fv(D.location,Y);break;case 4:i.vertexAttrib4fv(D.location,Y);break;default:i.vertexAttrib1fv(D.location,Y)}}}}_()}function A(){R();for(let P in n){let N=n[P];for(let I in N){let O=N[I];for(let C in O){let B=O[C];for(let U in B)u(B[U].object),delete B[U];delete O[C]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let I in N){let O=N[I];for(let C in O){let B=O[C];for(let U in B)u(B[U].object),delete B[U];delete O[C]}}delete n[P.id]}function x(P){for(let N in n){let I=n[N];for(let O in I){let C=I[O];if(C[P.id]===void 0)continue;let B=C[P.id];for(let U in B)u(B[U].object),delete B[U];delete C[P.id]}}}function M(P){for(let N in n){let I=n[N],O=P.isInstancedMesh===!0?P.id:0,C=I[O];if(C!==void 0){for(let B in C){let U=C[B];for(let V in U)u(U[V].object),delete U[V];delete C[B]}delete I[O],Object.keys(I).length===0&&delete n[N]}}}function R(){w(),a=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:d,disableUnusedAttributes:_}}function T1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let m=0;m<u;m++)p+=c[m];t.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function E1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==dn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fn&&x!==bn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,maxSamples:A,samples:S}}function C1(i){let e=this,t=null,n=0,r=!1,s=!1,a=new on,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,y=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?u(null):c();else{let _=s?0:n,b=_*4,v=h.clippingState||null;l.value=v,v=u(g,p,b,m);for(let A=0;A!==b;++A)v[A]=t[A];h.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,m,g){let y=f!==null?f.length:0,d=null;if(y!==0){if(d=l.value,g!==!0||d===null){let h=m+y*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(d===null||d.length<h)&&(d=new Float32Array(h));for(let b=0,v=m;b!==y;++b,v+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(d,v),d[v+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,d}}var Qh=256,R1=3,P1=20,yp=256,vp=16,I1=3,L1=new W,D1=new He,Nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=L1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(D1));let d=new rs(n,r,u);return d.position.copy(o),d.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qh,Sa(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===Xi?this._setSize(e.image.length===0?Qh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dl(e,!1,!1),n=Math.log2(e)-R1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N1(),this._integrationMaterial=O1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-I1)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=F1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function N1(){return fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function O1(){return fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vp}},`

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
	`)}function F1(){return fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${P1}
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
	`)}function U1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(p,m=!1){return p==null?null:m?a(p):s(p)}function s(p){if(p&&p.isTexture){let m=p.mapping;if(m===ua||m===fa)if(e.has(p)){let g=e.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let y=new ba(g.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",c),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,g=m===ua||m===fa,y=m===bi||m===Xi;if(g||y){let d=t.get(p),h=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new Nl(i)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),d.texture;if(d!==void 0)return d.texture;{let _=p.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Nl(i)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,t.set(p,d),p.addEventListener("dispose",u),d.texture):null}}}return p}function o(p,m){return m===ua?p.mapping=bi:m===fa&&(p.mapping=Xi),p}function l(p){let m=0,g=6;for(let y=0;y<g;y++)p[y]!==void 0&&m++;return m===g}function c(p){let m=p.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(p){let m=p.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function B1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rn("WebGLRenderer: "+n+" extension not supported."),r}}}function k1(i,e,t,n){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let d in g.attributes)e.remove(g.attributes[d]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let y=s.get(g);y&&(e.remove(y),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let d in y)e.update(y[d],i.ARRAY_BUFFER)}function f(g){let y=g.index,d=g.attributes.position,h=0;if(d===void 0)return;let _=y!==null?y.count:d.count-1,b=d.count>=65535?Us:sr,v=new b(Math.ceil(_/3)*6,1),A=v.array;if(y!==null){let x=y.array;h=y.version;for(let M=0,R=0;M<_;M+=3){let w=x[M+0],P=x[M+1],N=x[M+2];A[R++]=w,A[R++]=P,A[R++]=P,A[R++]=N,A[R++]=N,A[R++]=w}}else{h=d.version;for(let x=0,M=0;x<_;x+=3){let R=x+0,w=x+1,P=x+2;A[M++]=R,A[M++]=w,A[M++]=w,A[M++]=P,A[M++]=P,A[M++]=R}}v.version=h;let S=s.get(g);S&&e.remove(S),s.set(g,v)}function p(g){let y=s.get(g);if(y){let d=g.index;d!==null&&y.version<d.version&&f(g)}else f(g);return s.get(g)}function m(){for(let g in r){let y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:p,dispose:m}}function z1(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*a),t.update(p,n,1)}function c(f,p,m){m!==0&&(i.drawElementsInstanced(n,p,s,f*a,m),t.update(p,n,m))}function u(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,m);let y=0;for(let d=0;d<m;d++)y+=p[d];t.update(y,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function H1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function G1(i,e,t){let n=new WeakMap,r=new vt;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=o.attributes.position.count*b,A=1;v>e.maxTextureSize&&(A=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*A*4*f),x=new Os(S,v,A,f);x.type=bn,x.needsUpdate=!0;let M=b*4;for(let w=0;w<f;w++){let P=d[w],N=h[w],I=_[w],O=v*A*4*w;for(let C=0;C<P.count;C++){let B=C*M;m===!0&&(r.fromBufferAttribute(P,C),S[O+B+0]=r.x,S[O+B+1]=r.y,S[O+B+2]=r.z,S[O+B+3]=0),g===!0&&(r.fromBufferAttribute(N,C),S[O+B+4]=r.x,S[O+B+5]=r.y,S[O+B+6]=r.z,S[O+B+7]=0),y===!0&&(r.fromBufferAttribute(I,C),S[O+B+8]=r.x,S[O+B+9]=r.y,S[O+B+10]=r.z,S[O+B+11]=I.itemSize===4?r.w:1)}}p={count:f,texture:x,size:new ye(v,A)},n.set(o,p),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function V1(i,e,t,n,r){let s=new WeakMap;function a(c){let u=r.render.frame,f=c.geometry,p=e.get(c,f);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return p}function o(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var q1={[Zc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[eu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function W1(i,e,t,n,r,s){let a=new vn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new gt;u.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new je([0,2,0,0,2,0],2));let f=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Tt(u,f),m=new pr(-1,1,1,-1,0,1),g=null,y=null,d=!1,h,_=null,b=[],v=!1,A=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<b.length;M++){let R=b[M];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let x=a.width,M=a.height;b.length>0&&o===null&&(o=new vn(x,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(x,M,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&b.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Si(x,M),s===!0&&(c.format=ni,c.type=xr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<b.length;w++){let P=b[w];P.setSize&&P.setSize(x,M),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(d||S.toneMapping===ti&&b.length===0)return!1;if(_=x,x!==null){let M=x.width,R=x.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return v===!1&&S.setRenderTarget(a),h=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=h,d=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let R=a,w=o;for(let P=0;P<b.length;P++){let N=b[P];N.enabled!==!1&&(N.render(S,w,R,M),N.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(g!==S.outputColorSpace||y!==S.toneMapping){g=S.outputColorSpace,y=S.toneMapping,f.defines={},ft.getTransfer(g)===wt&&(f.defines.SRGB_TRANSFER="");let P=q1[y];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(p,m),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Sp=new Zt,Mp=new Si(1,1),_p=new Gs(1),bp=new Os,wp=new Ao,Ap=new Hs,$h=[],ep=[],tp=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=$h[r];if(s===void 0&&(s=new Float32Array(r),$h[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fl(i,e){let t=ep[e];t===void 0&&(t=new Int32Array(e),ep[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function j1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Vt(t,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),qt(t,n)}}function J1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Vt(t,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),qt(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Vt(t,n))return;tp.set(n),i.uniformMatrix4fv(this.addr,!1,tp),qt(t,n)}}function $1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ul(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function oy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ul(Mp):s=Sp,t.setTexture2D(e||s,r)}function ly(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wp,r)}function cy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ul(_p):s=Ap,t.setTextureCube(e||s,r)}function uy(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||bp,r)}function fy(i){switch(i){case 5126:return X1;case 35664:return K1;case 35665:return Z1;case 35666:return Y1;case 35674:return j1;case 35675:return J1;case 35676:return Q1;case 5124:case 35670:return $1;case 35667:case 35671:return ey;case 35668:case 35672:return ty;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return ry;case 36295:return sy;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return uy}}function dy(i,e){i.uniform1fv(this.addr,e)}function hy(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function py(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function my(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function gy(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xy(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yy(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vy(i,e){i.uniform1iv(this.addr,e)}function Sy(i,e){i.uniform2iv(this.addr,e)}function My(i,e){i.uniform3iv(this.addr,e)}function _y(i,e){i.uniform4iv(this.addr,e)}function by(i,e){i.uniform1uiv(this.addr,e)}function wy(i,e){i.uniform2uiv(this.addr,e)}function Ay(i,e){i.uniform3uiv(this.addr,e)}function Ty(i,e){i.uniform4uiv(this.addr,e)}function Ey(i,e,t){let n=this.cache,r=e.length,s=Fl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ul(Mp):a=Sp;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Cy(i,e,t){let n=this.cache,r=e.length,s=Fl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wp,s[a])}function Ry(i,e,t){let n=this.cache,r=e.length,s=Fl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ul(_p):a=Ap;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Py(i,e,t){let n=this.cache,r=e.length,s=Fl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||bp,s[a])}function Iy(i){switch(i){case 5126:return dy;case 35664:return hy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return Sy;case 35668:case 35672:return My;case 35669:case 35673:return _y;case 5125:return by;case 36294:return wy;case 36295:return Ay;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}var wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fy(t.type)}},Au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},Tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},Mu=/(\w+)(\])?(\[|\.)?/g;function rp(i,e){i.seq.push(e),i.map[e.id]=e}function Ly(i,e,t){let n=i.name,r=n.length;for(Mu.lastIndex=0;;){let s=Mu.exec(n),a=Mu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){rp(t,c===void 0?new wu(o,i,e):new Au(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Tu(o),rp(t,f)),t=f}}}var us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ly(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dy=37297,Ny=0;function Oy(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ap=new $e;function Fy(i){ft._getMatrix(ap,ft.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Oy(i.getShaderSource(e),o)}else return s}function Uy(i,e){let t=Fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var By={[Zc]:"Linear",[Yc]:"Reinhard",[jc]:"Cineon",[Jc]:"ACESFilmic",[$c]:"AgX",[eu]:"Neutral",[Qc]:"Custom"};function ky(i,e){let t=By[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Il=new W;function zy(){ft.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),e=Il.y.toFixed(4),t=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Gy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _a(i){return i!==""}function lp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(i){return i.replace(qy,Wy)}function Wy(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Eu(t)}var Xy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(Xy,Ky)}function Ky(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Zy={[ca]:"SHADOWMAP_TYPE_PCF",[as]:"SHADOWMAP_TYPE_VSM"};function Yy(i){return Zy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[Xi]:"ENVMAP_MODE_REFRACTION"};function Jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qy={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[bh]:"ENVMAP_BLENDING_ADD"};function $y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qy[i.combine]||"ENVMAP_BLENDING_NONE"}function ev(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Jy(t),f=$y(t),p=Hy(t),m=Gy(s),g=r.createProgram(),y,d,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),y.length>0&&(y+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_a).join(`
`),d.length>0&&(d+=`
`)):(y=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),d=[fp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?ct.tonemapping_pars_fragment:"",t.toneMapping!==ti?ky("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),a=Eu(a),a=lp(a,t),a=cp(a,t),o=Eu(o),o=lp(o,t),o=cp(o,t),a=up(a),o=up(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,d=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=h+y+a,b=h+d+o,v=sp(r,r.VERTEX_SHADER,_),A=sp(r,r.FRAGMENT_SHADER,b);r.attachShader(g,v),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function S(w){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(v)||"",I=r.getShaderInfoLog(A)||"",O=P.trim(),C=N.trim(),B=I.trim(),U=!0,V=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,v,A);else{let D=op(r,v,"vertex"),q=op(r,A,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+D+`
`+q)}else O!==""?Ze("WebGLProgram: Program Info Log:",O):(C===""||B==="")&&(V=!1);V&&(w.diagnostics={runnable:U,programLog:O,vertexShader:{log:C,prefix:y},fragmentShader:{log:B,prefix:d}})}r.deleteShader(v),r.deleteShader(A),x=new us(r,g),M=Vy(r,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,Dy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ny++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=A,this}var tv=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ru(e),t.set(e,n)),n}},Ru=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(i){return i===Ki||i===xa||i===ya}function iv(i,e,t,n,r,s){let a=new Yr,o=new Cu,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,R,w,P,N){let I=w.fog,O=P.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,U=e.get(x.envMap||C,B),V=p[x.type],D=n.precision;x.precision!==null&&(D=n.getMaxPrecision(x.precision),D!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",D,"instead."));let q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Y=q!==void 0?q.length:0,H=0;O.morphAttributes.position!==void 0&&(H=1),O.morphAttributes.normal!==void 0&&(H=2),O.morphAttributes.color!==void 0&&(H=3);let re,X,ae,pe;if(V){let Ne=ri[V];re=Ne.vertexShader,X=Ne.fragmentShader}else{re=x.vertexShader,X=x.fragmentShader;let Ne=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Ne,lt),ae=Ne.id,pe=lt.id}let ge=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Le=P.isInstancedMesh===!0,st=P.isBatchedMesh===!0,Ee=!!x.map,Je=!!x.matcap,tt=!!U,le=tt&&U.isPMREMTexture===!0,de=!!x.aoMap,me=!!x.lightMap,Be=!!x.bumpMap&&x.wireframe===!1,j=!!x.normalMap,xe=!!x.displacementMap,ue=!!x.emissiveMap,Oe=!!x.metalnessMap,Ue=!!x.roughnessMap,ze=x.anisotropy>0,G=x.clearcoat>0,ne=x.diffuseRoughness>0,se=x.dispersion>0,_e=x.retroreflectivity>0,fe=x.iridescence>0,nt=x.sheen>0,Ae=x.transmission>0,Ke=ze&&!!x.anisotropyMap,L=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,Z=G&&!!x.clearcoatRoughnessMap,F=ne&&!!x.diffuseRoughnessMap,k=fe&&!!x.iridescenceMap,$=fe&&!!x.iridescenceThicknessMap,ie=nt&&!!x.sheenColorMap,J=nt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,he=!!x.specularColorMap,be=!!x.specularIntensityMap,z=Ae&&!!x.transmissionMap,ce=Ae&&!!x.thicknessMap,Se=!!x.gradientMap,we=!!x.alphaMap,Pe=x.alphaTest>0,De=!!x.alphaHash,et=!!x.extensions,Me=ti;x.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Me=i.toneMapping);let ot=le?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,We={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:X,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:D,batching:st,batchingColor:st&&P._colorsTexture!==null,instancing:Le,instancingColor:Le&&P.instanceColor!==null,instancingMorph:Le&&P.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ee,matcap:Je,envMap:tt,envMapMode:tt&&U.mapping,envMapPMREM:le,envMapMaxLod:le?ot.length-1:null,envMapSize:le?ot[0].width:null,aoMap:de,lightMap:me,bumpMap:Be,normalMap:j,displacementMap:xe,emissiveMap:ue,normalMapObjectSpace:j&&x.normalMapType===Eh,normalMapTangentSpace:j&&x.normalMapType===va,packedNormalMap:j&&x.normalMapType===va&&nv(x.normalMap.format),metalnessMap:Oe,roughnessMap:Ue,anisotropy:ze,anisotropyMap:Ke,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:ne,diffuseRoughnessMap:F,dispersion:se,retroreflection:_e,iridescence:fe,iridescenceMap:k,iridescenceThicknessMap:$,sheen:nt,sheenColorMap:ie,sheenRoughnessMap:J,specularMap:ee,specularColorMap:he,specularIntensityMap:be,transmission:Ae,transmissionMap:z,thicknessMap:ce,gradientMap:Se,opaque:x.transparent===!1&&x.blending===os&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Pe,alphaHash:De,combine:x.combine,mapUv:Ee&&m(x.map.channel),aoMapUv:de&&m(x.aoMap.channel),lightMapUv:me&&m(x.lightMap.channel),bumpMapUv:Be&&m(x.bumpMap.channel),normalMapUv:j&&m(x.normalMap.channel),displacementMapUv:xe&&m(x.displacementMap.channel),emissiveMapUv:ue&&m(x.emissiveMap.channel),metalnessMapUv:Oe&&m(x.metalnessMap.channel),roughnessMapUv:Ue&&m(x.roughnessMap.channel),anisotropyMapUv:Ke&&m(x.anisotropyMap.channel),clearcoatMapUv:L&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:k&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:$&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(x.sheenRoughnessMap.channel),specularMapUv:ee&&m(x.specularMap.channel),specularColorMapUv:he&&m(x.specularColorMap.channel),specularIntensityMapUv:be&&m(x.specularIntensityMap.channel),transmissionMapUv:z&&m(x.transmissionMap.channel),thicknessMapUv:ce&&m(x.thicknessMap.channel),alphaMapUv:we&&m(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(j||ze),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Ee||we),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&j===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:H,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ee&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:ue&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===ln,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:et&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(M,x),h(M,x)),M.push(x.customProgramCacheKey),M.join()}function d(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function h(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=p[x.type],R;if(M){let w=ri[M];R=Xh.clone(w.uniforms)}else R=x.uniforms;return R}function b(x,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new ev(i,M,x,r),c.push(R),u.set(M,R)),R}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:b,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:S}}function rv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,g,y,d,h){let _=i[e];return _===void 0?(_={id:p.id,object:p,geometry:m,material:g,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:d,group:h},i[e]=_):(_.id=p.id,_.object=p,_.geometry=m,_.material=g,_.materialVariant=a(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=d,_.group=h),e++,_}function l(p,m,g,y,d,h,_){_.reversedDepth===!0&&(d=-d);let b=o(p,m,g,y,d,h);g.transmission>0?n.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(p,m,g,y,d,h){let _=o(p,m,g,y,d,h);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function u(p,m){t.length>1&&t.sort(p||sv),n.length>1&&n.sort(m||dp),r.length>1&&r.sort(m||dp)}function f(){for(let p=e,m=i.length;p<m;p++){let g=i[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function av(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new hp,i.set(n,[a])):r>=s.length?(a=new hp,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new He};break;case"SpotLight":t={position:new W,direction:new W,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cv=0;function uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fv(i){let e=new ov,t=lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,s=new rt,a=new rt;function o(c){let u=0,f=0,p=0,m=0,g=0,y=0,d=0,h=0,_=0,b=0,v=0,A=0,S=0,x=0,M=0,R=0;c.sort(uv);for(let P=0,N=c.length;P<N;P++){let I=c[P],O=I.color,C=I.intensity,B=I.distance,U=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ki?U=I.shadow.map.texture:U=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=O.r*C,f+=O.g*C,p+=O.b*C;else if(I.isSunLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,q=t.get(I);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=U;let Y=D.getViewportCount();for(let H=0;H<Y;H++)n.sunShadowMatrix[y+H]=D.getMatrix(H),n.sunShadowCascade[y+H]=D._cascadeData[H];y+=Y,g++}n.sun[m]=V,m++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let D=I.shadow,q=t.get(I);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,A++}n.directional[d]=V,d++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(O).multiplyScalar(C),V.distance=B,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[_]=V;let D=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,D.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=D.matrix,I.castShadow){let q=t.get(I);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=U,x++}_++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(O).multiplyScalar(C),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=V,b++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let D=I.shadow,q=t.get(I);q.shadowIntensity=D.intensity,q.shadowBias=D.bias,q.shadowNormalBias=D.normalBias,q.shadowRadius=D.radius,q.shadowMapSize=D.mapSize,q.shadowCameraNear=D.camera.near,q.shadowCameraFar=D.camera.far,n.pointShadow[h]=q,n.pointShadowMap[h]=U,n.pointShadowMatrix[h]=I.shadow.matrix,S++}n.point[h]=V,h++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(C),V.groundColor.copy(I.groundColor).multiplyScalar(C),n.hemi[v]=V,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let w=n.hash;(w.sunLength!==m||w.directionalLength!==d||w.pointLength!==h||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==v||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=d,n.spot.length=_,n.rectArea.length=b,n.point.length=h,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,w.sunLength=m,w.directionalLength=d,w.pointLength=h,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=v,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=M,n.version=cv++)}function l(c,u){let f=0,p=0,m=0,g=0,y=0,d=0,h=u.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let v=c[_];if(v.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(h),f++}else if(v.isDirectionalLight){let A=n.directional[p];A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),p++}else if(v.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),a.identity(),s.copy(v.matrixWorld),s.premultiply(h),a.extractRotation(s),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(h),m++}else if(v.isHemisphereLight){let A=n.hemi[d];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(h),d++}}}return{setup:o,setupView:l,state:n}}function pp(i){let e=new fv(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dv(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new pp(i),e.set(r,[o])):s>=a.length?(o=new pp(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],gv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],mp=new rt,Ma=new W,_u=new W;function xv(i,e,t){let n=new Ui,r=new ye,s=new ye,a=new vt,o=new Fo,l=new Uo,c={},u=t.maxTextureSize,f={[Wi]:ln,[ln]:Wi,[xt]:xt},p=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:hv,fragmentShader:pv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let h=this.type;this.render=function(S,x,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;this.type===ih&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(mr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=h!==this.type;I&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(C=>C.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,C=S.length;O<C;O++){let B=S[O],U=B.shadow;if(U===void 0){Ze("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let V=U.getFrameExtents();r.multiply(V),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,U.mapSize.y=s.y));let D=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=D,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===as){if(B.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new vn(r.x,r.y,{format:Ki,type:Gn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new Si(r.x,r.y,bn),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=jn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Dt,U.map.depthTexture.magFilter=Dt}else B.isPointLight?(U.map=new ba(r.x),U.map.depthTexture=new Gs(r.x,Hn)):(U.map=new vn(r.x,r.y),U.map.depthTexture=new Si(r.x,r.y,Hn)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=jn,this.type===ca?(U.map.depthTexture.compareFunction=D?uu:cu,U.map.depthTexture.minFilter=Kt,U.map.depthTexture.magFilter=Kt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Dt,U.map.depthTexture.magFilter=Dt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,M);let Y=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let H=0;H<q;H++){let re=U.getCamera(H);if(B.isPointLight){let X=U.camera,ae=U.matrix,pe=B.distance||X.far;pe!==X.far&&(X.far=pe,X.updateProjectionMatrix()),Ma.setFromMatrixPosition(B.matrixWorld),X.position.copy(Ma),_u.copy(X.position),_u.add(mv[H]),X.up.copy(gv[H]),X.lookAt(_u),X.updateMatrixWorld(),ae.makeTranslation(-Ma.x,-Ma.y,-Ma.z),mp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(mp,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let X=U.getViewport(H);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),N.viewport(a)}n=U.getFrustum(H),v(x,M,re,B,Y,this.type)}U.isPointLightShadow!==!0&&this.type===as&&_(U,M),U.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(R,w,P)};function _(S,x){let M=e.update(y);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new vn(r.x,r.y,{format:Ki,type:Gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),p.uniforms.shadow_pass.value=S.map.depthTexture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,M,p,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,M,m,y,null)}function b(S,x,M,R){let w=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=w.uuid,I=x.uuid,O=c[N];O===void 0&&(O={},c[N]=O);let C=O[I];C===void 0&&(C=w.clone(),O[I]=C,x.addEventListener("dispose",A)),w=C}if(w.visible=x.visible,w.wireframe=x.wireframe,R===as?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=i.properties.get(w);N.light=M}return w}function v(S,x,M,R,w,P){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===as)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=e.update(S),C=S.material;if(Array.isArray(C)){let B=O.groups;for(let U=0,V=B.length;U<V;U++){let D=B[U],q=C[D.materialIndex];if(q&&q.visible){let Y=b(S,q,R,P);S.onBeforeShadow(i,S,x,M,O,Y,D),i.renderBufferDirect(M,null,O,Y,S,D),S.onAfterShadow(i,S,x,M,O,Y,D)}}}else if(C.visible){let B=b(S,C,R,P);S.onBeforeShadow(i,S,x,M,O,B,null),i.renderBufferDirect(M,null,O,B,S,null),S.onAfterShadow(i,S,x,M,O,B,null)}}let I=S.children;for(let O=0,C=I.length;O<C;O++)v(I[O],x,M,R,w,P)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let R=c[M],w=S.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function yv(i,e){function t(){let z=!1,ce=new vt,Se=null,we=new vt(0,0,0,0);return{setMask:function(Pe){Se!==Pe&&!z&&(i.colorMask(Pe,Pe,Pe,Pe),Se=Pe)},setLocked:function(Pe){z=Pe},setClear:function(Pe,De,et,Me,ot){ot===!0&&(Pe*=Me,De*=Me,et*=Me),ce.set(Pe,De,et,Me),we.equals(ce)===!1&&(i.clearColor(Pe,De,et,Me),we.copy(ce))},reset:function(){z=!1,Se=null,we.set(-1,0,0,0)}}}function n(){let z=!1,ce=!1,Se=null,we=null,Pe=null;return{setReversed:function(De){if(ce!==De){let et=e.get("EXT_clip_control");De?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ce=De;let Me=Pe;Pe=null,this.setClear(Me)}},getReversed:function(){return ce},setTest:function(De){De?ve(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(De){Se!==De&&!z&&(i.depthMask(De),Se=De)},setFunc:function(De){if(ce&&(De=Bh[De]),we!==De){switch(De){case xo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=De}},setLocked:function(De){z=De},setClear:function(De){Pe!==De&&(Pe=De,ce&&(De=1-De),i.clearDepth(De))},reset:function(){z=!1,Se=null,we=null,Pe=null,ce=!1}}}function r(){let z=!1,ce=null,Se=null,we=null,Pe=null,De=null,et=null,Me=null,ot=null;return{setTest:function(We){z||(We?ve(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(We){ce!==We&&!z&&(i.stencilMask(We),ce=We)},setFunc:function(We,Ne,lt){(Se!==We||we!==Ne||Pe!==lt)&&(i.stencilFunc(We,Ne,lt),Se=We,we=Ne,Pe=lt)},setOp:function(We,Ne,lt){(De!==We||et!==Ne||Me!==lt)&&(i.stencilOp(We,Ne,lt),De=We,et=Ne,Me=lt)},setLocked:function(We){z=We},setClear:function(We){ot!==We&&(i.clearStencil(We),ot=We)},reset:function(){z=!1,ce=null,Se=null,we=null,Pe=null,De=null,et=null,Me=null,ot=null}}}let s=new t,a=new n,o=new r,l={},c=new WeakMap,u={},f={},p={},m=new WeakMap,g=[],y=null,d=!1,h=null,_=null,b=null,v=null,A=null,S=null,x=null,M=new He(0,0,0),R=0,w=!1,P=null,N=null,I=null,O=null,C=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=V>=1):D.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=V>=2);let q=null,Y={},H=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),X=new vt().fromArray(H),ae=new vt().fromArray(re);function pe(z,ce,Se,we){let Pe=new Uint8Array(4),De=i.createTexture();i.bindTexture(z,De),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Se;et++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(ce+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return De}let ge={};ge[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(Hr),j(!1),xe(Hc),ve(i.CULL_FACE),me(mr);function ve(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Le(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function st(z,ce){return z===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===ce&&p[i.READ_FRAMEBUFFER]===ce?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ce),p[i.DRAW_FRAMEBUFFER]=ce,p[i.READ_FRAMEBUFFER]=ce,!0):p[z]===ce?!1:(i.bindFramebuffer(z,ce),p[z]=ce,!0)}function Ee(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),p[z]||null}function Je(z,ce){let Se=g,we=!1;if(z){Se=m.get(ce),Se===void 0&&(Se=[],m.set(ce,Se));let Pe=z.textures;if(Se.length!==Pe.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let De=0,et=Pe.length;De<et;De++)Se[De]=i.COLOR_ATTACHMENT0+De;Se.length=Pe.length,we=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,we=!0);we&&i.drawBuffers(Se)}function tt(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let le={[gr]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};le[oh]=i.MIN,le[lh]=i.MAX;let de={[ch]:i.ZERO,[uh]:i.ONE,[fh]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[mh]:i.DST_COLOR,[hh]:i.DST_ALPHA,[dh]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[yh]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[Sh]:i.CONSTANT_ALPHA,[Mh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(z,ce,Se,we,Pe,De,et,Me,ot,We){if(z===mr){d===!0&&(Le(i.BLEND),d=!1);return}if(d===!1&&(ve(i.BLEND),d=!0),z!==rh){if(z!==h||We!==w){if((_!==gr||A!==gr)&&(i.blendEquation(i.FUNC_ADD),_=gr,A=gr),We)switch(z){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",z);break}else switch(z){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",z);break}b=null,v=null,S=null,x=null,M.set(0,0,0),R=0,h=z,w=We}return}Pe=Pe||ce,De=De||Se,et=et||we,(ce!==_||Pe!==A)&&(i.blendEquationSeparate(le[ce],le[Pe]),_=ce,A=Pe),(Se!==b||we!==v||De!==S||et!==x)&&(i.blendFuncSeparate(de[Se],de[we],de[De],de[et]),b=Se,v=we,S=De,x=et),(Me.equals(M)===!1||ot!==R)&&(i.blendColor(Me.r,Me.g,Me.b,ot),M.copy(Me),R=ot),h=z,w=!1}function Be(z,ce){z.side===xt?Le(i.CULL_FACE):ve(i.CULL_FACE);let Se=z.side===ln;ce&&(Se=!Se),j(Se),z.blending===os&&z.transparent===!1?me(mr):me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;o.setTest(we),we&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function xe(z){z!==th?(ve(i.CULL_FACE),z!==N&&(z===Hc?i.cullFace(i.BACK):z===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),N=z}function ue(z){z!==I&&(U&&i.lineWidth(z),I=z)}function Oe(z,ce,Se){z?(ve(i.POLYGON_OFFSET_FILL),(O!==ce||C!==Se)&&(O=ce,C=Se,a.getReversed()&&(ce=-ce,Se=-Se),i.polygonOffset(ce,Se))):Le(i.POLYGON_OFFSET_FILL)}function Ue(z){z?ve(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function ze(z){z===void 0&&(z=i.TEXTURE0+B-1),q!==z&&(i.activeTexture(z),q=z)}function G(z,ce,Se){Se===void 0&&(q===null?Se=i.TEXTURE0+B-1:Se=q);let we=Y[Se];we===void 0&&(we={type:void 0,texture:void 0},Y[Se]=we),(we.type!==z||we.texture!==ce)&&(q!==Se&&(i.activeTexture(Se),q=Se),i.bindTexture(z,ce||ge[z]),we.type=z,we.texture=ce)}function ne(){let z=Y[q];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function _e(){try{i.compressedTexImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function fe(){try{i.texSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function nt(){try{i.texSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function L(){try{i.texStorage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function T(){try{i.texStorage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function F(){try{i.texImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function k(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function $(z,ce){f[z]!==ce&&(i.pixelStorei(z,ce),f[z]=ce)}function ie(z){X.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),X.copy(z))}function J(z){ae.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ae.copy(z))}function ee(z,ce){let Se=c.get(ce);Se===void 0&&(Se=new WeakMap,c.set(ce,Se));let we=Se.get(z);we===void 0&&(we=i.getUniformBlockIndex(ce,z.name),i.uniformBlockBinding(ce,we,we),Se.set(z,we))}function he(z,ce,Se){let Pe=c.get(ce).get(z);l[Pe]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,Se),l[Pe]=Se)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,Y={},p={},l={},m=new WeakMap,g=[],y=null,d=!1,h=null,_=null,b=null,v=null,A=null,S=null,x=null,M=new He(0,0,0),R=0,w=!1,P=null,N=null,I=null,O=null,C=null,X.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:Le,bindFramebuffer:st,getBoundFramebuffer:Ee,drawBuffers:Je,useProgram:tt,setBlending:me,setMaterial:Be,setFlipSided:j,setCullFace:xe,setLineWidth:ue,setPolygonOffset:Oe,setScissorTest:Ue,activeTexture:ze,bindTexture:G,unbindTexture:ne,compressedTexImage2D:se,compressedTexImage3D:_e,texImage2D:Z,texImage3D:F,pixelStorei:$,getParameter:k,updateUBOMapping:ee,uniformBlockBinding:he,texStorage2D:L,texStorage3D:T,texSubImage2D:fe,texSubImage3D:nt,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ke,scissor:ie,viewport:J,reset:be}}function vv(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,f=new Set,p,m=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,T){return d?new OffscreenCanvas(L,T):Wr("canvas")}function _(L,T,Z){let F=1,k=Ke(L);if((k.width>Z||k.height>Z)&&(F=Z/Math.max(k.width,k.height)),F<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let $=Math.floor(F*k.width),ie=Math.floor(F*k.height);p===void 0&&(p=h($,ie));let J=T?h($,ie):p;return J.width=$,J.height=ie,J.getContext("2d").drawImage(L,0,0,$,ie),Ze("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+$+"x"+ie+")."),J}else return"data"in L&&Ze("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),L;return L}function b(L){return L.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,T,Z,F,k,$=!1){if(L!==null){if(i[L]!==void 0)return i[L];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ie;F&&(ie=e.get("EXT_texture_norm16"),ie||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(Z===i.FLOAT&&(J=i.R32F),Z===i.HALF_FLOAT&&(J=i.R16F),Z===i.UNSIGNED_BYTE&&(J=i.R8),Z===i.UNSIGNED_SHORT&&ie&&(J=ie.R16_EXT),Z===i.SHORT&&ie&&(J=ie.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(J=i.R8UI),Z===i.UNSIGNED_SHORT&&(J=i.R16UI),Z===i.UNSIGNED_INT&&(J=i.R32UI),Z===i.BYTE&&(J=i.R8I),Z===i.SHORT&&(J=i.R16I),Z===i.INT&&(J=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(J=i.RG32F),Z===i.HALF_FLOAT&&(J=i.RG16F),Z===i.UNSIGNED_BYTE&&(J=i.RG8),Z===i.UNSIGNED_SHORT&&ie&&(J=ie.RG16_EXT),Z===i.SHORT&&ie&&(J=ie.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(J=i.RG8UI),Z===i.UNSIGNED_SHORT&&(J=i.RG16UI),Z===i.UNSIGNED_INT&&(J=i.RG32UI),Z===i.BYTE&&(J=i.RG8I),Z===i.SHORT&&(J=i.RG16I),Z===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),Z===i.UNSIGNED_INT&&(J=i.RGB32UI),Z===i.BYTE&&(J=i.RGB8I),Z===i.SHORT&&(J=i.RGB16I),Z===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),Z===i.UNSIGNED_INT&&(J=i.RGBA32UI),Z===i.BYTE&&(J=i.RGBA8I),Z===i.SHORT&&(J=i.RGBA16I),Z===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&ie&&(J=ie.RGB16_EXT),Z===i.SHORT&&ie&&(J=ie.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let ee=$?Ns:ft.getTransfer(k);Z===i.FLOAT&&(J=i.RGBA32F),Z===i.HALF_FLOAT&&(J=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(J=ee===wt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&ie&&(J=ie.RGBA16_EXT),Z===i.SHORT&&ie&&(J=ie.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(L,T){let Z;return L?T===null||T===Hn||T===xr?Z=i.DEPTH24_STENCIL8:T===bn?Z=i.DEPTH32F_STENCIL8:T===cs&&(Z=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hn||T===xr?Z=i.DEPTH_COMPONENT24:T===bn?Z=i.DEPTH_COMPONENT32F:T===cs&&(Z=i.DEPTH_COMPONENT16),Z}function M(L,T){return b(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==Kt?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){let T=new WeakRef(L);n.get(L).__ref=T,g.add(T),y.register(L,T,T)}function w(L){let T=n.get(L).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function P(L){I(L.target)}function N(L){O(L.target)}function I(L){L.removeEventListener("dispose",P),w(L),B(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&f.delete(L)}function O(L){L.removeEventListener("dispose",N),w(L),V(L)}function C(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):I(T))}g.clear(),f.clear()}function B(L){let T=n.get(L);if(T.__webglInit===void 0)return;let Z=L.source,F=m.get(Z);if(F){let k=F[T.__cacheKey];k.usedTimes--,k.usedTimes===0&&U(L),Object.keys(F).length===0&&m.delete(Z)}n.remove(L)}function U(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let Z=L.source,F=m.get(Z);delete F[T.__cacheKey],a.memory.textures--}function V(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&I(Z),L.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(T.__webglFramebuffer[k]))for(let $=0;$<T.__webglFramebuffer[k].length;$++)i.deleteFramebuffer(T.__webglFramebuffer[k][$]);else i.deleteFramebuffer(T.__webglFramebuffer[k]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[k])}else{if(Array.isArray(T.__webglFramebuffer))for(let k=0;k<T.__webglFramebuffer.length;k++)i.deleteFramebuffer(T.__webglFramebuffer[k]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let k=0;k<T.__webglColorRenderbuffer.length;k++)T.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[k]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let F=L.textures;for(let k=0,$=F.length;k<$;k++){let ie=n.get(F[k]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),a.memory.textures--),n.remove(F[k])}n.remove(L)}let D=0;function q(){D=0}function Y(){return D}function H(L){D=L}function re(){let L=D;return L>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,L}function X(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ae(L,T){let Z=n.get(L);if(L.isVideoTexture&&nt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let F=L.image;if(F===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{me(Z,L,T);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function pe(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){me(Z,L,T);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function ge(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){me(Z,L,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function ve(L,T){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){Be(Z,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let Le={[Gr]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},st={[Dt]:i.NEAREST,[ls]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},Ee={[Rh]:i.NEVER,[fu]:i.ALWAYS,[Ph]:i.LESS,[cu]:i.LEQUAL,[Ih]:i.EQUAL,[uu]:i.GEQUAL,[Lh]:i.GREATER,[Dh]:i.NOTEQUAL};function Je(L,T){let Z=T.magFilter,F=T.minFilter;if(T.type===bn&&T.format!==jn&&T.format!==ni&&e.has("OES_texture_float_linear")===!1&&((Z!==Dt||F!==Dt&&F!==ls)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Dt,F=F!==Dt&&F!==Kt&&T.mipmaps.length>0?ls:Dt),i.texParameteri(L,i.TEXTURE_WRAP_S,Le[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Le[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Le[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[F]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Dt||T.minFilter!==da&&T.minFilter!==wi||T.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function tt(L,T){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));let F=T.source,k=m.get(F);k===void 0&&(k={},m.set(F,k));let $=X(T);if($!==L.__cacheKey){k[$]===void 0&&(k[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),k[$].usedTimes++;let ie=k[L.__cacheKey];ie!==void 0&&(k[L.__cacheKey].usedTimes--,ie.usedTimes===0&&U(T)),L.__cacheKey=$,L.__webglTexture=k[$].texture}return Z}function le(L,T,Z){return Math.floor(Math.floor(L/Z)/T)}function de(L,T,Z,F){let $=L.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,F,T.data);else{$.sort((be,z)=>be.start-z.start);let ie=0;for(let be=1;be<$.length;be++){let z=$[ie],ce=$[be],Se=z.start+z.count,we=le(ce.start,T.width,4),Pe=le(z.start,T.width,4);ce.start<=Se+1&&we===Pe&&le(ce.start+ce.count-1,T.width,4)===we?z.count=Math.max(z.count,ce.start+ce.count-z.start):(++ie,$[ie]=ce)}$.length=ie+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let be=0,z=$.length;be<z;be++){let ce=$[be],Se=Math.floor(ce.start/4),we=Math.ceil(ce.count/4),Pe=Se%T.width,De=Math.floor(Se/T.width),et=we,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,Pe,De,et,Me,Z,F,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function me(L,T,Z){let F=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(F=i.TEXTURE_3D);let k=tt(L,T),$=T.source;t.bindTexture(F,L.__webglTexture,i.TEXTURE0+Z);let ie=n.get($);if($.version!==ie.__version||k===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=ft.getPrimaries(ft.workingColorSpace),ot=T.colorSpace===Vn?null:ft.getPrimaries(T.colorSpace),We=T.colorSpace===Vn||Me===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=_(T.image,!1,r.maxTextureSize);ee=Ae(T,ee);let he=s.convert(T.format,T.colorSpace),be=s.convert(T.type),z=S(T.internalFormat,he,be,T.normalized,T.colorSpace,T.isVideoTexture);Je(F,T);let ce,Se=T.mipmaps,we=T.isVideoTexture!==!0,Pe=ie.__version===void 0||k===!0,De=$.dataReady,et=M(T,ee);if(T.isDepthTexture)z=x(T.format===ni,T.type),Pe&&(we?t.texStorage2D(i.TEXTURE_2D,1,z,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,z,ee.width,ee.height,0,he,be,null));else if(T.isDataTexture)if(Se.length>0){we&&Pe&&t.texStorage2D(i.TEXTURE_2D,et,z,Se[0].width,Se[0].height);for(let Me=0,ot=Se.length;Me<ot;Me++)ce=Se[Me],we?De&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,he,be,ce.data):t.texImage2D(i.TEXTURE_2D,Me,z,ce.width,ce.height,0,he,be,ce.data);T.generateMipmaps=!1}else we?(Pe&&t.texStorage2D(i.TEXTURE_2D,et,z,ee.width,ee.height),De&&de(T,ee,he,be)):t.texImage2D(i.TEXTURE_2D,0,z,ee.width,ee.height,0,he,be,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){we&&Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,z,Se[0].width,Se[0].height,ee.depth);for(let Me=0,ot=Se.length;Me<ot;Me++)if(ce=Se[Me],T.format!==dn)if(he!==null)if(we){if(De)if(T.layerUpdates.size>0){let We=Su(ce.width,ce.height,T.format,T.type);for(let Ne of T.layerUpdates){let lt=ce.data.subarray(Ne*We/ce.data.BYTES_PER_ELEMENT,(Ne+1)*We/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ne,ce.width,ce.height,1,he,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,ee.depth,he,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,z,ce.width,ce.height,ee.depth,0,ce.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ce.width,ce.height,ee.depth,he,be,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,z,ce.width,ce.height,ee.depth,0,he,be,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{we&&Pe&&t.texStorage2D(i.TEXTURE_2D,et,z,Se[0].width,Se[0].height);for(let Me=0,ot=Se.length;Me<ot;Me++)ce=Se[Me],T.format!==dn?he!==null?we?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,z,ce.width,ce.height,0,ce.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?De&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ce.width,ce.height,he,be,ce.data):t.texImage2D(i.TEXTURE_2D,Me,z,ce.width,ce.height,0,he,be,ce.data)}else if(T.isDataArrayTexture)if(we){if(Pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,z,ee.width,ee.height,ee.depth),De)if(T.layerUpdates.size>0){let Me=Su(ee.width,ee.height,T.format,T.type);for(let ot of T.layerUpdates){let We=ee.data.subarray(ot*Me/ee.data.BYTES_PER_ELEMENT,(ot+1)*Me/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ee.width,ee.height,1,he,be,We)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,he,be,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ee.width,ee.height,ee.depth,0,he,be,ee.data);else if(T.isData3DTexture)we?(Pe&&t.texStorage3D(i.TEXTURE_3D,et,z,ee.width,ee.height,ee.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,he,be,ee.data)):t.texImage3D(i.TEXTURE_3D,0,z,ee.width,ee.height,ee.depth,0,he,be,ee.data);else if(T.isFramebufferTexture){if(Pe)if(we)t.texStorage2D(i.TEXTURE_2D,et,z,ee.width,ee.height);else{let Me=ee.width,ot=ee.height;for(let We=0;We<et;We++)t.texImage2D(i.TEXTURE_2D,We,z,Me,ot,0,he,be,null),Me>>=1,ot>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==Me){Me.appendChild(ee),f.add(T),Me.onpaint=lt=>{let kt=lt.changedElements;for(let Dn of f)kt.includes(Dn.image)&&(Dn.needsUpdate=!0)},Me.requestPaint();return}let ot;try{ot=Me.getElementImageDefaultSize(ee)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;Me.requestPaint();return}let We=Math.ceil(ot.width),Ne=Math.ceil(ot.height);if(We===0||Ne===0)return;(Pe||L.__width!==We||L.__height!==Ne)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Ne,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=We,L.__height=Ne),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:We,height:Ne}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(we&&Pe){let Me=Ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,et,z,Me.width,Me.height)}for(let Me=0,ot=Se.length;Me<ot;Me++)ce=Se[Me],we?De&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,he,be,ce):t.texImage2D(i.TEXTURE_2D,Me,z,he,be,ce);T.generateMipmaps=!1}else if(we){if(Pe){let Me=Ke(ee);t.texStorage2D(i.TEXTURE_2D,et,z,Me.width,Me.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,be,ee)}else t.texImage2D(i.TEXTURE_2D,0,z,he,be,ee);b(T)&&T.mipmapsAutoUpdate===!0&&v(F),ie.__version=$.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Be(L,T,Z){if(T.image.length!==6)return;let F=tt(L,T),k=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let $=n.get(k);if(k.version!==$.__version||F===!0){t.activeTexture(i.TEXTURE0+Z);let ie=ft.getPrimaries(ft.workingColorSpace),J=T.colorSpace===Vn?null:ft.getPrimaries(T.colorSpace),ee=T.colorSpace===Vn||ie===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let he=T.isCompressedTexture||T.image[0].isCompressedTexture,be=T.image[0]&&T.image[0].isDataTexture,z=[];for(let Ne=0;Ne<6;Ne++)!he&&!be?z[Ne]=_(T.image[Ne],!0,r.maxCubemapSize):z[Ne]=be?T.image[Ne].image:T.image[Ne],z[Ne]=Ae(T,z[Ne]);let ce=z[0],Se=s.convert(T.format,T.colorSpace),we=s.convert(T.type),Pe=S(T.internalFormat,Se,we,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,et=$.__version===void 0||F===!0,Me=k.dataReady,ot=M(T,ce);Je(i.TEXTURE_CUBE_MAP,T);let We;if(T.isDepthTexture){if(Pe=x(T.format===ni,T.type),et)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pe,ce.width,ce.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,ce.width,ce.height,0,Se,we,null)}else if(he){De&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pe,ce.width,ce.height);for(let Ne=0;Ne<6;Ne++){We=z[Ne].mipmaps;for(let lt=0;lt<We.length;lt++){let kt=We[lt];T.format!==dn?Se!==null?De?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt,0,0,kt.width,kt.height,Se,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt,Pe,kt.width,kt.height,0,kt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt,0,0,kt.width,kt.height,Se,we,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt,Pe,kt.width,kt.height,0,Se,we,kt.data)}}}else{if(We=T.mipmaps,De&&et){We.length>0&&ot++;let Ne=Ke(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(be){De?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,z[Ne].width,z[Ne].height,Se,we,z[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,z[Ne].width,z[Ne].height,0,Se,we,z[Ne].data);for(let lt=0;lt<We.length;lt++){let Dn=We[lt].image[Ne].image;De?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt+1,0,0,Dn.width,Dn.height,Se,we,Dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt+1,Pe,Dn.width,Dn.height,0,Se,we,Dn.data)}}else{De?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Se,we,z[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,Se,we,z[Ne]);for(let lt=0;lt<We.length;lt++){let kt=We[lt];De?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt+1,0,0,Se,we,kt.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,lt+1,Pe,Se,we,kt.image[Ne])}}}b(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),$.__version=k.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function j(L,T,Z,F,k,$){let ie=s.convert(Z.format,Z.colorSpace),J=s.convert(Z.type),ee=S(Z.internalFormat,ie,J,Z.normalized,Z.colorSpace),he=n.get(T),be=n.get(Z);if(be.__renderTarget=T,!he.__hasExternalTextures){let z=Math.max(1,T.width>>$),ce=Math.max(1,T.height>>$);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,$,ee,z,ce,T.depth,0,ie,J,null):t.texImage2D(k,$,ee,z,ce,0,ie,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,k,be.__webglTexture,0,_e(T)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,k,be.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(L,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let F=T.depthTexture,k=F&&F.isDepthTexture?F.type:null,$=x(T.stencilBuffer,k),ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),$,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,L)}else{let F=T.textures;for(let k=0;k<F.length;k++){let $=F[k],ie=s.convert($.format,$.colorSpace),J=s.convert($.type),ee=S($.internalFormat,ie,J,$.normalized,$.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e(T),ee,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e(T),ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(L,T,Z){let F=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(T.depthTexture);k.__renderTarget=T;let $=F?T.depthTexture.image[0]:T.depthTexture.image;(!k.__webglTexture||$.width!==T.width||$.height!==T.height)&&($.width=T.width,$.height=T.height,T.depthTexture.needsUpdate=!0),F?ve(T.depthTexture,0):ae(T.depthTexture,0);let ie=k.__webglTexture,J=_e(T),ee=F?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,he=T.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===jn)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,ie,0);else if(T.depthTexture.format===ni)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ee,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,ee,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(L){let T=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let F=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),F){let k=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,F.removeEventListener("dispose",k)};F.addEventListener("dispose",k),T.__depthDisposeCallback=k}T.__boundDepthTexture=F}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let F=0;F<6;F++)ue(T.__webglFramebuffer[F],L,F);else L.texture.mipmaps.length>0?ue(T.__webglFramebuffer[0],L,0):ue(T.__webglFramebuffer,L,0);else if(Z){T.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[F]),T.__webglDepthbuffer[F]===void 0)T.__webglDepthbuffer[F]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[F],L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,$)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,L,!1);else{let k=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,$)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(L,T,Z){let F=n.get(L);T!==void 0&&j(F.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Oe(L)}function ze(L){let T=L.texture,Z=n.get(L),F=n.get(T);L.addEventListener("dispose",N),R(L);let k=L.textures,$=L.isWebGLCubeRenderTarget===!0,ie=k.length>1;if(ie||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=T.version,a.memory.textures++),$){Z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){Z.__webglFramebuffer[J]=[];for(let ee=0;ee<T.mipmaps.length;ee++)Z.__webglFramebuffer[J][ee]=i.createFramebuffer()}else Z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)Z.__webglFramebuffer[J]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ie)for(let J=0,ee=k.length;J<ee;J++){let he=n.get(k[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&fe(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let J=0;J<k.length;J++){let ee=k[J];Z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[J]);let he=s.convert(ee.format,ee.colorSpace),be=s.convert(ee.type),z=S(ee.internalFormat,he,be,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),ce=_e(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,z,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,Z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),Je(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)j(Z.__webglFramebuffer[J][ee],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else j(Z.__webglFramebuffer[J],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let J=0,ee=k.length;J<ee;J++){let he=k[J],be=n.get(he),z=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,be.__webglTexture),Je(z,he),j(Z.__webglFramebuffer,L,he,i.COLOR_ATTACHMENT0+J,z,0),b(he)&&v(z)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,F.__webglTexture),Je(J,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)j(Z.__webglFramebuffer[ee],L,T,i.COLOR_ATTACHMENT0,J,ee);else j(Z.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,J,0);b(T)?v(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Oe(L)}function G(L){let T=L.textures;for(let Z=0,F=T.length;Z<F;Z++){let k=T[Z];if(b(k)&&k.mipmapsAutoUpdate===!0){let $=A(L),ie=n.get(k).__webglTexture;t.bindTexture($,ie),v($),t.unbindTexture()}}}let ne=[];function se(L){if(L.samples>0){if(fe(L)===!1){let T=L.textures,Z=L.width,F=L.height,k=i.COLOR_BUFFER_BIT,$=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(L),J=T.length>1;if(J)for(let he=0;he<T.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let he=0;he<T.length;he++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let be=n.get(T[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,Z,F,0,0,Z,F,k,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+he),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ne.push($),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<T.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ie.__webglColorRenderbuffer[he]);let be=n.get(T[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _e(L){return Math.min(r.maxSamples,L.samples)}function fe(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function nt(L){let T=a.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function Ae(L,T){let Z=L.colorSpace,F=L.format,k=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==Ds&&Z!==Vn&&(ft.getTransfer(Z)===wt?(F!==dn||k!==fn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",Z)),T}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=q,this.getTextureUnits=Y,this.setTextureUnits=H,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=ge,this.setTextureCube=ve,this.rebindTextures=Ue,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=j,this.useMultisampledRTT=fe,this.dispose=C}function Sv(i,e){function t(n,r=Vn){let s,a=ft.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===au)return i.ALPHA;if(n===ou)return i.RGB;if(n===dn)return i.RGBA;if(n===jn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===lu)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===$o)return i.RGBA_INTEGER;if(n===ha||n===pa||n===ma||n===ga)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ha)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ha)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===sl||n===al||n===ol||n===ll||n===xa||n===cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rl||n===sl)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===al)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return s.COMPRESSED_R11_EAC;if(n===ll)return s.COMPRESSED_SIGNED_R11_EAC;if(n===xa)return s.COMPRESSED_RG11_EAC;if(n===cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===fl||n===dl||n===hl||n===pl||n===ml||n===gl||n===xl||n===yl||n===vl||n===Sl||n===Ml||n===_l||n===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ul)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ml)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Al||n===Tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wl)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Cl||n===ya||n===Rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===El)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:Mv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends kn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,g=null,y=typeof XRWebGLBinding<"u",d=new Pu,h={},_=t.getContextAttributes(),b=null,v=null,A=[],S=[],x=new ye,M=null,R=null,w=new yn;w.viewport=new vt;let P=new yn;P.viewport=new vt;let N=[w,P],I=new Xo,O=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=A[X];return ae===void 0&&(ae=new jr,A[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=A[X];return ae===void 0&&(ae=new jr,A[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=A[X];return ae===void 0&&(ae=new jr,A[X]=ae),ae.getHandSpace()};function B(X){let ae=S.indexOf(X.inputSource);if(ae===-1)return;let pe=A[ae];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||a),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",V);for(let X=0;X<A.length;X++){let ae=S[X];ae!==null&&(S[X]=null,A[X].disconnect(ae))}O=null,C=null,d.reset();for(let X in h)delete h[X];if(e.setRenderTarget(b),m=null,p=null,f=null,r=null,v=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){let X=R.camera;X.fov=R.fov,X.zoom=R.zoom,X.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,ge=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?ni:jn,ge=_.stencil?xr:Hn);let Le={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Le),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new vn(p.textureWidth,p.textureHeight,{format:dn,type:fn,depthTexture:new Si(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new vn(m.framebufferWidth,m.framebufferHeight,{format:dn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function V(X){for(let ae=0;ae<X.removed.length;ae++){let pe=X.removed[ae],ge=S.indexOf(pe);ge>=0&&(S[ge]=null,A[ge].disconnect(pe))}for(let ae=0;ae<X.added.length;ae++){let pe=X.added[ae],ge=S.indexOf(pe);if(ge===-1){for(let Le=0;Le<A.length;Le++)if(Le>=S.length){S.push(pe),ge=Le;break}else if(S[Le]===null){S[Le]=pe,ge=Le;break}if(ge===-1)break}let ve=A[ge];ve&&ve.connect(pe)}}function D(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ae=X.near,pe=X.far;d.texture!==null&&(d.depthNear>0&&(ae=d.depthNear),d.depthFar>0&&(pe=d.depthFar)),I.near=P.near=w.near=ae,I.far=P.far=w.far=pe,(O!==I.near||C!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,C=I.far),I.layers.mask=X.layers.mask|6,w.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;let ge=X.parent,ve=I.cameras;D(I,ge);for(let Le=0;Le<ve.length;Le++)D(ve[Le],ge);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&X.isPerspectiveCamera&&(R={camera:X,fov:X.fov,zoom:X.zoom}),q(X,I,ge)};function q(X,ae,pe){pe===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Kr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(I)},this.getCameraTexture=function(X){return h[X]};let Y=null;function H(X,ae){if(u=ae.getViewerPose(c||a),g=ae,u!==null){let pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let ge=!1;pe.length!==I.cameras.length&&(I.cameras.length=0,ge=!0);for(let Ee=0;Ee<pe.length;Ee++){let Je=pe[Ee],tt=null;if(m!==null)tt=m.getViewport(Je);else{let de=f.getViewSubImage(p,Je);tt=de.viewport,Ee===0&&(e.setRenderTargetTextures(v,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(v))}let le=N[Ee];le===void 0&&(le=new yn,le.layers.enable(Ee),le.viewport=new vt,N[Ee]=le),le.matrix.fromArray(Je.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Je.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(tt.x,tt.y,tt.width,tt.height),Ee===0&&(I.matrix.copy(le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ge===!0&&I.cameras.push(le)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Ee=f.getDepthInformation(pe[0]);Ee&&Ee.isValid&&Ee.texture&&d.init(Ee,r.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Ee=0;Ee<pe.length;Ee++){let Je=pe[Ee].camera;if(Je){let tt=h[Je];tt||(tt=new Vs,h[Je]=tt);let le=f.getCameraImage(Je);tt.sourceTexture=le}}}}for(let pe=0;pe<A.length;pe++){let ge=S[pe],ve=A[pe];ge!==null&&ve!==void 0&&ve.update(ge,ae,c||a)}Y&&Y(X,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let re=new gp;re.setAnimationLoop(H),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},bv=new rt,Tp=new $e;Tp.set(-1,0,0,0,1,0,0,0,1);function wv(i,e){function t(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,xu(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,_,b,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(d,h):h.isMeshLambertMaterial?(s(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(d,h),f(d,h)):h.isMeshPhongMaterial?(s(d,h),u(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,v)):h.isMeshMatcapMaterial?(s(d,h),g(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),y(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?l(d,h,_,b):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,t(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===ln&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,t(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===ln&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,t(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,t(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let _=e.get(h),b=_.envMap,v=_.envMapRotation;b&&(d.envMap.value=b,d.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Tp),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,_,b){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*_,d.scale.value=b*.5,h.map&&(d.map.value=h.map,t(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,t(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,t(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,_){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ln&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function y(d,h){let _=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(_.matrixWorld),d.nearDistance.value=_.shadow.camera.near,d.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Av(i,e,t,n){let r={},s={};function a(_,b){let v=b.program;n.uniformBlockBinding(_,v,r[_.id])}function o(_,b){let v=r[_.id];v===void 0&&(g(_),v=l(_),r[_.id]=v,_.addEventListener("dispose",d));let A=b.program;n.updateUBOMapping(_,A);let S=e.render.frame;s[_.id]!==S&&(c(_),s[_.id]=S)}function l(_){let b=i.createBuffer(),v=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=r[_.id],v=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,x=v.length;S<x;S++){let M=v[S];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)u(M[R],S,R,A);else u(M,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,b,v,A){if(p(_,b,v,A)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){let w=x[R],P=y(w,!0);f(w,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,b,v){typeof _=="number"||typeof _=="boolean"?b[v]=_:_.isMatrix3?(b[v]=_.elements[0],b[v+1]=_.elements[1],b[v+2]=_.elements[2],b[v+3]=0,b[v+4]=_.elements[3],b[v+5]=_.elements[4],b[v+6]=_.elements[5],b[v+7]=0,b[v+8]=_.elements[6],b[v+9]=_.elements[7],b[v+10]=_.elements[8],b[v+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-v),v):_.toArray(b,v)}function p(_,b,v,A){let S=_.value,x=b+"_"+v;if(Array.isArray(S)){A[x]===void 0&&(A[x]=[]);let M=A[x],R=!1;for(let w=0;w<S.length;w++)m(S[w],M,w)===!0&&(R=!0);return R}return m(S,A,x)}function m(_,b,v){if(b[v]===void 0)return typeof _=="number"||typeof _=="boolean"?b[v]=_:ArrayBuffer.isView(_)?b[v]=_.slice():b[v]=_.clone(),!0;{let A=b[v];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return b[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let b=_.uniforms,v=0,A=16;for(let x=0,M=b.length;x<M;x++){let R=Array.isArray(b[x])?b[x]:[b[x]];for(let w=0,P=R.length;w<P;w++){let N=R[w],I=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(b[x])||Array.isArray(N.value),C=v;for(let U=0,V=I.length;U<V;U++){let D=I[U],q=y(D,O),Y=v%A,H=Y%q.boundary,re=Y+H;v+=H,re!==0&&A-re<q.storage&&(v+=A-re),U===0&&(C=v),v+=q.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((v-C)/Float32Array.BYTES_PER_ELEMENT),N.__offset=C}}let S=v%A;return S>0&&(v+=A-S),_.__size=v,_.__cache={},this}function y(_,b){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function d(_){let b=_.target;b.removeEventListener("dispose",d),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(let _ in r)i.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:h}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Ev(){return ii===null&&(ii=new ks(Tv,16,16,Ki,Gn),ii.name="DFG_LUT",ii.minFilter=Kt,ii.magFilter=Kt,ii.wrapS=En,ii.wrapT=En,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ol=class{constructor(e={}){let{canvas:t=Oh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=fn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,d=new Set([$o,Qo,Jo]),h=new Set([fn,Hn,cs,xr,Yo,jo]),_=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,x=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,N=null,I=null,O=null,C=null;this._outputColorSpace=bt;let B=0,U=0,V=null,D=-1,q=null,Y=new vt,H=new vt,re=null,X=new He(0),ae=0,pe=t.width,ge=t.height,ve=1,Le=null,st=null,Ee=new vt(0,0,pe,ge),Je=new vt(0,0,pe,ge),tt=!1,le=new Ui,de=new To,me=!1,Be=!1,j=new rt,xe=new W,ue=new vt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function ze(){return V===null?ve:1}let G=n;function ne(E,K){return t.getContext(E,K)}let se,_e,fe,nt,Ae,Ke,L,T,Z,F,k,$,ie,J,ee,he,be,z,ce,Se,we,Pe,De;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){let K="webgl2";if(G=ne(K,E),G===null)throw ne(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Qe("WebGLRenderer: "+E.message),E}function et(){se=new B1(G),se.init(),we=new Sv(G,se),_e=new E1(G,se,e,we),fe=new yv(G,se),_e.reversedDepthBuffer&&p&&fe.buffers.depth.setReversed(!0),I=G.createFramebuffer(),O=G.createFramebuffer(),C=G.createFramebuffer(),nt=new H1(G),Ae=new rv,Ke=new vv(G,se,fe,Ae,_e,we,nt),L=new U1(w),T=new z0(G),Pe=new A1(G,T),Z=new k1(G,T,nt,Pe),F=new V1(G,Z,T,Pe,nt),z=new G1(G,_e,Ke),ee=new C1(Ae),k=new iv(w,L,se,_e,Pe,ee),$=new wv(w,Ae),ie=new av,J=new dv(se),be=new w1(w,L,fe,F,g,l),he=new xv(w,F,_e),De=new Av(G,nt,_e,fe),ce=new T1(G,se,nt),Se=new z1(G,se,nt),nt.programs=k.programs,w.capabilities=_e,w.extensions=se,w.properties=Ae,w.renderLists=ie,w.shadowMap=he,w.state=fe,w.info=nt}y!==fn&&(R=new W1(y,t.width,t.height,o,r,s));let Me=new Iu(w,G);this.xr=Me,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E===void 0||E===ve||(ve=E,this.setSize(pe,ge,!1))},this.getSize=function(E){return E.set(pe,ge)},this.setSize=function(E,K,oe=!0){if(Me.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=E,ge=K,t.width=Math.floor(E*ve),t.height=Math.floor(K*ve),oe===!0&&(t.style.width=E+"px",t.style.height=K+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,K)},this.getDrawingBufferSize=function(E){return E.set(pe*ve,ge*ve).floor()},this.setDrawingBufferSize=function(E,K,oe){pe=E,ge=K,ve=oe,t.width=Math.floor(E*oe),t.height=Math.floor(K*oe),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,K)},this.setEffects=function(E){if(y===fn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let K=0;K<E.length;K++)if(E[K].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(Ee)},this.setViewport=function(E,K,oe,Q){E.isVector4?Ee.set(E.x,E.y,E.z,E.w):Ee.set(E,K,oe,Q),fe.viewport(Y.copy(Ee).multiplyScalar(ze()).round())},this.getScissor=function(E){return E.copy(Je)},this.setScissor=function(E,K,oe,Q){E.isVector4?Je.set(E.x,E.y,E.z,E.w):Je.set(E,K,oe,Q),fe.scissor(H.copy(Je).multiplyScalar(ze()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(E){fe.setScissorTest(tt=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,K=!0,oe=!0){let Q=0;if(E){let te=!1;if(V!==null){let Ce=V.texture.format;te=d.has(Ce)}if(te){let Ce=V.texture.type,Ge=h.has(Ce),Re=be.getClearColor(),ke=be.getClearAlpha(),Ye=Re.r,it=Re.g,mt=Re.b;Ge?(_[0]=Ye,_[1]=it,_[2]=mt,_[3]=ke,G.clearBufferuiv(G.COLOR,0,_)):(b[0]=Ye,b[1]=it,b[2]=mt,b[3]=ke,G.clearBufferiv(G.COLOR,0,b))}else Q|=G.COLOR_BUFFER_BIT}K&&(Q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&G.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),R!==null&&R.dispose(),be.dispose(),ie.dispose(),J.dispose(),Ke.dispose(),Ae.dispose(),L.dispose(),F.dispose(),Z.dispose(),Pe.dispose(),De.dispose(),k.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Yf),Me.removeEventListener("sessionend",jf),ji.stop()};function ot(E){E.preventDefault(),hu("WebGLRenderer: Context Lost."),P=!0}function We(){hu("WebGLRenderer: Context Restored."),P=!1;let E=nt.autoReset,K=he.enabled,oe=he.autoUpdate,Q=he.needsUpdate,te=he.type;et(),nt.autoReset=E,he.enabled=K,he.autoUpdate=oe,he.needsUpdate=Q,he.type=te}function Ne(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let K=E.target;K.removeEventListener("dispose",lt),kt(K)}function kt(E){Dn(E),Ae.remove(E)}function Dn(E){let K=Ae.get(E).programs;K!==void 0&&(K.forEach(function(oe){k.releaseProgram(oe)}),(E.isShaderMaterial||E.isNodeMaterial)&&k.releaseShaderCache(E))}this.renderBufferDirect=function(E,K,oe,Q,te,Ce){K===null&&(K=Oe);let Ge=te.isMesh&&te.matrixWorld.determinantAffine()<0,Re=am(E,K,oe,Q,te);fe.setMaterial(Q,Ge);let ke=oe.index,Ye=1;if(Q.wireframe===!0){if(ke=Z.getWireframeAttribute(oe),ke===void 0)return;Ye=2}let it=oe.drawRange,mt=oe.attributes.position,qe=it.start*Ye,ht=(it.start+it.count)*Ye;Ce!==null&&(qe=Math.max(qe,Ce.start*Ye),ht=Math.min(ht,(Ce.start+Ce.count)*Ye)),ke!==null?(qe=Math.max(qe,0),ht=Math.min(ht,ke.count)):mt!=null&&(qe=Math.max(qe,0),ht=Math.min(ht,mt.count));let Ut=ht-qe;if(Ut<0||Ut===1/0)return;Pe.setup(te,Q,Re,oe,ke);let Pt,Rt=ce;if(ke!==null&&(Pt=T.get(ke),Rt=Se,Rt.setIndex(Pt)),te.isMesh)Q.wireframe===!0?(fe.setLineWidth(Q.wireframeLinewidth*ze()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(te.isLine){let jt=Q.linewidth;jt===void 0&&(jt=1),fe.setLineWidth(jt*ze()),te.isLineSegments?Rt.setMode(G.LINES):te.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else te.isPoints?Rt.setMode(G.POINTS):te.isSprite&&Rt.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Rt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let jt=te._multiDrawStarts,Ve=te._multiDrawCounts,an=te._multiDrawCount,St=ke?T.get(ke).bytesPerElement:1,Ji=Ae.get(Q).currentProgram.getUniforms();for(let Jt=0;Jt<an;Jt++)Ji.setValue(G,"_gl_DrawID",Jt),Rt.render(jt[Jt]/St,Ve[Jt])}else if(te.isInstancedMesh)Rt.renderInstances(qe,Ut,te.count);else if(oe.isInstancedBufferGeometry){let jt=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ve=Math.min(oe.instanceCount,jt);Rt.renderInstances(qe,Ut,Ve)}else Rt.render(qe,Ut)};function Zf(E,K,oe,Q){N!==null&&E.isNodeMaterial&&N.setObject(Q,E),me===!0&&ee.setState(E,oe,!1),E.transparent===!0&&E.side===xt&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,vs(E,K,Q),E.side=Wi,E.needsUpdate=!0,vs(E,K,Q),E.side=xt):vs(E,K,Q)}this.compile=function(E,K,oe=null){oe===null&&(oe=E),N!==null&&N.renderStart(E,K,oe),S=J.get(oe),S.init(K),M.push(S),oe.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),E!==oe&&E.traverseVisible(function(te){te.isLight&&te.layers.test(K.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Be=this.localClippingEnabled,me=ee.init(this.clippingPlanes,Be),me===!0&&ee.setGlobalState(this.clippingPlanes,K),N!==null&&he.render(S.state.shadowsArray,oe,K);let Q=new Set;return E.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let Ge=0;Ge<Ce.length;Ge++){let Re=Ce[Ge];Zf(Re,oe,K,te),Q.add(Re)}else Zf(Ce,oe,K,te),Q.add(Ce)}),S=M.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(E,K,oe=null){let Q=this.compile(E,K,oe);return new Promise(te=>{function Ce(){if(Q.forEach(function(Ge){let ke=Ae.get(Ge).currentProgram;(ke===void 0||ke.isReady())&&Q.delete(Ge)}),Q.size===0){te(E);return}setTimeout(Ce,10)}se.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ql=null;function rm(E){Ql&&Ql(E)}function Yf(){ji.stop()}function jf(){ji.start()}let ji=new gp;ji.setAnimationLoop(rm),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(E){Ql=E,Me.setAnimationLoop(E),E===null?ji.stop():ji.start()},Me.addEventListener("sessionstart",Yf),Me.addEventListener("sessionend",jf),this.render=function(E,K){if(K!==void 0&&K.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,K);let oe=Me.enabled===!0&&Me.isPresenting===!0,Q=R!==null&&(V===null||oe)&&R.begin(w,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(K),K=Me.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,K,V),S=J.get(E,M.length),S.init(K),S.state.textureUnits=Ke.getTextureUnits(),M.push(S),j.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?de.setFromArrayCamera(K):le.setFromProjectionMatrix(j,Cn,K.reversedDepth),Be=this.localClippingEnabled,me=ee.init(this.clippingPlanes,Be),A=ie.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ge=w.xr.getDepthSensingMesh();Ge!==null&&$l(Ge,K,-1/0,w.sortObjects)}$l(E,K,0,w.sortObjects),A.finish(),N!==null&&N.updateLights(S.state.lightsArray),w.sortObjects===!0&&A.sort(Le,st),Ue=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Ue&&be.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),me===!0&&ee.beginShadows();let te=S.state.shadowsArray;if(he.render(te,E,K),me===!0&&ee.endShadows(),(Q&&R.hasRenderPass())===!1){let Ge=A.opaque,Re=A.transmissive;if(S.setupLights(),K.isArrayCamera){let ke=K.cameras;if(Re.length>0)for(let Ye=0,it=ke.length;Ye<it;Ye++){let mt=ke[Ye];Qf(Ge,Re,E,mt)}Ue&&be.render(E);for(let Ye=0,it=ke.length;Ye<it;Ye++){let mt=ke[Ye];Jf(A,E,mt,mt.viewport)}}else Re.length>0&&Qf(Ge,Re,E,K),Ue&&be.render(E),Jf(A,E,K)}V!==null&&U===0&&(Ke.updateMultisampleRenderTarget(V),Ke.updateRenderTargetMipmap(V)),Q&&R.end(w),E.isScene===!0&&E.onAfterRender(w,E,K),Pe.resetDefaultState(),D=-1,q=null,M.pop(),M.length>0?(S=M[M.length-1],Ke.setTextureUnits(S.state.textureUnits),me===!0&&ee.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,N!==null&&N.renderEnd()};function $l(E,K,oe,Q){if(E.visible===!1)return;if(E.layers.test(K.layers)){if(E.isGroup)oe=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(K);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ge=K.isArrayCamera?de:le;if(!E.frustumCulled||E.intersectsFrustum(Ge)){Q&&ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(j);let Re=F.update(E),ke=E.material;ke.visible&&A.push(E,Re,ke,oe,ue.z,null,K)}}else if(E.isMesh||E.isLine||E.isPoints){let Ge=K.isArrayCamera?de:le;if(!E.frustumCulled||E.intersectsFrustum(Ge)){let Re=F.update(E),ke=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ue.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ue.copy(Re.boundingSphere.center)),ue.applyMatrix4(E.matrixWorld).applyMatrix4(j)),Array.isArray(ke)){let Ye=Re.groups;for(let it=0,mt=Ye.length;it<mt;it++){let qe=Ye[it],ht=ke[qe.materialIndex];ht&&ht.visible&&A.push(E,Re,ht,oe,ue.z,qe,K)}}else ke.visible&&A.push(E,Re,ke,oe,ue.z,null,K)}}}let Ce=E.children;for(let Ge=0,Re=Ce.length;Ge<Re;Ge++)$l(Ce[Ge],K,oe,Q)}function Jf(E,K,oe,Q){let{opaque:te,transmissive:Ce,transparent:Ge}=E;S.setupLightsView(oe),me===!0&&ee.setGlobalState(w.clippingPlanes,oe),Q&&fe.viewport(Y.copy(Q)),te.length>0&&Na(te,K,oe),Ce.length>0&&Na(Ce,K,oe),Ge.length>0&&Na(Ge,K,oe),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Qf(E,K,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Q.id]===void 0){let qe=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Q.id]=new vn(1,1,{generateMipmaps:!0,type:qe?Gn:fn,minFilter:wi,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[Q.id],Ge=Q.viewport||Y;Ce.setSize(Ge.z*w.transmissionResolutionScale,Ge.w*w.transmissionResolutionScale);let Re=w.getRenderTarget(),ke=w.getActiveCubeFace(),Ye=w.getActiveMipmapLevel();w.setRenderTarget(Ce),w.getClearColor(X),ae=w.getClearAlpha(),ae<1&&w.setClearColor(16777215,.5),w.clear(),Ue&&be.render(oe);let it=w.toneMapping;w.toneMapping=ti;let mt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),S.setupLightsView(Q),me===!0&&ee.setGlobalState(w.clippingPlanes,Q),Na(E,oe,Q),Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce),se.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ht=0,Ut=K.length;ht<Ut;ht++){let Pt=K[ht],{object:Rt,geometry:jt,material:Ve,group:an}=Pt;if(Ve.side===xt&&Rt.layers.test(Q.layers)){let St=Ve.side;Ve.side=ln,Ve.needsUpdate=!0,$f(Rt,oe,Q,jt,Ve,an),Ve.side=St,Ve.needsUpdate=!0,qe=!0}}qe===!0&&(Ke.updateMultisampleRenderTarget(Ce),Ke.updateRenderTargetMipmap(Ce))}w.setRenderTarget(Re,ke,Ye),w.setClearColor(X,ae),mt!==void 0&&(Q.viewport=mt),w.toneMapping=it}function Na(E,K,oe){let Q=K.isScene===!0?K.overrideMaterial:null;for(let te=0,Ce=E.length;te<Ce;te++){let Ge=E[te],{object:Re,geometry:ke,group:Ye}=Ge,it=Ge.material;it.allowOverride===!0&&Q!==null&&(it=Q),Re.layers.test(oe.layers)&&$f(Re,K,oe,ke,it,Ye)}}function $f(E,K,oe,Q,te,Ce){N!==null&&te.isNodeMaterial&&N.setObject(E,te),E.onBeforeRender(w,K,oe,Q,te,Ce),E.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),te.onBeforeRender(w,K,oe,Q,E,Ce),te.transparent===!0&&te.side===xt&&te.forceSinglePass===!1?(te.side=ln,te.needsUpdate=!0,w.renderBufferDirect(oe,K,Q,te,E,Ce),te.side=Wi,te.needsUpdate=!0,w.renderBufferDirect(oe,K,Q,te,E,Ce),te.side=xt):w.renderBufferDirect(oe,K,Q,te,E,Ce),E.onAfterRender(w,K,oe,Q,te,Ce)}function ed(E){let K=0;for(let oe of E)oe.texture!==null&&K++;return K}function vs(E,K,oe){K.isScene!==!0&&(K=Oe);let Q=Ae.get(E),te=S.state.lights,Ce=S.state.shadowsArray,Ge=te.state.version,Re=k.getParameters(E,te.state,Ce,K,oe,S.state.lightProbeGridArray),ke=k.getProgramCacheKey(Re),Ye=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?K.environment:null,Q.fog=K.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=L.get(E.envMap||Q.environment,it),Q.envMapRotation=Q.environment!==null&&E.envMap===null?K.environmentRotation:E.envMapRotation,Ye===void 0&&(E.addEventListener("dispose",lt),Ye=new Map,Q.programs=Ye,Q.programVariants=new Map);let mt=Ye.get(ke);if(mt!==void 0){if(Q.currentProgram===mt&&Q.lightsStateVersion===Ge)return nd(E,Re),mt}else Re.uniforms=k.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,oe,Re),E.onBeforeCompile(Re,w),mt=k.acquireProgram(Re,ke),Ye.set(ke,mt),Q.uniforms=Re.uniforms;let qe=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qe.clippingPlanes=ee.uniform),nd(E,Re),Q.needsLights=lm(E),Q.lightsStateVersion=Ge,Q.needsLights&&(qe.ambientLightColor.value=te.state.ambient,qe.sunLights.value=te.state.sun,qe.sunLightShadows.value=te.state.sunShadow,qe.directionalLights.value=te.state.directional,qe.directionalLightShadows.value=te.state.directionalShadow,qe.spotLights.value=te.state.spot,qe.spotLightShadows.value=te.state.spotShadow,qe.rectAreaLights.value=te.state.rectArea,qe.ltc_1.value=te.state.rectAreaLTC1,qe.ltc_2.value=te.state.rectAreaLTC2,qe.pointLights.value=te.state.point,qe.pointLightShadows.value=te.state.pointShadow,qe.hemisphereLights.value=te.state.hemi,qe.sunShadowMatrix.value=te.state.sunShadowMatrix,qe.sunShadowCascade.value=te.state.sunShadowCascade,qe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,qe.spotLightMatrix.value=te.state.spotLightMatrix,qe.spotLightMap.value=te.state.spotLightMap,qe.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=ed(S.state.lightProbeGridArray),Q.currentProgram=mt,Q.uniformsList=null,mt}function sm(E,K,oe,Q,te){let Ce=Ae.get(E),Ge=Ce.currentProgram.id+","+Q+","+te,Re=Ce.programVariants.get(Ge);return Re===void 0?(Re=vs(E,K,oe),Ce.programVariants.set(Ge,Re)):(Ce.currentProgram=Re,Ce.uniformsList=null,Ce.outputColorSpace=Q,Ce.toneMapping=te),Re}function td(E){if(E.uniformsList===null){let K=E.currentProgram.getUniforms();E.uniformsList=us.seqWithValue(K.seq,E.uniforms)}return E.uniformsList}function nd(E,K){let oe=Ae.get(E);oe.outputColorSpace=K.outputColorSpace,oe.batching=K.batching,oe.batchingColor=K.batchingColor,oe.instancing=K.instancing,oe.instancingColor=K.instancingColor,oe.instancingMorph=K.instancingMorph,oe.skinning=K.skinning,oe.morphTargets=K.morphTargets,oe.morphNormals=K.morphNormals,oe.morphColors=K.morphColors,oe.morphTargetsCount=K.morphTargetsCount,oe.numClippingPlanes=K.numClippingPlanes,oe.numIntersection=K.numClipIntersection,oe.vertexAlphas=K.vertexAlphas,oe.vertexTangents=K.vertexTangents,oe.toneMapping=K.toneMapping}function am(E,K,oe,Q,te){K.isScene!==!0&&(K=Oe),Ke.resetTextureUnits();let Ce=K.fog,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?K.environment:null,Re=V===null?w.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ft.workingColorSpace,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ye=L.get(Q.envMap||Ge,ke),it=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,mt=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!oe.morphAttributes.position,ht=!!oe.morphAttributes.normal,Ut=!!oe.morphAttributes.color,Pt=ti;Q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Pt=w.toneMapping);let Rt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,jt=Rt!==void 0?Rt.length:0,Ve=Ae.get(Q),an=S.state.lights;if(me===!0&&(Be===!0||E!==q)){let Lt=E===q&&Q.id===D;ee.setState(Q,E,Lt)}let St=!1,Ji=!1;Q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==an.state.version||te.isBatchedMesh&&Ve.batching===!1||!te.isBatchedMesh&&Ve.batching===!0||te.isBatchedMesh&&Ve.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ve.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ve.instancing===!1||!te.isInstancedMesh&&Ve.instancing===!0||te.isSkinnedMesh&&Ve.skinning===!1||!te.isSkinnedMesh&&Ve.skinning===!0||te.isInstancedMesh&&Ve.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ve.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ve.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ve.instancingMorph===!1&&te.morphTexture!==null||Ve.envMap!==Ye||Q.fog===!0&&Ve.fog!==Ce||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==it||Ve.vertexTangents!==mt||Ve.morphTargets!==qe||Ve.morphNormals!==ht||Ve.morphColors!==Ut||Ve.morphTargetsCount!==jt||Ve.numLightProbeGrids!==ed(S.state.lightProbeGridArray)?St=!0:(Ve.outputColorSpace!==Re||Ve.toneMapping!==Pt)&&(Ji=!0):(St=!0,Ve.__version=Q.version);let Jt=Ve.currentProgram;(St===!0||Ji===!0)&&(Jt=Ji===!0?sm(Q,K,te,Re,Pt):vs(Q,K,te),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,Jt,Ve));let Oa=!1,Ri=!1,Qi=!1,yt=Jt.getUniforms(),Xt=Ve.uniforms;if(fe.useProgram(Jt.program)&&(Oa=!0,Ri=!0,Qi=!0),Q.id!==D&&(D=Q.id,Ri=!0),Oa||q!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(G,"projectionMatrix",E.projectionMatrix),yt.setValue(G,"viewMatrix",E.matrixWorldInverse);let Ht=yt.map.cameraPosition;Ht!==void 0&&Ht.setValue(G,xe.setFromMatrixPosition(E.matrixWorld)),_e.logarithmicDepthBuffer&&yt.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&yt.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Ri=!0,Qi=!0)}if(Ve.needsLights&&(an.state.sunShadowMap.length>0&&yt.setValue(G,"sunShadowMap",an.state.sunShadowMap,Ke),an.state.directionalShadowMap.length>0&&yt.setValue(G,"directionalShadowMap",an.state.directionalShadowMap,Ke),an.state.spotShadowMap.length>0&&yt.setValue(G,"spotShadowMap",an.state.spotShadowMap,Ke),an.state.pointShadowMap.length>0&&yt.setValue(G,"pointShadowMap",an.state.pointShadowMap,Ke)),te.isSkinnedMesh){yt.setOptional(G,te,"bindMatrix"),yt.setOptional(G,te,"bindMatrixInverse");let Lt=te.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),yt.setValue(G,"boneTexture",Lt.boneTexture,Ke))}te.isBatchedMesh&&(yt.setOptional(G,te,"batchingTexture"),yt.setValue(G,"batchingTexture",te._matricesTexture,Ke),yt.setOptional(G,te,"batchingIdTexture"),yt.setValue(G,"batchingIdTexture",te._indirectTexture,Ke),yt.setOptional(G,te,"batchingColorTexture"),te._colorsTexture!==null&&yt.setValue(G,"batchingColorTexture",te._colorsTexture,Ke));let Nn=oe.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&z.update(te,oe,Jt),(Ri||Ve.receiveShadow!==te.receiveShadow)&&(Ve.receiveShadow=te.receiveShadow,yt.setValue(G,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&K.environment!==null&&(Xt.envMapIntensity.value=K.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Ev()),Ri){if(yt.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ve.needsLights&&om(Xt,Qi),Ce&&Q.fog===!0&&$.refreshFogUniforms(Xt,Ce),$.refreshMaterialUniforms(Xt,Q,ve,ge,S.state.transmissionRenderTarget[E.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Lt=v,Ht=0;for(let Kn of S.state.lightProbeGridArray)Kn.texture!==null&&(Lt.textures[Ht]=Kn.texture,Lt.min[Ht]=Kn.boundingBox.min,Lt.max[Ht]=Kn.boundingBox.max,Lt.resolution[Ht]=Kn.resolution,Lt.intensity[Ht]=Kn.intensity,Ht++);for(let Kn in Lt)Lt[Kn].length=Ht;Xt.probesSH.value=Lt.textures,Xt.probesMin.value=Lt.min,Xt.probesMax.value=Lt.max,Xt.probesResolution.value=Lt.resolution,Xt.probesIntensity.value=Lt.intensity}us.upload(G,td(Ve),Xt,Ke)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(us.upload(G,td(Ve),Xt,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&yt.setValue(G,"center",te.center),yt.setValue(G,"modelViewMatrix",te.modelViewMatrix),yt.setValue(G,"normalMatrix",te.normalMatrix),yt.setValue(G,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Lt=Q.uniformsGroups;for(let Ht=0,Kn=Lt.length;Ht<Kn;Ht++){let rd=Lt[Ht];De.update(rd,Jt),De.bind(rd,Jt)}}return Jt}function om(E,K){E.ambientLightColor.needsUpdate=K,E.sunLights.needsUpdate=K,E.sunLightShadows.needsUpdate=K,E.directionalLights.needsUpdate=K,E.directionalLightShadows.needsUpdate=K,E.pointLights.needsUpdate=K,E.pointLightShadows.needsUpdate=K,E.spotLights.needsUpdate=K,E.spotLightShadows.needsUpdate=K,E.rectAreaLights.needsUpdate=K,E.hemisphereLights.needsUpdate=K}function lm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,K,oe){let Q=Ae.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ae.get(E.texture).__webglTexture=K,Ae.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,K){let oe=Ae.get(E);oe.__webglFramebuffer=K,oe.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(E,K=0,oe=0){V=E,B=K,U=oe;let Q=null,te=!1,Ce=!1;if(E){let Re=Ae.get(E);if(Re.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),Y.copy(E.viewport),H.copy(E.scissor),re=E.scissorTest,fe.viewport(Y),fe.scissor(H),fe.setScissorTest(re),D=-1;return}else if(Re.__webglFramebuffer===void 0)Ke.setupRenderTarget(E);else if(Re.__hasExternalTextures)Ke.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Re.__boundDepthTexture!==it){if(it!==null&&Ae.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ce=!0);let Ye=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?Q=Ye[K][oe]:Q=Ye[K],te=!0):E.samples>0&&Ke.useMultisampledRTT(E)===!1?Q=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?Q=Ye[oe]:Q=Ye,Y.copy(E.viewport),H.copy(E.scissor),re=E.scissorTest}else Y.copy(Ee).multiplyScalar(ve).round(),H.copy(Je).multiplyScalar(ve).round(),re=tt;if(oe!==0&&(Q=I),fe.bindFramebuffer(G.FRAMEBUFFER,Q)&&fe.drawBuffers(E,Q),fe.viewport(Y),fe.scissor(H),fe.setScissorTest(re),te){let Re=Ae.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Re.__webglTexture,oe)}else if(Ce){let Re=K;for(let ke=0;ke<E.textures.length;ke++){let Ye=Ae.get(E.textures[ke]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ke,Ye.__webglTexture,oe,Re)}}else if(E!==null&&oe!==0){let Re=Ae.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,oe)}D=-1};function id(E){let K=Ae.get(E);return(K.__readFormat!==E.format||K.__readType!==E.type)&&(K.__readFormat=E.format,K.__readType=E.type,K.__formatReadable=_e.textureFormatReadable(E.format),K.__typeReadable=_e.textureTypeReadable(E.type)),K}this.readRenderTargetPixels=function(E,K,oe,Q,te,Ce,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge]),Array.isArray(ke)&&(ke=ke[0]),ke){let Ye=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,ke);try{let it=E.textures[Re],mt=it.format,qe=it.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ht=id(it);if(ht.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=E.width-Q&&oe>=0&&oe<=E.height-te&&G.readPixels(K,oe,Q,te,we.convert(mt),we.convert(qe),Ce)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,K,oe,Q,te,Ce,Ge,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge]),Array.isArray(ke)&&(ke=ke[0]),ke)if(K>=0&&K<=E.width-Q&&oe>=0&&oe<=E.height-te){let Ye=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,ke);let it=E.textures[Re],mt=it.format,qe=it.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let ht=id(it);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.bufferData(G.PIXEL_PACK_BUFFER,Ce.byteLength,G.STREAM_READ),G.readPixels(K,oe,Q,te,we.convert(mt),we.convert(qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,Ye);let Pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Uh(G,Pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ce),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ut),G.deleteSync(Pt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,K=null,oe=0){let Q=Math.pow(2,-oe),te=Math.floor(E.image.width*Q),Ce=Math.floor(E.image.height*Q),Ge=K!==null?K.x:0,Re=K!==null?K.y:0;Ke.setTexture2D(E,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Ge,Re,te,Ce),fe.unbindTexture()},this.copyTextureToTexture=function(E,K,oe=null,Q=null,te=0,Ce=0){let Ge,Re,ke,Ye,it,mt,qe,ht,Ut,Pt=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(oe!==null)Ge=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,Ye=oe.min.x,it=oe.min.y,mt=oe.isBox3?oe.min.z:0;else{let yt=Math.pow(2,-te);Ge=Math.floor(E.width*yt),Re=Math.floor(E.height*yt),E.isDataArrayTexture?ke=Pt.depth:E.isData3DTexture?ke=Math.floor(Pt.depth*yt):ke=1,Ye=0,it=0,mt=0}Q!==null?(qe=Q.x,ht=Q.y,Ut=Q.z):(qe=0,ht=0,Ut=0);let Rt=we.convert(K.format),jt=we.convert(K.type),Ve;K.isData3DTexture?(Ke.setTexture3D(K,0),Ve=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ke.setTexture2DArray(K,0),Ve=G.TEXTURE_2D_ARRAY):(Ke.setTexture2D(K,0),Ve=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let an=fe.getParameter(G.UNPACK_ROW_LENGTH),St=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),Ji=fe.getParameter(G.UNPACK_SKIP_PIXELS),Jt=fe.getParameter(G.UNPACK_SKIP_ROWS),Oa=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Pt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Pt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),fe.pixelStorei(G.UNPACK_SKIP_ROWS,it),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,mt);let Ri=E.isDataArrayTexture||E.isData3DTexture,Qi=K.isDataArrayTexture||K.isData3DTexture;if(E.isDepthTexture){let yt=Ae.get(E),Xt=Ae.get(K),Nn=Ae.get(yt.__renderTarget),Lt=Ae.get(Xt.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Nn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Ht=0;Ht<ke;Ht++)Ri&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,te,mt+Ht),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ae.get(K).__webglTexture,Ce,Ut+Ht)),G.blitFramebuffer(Ye,it,Ye+Ge,it+Re,qe,ht,qe+Ge,ht+Re,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||E.isRenderTargetTexture||Ae.has(E)){let yt=Ae.get(E),Xt=Ae.get(K);fe.bindFramebuffer(G.READ_FRAMEBUFFER,O),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,C);for(let Nn=0;Nn<ke;Nn++)Ri?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,yt.__webglTexture,te,mt+Nn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,yt.__webglTexture,te),Qi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xt.__webglTexture,Ce,Ut+Nn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xt.__webglTexture,Ce),te!==0?G.blitFramebuffer(Ye,it,Ye+Ge,it+Re,qe,ht,qe+Ge,ht+Re,G.COLOR_BUFFER_BIT,G.NEAREST):Qi?G.copyTexSubImage3D(Ve,Ce,qe,ht,Ut+Nn,Ye,it,Ge,Re):G.copyTexSubImage2D(Ve,Ce,qe,ht,Ye,it,Ge,Re);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qi?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Ve,Ce,qe,ht,Ut,Ge,Re,ke,Rt,jt,Pt.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(Ve,Ce,qe,ht,Ut,Pt.width,Pt.height,ke,Rt,Pt.data):G.texSubImage3D(Ve,Ce,qe,ht,Ut,Ge,Re,ke,Rt,jt,Pt):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ce,qe,ht,Ge,Re,Rt,jt,Pt.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ce,qe,ht,Pt.width,Pt.height,Rt,Pt.data):G.texSubImage2D(G.TEXTURE_2D,Ce,qe,ht,Ge,Re,Rt,jt,Pt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,an),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,St),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ji),fe.pixelStorei(G.UNPACK_SKIP_ROWS,Jt),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,Oa),Ce===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&G.generateMipmap(Ve),fe.unbindTexture()},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&Ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ke.setTextureCube(E,0):E.isData3DTexture?Ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ke.setTexture2DArray(E,0):Ke.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){B=0,U=0,V=null,fe.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};var wa=Uint8Array.from(atob("jo+PkJGRkpOTlJWWlpeYmZqbnJ2en5+goaKjpKWmp6ipqqusra6vsLCxsrKztLS1tbW2tra2tra2tra2tra2trW1tbW0tLOzsrKysbCwr6+urq2trKyrqqqpqainp6ampaWko6OioqGhoKCfjo6PkJCRkpKTlJSVlpeYmZmam5ydnp+goaKjpKWmp6ipqqusra6vr7CxsrKzs7S0tbW2tra2tra2tra2tra2trW1tbS0tLOzsrKxsbCwr6+urq2srKurqqqpqKinp6alpaSko6OioaGgoJ+fjY6Oj5CQkZKSk5SVlpaXmJmam5ydnp+goaKjpKWmp6ipqqusra6vr7CxsrKzs7S0tbW2tra2tra2tra2tra2trW1tbS0tLOzsrKxsbCwr6+ura2srKuqqqmpqKenpqalpaSjo6KioaCgn5+ejY2Oj4+QkZGSk5OUlZaXmJmZmpucnZ6foKGio6Wmp6ipqqusra2ur7CxsbKzs7S0tbW1tra2tra2tra2tra2trW1tbS0s7OzsrKxsbCvr66ura2sq6uqqqmoqKenpqWlpKSjoqKhoaCgn56ejI2Ojo+PkJGSkpOUlZWWl5iZmpucnZ6foKGio6SlpqeoqaqrrK2ur7CxsbKzs7S0tbW1tra2tra2tra2tra2tbW1tbS0s7OysrGxsLCvr66uraysq6uqqamoqKempqWkpKOjoqGhoKCfn56djIyNjo6PkJCRkpOTlJWWl5iZmZqbnJ2eoKGio6SlpqeoqaqrrK2ur7CxsbKzs7S0tbW1tra2tra2tra2tra2tbW1tLS0s7OysrGxsLCvr66traysq6qqqaiop6empaWko6OioqGgoJ+fnp6di4yNjY6Oj5CRkZKTlJSVlpeYmZqbnJ2en6ChoqOlpqeoqaqrrK2ur7CwsbKzs7S0tbW1tra2tra2tra2tra2tbW1tLS0s7OysrGxsLCvrq6trayrq6qpqaiop6ampaSko6KioaGgn5+enp2di4yMjY2Oj4+QkZKSk5SVlpeYmZmam52en6ChoqOkpaanqaqrrK2ur6+wsbKys7S0tbW1tra2tra2tra2tra1tbW1tLSzs7OysrGxsK+vrq6trKyrqqqpqainp6alpaSjo6KhoaCgn56enZ2ciouMjI2Njo+QkJGSk5OUlZaXmJmam5ydnp+goqOkpaanqKmqq6ytrq+wsbKys7O0tLW1tba2tra2tra2tra1tbW0tLSzs7KysbGwsK+vrq2trKyrqqqpqKinpqalpKSjoqKhoKCfn56dnZyciouLjIyNjo6PkJGRkpOUlZaXmJiZm5ydnp+goaKjpaanqKmqq6ytrq+wsbKys7O0tLW1tba2tra2tra2trW1tbW0tLSzs7KysbGwsK+urq2trKurqqmpqKenpqWlpKOjoqGhoJ+fnp6dnJybioqLi4yNjY6Pj5CRkpKTlJWWl5iZmpucnZ6goaKjpKanqKmqq6ytrq+wsbKys7O0tLW1tba2tra2tra2trW1tbW0tLSzs7KysbGwr6+urq2srKuqqqmoqKempqWkpKOioqGgoJ+enp2cnJubiYqKi4uMjY2Oj5CQkZKTlJWWlpeZmpucnZ6foaKjpaanqKmqq6ytrrCxsbKzs7O0tLW1tra2tra2tra2trW1tbW0tLSzs7KysbCwr6+ura2srKuqqamop6empaWko6OioaGgn5+enZ2cm5uaiYmKiouMjI2Ojo+QkZGSk5SVlpeYmZqcnZ6foaKkpaeoqaqqq6yur7CxsrOzs7S0tLW2tre3t7e3t7a2tra1tbW1tLSzs7KxsbCwr66ura2sq6uqqamop6ampaSko6KioaCfn56dnZycm5qaiImJioqLjIyNjo+PkJGSk5SUlpeYmZqcnZ6goaOlp6ipqqurrK2vsLKys7O0tLS0tba2t7e4uLi3t7e2tra2trW1tbS0s7KxsbCvr66ura2sq6qqqaiop6alpaSjo6KhoKCfnp6dnJybmpqZiIiJiYqLi4yNjY6PkJCRkpOUlZaYmZucnp+goqSnqKqrq6ysra6wsbOztLS0tLS1tba3t7i4uLi4uLe3tra2tra2trW0tLKxsLCvr66ura2sq6qpqainp6alpKSjoqGhoJ+fnp2dnJubmpmZh4iIiYmKi4uMjY6Oj5CRkpKTlZaYmpydn6Cho6WoqqusrKytra+wsrO0tLW1tbW1tre3uLi4uLi4uLi3t7a2tra2tra1tLOxsLCvr66ura2sq6qpqKinpqalpKOjoqGgoJ+enZ2cm5uamZmYh4eIiImKiouMjI2Oj4+QkZKTlJaYm52en6Cio6aoqqysra2trq+xs7S0tbW1tbW1tre4uLi4ubm4uLi3t7e3tra2tra1tbOxsK+vr66urq2sq6qpqKenpqWkpKOioaGgn56enZycm5qamZiYhoeHiImJioqLjI2Njo+QkZGSlJaYm52foKGipKapq6ytra2trq+xs7S1tbW1tbW1tre4uLi5ubm5uLi3t7e3t7e3tra2tbOxsK+vr6+urq2sq6qpqKempqWko6OioaCgn56dnZybmpqZmJiXhoaHiIiJiYqLi4yNjo+PkJGSk5WYm52foKGipKapq6ytra2urq+xs7S1tbW1tbW1tre4uLm5ubm5uLi4t7e3t7e3t7a2tbOxsK+vr6+urq6tq6qop6ampaSko6KhoaCfnp6dnJubmpmZmJeXhYaHh4iIiYqKi4yMjY6PkJCRkpSXmp2foKGio6aoqqytra2urq+ys7S1tbW1tbW1tre4uLm5ubm5uLi4t7e3t7e3t7a2tbOxsK+vr6+urq6sq6mnpqalpaSjo6KhoKCfnp2cnJuampmYl5eWhYaGh4eIiImKiouMjI2Oj5CQkpSWmZyeoKGio6Woqqytra2urq+xs7S1tbW1tbW1tre4uLm5ubm5uLi3t7e3t7e3t7a2tLKwr6+vr6+urq2sqqimpaWkpKSjoqKhoJ+enp2cm5qamZiYl5aWhYWGhoeHiImJioqLi4yNjo+QkZOVmJudn6Cho6Wnqqusra2trq+xs7S1tbW1tbW1tre4uLi5ubm4uLi3t7e3t7e3tra1tLKwr6+vr6+urq2rqaelpaSkpKOjoqGgoJ+enZycm5qZmZiXlpaVhIWFhoaHiIiJiYmJiouMjY6PkJGUlpqcn6ChoqSnqausra2trq+xs7S0tbW1tbW1tre4uLi4uLi4uLi3t7e3t7e3tra1tLKwr6+vr6+urqyqqKalpKSko6OioqGgn56enZybmpqZmJeXlpWVhISFhoaHh4iIiIiIiImKi4yOj5CSlZibnqChoqSmqaqsrK2tra6wsrO0tLW1tbW1tba3uLi4uLi4uLe3t7e3t7e2tra1s7GwsK+vr66uraupp6WkpKSjo6OioaCfnp6dnJubmpmYmJeWlZWUhISFhYaGh4eHh4aGhoeIiYuMjo+RlJeanZ+hoqOlqKqrrKytra6wsbO0tLS0tLS1tba3uLi4uLi4t7e3t7e3t7a2trW0s7KxsK+vr66urKqopqWkpKOjo6KhoJ+enZ2cnJuamZmYl5aWlZSTg4SEhYWGhoaGhoWEhIWGh4mKjI6Qk5aZnZ+goqOlp6mrrKysra6vsbKztLS0tLS1tba3uLi4uLi3t7e3t7e3t7a2tbW0s7KxsLCvr66tq6mnpaSko6OjoqGgnp2cnJycm5qamZiXl5aVlJSTg4OEhIWFhoaFhIOCgoOEhYeJi42PkpWZnJ+hoqOlp6mrrKytra6vsbKztLS0tLS1tre3uLi4uLe3t7e3t7e3t7a2tbSzs7KysbGwr66tq6impaSko6OioaCenJubmpubmpqZmJiXlpWVlJOSg4OEhIWFhYWEg4KBgYGChIWHioyPkpWZnZ+hoqSlp6mrrKytra6vsbKztLS0tLS1tre3uLi4uLe3t7e3t7e3t7a2tbSzs7OysrGwr66sqqimpaSko6KhoJ6cmpmZmZmampmZmJeWlpWUk5KSgoODhISFhYSDgYB/f4CBgoSGiYyPkpaanaCio6Smp6mrrK2tra6wsbOztLS0tLS1tre4uLi4uLe3t7e3t7e3t7a2tbSzs7OzsrKxr66sqqinpaSjo6GgnpyamZiYmJiZmZmYl5eWlZSTk5KRgoKDg4SEhIOCgH59fX5/gYOGiYyPk5aanaCio6SmqKqrrK2trq6wsbOztLS0tLS1tre3uLi4uLe3t7e3t7e3t7a1tLSzs7OzsrKxr66sq6mopqWjoqCenJqZmJeXl5eYmJiXl5aVlZSTkpGRgoKDg4OEg4KAfnx8fH1+gIKFiIyPk5eanaCio6Smp6mrrK2tra6vsbKztLS0tLS1tre3uLi4t7e3t7e3t7e3t7a1tLSzs7OzsrKwr66sq6qpp6WjoZ+dmpmYl5eXlpaWl5eWlpaVlJOSkpGQgYKCg4ODg4F+fHp6ent9f4GEiIuPk5aanaCho6Slp6mrrKytra6vsLKzs7Ozs7O0tba3t7e3t7e2tra3t7e3tra1tLSzs7OzsrGwr62srKupqKajoZ6bmpiXl5aWlpWVlZWVlZWUk5OSkZCQgYGCgoODgoB9e3l5eXp8foGEh4uPk5aanZ+hoqOlpqiqq6ysrK2usLGys7Ozs7OztLW2t7e3tra2tra2tra2trW1tLS0s7OzsrGwr62trKuqqKajoJ2bmZiXlpaVlJOTkpKTlJSTk5KRkJCPgYGCgoKCgX98enh4eHl7fYCDh4qOkpaZnJ+goqOkpaepqqurq6ytrrCxsrKysrKys7W1tra2tra2tra2tra2tbW1tbS0tLOzsrGwr66trKuqqKWjoJ6bmZiXlZSTkpGQj5CRkpKTkpKRkI+OgIGBgoKCgX98eXd3eHl6fX+ChoqOkpaZnJ6goqOkpaaoqamqqqusra+wsLGxsbGys7S0tbW1tbW1tra2tra1tbW1tbW0tLOzsrGwr66trKupp6WjoJ6cmpiWlJORj46NjY2OkJGSkZGQj4+OgIGBgoKCgX57eHd2d3h6fH+ChoqPk5eanJ+goqOkpKanqKmpqqqrrK6vsLCwsLGys7O0tLW1tbW1tra2tra1tbW1tbW1tLOzsrGwr66trKqpp6SioJ+cmpiVk5GOjYyLi4uMjo+QkZCQj46NgICBgYGBgH57eHZ2dnh5fH+ChouPk5eanZ+hoqOkpKWnqKmpqqqrrK6vsLCwsLGys7S0tLS0tLW1tra2trW1tbW1tbW1tLOzsrGxsK+urKqopqSioZ+dmpeUkY6Mi4qJiYqLjI6PkJCPjo2Nf4CAgYGBgH16d3V1dnd5e3+ChouQlJeanZ+goqOjpKWmqKmpqqurra6vsLCwsbGys7S0tLS0tLW1tbW1tbW1tLS0tbS0tLOzsrGxsK+urKqopqSioZ+dmpaTj42LiYmIiImKi42Pj4+Ojo2Mf4CAgYGBf315dnV0dXd5e3+Ch4uQlJeanJ6goaKjo6Smp6ipqqqrra6vsLCxsbGys7S0tLS0tLS0tbW1tLS0tLS0tLS0s7OysrGxsK+urKupp6WjoZ+cmZaSj4yKiYiIiIiJioyOjo6OjYyMf3+AgIGAf3x5dnR0dXZ4e3+Ch4uQlJeZm52foKGioqOkpqeoqaqrrK6vsLCxsbGys7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzsrKxsbGwr66trKupp6WjoJ6bmJWSjoyKiIiHh4eIiYuNjo6NjYyLfn9/gICAf3x5dnR0dXZ4e3+Ch4uPk5aYmpydnp+goaGjpKWmp6iqq62vsLCwsbGysrOzsrKxsbGxsrKysrKxsbKysrKxsbGwsLCvr66trKqpp6WjoJ2bmJWSj4yKiIeHhoaHiImLjI2NjIuKfn9/gICAf3x5dnR0dXZ5e3+ChoqOkpSWmJqbnJ2en6ChoqOkpaeoqqyur6+wsLCxsbGxsbCwr6+vsLCwsLCwsLCwsbCwsLCvr6+urq2sq6qpp6WjoJ2amJWSkI2KiIaFhISEhYeJi4yMi4uKfn5/f4B/fnx5dnR0dXZ5e36ChoqNkJOVlpiZmpycnZ6foKGio6SmqKqsrq+vr7CwsLCwr66ura2urq6vr6+vr6+vr6+vr66urq6trayrq6mop6WioJ2amJWTkI2Kh4WDgoGBgoSGiYqLi4qJfX5+f39/fnx5dnV0dXZ4e36BhYmMj5GTlJaXmZqbm5ydnp+goaKkpqiqrK6ur6+vr6+ura2sq6usrK2tra6urq6urq6ura2trKysrKuqqqmnpqSioJ2amJWTj4yIhYKAf39/f4GEh4mKiomJfX1+fn9/fnx5dnR0dHV3eXyAhIeKjY+Rk5SVl5iZmpubnJ2en6CipKapq6ytrq6urq2srKuqqqqqq6usrK2tra2tra2trKyrq6urqqqpqainpaSioJ2bmJWSjouHg4B/fX19fn+ChYeJiYmIfH1+fn5/fnx5dnNzc3R1eHt+goaJjI6PkZKUlZeYmZqam5ycnZ6goqSnqausra2trKyrqqmoqKipqaqqq6usrKysrKyrq6uqqqqqqamoqKempaOioJ2bmJSRjYmFgn9+fHx8fH6Ag4aIiIiHfH19fn5+fXt4dXJxcXJzdnl8gISIioyOj5GSlJWXmJiZmpqbnJ2eoKKlqKqrrKysq6qpqKinp6enqKmpqqqrq6urq6uqqqqpqamoqKinp6alpKKhn52al5OQjIiFgn99fHx7fH1/goWHiIeHe3x9fX5+fXt3c3Fvb3BxdHd7f4OGiYuNjo+RkpSVl5eYmZmam5ydn6Gkpqmqq6urqqmop6empqamp6eoqamqqquqqqqqqamoqKiop6empqWko6GgnpyalpOPjIiFgoB+fHt7fH1/goWHh4eGe3x8fX19fHp2c3Bubm5wcnV5fYKFiIqMjY6QkZOUlZeXmJmZmpucnqCjpaiqq6uqqainpqalpaWmpqenqKipqaqqqampqKiop6enpqalpaSjoqCfnZyZlpOPjIiFgoB+fHx7fH1/goSGh4aGent8fH19fHp2cm9ubW5vcXR4fICEh4mLjI2PkJKTlZaXl5iZmZqcnZ+ipaepqquqqainpqWlpaWlpaamp6ioqampqaioqKenp6ampqWlpKOioaCenZuZlpOPjImGg4B+fHt7e3x/goSGhoaFent7fHx8e3l2cm9tbW1ucHN3e3+DhoiKi42Oj5GSlJWWl5iYmZqcnZ+ipKepqqqqqaempqWlpaWlpaWmp6eoqKioqKiop6enpqampaWko6KhoJ+enJuZlpOPjIiFgn99e3p6enx+gYSFhYWEeXp7e3x8e3l2cm9tbW1tb3J1eX2BhYeJi4yOj5GSk5WWl5iYmZucnqCipaiqq6uqqaempqWlpKSlpaWmpqenp6ioqKenp6empqalpaSjo6KhoJ6dnJuZlpOPi4eEgX57enh4eXp8gIOEhYSEeXl6e3t7e3l2cm9tbGxsbnBzd3t/g4aJioyOj5CSk5WWl5iZmpudnqCjpqiqq6uqqainpqWlpaSlpaWmpqenp6enp6enp6ampqWlpKSjoqGgn56dnJqZlpKOioaCf3x5eHd2d3h7foGDhISDeHl5enp7enh1cW5sa2trbG5xdXl9goWIioyOj5CSk5WWl5iZm5yen6Gkp6mrrKyrqqinpqalpaWlpaWmpqanp6enp6enpqampaWkpKOjoqGgn56dnJqYlZKNiISAfXp4d3Z1dnd5fYCCg4ODeHh5eXp6eXd0cG1rampqa21vc3d7gISHioyOj5GSk5WWl5manJ2foaOlqKqsra2sqqmop6alpaWlpaWmpqanp6enp6enpqampaWkpKOioqGgn56dnJqYlZGMh4OAfXp4dnV1dXZ4fH+Cg4KCd3h4eXl5eXdzcG1ramlqamxucXV6f4OHioyOj5GSlJWXmJqbnZ6goqSnqaytrq2sq6qpqKempqWlpaWmpqanp6enp6empqalpaWkpKOioqGgn56dm5qYlZGMh4OAfXp4dnV1dXZ4e3+BgoKBdnd4eHl5eHZzb2xqamlpamxucXV5foKGioyOkJGTlJaXmZucnqCipKapq62ur66trKupqKenpqampqampqamp6enp6ampqalpaWko6OioqGgn56cm5mXlJCMh4SAfXt5d3V1dXZ4e3+BgYGBdnZ3d3h4eHZyb2xqamlpamttcHR4fYKGiYyOkJGTlZaYmpyen6Gjpqiqra6vsK+urayqqainp6ampqampqampqampqampqalpaWkpKOioqGgn52cm5mXlJCMiISBfnt5d3Z1dXZ4fH+AgYGAdXZ2d3d4d3Vzb2xramlpamttb3N3fIGGiYyOkJKTlZeZm52foaOlp6qsrrCxsbCvrq2rqqmoqKenpqampqampqampqampqalpaWkpKOjoqGgn52cmpmXlJCMh4SAfXt5d3V1dXZ4fH6AgYCAdHV2dnd3d3Vzb21qaWhoaGlrbXF1eoCFiYyPkZKUlpianJ6goqWnqauusLGysrGwr62sq6qpqKinp6empqampqampqampqalpaWkpKOjoqGgn52bmpiWlJCLhoJ/fHp3dnR0dHV4e36AgIB/c3R1dnZ3d3Vzb2xqaGdnZmdoam1yeH6DiIyPkZOVlpmbnZ+ipKaoq62vsbKzsrKxsK6trKuqqaiop6enp6ampqampqampqalpaWkpKOjoqGgnpybmZiWk46JhYF9enh1dHNyc3R2en1/f39/c3N0dXZ2dnVyb2xpZ2ZlZGRlZmludHuCiIyPkpOVl5qcnqGjpaeqrK6wsrOzs7KxsK+urKuqqamoqKenp6enp6ampqampqampaWkpKOjoqGfnZuamJeVkY2Hg397eHZ0cnFxcXJ1eXx+f39+cnN0dHV2dXRybmtoZmVkY2JjZGdrcnmBiI2QkpSWmJudoKKkpqmrra+xs7S0tLOysbCurayrqqmoqKinp6enp6enpqampqalpaWkpKOioaCenJqZl5aUkIuGgX16d3VzcXBwcHJ0d3t9fn5+cXJzdHR1dXRxbmpoZmVkY2JiY2ZrcXmBiI2Rk5WXmZyeoaOlp6qsrrCytLW1tLSzsbCvrayrqqmpqKinp6enp6enp6ampqalpaWkpKOioZ+cmpmYl5aTkIuFgX16d3VzcXBwcHFzd3p9fn59cXJyc3R0dXNxbmtoZmVkY2NjZWdscnmBiI2RlJaYmp2goqSmqKqtr7GztbW1tbSzsrGvrq2sq6qpqKiop6enp6enp6ampqWlpaSkpKOioJ6bmZiXl5WTkIuFgX16eHVzcnBwcHFzd3p8fX19cHFyc3N0dHNxbmtpZ2ZlZGRlZ2luc3qBiI6SlJeZnJ6ho6WnqautsLK0tba2trW0srGwrq2sq6qpqaiop6enp6enp6ampqWlpKSkpKOioJ2bmZiXlpWTkIuGgX17eHZ0cnFwcXJ0d3p8fX18cHBxcnN0dHNyb2xpaGZmZWVmaGtvdHqBiI2SlZianZ+ipKaoqqyusbO1tre3tra0s7Kwr66trKuqqaiop6enp6enp6ampaWlpKSkpKOioJ2amJeWlpWTj4uGgX17eHZ0cnFxcXJ1eHt8fXx8b3BxcnNzdHRyb2xqaGdmZWZmaGtuc3l/ho2SlZmbnqCjpaaoqq2vsbO1t7e3t7a1tLKxr66trKuqqaiop6enp6enpqampaWkpKSko6OioJ2amJaWlZSSjoqFgH16d3V0cnFxcnN2eXt8fHx8b3BwcXJzdHRycG1qaGZlZWVlZ2lscXZ9hYySlpmcn6Gjpaepq62vsrS2t7i4t7a1tLKxsK+trKuqqaiop6enp6ampqalpaSkpKSko6OhoJ2Zl5aVlJOQjYiDf3t4dnRycXFxcXN2eXt8fHx7bm9wcXJzdHRzcG1qZ2ZlZGRkZWdqbnR7g4uRlpqdoKKkpqepq62vsrS2t7i4t7a1tLOxsK+urKuqqamop6empqampqWlpaSkpKSjo6Khn5yZlpSTkpGPi4eBfXp3dHNxcHBwcXN2eXt8fHt7bm9wcXJzc3RzcG1pZ2VkY2NjZGVobXN6goqRlpueoaOkpqipq62vsbO1tre3t7a1tLKxsK+urayrqqmop6ampqampaWlpKSko6OjoqGfnZuYlZSSkZCNioWAfHh2c3Jwb29vcHJ1eXt7e3t7bm5vcHFyc3NzcG1pZ2VkY2NjZGVobXN6goqRlpueoaOlpqipq62vsbO0tra2trW0s7KxsK6trayrqqinp6ampqWlpaWkpKSjo6KioZ+enJqXlZOSkY+NiYSAe3h1c3Fwb25ub3F1eHp7e3t6bW5vcHFyc3NzcW1qZ2ZkZGRkZWdpbnN7goqQlpueoaOlpqipq6yusLKztLW1tbSzsrGwr66trKyrqainpqalpaWlpaSkpKSjoqGgn56cm5mXlZOSkI6MiIR/e3h1c3Fwb25ub3F0eHp7e3p6bW5vcHFyc3RzcW5raGZmZWVmZ2hrb3V7gomPlZqeoaOlpqipq6yur7Gys7S0tLOzsrGwr66trKuqqainpqWlpKSkpKSkpKOioaCfnp2cm5mXlZORkI6LiIR/e3h2c3Fwb25ub3F1eHp7e3p6bW5vcHFyc3R0cm9saWhnZmZnaGpscHV7gYiOlJmdoKOlpqipq6yur7CysrOzs7OysbCvrq2trKuqqaimpaWkpKSkpKSjo6KioZ+enZybmpmXlZORj42Lh4R/fHl2dHJwb29vcHJ1eHp7enp6bW5vcHFyc3R0c3Fua2loZ2doaWpscHR5f4aMkpecoKKkpqipq6ytr7CxsrKysrKxsK+urq2sq6uqqaempaSjo6Ojo6OjoqKhoJ+enZybmpmXlJKQjoyKh4N/fHl2dHJxcHBwcXR3eXp6enp5bW5vcHFyc3R1dHJvbGloZ2dnaGlrbnJ3fYOKkJWanqGkpqepqqytrq+wsbGxsbGwr6+uraysq6qpqKelpKOjo6OioqKioaGgn56dnJuamZiWk5GPjYqIhYJ+e3l3dXNycXFxc3V4enp6enp5bW5vcHFyc3R1dXNwbGpoZ2ZnZ2hqbG90eoCHjZOYnJ+ipaeoqqutrq+wsLGxsLCvr66trKyrqqmop6alpKOjoqKioqGhoaCfn56dnJuamZeVkpCNi4mGg4B9enh2dHNycnJzdXd5ent6enp5bW5vcHFyc3R1dXRxbWpoZmZlZmZoam1xd36Fi5CVmZ2go6Wnqausra6vr7Cwr6+urq2sq6uqqainpqWko6KioqGhoaGgoJ+fnp6dnJuZl5WTkI6MioeEgX57eHZ1c3NycnN0d3l6e3t6enl5bW5vcHFyc3R1dnRybmpoZmVlZWVmaGtvdXyDiY6SlpmdoKKlp6mqrK2urq6urq6trayrqqmpqKempKOjoqKhoaGgoKCgn5+enp2dm5qXlZORj42LiYaDf3x5d3VzcnJxcnN1d3p7e3t6enl5bW5vcHFyc3V2dnVzb2toZmVkZGRlZ2pudHuCiI2Qk5aYm56go6WoqausrK2traysq6qpqainpaSjo6KhoaGgoKCgn5+fn56enZ2cmpiVk5GPjoyKiIWBfnp4dXRycXFwcXJ1eHp7e3t6enl5bW5vcHFyc3V2dnZ0cW1qZ2ZlZGVlZ2puc3qBh4uOkZOVl5mbnqCjpaepqqqqqqqqqainpqWko6KhoaCgoJ+fn5+fn5+enp6dnZyamJaTkZCOjYyKh4SAfHl2dHNxcHBwcHJ0d3p7e3p6enl5bW5vcHFydHV2d3d2c3BsaWdmZWVmaGpuc3mAhYqNj5GSk5WXmZueoKKkpqenp6enpqalpKOioaCgn5+enp6enp6enp6dnZ2cm5qZlpSSkI6NjIuJhoN/e3h1c3JxcG9vcHJ0d3p7e3p6eXl5bW5vcHFydHV2d3h4dnNvbGloZ2ZnaGpucnh+hIiLjY+QkZOUlpianJ6goqOkpKWkpKOjoqGgoJ+enp6dnZ2dnZ2dnZ2cnJuamZiWlZORj46Ni4qHhYJ+end1c3Fwb29vcHJ1eHp7e3p6eXl4bW5vcHFydHV2d3h5eHVybmtpaGdnaGptcnd8goaKjI6PkJKTlJaYmpyen6GioqOjo6KioaCgn56enZ2dnJycnJycnJybm5qZmJaVk5KQj42MioiGg4B9end1c3Fwb29vcXN2eHp7e3p6eXl4bW5vcHFzdHV2eHl5eXd0cG1qaGhoaGptcHV6gIWJi42PkJGSk5WXmJqcnp+goaGioqGhoKCfnp6dnZycnJybm5ubm5qamZiXlpWUk5GQjoyKiIaDgX58end1c3FwcHBwcnR3eXp7enp6eXl4bm5vcHJzdHV2eHl6enl2cm5raWhoaGlsb3N4foOIi42OkJGSk5WWmJqcnZ6goKGhoaGgoJ+fnp2dnJycm5ubm5qampmZmJeWlZSTkpGQjouJhoOBf317eXd2dHJxcXFydHZ5ent7enp6eXl4bm9wcXJzdHV2eHl6enp3c29saWhnaGlrbnJ3fIKGioyOj5CSk5SWmJqbnZ6foKChoaCgoJ+fnp2dnJybm5uampqZmZmYl5eWlZSTkpGPjYqHhIF/fXt6eHd2dXNzc3N0dnh6e3t7enp5eXl4bm9wcXJzdHV2eHl6e3p5dXFtamloaGlqbXF1e4CFiYuNj5CSk5SWmJmbnJ6fn6CgoKCgn5+enp2dnJybm5qampmZmJiXl5aVlJOSkZCOi4iFgn99e3p4d3Z2dXR0dXZ3eXp7e3t7enp5eXl4bm9wcXJzdHV3eHl6e3t6d3NvbGpoaGlqbHB0eX6Dh4qNj5CRk5SWmJmbnJ2en5+goKCgn5+enp2cnJubm5qamZmYl5eWlpWUk5KRkI6MioeEgX58enl3dnZ1dXV1dnh6e3x8fHt7enp5eXl4bm9wcXJzdHV3eHl6e3x7eXZybmtqaWlqbG9yd3yBhYmMjpCRk5SWmJmbnJ2enp+fn5+fn5+enp2cnJubmpqZmZiXl5aVlZSTkpGQjoyKh4WCgH17eXh3dnV1dXV2eHl7fHx8fHt7enp5eXh4bm9wcXJzdHV3eHl6e3x8e3l1cW5ramprbG5xdXl+g4eKjY+RkpSWl5mam5ydnp6fn5+fn56enZ2cnJuampmZmJeWlpWUlJOSkY+OjIqIhYSCf317eXd2dXV0dHV2eHp8fX18fHt7enp5eXh4bm9wcXJzdHV3eHl6e3x9fHt4dHBtbGtrbG5wc3d7gISIi46QkpOVl5iam5ydnZ6enp6enp6dnZycm5uamZmYl5aWlZSTkpGQj46MioiFhIKBf317eXd2dXR0dXZ3eXt8fX18fHt7enp5eXh4b29wcXJzdHZ3eHl6e3x9fXx6d3NwbWxsbG5vcnV5fYGFiYyOkJKUlpiZmpucnJ2dnZ2dnZ2dnJybm5qZmJiXlpWVlJOSkZCPjYyKiIaEgoF/fn17eXd2dXV1dXZ4enx9fX18fHt7enp5eXh4b3BxcXJzdHZ3eHl6e3x9fn58eXZyb21tbW1vcXR3en6ChomMj5GTlZaYmZqam5ucnJycnJycm5uampmYmJeWlZSUk5KRj46NjIqJh4SCgX9+fXx7eXh3dnZ2d3h6fH19fX18fHt7enp5eXh4b3BxcnN0dXZ3eHl6e3x9fn5+fHh1cW9ubW5vcXN1eXx/g4aKjY+Rk5WWl5iZmZqam5ubm5ubmpqZmZiXlpaVlJOSkZCPjo2LiomHhYOBgH59fHx7enl4d3d4eXp8fX19fX18fHt7enp5eXh4b3BxcnN0dXZ3eHl6e3x9fn9+fXt3dHFvbm5vcXJ1d3p9gISHio2PkpOVlpeXmJmZmZmampmZmZmYl5eWlZWUk5KRkI+OjYuKiYeGhIOBf318fHt6enp5eXl6e3x9fn5+fX18fHt7enp5eXh4b3BxcnN0dXZ3eHl6e3x9fn9/f316d3NxcG9wcXJ0dnh7foGFiIuOkJKTlJWWl5eYmJiYmJiYmJeXlpaVlZSTkpGQj46Mi4qIh4aFhIKAfn18e3t6enp6e3x9fX5+fn5+fX18fHt7enp5eXh4b3BxcnN0dXZ3eHl6e3x9fn9/f399enZzcnFxcXJ0dXd6fYCDhomMjpCSk5SVlZaWl5eXl5eXl5aWlZWUlJOSkZCPjoyLioiHhoWEg4GAfnx7e3p6ent8fX5/f39/f35+fX18fHt7enp5eXl4cHBxcnN0dXZ3eHl6e3x9fn9/gIB+fHl2dHJycnJzdXd5e36BhIeKjI+QkpOUlJWVlpaWlpaWlpaVlZSTk5KRkI+NjIuKiIeFhIOCgoF/fnx7e3t7e3x9fn+AgIB/f35+fX18fHt7enp5eXl4cHBxcnN0dXZ3eHl5ent8fX5/gICAfnx5dnRzc3N0dXZ4en2AgoWIi42PkZKTlJSVlZWVlZWVlZWUlJOSkpGQj42Mi4qJh4aEg4KBgYB/fn18e3t7fH1+f4CBgYCAf35+fX18fHt7enp5eXl4cHFxcnN0dXZ3eHh5ent8fX5/gICBgH58eXZ1dHR0dXZ4enx+gYSHiYyOj5GSk5OUlJSVlZWVlJSTk5KRkZCPjYyLiomHhoWDgoGBgIB/f359fHx9fX5/gIGBgYCAf35+fX18fHt7enp5eXl4cHFycnN0dXZ3d3h5ent8fX5/gICBgYB+fHl3dXV1dnd4enx+gIKFiIqMjo+RkpKTk5OUlJSUk5OSkpGQj46NjIuJiIeGhYSDgoGAgIB/f39/fn5+f4CBgYKBgYCAf35+fX18fHt7enp6eXl4cHFycnN0dXZ3d3h5ent8fX5/f4CBgYGAfnt5d3Z2dnd4ent9f4KEhomLjI6PkJGRkpKTk5OTkpKRkJCPjo2Mi4qIh4aGhYSDgYGAgICAgICAgIGBgYKCgoKBgYCAf35+fX18fHt7enp6eXl4cHFycnN0dXZ3d3h5ent8fX1+f4CBgYGBgH57eXh3d3h5ent9f4GDhYeJi4yOj5CQkZGRkpKRkZGQj46OjYyLiomIhoaFhIOCgYGAgICAgYKCg4ODg4ODg4KCgYCAf35+fX18fHt7enp6eXl4cHFyc3N0dXZ2d3h5ent7fH1+f4CAgYKCgYB+e3p5eHl5ent9foCChIaIiYuMjY6Pj4+QkJCQkI+Pjo2MjIuKiYiHhoWEhIODgoGBgIGBgoOEhIWEhISDg4KCgYCAf39+fX18fHt7e3p6eXl5cXFyc3N0dXZ2d3h5enp7fH1+f3+AgYKCgoGAfnx6enp6e3x9foCCg4WGiImLjI2NjY6Oj4+Pjo6NjYyLi4qJiYiHhYWEhIODgoKCgoKDhIWFhoWFhYSDg4KCgYCAf39+fX18fHx7e3p6eXl5cXFyc3N0dXZ2d3h5enp7fH1+fn+AgYGCgoKBgH59e3t7e3x9f4CCg4SFh4iJi4uMjIyNjY6NjY2MjIuKiomJiIeGhYWEhIODg4ODg4SEhYaGhoaFhYSDg4KCgYCAf39+fn19fHx7e3p6eXl5cXFyc3R0dXZ2d3h5eXp7fH19fn+AgIGCgoOCgoB/fXx8fH1+f4CBgoOEhoeIiYqKi4uLjIyMjIyLi4qKiYmIiIeGhoWEhISEhIWFhYaGhoeHhoaFhYSDg4KBgYCAf39+fn19fHx7e3p6enl5cXJyc3R0dXZ2d3h5eXp7fHx9fn9/gIGBgoODg4KBf359fX5+f4CBgoOEhYaHiImJiYqKi4uLi4uLioqJiYiIiIeHhoWFhYWFhoaHh4eHh4eHhoaFhYSDg4KBgYCAf39+fn19fHx7e3p6enl5cXJyc3R0dXZ2d3h5eXp7e3x9fn5/gICBgoKDg4OCgYB/f39/gIGBgoODhIaHiIiIiYmJioqKioqKiomJiIiIiIeHh4aGhoaHh4iIiIiIiIeHhoaFhISDg4KBgYCAf39+fn19fHx7e3t6enl5cXJyc3R0dXZ2d3h5eXp7e3x9fX5/gICBgoKDg4ODg4KBgICAgYGCgoODhIWGh4iIiIiJiYqKioqKiYmJiIiIiIiIiIeHh4iIiYmJiYmIiIeHhoaFhISDg4KBgYCAf39+fn19fHx7e3t6enl5cXJzc3R0dXZ2d3h4eXp6e3x9fX5/f4CBgYKDg4SEhIODgoKCgoKCgoODhIWGh4eHiIiIiYmJiYmJiYmJiYiIiIiJiYmJiYmJioqJiYmIiIeHhoWFhISDg4KBgYCAf39+fn19fHx8e3t6enp5cXJzc3R1dXZ2d3h4eXp6e3x8fX5+f4CAgYKCg4OEhISEhIODg4ODg4OEhIWGh4eHh4iIiYmJiYmJiYmJiYmJiYmKioqKioqKioqJiYmIiIeGhoWFhISDg4KBgYCAf39+fn19fXx8e3t6enp5cnJzc3R1dXZ2d3h4eXp6e3x8fX5+f3+AgYGCg4OEhIWFhYWFhISEhISEhYaGh4eHh4iIiYmJiYmJioqKioqKiouLi4uLi4uKioqJiYiIh4eGhoWFhISDg4KBgYCAf39+fn59fXx8e3t7enp5cnJzdHR1dXZ3d3h4eXp6e3t8fX1+f3+AgIGCgoOEhIWFhYaGhoaFhYWGhoeHh4iIiIiJiYqKioqKioqLi4uLi4yMjIyLi4uKioqJiYiIh4eGhoWFhISDg4KCgYCAgH9/fn59fXx8e3t7enp6cnNzdHR1dXZ3d3h4eXp6e3t8fX1+fn+AgIGBgoODhISFhYaGhoaGh4eHh4iIiIiJiYmJioqLi4uLi4uMjIyMjIyMjIyLi4uKiomJiIiIh4eGhoWFhISDg4KCgYGAgH9/fn59fXx8fHt7enp6cnNzdHR1dXZ3d3h4eXp6e3t8fX1+fn9/gIGBgoKDhISFhYaGh4eHh4iIiImJiYmJioqKi4uLi4yMjIyMjIyMjIyMjIuLi4qKiomJiIiHh4aGhYWFhISDg4KCgYGAgH9/fn59fX18fHt7e3p6cnNzdHR1dnZ3d3h4eXp6e3t8fH1+fn9/gICBgoKDg4SEhYaGh4eHiIiIiYmKioqKiouLi4yMjIyMjIyMjIyMjIyMi4uLioqKiYmJiIiHh4aGhYWEhISDg4KCgYGAgH9/fn59fX18fHt7e3p6"),i=>i.charCodeAt(0));var Du=[[46,159,169,1,0],[47,153,176,11,-12],[50,143,186,19,-21],[56,134,197,28,-32],[65,126,207,35,-42],[80,117,217,42,-52],[95,109,222,45,-56],[112,107,224,45,-58],[130,101,227,46,-58],[150,101,230,43,-56],[169,104,231,35,-55],[183,109,232,24,-54],[196,109,235,20,-54],[212,105,244,24,-56],[224,98,252,30,-60],[234,85,267,36,-63],[247,75,283,45,-67],[265,62,293,53,-71],[286,59,300,60,-75],[309,50,307,61,-78],[320,41,310,60,-80],[329,26,312,62,-81],[345,14,316,64,-82],[369,6,321,68,-82],[391,5,325,73,-83],[412,1,326,76,-83],[438,1,326,74,-82],[491,1,326,71,-82]],{smoothstep:Aa,lerp:ai}=dt,si=(i,e)=>Math.exp(-i*i-e*e);function Cv(i,e,t){if(e<186){let r=dt.clamp(i-102,0,106),s=dt.clamp(e-66,0,117),a=Math.floor(r),o=Math.floor(s),l=o*108+a,c=ai(ai(wa[l],wa[l+1],r-a),ai(wa[l+108],wa[l+109],r-a),s-o)/2-30,u=1-Aa(Math.hypot((i-155+.11*(e-122))/40,(e-121)/57),.82,1.11);t=ai(t,c,u)}let n=si((i-211+5*Math.sin(e/23))/16,(e-157)/79)+si((i-114)/10,(e-171)/52);return t+=n*(10+1.3*Math.sin(i*.72+Math.sin(e/6))),t-=9*si((i-155)/27,(e-183)/10),e>224&&(t+=13*si((i-94)/28,(e-281)/44)+12*si((i-206)/40,(e-285)/46),t+=30*si((i-65)/65,(e-366-.26*(i-65))/34)+28*si((i-223)/78,(e-411+.06*(i-223))/32),t+=33*si((i-137)/47,(e-392-.54*(i-137))/23)+21*si((i-115)/38,(e-420+.48*(i-115))/20),t+=2*si((i-160)/23,(e-412)/19)*Math.cos((e-.66*i)*.75)),t}function Ep(i){let e=new dr().load("mona/master.webp",i);e.colorSpace=bt,e.anisotropy=4;let t=[],n=[],r=[],s=[],a=144,o=0;for(let u=1;u<Du.length;u++){let f=Du[u-1],p=Du[u],m=Math.ceil((p[0]-f[0])/(p[0]<186?1.45:3));for(let g=u===1?0:1;g<=m;g++,o++){let[y,d,h,_,b]=f.map((v,A)=>ai(v,p[A],g/m));for(let v=0;v<=a+1;v++){let A=v>a/2,S=((A?v-1:v)/a-.25)*Math.PI*2,x=Math.cos(S),M=ai(d,h,(1+Math.sin(S))/2),R=ai(b,_,(1+x)/2);x>0&&(R=ai(R,Cv(M,y,R),Aa(x,0,.43))),t.push((M-164)*.0025,(239-y)*.0025,R*.0025);let w=A?ai(211+8*Math.sin(S*7+y*.08),164+27*Math.sin(S*6+y*.024),Aa(y,185,242)):M,P=A?ai(136+39*Math.sin(y*.017),312+26*Math.cos(y*.032),Aa(y,185,242)):y;n.push(w/330,1-P/492);let N=A?.41+.14*Math.cos(S*28+Math.sin(y/20))**2:.45+.55*Aa(x,0,.28);r.push(N,N,N);let I=o*(a+2)+v;o&&v&&v!==a/2+1&&s.push(I-a-3,I-1,I,I-a-3,I,I-a-2)}}}let l=new gt;l.setAttribute("position",new je(t,3)),l.setAttribute("uv",new je(n,2)),l.setAttribute("color",new je(r,3)),l.setIndex(s),l.computeVertexNormals();let c=new Tt(l,new Mn({map:e,vertexColors:!0,side:xt}));return c.name="La Gioconda",c}var Cp="eNrsvIVzG9m372tbzCxLJllmtoySDJIs7haDOTjJZJLJ8MzvrxieCfM47MSMAScxM1PMjImZJcOVM/P7nfPqvLp1zj2vXp2qO6s+9a1VW1u9u/fu3qvV2r3s7P62v+1/nPl9n/0vP/CHXJsG/5hv09Afi2wa/mOpTSN+emHTqJ9e2ZT3UzX3p4o/6/N/rLdpzI/Nh/pDm01jv+/6u0v/tv+MBaLFAWiJC13LskHTuNA0DqOnHUY/go6eghzqSejYR9Axm57877SCGU3FjqXhR1NxNmzOWBpxLJUwnkYaTyFOpJEnUkiTaeTpVPJUMmk2lTyTTJpPIc0lEd8nERYTiQtm0rtEwnIicclEWDETl02ENRNp1UhcN5HWDKQNA3HTSN7UE7cMxB09eVtH3tESLTqyVUPc1ZJ2NYQ9DdEBxDuo8FAVAQri4CAeDuKQIB4J4tAgHgXgMCDeBkFFxIMEHIjDqYgkNYmoopDUZLKaRlZTqRpHioZO0zpRNU50LQ0lp37gX86fPu2fJXSbg5b9VfKnY9N/gZFR/51DxchoWDkdK7c5hz5GTsMqqBg59U/FyCmHKCho+QcOnRBUQvAh4mC0mEoAKXiQbFOiKhAlCUJKAhHSAKTMHyH3R8p9EQob3nClN0JJw4M0PEDFARQc4AkHPBEAGw6yEYAbHHRDgHSc0oYLAnRBAI44hRMCcEICjEOUjjZQSvohChu0Q7Ud2qFD/QDln/rBkX9w5Id82Fub42Cf7nBwxMEhHX6QCt9Pgx2kw+zS4PYpMPs05EEKcj8FaZeM2k9C7SWjDhLRe2b0biL6wIzZM2GsZsy+EbdrxFlN2D0D3qrHWwz4PT11W0Pd1FItGvqWhr6hpe+omRtq5pqGsaV2WVe7rGqcN1WsVTVrWcNaV3kuqz0XNB6rKt8Fle+82ncZDJoDA6dVwQsAZ0oZOg6Ez8gjRmXhQ/KocUn0QEJkn5g3JOT1xEd3Cfl9sTEdfF5bbGwXN7Ylkt8UHdcWHlfPiakNj28KiS/ziHvuFffKP77cV/CaJaj0invmGlvCErxwii1i8Auc4kpp/HwKN5ceU0iKfIqJyMRFZZGicwjR2UheHjbiMSLsIToyExZ+Hxp2Dx750D78D3vObUhkxn7Ejf2w6/aRN3cjruyGXz6IuroT+bsl/Lfd6ItbUT9vR/xkif5l488ri/vD6r+uMrefnrr8mMn+Kcv1t2ynX7Pcf8txuZTrdCmHdTnP+Xo+81qu2/UC59sFjNt5rrcLne8WMu7mu94tcnpYxHhY4Pqw2OlJEeNJoeuTEqecYkZOoWtOqVNBMaOgyLWg1KmkhFFc5FryzOl5CeN5keuLZy7VJczqYmZFsXNFiVvNM7eKZy71Jcz6Ilb9M9fmYqemIvfmUre2Yue2QnZbKauryKWzwKOrxL230KU337O3mD2Q79qf5zVQ5DGc5zac4z1c4DmewxrL8hnP95rKdp964juV6z33lD2X6TeX7bOQ6bHwKGAhy3flsefKg8DVJ36bD7027wdtZvpbH3hb7wZbHwXY3fOxywixexgIv+sL/yMU9iAIk+GHvcPBPAgmZ/iTb4eR74e6ZwS43w5g3g5hZkSwHoQz7of63gv0uxPh+zA09H5gaEZkyOPQ6IeB3HuR0U9C4zMDBQ8j4rNCZVmBsswIaV7A0de+R8v8UkqDkp+HHKngJJf5n6z2+agy6ESt78eNXmfqA083+5xt9zzX6v9Jh/enPR7nu/3OvfX8bJD9+YDP+WHPz8fdvxj3/mzC44tZ1pez3p/Nsb9YdPty0euzJfbn625frnt9ts7+zN7tc3u3L6zsz61e5+28zlvY5xFunyG8zsHZ53Bun+K9zmI9T7q7n2Kzzjh5nGb6nHDzPsXwPObjftzX56iXpyrOXR3vbuB76rk+YIyPLspDLmIpErxlAo8ECUss9RIluMfJ3eIVnrFSFk/pwgM8uHK3CNA5UsWOAFxD1c4cjXuoyjVI6xSkYwWqXfx0TD89y1fr4mVgehtZXjpntpHBNrqx9c5uRoabyc3N4ORscHQ2ujrrHRzNDlSzA9MMdzTBqUYo1QR1NCOYZhjTjHI0IalGFNOEcTSiaQYM04RzNGCoejzTRKAbcFQdkWkk0XUEqpbCMFBoWqJtvnXUY+AaNFKNRaqwcBUarcagVVioGgPT4CBqDESLPdDj93UEkhpH1uCIaixehcGrsUQNBqvGYlWOKLkjSsFEKZyQShek0g0JuCOVnkilN1Lhg5T7oWT+KKkfTu6PlfniFT4EpRdB6UEE2ESQRQRdiaAzAWDilQy8MgArDcSIbVHSprbZz7ZNd3vA0w7wPFC6HwBee0r2HsBEKW2thBJkoXhZMEERQlRwMOJQjDgEKwnFSjiYBA46IRwpCEcJImwg4yNQ8YeKFkagBWFIYRhKaPs0zFYBKYhAxEcg4nwOFL57inCEIBweHwGLC4cKwiBCDlQYBhOGQ+LDHQQUOECFARQoQIYBZARAggMUpPJPyDZFAFSk8hAEQCeqaCS1I1nNIKlYZA2LomHbIKtdbFA0ThS1E1ntRVF7kdU+FJUPWeVHAv3IYAAZCCABQURlEEkZjk2wEYYT2+DgJRy8NBgnC8HJgnDyQLwykKAMwssZRJUTSe1EVDEIKheS2oWoZpEOYX/A0wZR7U1U2fAlgr4E0J8A2HA97G2Vrc89CKAXAfAmgD54wAevZBNVngRVIFYegJX54xQ2/PBKX7ySiv63gHsYOj843kilL1JhG9nDWIYEXJCABwT0ggDeDkoPB8DbTulnp/A7kAfZS4PsJIEHsgB7WfC+JHBf6r8nD3aQhNiJOXai0ANxqH1CKCQhGCYOgYqDoZIgmDQQIguAyvyhCn8Hua+DwheiZDmALCjoCgFdbGoPutmBbvuAsx3o7AA6QUEnGEi3gQAYcJABBZn2IAMCOjqAdChIQwA0OECDATRbiR1IswcpDiDTDnQ5AEkIgAgDiLZBhAIkLEDEAiQ8SLKFaSxAwShtkG2gFWS0bWQBIhIg2YYYpSCjlH9CRAEklJKABAgogIgGCBiAZKuJAegE0IYjXsnEA84E2ymtsnW1E0HFPCwEPkTnQw678S9HzoELOTBRKELEQYgCMdIgjCQIKw22KVpsIwAltd1g+CHlOB8zxkaACR9gIvqYSf4mireJ6m+ke5sc/Q1sL62Hr8bLU+Plo/L1VPv6gP4eYIC3MoitDPJShLorQj1lYW6yMLYkwlUSyUqIck6IdhVwGQKecxyPHsdnxMRQ+LE0bhw6MhYXFY8PF2DC4hERQgRHAAkXQUIFduEJB6HCzSjhTqR4iyNeD4tfjBEs80QLkcL56Lh3sYIZXuxcfPxkDH9aGDsey51M4I/GcwYUEb3SkD4grFsWg46OwXL5KB4Py+ei+FxMbCwiio/gchF81G4KypKKtKYhd1PR1iT0TjLGkojdScLtmHHbZvyWCb9hxm0m4reNlDU9ZdVA3dDRV3W0ZT19Teu8qHN6r2Ms6hnLOudlLWNV6/ZO5zqnYy1oPWZ17Gmdxzut95TWa0LnM6PxG9P4jmgDJtVBQ6qAAXXwKBjcC2IODGg7ExqmRUN1KJgeBTWgEVoUQodGalEoHQqtQaF1aKwGhdViiFo0XoMm6lB4LZasRZN1ZJaZ5maiOptIziYCy0xwMVM8zHQPE9HDHOKqDHIDw1zkIc5AoIuK46QIZgCBTFWoozJsUR6wpgxZU0QsScPWZJFz0uh34nCvhEgPQbR7XISTNIohDmfIIumSMLo8giaNXhFHrEu4q6KoTTFvQRSzJEAgjHCEGY4yIVBGJMKAROnj7KNi7Ll8KDcWGsVz4PGgPMaOynlbBUebEGgDAm6CwxPhsEQE1IxE65FwAxJqpFjVdIuKS4yPJgiiSKJoipBHjuVSBdF0URQtIZIiRrMS0S5mhA1WIoJsgJONOFYi1sWMIuvdtkD2BuizDni66XxcNT5OGk9nLdtN7+6s83dV+zmpYywxvN1Y3n5MzB4/ekvEXxdydwT8zXiUnRlhn+TjrvFia9lsnT9LFb/Ni7dGx67Exa3F4jwS0Z6JCKIBTjQi8AY43ogk6pF4PdIzEeljRmL1CKwBhjXGOUbGOHF5rnx6nYlWb6bXmxl1RoivGRJohvmaYQFmZIA5tFMR2K0Kblf6d6kD2wDfDrV/C+jdrvFtVnm2ab2b1OxWnWeTxr1Fx27UujXr3Rt0rs0Gtwa9c5PRtV7v1Gh0rjcwG01O9QbHBhOzzgjzuwDjXEL7XcT7XSRwLqM5lyh+l6icKwy/KwzOVVe/q66c6x5+1z04N338bvmE3uaFZPF8nsT65MQF5wm9C4VBxWKvZ+LAFzLP17KAcqVHtTKgFmQ3gf7NavdOtV+Xxr1f6247Qcc1vgNa91mt76zWfVHjs6j2tqhZO2q3A5WXvcoFDnohAU8i4IRTOlIVbgwF1Unm5CojuUscPSUEbzHVNwHnLyIHirDBAmIojH0Bxb6AZ1+ksC8x2Jdd2VfY7Gs+7je5rMxYt2yhW4HYtVTm8krpXAU6NaiYHRrHfi1zXOs0q3VaUDO21Y77KhoUpGAAIkmJZ8ixbjK0pwTll4AMgo2fQkycgk+egtl0/GPExGkb8PHT8IkzyMmP4VNnkdNn4DPnkLOfwOfPIec/gS+cRS6cgS9/glz6GLZ+CrH+EXLlFHz1Y9jmR4iNE7DtE4it4zDLccTOMZj1GMJyFLZ7FL57BLZ/BL6XDnVIhTukQOFJUFgyFJEIRZmhaDMUa4ISTVC8CUo2wViJMJdEmGciPMSICjHCIwyocAOcq0dxdfBYLTpWixCp0SI1QgaiZSBCpcCACoRegtFLEElCTJIAcdYHc9YbczoIYeM8C3OehfgGjf4ajfmShPiKhPgWgv4GgvhuF/3tLuIfC5jvbKwjbPxjGvPdNOK7Ycx3w8hvezHf9CK/bsV+1Yr8og77RR3q/Bvcp+WoM89xZ56jThbgTxai0rPw6dlo4XWC8AZBcRttg3eFwLuKYl7AMy+gsBdx2Et48kUU+QIKdgkHu4w8uIKzu4K0XMNariE3bmA3biBXbmFXbiHf38Es3EHMZWDmMhBT9zBT9xFjD9BjDxHDj9DDj+H9mej+THjvE1TvU3hnFqozC96WjWrLhjfloJpy4HU5yLpcWHUusjoXVp6LLM+FFecibTzPhdnIz0Xm58Kyc5DZubDMHGRmDuxBNvJBNiwjC5mRDbv5FHkzC371CerqE/iFx6gLj+G/PET98hD+/T309/che8cgu8ch+0eRlnTUThp6OwW7lRzRJg5rkUR1iKKaBBENouiWuOi6mMiaOF49j1sZHVXO51dH8or9owsDuaUc3vOQmFKfmJeB3HyvqFxffiE7OocVmeXBzXONfOocnukalc3gPCSH3KdxHjHDM+lhj4kRT6gh9whBGSTOA2zwHUzgbVxoBir4JjLwOjr0Fjz4CizwMjL0GiTkAiTwdxjnon3IL/ZBP0M4vx6E/nBg++EW9uPef3xm4jB8zGH4qE2hw0dtQEaOwUePwEfSYSNHYCNHYaNHoSPH/qyJGE3/rz2NmTyKnTjyp4+ePG5T7MRx3MRhIXbiGGbyhA3c5HG8rWTyJH7qOGHyGHbqJH76OGH6GG7mJH72OHH2KG7uJH7+GGH+CO7dCfz7o4R36diF49jVVNxKCm4pFbucjllLx6wcwa6n4NaSMRtp2M1k3EYSZjOVGmxwDNaTgg20MB2DoyWH6elRGmaUmhKtpceonPggJUbtKACcBUqqEGRIFC4SOU2qZCqlLkoJHZAxtSJXjZCuTXAyxboaY+jmOObHni6nPVxP+DFP+tPPeNE/CmCedXH5xJl2zpXxBcr5c6TzeQLjMwLtSxTtcyLjSwfnLxxoXzkwvrI6f2mlfW1lfL3o/JWNdcbX67RvFmjfrDO/nnH5aob2zQzzq1GXL8foX486fdnn+kW/41d9zp93un3W5fhFh8v5JtanzYzPGl3PVrM/qWWerXI7/drjVLnT6TLW8Weex144nyhxTy3wSi1yScvzEGb4Cu75yB96yO+7Cu+4yu96cG/7cv9w5d5kM695M2+4MK+wsNe9sDe9yDfdydecsVedyVdY8Bue8FtO8Gtudjc97G4z7W64Wm+zrX8wrTddNv9w38xgbN52XslgrdxzXPnDeeGe28IDx4W7TnMP3OYe0efuM6ceuU5l0qYeMsYyXcae0sYeOw4/dR7Oog4/cezPdurPofQ/pffmMHtzKb3ZtM5cRmc+uTOH1pbHaCsgt+VSm/IdmwpITXnU+gLH+kJSfT6luoBeXUiqzqeUF9DLC4nl+ZTiAlpxIe15IeV5AbE4n/g8n5yfT8svJObnk7PzaTkFxOw8cmY+7UkBMTOP8iCP9jCf+CCXkpFLu5tHzMih3Mqh38ol3sqmXsumX8shXc2iXnzqeCmLdPEp7ddMxq9PyL88pv/wiPnjY8oPD6Hf9kC/G4Z+3Ur4ppfw7QjxqzbK12/J34xQv2wPPDsacG7K79NJ/3MjwZ8MBJztD/5kPOjsdOjHQ6FnJkI+mQk7Pcr5eCr0zEz4qfGw07OcM3MRH02Hn3rP+Xgh6uRcxKllzumV6BOLkSd2wj6yhp3ajDy5zj22FX18NerYQfhJO96Rvaij0IjjcF6aAzeRGplMj0wjRacQYkxkfiKOa3SKNLvE6By5CcGREk6kMogr9+cLA2MkPtFx4RGCSF5MaBQ3KpzPs0lEBC8sKjY6LDqcExsaJogK4YcFCUKCRZEBcRx/UXCAOMJXEOotCfaVxQ7w44e4cb1Rgr4IQQdH2B0iaAkStQeIKlxFNR4JVc4Jde7CVwzRG3r8c4qwjBRbgo9/huXmwvkFaF4+JKYYEfXUgZt9EPVoP/qxNequlXtvO/r2DvfORvS1Td71Ne6ldd7lFe6vq7zfF3k/LvF+ev/nhADduA61XIWu3CRu3CRZrhNXblM3btEsN6grdyI2cyOtOWHWp5zNrPDV/JDVbO5mIc9SELVaFLNZGmsp5a8+i98sE1hexq2+Em1WJFjKhasVko1aqaVGvFor22iS7zRJV5uUmz2ApUe5067YbFeu9shX28HNAdAyAKwN/P1A/n+ISVt3ZG1WebtV1rYjbt2Utm0lNG9LWqyi5g1R41ZCk1XYuC6s3xI1WAR1a4KaLWGtJb56LfbFZtxLa3y5Ne71ZuzzlbhXKzHFGzEl1pjipZi8VX7eVkzeIv/pMv/JeszTd/yHC/yHK/xHc/y77/gZi/y7M/xbs/yb7/m3p/jXpvlX53nXJ/iXJvkXZ3iXxvi/jvN/meL9NsL/cZT/wwT/pyHoF7XQ82+In9eTPq2gft5AO1cZcro36EwX56OO4FOtYaf6Ik52R3w0GHX8beTJEe6xgegTE7yjI9zjMzFHJnnH3sWmz8Wkb/CPLMenrMWlLsamWgRJ27HJdgLzfpyeGGdCCzU4oR4Zr6EJQXJcnF98gqcwxlsocI/lBQmi/GMiOPFhQfzQiNhgDjcwOsY/ItqPz/OOjvKO43rwBaNRwokI4WCYaCRU9DYoYSAgoctX3OstrmWKG90kDXRJi3NCJVVcQxK9xidUYAUv0cLXCH7hQWwpNP6FAy/XynuyzXuwwftjlXdjmXdlgX/hHf/nOf73M8r3g8qlAcVSr/xdr2J2UDb7VkOc1xAWNdRFLXVOQ5jRUCYdkEkOqETFvrts30cK9ZFD2ZKDQDEkEEQRQAccaEcFEHQQgwKhCODASQFzCfujLfxmS8SNjog/OiPud4fdb4+82BB1oSXySlvE1Sbur43Rv9bxq4Zia4f5tf28qr7oov7oZwORz3oji3q4ZQNRL3tjGgfiGkfiWgbiW8YiHveEP+6MzOoNz+qKyuuLyOvWkEbVuEENZkyDm1Cj+lWwt2rokBo5Atr3quwHVXsD4F6PsGM8vmMwoWdS2DOU0D8o7h+XDI+Khwakk33yqSHZ2LBkrF9N3FWTtzS4DTXaosI7qGAH0LkM6Ps70Kl7hLm7hIU/8FP3yXP3KAsZ5KkHofOFYQsFwQu5QXN5IdPFgdMFEfOlkYslYdPPoudfchefR02X8effxC6+5k2Xx81XCRYrY2eqhfP1osU6wUyD+F2zZLE5YaZFttghfdchmen8e074r5qofUbU9j6hYzGha17QMiVsno9vmBQ0zMbVTsTXzsRWjcdVTfOejfCfTcSUTfLLRrlFw/yicW7eEC9vLDprgJs1EvW4n/t4OOr+2+h7g5F3eqPv9Efd6I6+8TbqSmf0ld7oC+3cC128X1p5v3RAvkFDvyJBvoXgv0bjvyThv4GQvkKRvyCSvnYIOAMNOI32PYPxPQvzP3vge+4g6DQk+BQq6Mx+6CkHzklE6OndBNNmgsEqMi9LdOtSzY5EvygHV+TKLZn6vSZyXh2xrOKvqGLeqyMnVbFTmuA5TfCSJmTi7yH+/+9cal1OaF0Tt28ktK8KmxeFzauChgVBw0p87bv4uqW4qvn4qsWYZzOxz9/HvlqILZuNKZqOKX7Hz5uKyZvjZU3ws2Z4j8b4j6a490Z59ya4d4Z5t8e4NwZ510e4l/t5l4d4v7/l/T7A/7mH/3Mf9OAyFHaJZHeVBLtCs7tGh1+NPsjmHxRwYdmx0PxwuycRsMz4gxLRwUsBtCQB+lKyXy7br5FCyuWQGsV+k9KhCdL7BNKfiet9iut/Qux/SuzNChh47v/2RdDbV8EDZb4DJT69pWEDb0Lfloe/rY4crOIO1kW/ref3NccMNsX1tccPtUO+28V/ayV9Y/U/txP0ybbPp5aQj7fExllh0juZZlodNaSKG9GEDMY4Zgsc86MZj+OJ+XHofCG6REQsEaNeSggvyeRLZOxlOvaKI/myDFkux1cokLVKXB2AaAaxLVDMRRj5QhTpcSTmMQ+TxSdlJdBLpLQyR+ZlCvOigloJUOpV5DYY83f/c+v+ny4FnrWx5nN+3ff8UsgniyFn1nx+zvP/pcD3QpH37wVeP+d4/J4X+EtR8K+lQRefB1wo9bpc5HOlxPvGM88bJezLBe7Xi/yuPA+88jLgxiu/Gy887pR633nude+lx71n7reL3e+W+N4p87/zxu9euc+9Vx6Pnns9KvN6+or99AXrYSnryTOfR6/9Hlf4ZVX6PH3jlfvKq/A1u/AlO/clq+A5K+e5X16VX2G1T2GFT26594s3Hi/KPErKvEpfu794wSp54f+yxvdlpU9phX9ptW/NG6+aV54Vr3wq37BrXrArXgTV1vrXVPpVVgZW1vg3v/FpLvNueOXX8Maz+YVH/YuQlpqg5sqAhsrghlq/rpe+7WUB7W8Cu157dz3zanse1l0d0lUR3F7Jaa+JjSwQRpQKY5/HxhbzonK4cXniiDJZeIWMXy2OeS0Ql8WIn3ElhVJRbUJCRXRiFd9cx01tikyrj0gqD0uvjjM1CYztccld/JS28GPNUUfbQo83cI908dPf+n86H3R23vf8XMgn89jxNNu1wJjTO87oaXMG+js9fUpPnTUw5/WOC3ryqIk4bCaNmMljJsq4kTJuQoykw4fTHUZO2o+cgIyehIycOFzRMWrT4zb9j1cZavKvZR7IyY8ok0bKtJEyZaBMGAhDiYThRNxQEm44GTOUghlO+av+UCpiOA01koYeTj18mDCaSv52gfTtOv67Bfx368QfHhB+eYz7/j72l0eEi0/wV59iL2Rirj7F38rGZeRgbmVhMrJxmbm4BzmYzBzMgxxcfh4uOxeTn4vOzsU9z8MV52Ge52GK8/DVefjyPEx1HqY8D9+Ui6/LwzblYupyCZ3ZhLYcbGc2ti2HwbvOEN6i8q5RhTcZigyq4o5jWq7jiWJKeg75ZBH945fkMy/I307jv5sOyKoJyKsNymoIymsILKoLLmoMuF8V8Lg66H5t0OM6kaFHkNQn1g8IE4fjU8di0wYj2hvCWhqiO1oiW1oiu+u53c2chobQ2oaIhpbw2hboP6ag/1hQ8BrkwmaA264UdCrD6kBOa8jLpqCX9YGl9SHPmkIqGziVzZxfX4T9+irkYhnn4pvgq69DrlYE3SwPvlkV+Edl8B81DuhEB3iyAywFeSkBczkBczEOcTEOfYGL+J2LvxSLuxBNuCwiXY4hXowiXxGifg9H/RoMt/FbOPb3MOxvQYQLHMLvQahf/OA/+yF/9IL/6IX5xQ/zkxf+V1/8T57/caDxP7D+mxMy5LdwyK/B0AvxkN+50EtiyM9+kB+9/vzI5ybD7zbd9wbZ+xrV67qT5xW6722XgD+cvG+6+V7B+17Eev2O87pM9PiN4HGRHHCH4n+TGHTX0f8S2v8aNiSrOTSvJbSoNeR+Q8jjJkhmDiQ7B5KfC8nIgjzIRl1V466psFfkyMsKxxti2rV4yjUp9YbS8Zbc6aaIeT3O6Y4MdduMupuMu5eIu2NCPkzBPkpCPknBPE1GZKegc5JQ1/W4GzpEfjI6PwlemIwqTGZc5VKv8OlXIiiXIsmFJlKxmVJiohYayXlGWr6BUGAmFCUSc82UBwZypon2xEB/pHPM0jEea6gZOsd7GuYDFfW2mnEHdMpQkrJMlGwjPUdPvCojXQfxTxNxuYmEx4m4/ERsURLpDwPpppZ430ScOkKcOEKaSSeMH8GP//XsDjeeTpxLJ75L/X8M00IafimZsJBCWTaQl4zUJT11wUB5byAvGCnzRtJ7E3neRJ414peT8KuJ+PVEiW40wTQBS8+CnSwQuATHM8NiXSPj3TlSX7bY01vk4y8O9JYFuUpC2SKWv8AzWBrpKuUz5dE0eRgz1jOC7x4tjnVN4LJF4d7QM88EydOCgCBhiH+cDwdYoYNrBGABp3xHViy7KmYdwQ00sIQANqHAsoNiFKOcQCiGoYpBhLzfQf4WphjGy/vQsm6EcgqinDlQTuwpxuwVI7vyoQNZj52sy0HWeSBtt5O2QyUt9oqBXXnfvqJ3V969z+vo4LZ0xHR3RDd2RNZ2QJpyIG3ZkM4sSF0OpDrXgZXo4JLoQDY5QNICxTEhCfyguLgAgSCQJ/TnJ/gKRX7SOJ8YMUcUHRobE8KN9w5W+oTJ/TlSvyC5r7/SOwD0Cld4hgAeAarAQGlQqDjAT+4bJQmIFHtHy4IjREGa8FAVJ0QeGaTg+msj/QFeOBgSJg13m9C7jOmdJvXO03rnET1jXO81qPPo17GG9OwRvftbvdugnjWpd5nVew9pPcZ0TkN6x1E9Y8BAHzbQxvXUEQOrV+/Sr3ft0Tv36R37DbRBA6XfRH9rpAwZyYMm5y4Ds9fg1Glk9BiJvUmU7kRyVxKhJ5nUkYLvSsX1JWN7UzHdabROM6PdTG9LpHYk0loTKe1J5D4ztddM7E9kdpgcu01/njaUxHiyTkwGZYREAUEnxoNyqEECVSmgSULIP9YhnokORJMD3gy9rIBeVcNuJcKuG/51yrlmSFxuC93vJbD+iHe5GcO6xfe4G+dxh+vxQOR9P8Y7I8r7sTA0KzI0nx9eGB2eExb2JCjkcWhgXnzQE27gwzDZoq9kJVi6EShb85bPs+VTzuLx4ITpcPEcRzIVKBnzEQ/7Sfo9pUNsSTNVUk+QtjOlbWRpE07a5Sjvwck6UPIBUsSb2PAqQdireE5lQmR+SGRxRES2f2iZKKRCEvRSElQuw0brsOEGTIgRwtVDIgyQUCNJCpCEKrwMwInUhHA9PsRIiNZB5CBEpIbEaXGxGmKsBrJxGrJ2BrJwDjL/KWT5bGitNLhGFtigDG6UB1Qr/OuBsDpxaLPMr1/j+1br3aP17NZBtk9Ctk4hN4+iNo6j1k6g14+iN4+gV49BLCeQ20dQW+niarS4DpVQDRVVwKUtMHGjQ3imV+gjX84j9+AHHsEPAgLveQfcC/LL8EWtnITMfAqZOgeZ+AQy9jH7VjjrRojLdY7bjUivOxyPW0GkIRN5xEgZMxBHk/EjKaSxZMJIEn4kmTSaSJ5MJI8nkSfM5PFE51y1U77GuVDtmq9iFumcirWuxWpWIehSqqEXGRwL9LRSI6NE7/hMzyzVMZ7rnJ9rnV7qsCMp2OEUyNBR2PARzPIJ7NIx9OIpzOJJ7LuP0O9PY+dOoec/xsycQs98jJk+hZ4+jZ78CDX5p55CT55ETp5i1WrdqzSsaq1brY5dq/WoUrMr1KxKjUeF2rVa61Krd6vUulTrnGv1LlVa8nQiedZMnjFRpkzOrUZmq8mlzcBoMTk2m93KNS4VWtYbtcdrFfuNmjph8KzVeFWpfKpA7zq1VznoWw74VQO+dSr/cgW7S8fq0Lu161GjaciRNI8cuftTBSsHcM9XumUqXbNAr6cSj8dS1kOZb5nS+xUY8FJGGEzEDiTDBtKhfUegvUegg0dQ/anowRRkTzrybRp8KB05mGa7UUGNpGIOSXF6omZma1weAa73FYw8HSQvBVKYAs1Ocb4ezbwaBs1Ihj5MgWamBvwI8/8N4fcDwvcXlCq6F4zvC3vZxnnWGlHZrgrthhTnQp7lQspzYcLrMMUtGO/K/yZ0+nyPOlzO/Wt52MVKztWa0Ju1/xZVv78H+eUB5MJjyNUn3j9jPH7ChfxRD7n51AFr5vzRxLnZyLnfEnGxNuxqfdSvVdzanqjK7vBnnWFFHREvu3iNPTEtvZzHrZystrC8djWxR4XpAuEdgEM7sNce29Eb39MrGuoR9PVAz7OgZ33wn7oRPvEmn/Ein3MLOuoceIIecowaku7kf9zV7yPHsCPksFRGghouBaBSOVIMYuQye7kErgq0VwdaVWEOqrBdMBABhiHkIoxUihMriOFJbqEp7kFpbP90T/KpQMKpQOjpYPFkV/xEg2iyNWaihjtRETH+ijP+PHi8JGC8kDT2CD/2EDL2wP8R3+9ehN9TgetztctLjWuZxu2l2rlM6/Ja414MupWq2M9A1nOVZ4nSo1DpUyT3ypf5FYh9csS+GSHedwIgw49ww49Jw5lBI89CR176DReHj7yOGqnkjdbGjjYKRtskLXvStj1x0768Y0/RtSt4bSesPEio3w+85xbywNk/w93ntmfCaLfbNX/XK95Ol32drwayb/iyrnl63fL2uM52ueTOvOjhdsXN+YIL4zc3t4tO7Ksu7pcZzr8yGD87uf1Gd/6JxvzB0e1nivsFqvsvpL9WY35P/Newuv9I+E/eVpEvhpIuBNIuhVAvBjhe8mNcDib95kP53Zv0swflFzb9ghf9VxbpBzfKj65/1qf/5Ez/nvE/53e6cmzn/7ZHE8opCzC3+3/8dXhJCvxZKspGSQqpNJH4PIn8wkx5ZsaXJuGfJ2OfpWBLkontqbiONEJrKq49Hd2Vju44Qm1JIrcmU5qSSS0p0O4j0M6j1Jcm2nMjvcxIf2FAdB5FdB2hNyXSGhMdX+kZL/WM1zpmmc65SudcqXWq0jnZJupqHbNG71SrZ9YaIM/SICUpzDc6p9dapwqt8xst/EU66kUasSyZXJaIf5mCfZmKb0nDtqaj246SG5NJTamQ9mOUV2baayOi/Ri1IYn+xuBYrmfatlmtZ9ToHW3bfJHOqNAxK3V/3ZPMGByrNfRqneMhGsdq/Z8w/gmk7Cik/Bik6iikNh1SmwqpsZEOqT8KaTwGaTkOLzuKenXEscZArzHSak3UOjOxMZXckEypT8K8SsO/SiW8TqFX6B0rdaQ3SZQ3Zmq5iVZhYFTpUC1Hsc1H8E1p8NZjjtVaxuE+aOm2pqu0tGoDrVpn2yVqtZ5abaRV68nVJnKNgVJtINUYSTVmco0RWZOGqEmB1aTCatKRtSnw2lR0jY1kdG0ytiYJW5OCrU3C1yTia5JtSjjETKwxw8uPosqPwKuOIKuOwGttX0yD1R9B1qfDm46hGo8etl6tox02aqB8aIj4YQvY2hR0bSqtxkSpNdsOk2472MM9NFBrjJQaM6kmkVyXRKpLJtSnEm2N2irXpWHrUnENaZjGdNv+U6pNlEoTuTKRVG0mViQRq5MIFSn46hRsVSquIhVTno6uSrN1uK11epXBsUpPrbQdsq2L9E4MnStD587QejC03gyNL0Md4KgKogMhNCWHKg+jSCNIkkhiQhReGI2Ji0bFRiNiomEx0ZCY6IPY6P24KKswckcUvi3mbElDtmSBmwq/TaXXFuC+DbrugE4WkGFV0XZVlD0VaV9NONDg7LRYOx3GXo+2N6IczAiHRDgkGQpJcYCkUuxB5j7oeADS7ECXPdBjF2DtAt5WpZ9VEbwrDbDKQ3clgRQgmKwMIcn9qaowgiQcL47AiThEmQdN40VV+1LVEQ7xEXaCsH0RZy8hEhUfiYyLhMdFwuIi0QLo2GnY2CnY+Ef/8TL0oGu86BpfutqfpgqkAsEUZShZHkaShRMlEYSESLwoChMfhYqLQsRGwWKjoLFR9nGRB/ERe6JwawLHKg6xSIN2ZP47Cp8dpecO4G4BXK2g0y7ouAfS9kHKgYpkpyLYq3H2GqyDFu2gRzkYkBATAmKGQ5Og0GQHaAoZC1DwAJUA0okgg3S4ntaFrGaR1Wzy4QJaH9Lh0twAIhBIUAYT5CF4WShOwsGKwzAJ4SihirsHRjsA0QjPtCD39GCf1ADMiXDEiQjXIyFOR0PpxzhcLStKz45Ru8QDTkKFo4awAgThgXCsXECQJpDEUmq40TPU7B2U5Ouf7E85HkY4Hg49EQGs7INbB8poTAhaHIpKoGKVNBzgbywINhaFGZ5RkUoaUhmGFnFQosOlqoeLVBVhcEE4LD4CGk/+5yshFKQiHCOKwAjZxA/LgAmqwwXAeCAArwzEyV3goBMcdEQCdKSSgQBYMJANA71ggA9M6QdTMA5Xq4JORNXhimKi2tZQKFIUhhBykMIQZEIwVhaMkQTA5YFwaTBCEkPkxpGjhHsRCdZQnh0/5oAXvx/Fw8dG4+L4BH48NQyd+BCf+IhtyvY25bqYn/6X53nZklK6oVTM/atEoZzk6d7Eaqui9C8F2jqRpplhzqQkPpaoO6TgW9CKBXfhoIWs2GYB2wz5jrfUEigHhmGJD0WMACE9RO7pImWxFX4MsbOPIoKkCKEqRXZKIVQRj/z/KjZF4eKj7WMiIXERWGEkVhDlEBuOFiliseCenZKPVsYggFgIELcPCtZA0QKYMAOIx5SSAbm0WyprE8sbRIrqeOUbPvAyGiwNVxWGqPIC1Nk+6qdszWNXzUOG9gFFe4+gvYvW3oVpMxQ8gjyGLI2niUVMocQlXsaKUbK5oFeU2idc6x+qDwwyBvubQnzMHM/EMPfkCNfkSKeUKHpqNCWNS0jjYdL5iHQ+NJ0PLOxpqKsa5pqGtabxWdcEbajDN1W8LTB+Rym2yBW7UtV+gs5eaITEJcL4KYjodFTEUQznOC74JD7wI6LfaZL3x2SPTyiss1SXczTGp3TaeTr5M0f8546YzxmILxjQLxjAO3tgDgbMoJVTeMUEWT5Cl/a5SLrdxB3uCa2eoiZvYYOvoNY/vjowtjIkppzDexUeXRYV+YIb/iwmtDQ+qETkXyr1fabweg54vATdy1SsV2rX1xqXco1zhdapUsus0jGqbfwZ4/6KgLDRY/9asuUwcvyvG/4PDnXKgFs88ufreEEocTBSHIwQh8ATQmEJoVARx0EUZi8MPxBG7guidgU8S3zMdmz8Jl+4Fp2wHCFZCJHO+UunPGVjbrJBpqyXKuskSlsxkkaEuA4iqjkQVFnjKzfjKlbjyhfjyudi30zFvBnjvRmMfvM28k1X+Jv20DfNwW/qA17X+L2u9H79xvP1K/fXL1xfPXN+VcJ4VUx/VUh5VUAsy8eV5WHK8pBlubCyXEhZ7l/LRUaPQ0eO247CfuTE3/9S/W1/29/2t/1tf9vf9rf932MBKEkgSvwh3YGMjvorvwEN+yG5AU7uiD9MGuCIkjOQCibywzu5CKUbQslGKD0RSm/Eh3dykYfv5AbgpP54mS9B7kNQeBE/vJNLAlgk0JUIOBMBJkHJwCsCsZJAdEIQJiEQI/675/+2/4H29t/l8+n+kM+n80M+n/YP+XxafjrM59P0IZ9P44d8PnU/Vdf/M59P7Yd8PjUf8vnUfMjnU/13Pp+/7T9n3WhxD1oySdeO2aBpJmma/dHT+6Mf7Y2e2hv9aHf05O7YR7tjNv1v5fPZGE3dGEtbHU1ds2FzxtKWx1JXxtOWxlOWJ9IWJ1KWJtOWplMXp5KXZlMXZ5KX5pOX5pKW3yetLCYuL5iX3iWuLCUuL5pWVszLy6aVNdPSqnF53bS0ZljaMCxvGhc39ctbhuUd/eK2bnFHu2zRLVo1y7vapV3Nyp5m2QFcdVCtQVUrMHANDq7CwTUkuIoE19DgKgpcw4CrNgiqZTy4ggPXcKplknqJqFogqRfJ6vc2qJo5qmaepp2mambo2nco+fsP/Mv503/3z5J5m4OW/VXyp2PTf4GRvf93znuM7B1WPo+V25wPyN9hFTZ9/6di5AuHKBbQ8g8cOh2ohM5DxJ1o8XsCuIgHFwngAlHVjZJ0ISXdCGkPUtaLkPci5X0IhY0BuHIAoXyPB9/hgfc4YAEHDMGBIQQwAgdHEMA4HBxHgPM4pY1JBDiJAOZwimkEMI0EZg9RztlAKecPUdh4d6i2Qzt03n9g4Z/6wZF/cGwqX0T/tdv7dun7B0f2HdIsB6mW/bTdg/RduzSLfcqufdr2QfL2fsqOXfLWftLWXvLWQeLmnnlzN3HzwLyxZ9qwmjf2jWu7xjWraX3PsGrVr1oMq7v699ua95va9xbN/JZmfkM7v6Oe2VDPrGlmt9ST6+rJVc3UpmpsVT22pBlbVw0tq4cWNMOrqr4FVd+8um8Z7JoDu6dVnQtA26SyfRxomZE3j8hahuSN45KGgYSmPnHdkLCuJ76hS1DzNramg1/XFlPdxa1ujqxtjK5qC6+q51TXhlc2hlSWeVQ/96p65V9Z7lvxmlVR6VX1zLW6mFXxwqm6iFFb4FRVSqvNp9Tn0msKSU1PMc2ZuMYsUkMOoSEbWZeHbX6MaH2IbsqEttyHtt6DNz20b/nDvvU2pCljv/nGfut1+8abu01XdlsuHzRe3Wn63dL8227Dxa3Gn7ebf7I0/DOfT/2/y+cz/tPTyR8zR37Kmvgte+q3rNHfcicv5U5fyhm7nDd1PX/mWu749YKp2wWzt/MmbhdO3S2cvZs/cbdo+mHR7MOCiYfF00+KZp8UTjwpmc4pns0pnMgpnS4oni0omigonS4pmS0umih5NvW8ZPZ50cSLZ5PVJTPVxTMVxVMVJWM1z8Yrnk3Wl0zXF43VP5toLp5uKhptLh1vK55qKxxpKx3rKprsKhjuKhntLZzszR/qLR4ZyJ/ozxscKBoezhsfzhkYLhgazxkby+ofzx+cyh6detI3lTsw93RkLrN3Lrt/IXN44VHPQlbfyuOhlQfdq0/ebj4c3LzftZnZa30wYL3baX3UY3ev3y6jw+5hN/xuH/yPdtiDLmzGW+ydNsyDTnJGL/l2K/l+u3tGj/vtHubtDmZGM+tBC+N+u+/dbr87Tb4P20Lvd4dmNIU8bot+2M291xT9pD0+s1vwsCk+q12W1S3LbJbmdR993Xe07G1KaVfy844jFW3JZb0nq/s/quw6Ufv248bBM/Xdp5v7z7YNnWvt/aRj4NOe4fPdb8+9HfxscOTzgf7zw0Ofj49+MT7w2cTwF7NjX84OfDY38sXi+JeLg58tjXy+Pv7l+uBn6yOf2Y9/bj/+hXXkc8vgp3aD5y0j5xHjnyEGz8GHz+HGPsUPnMUOnXQfPcUeO+M0fJrZf8Jt4BRj6JjP6HHf/qNeQ6q4UXX8iJE/aOD2gzF9uughuWhUkdAvEwwnSMbE0gFRwkicfDxeMRQrHeUpJ3jAMFc+HgFORqpGIoDxUPUURzMaqpoI0k4H6cYC1ZN+uhk//ZifdtLLMONtHPPSTbGNM2zjOFs/5WacdTONuxmmnQ1zzsYJZ/2+o3mfat5nmi2OJgvVuEs17Tqad5hmK9O87Wjaphq3mKYNR+MmzbDBNK05Gjao+lWmaYVuWKPqlpnGJbpuhapdYBgWadplimbeUb8B12wi1RtI1TpctYlWb6BV6zD1BkyzBlFvQLTrB/rVfd0KSb1G1qwR1et41QZevU7UbGDV61jVHEo+h1LMoBTTSOUkUjmOBEaRymGkchCp6EfK36JkvSjpW5y8Fyvrwyv6CcpBgnKYCIwSwTEiOEEEpwjADF45i1f2YKXdGLEtSnZjJLbZz7bNUXtwyA4YOlCOHgCDe8qRPWAGpbS10k6QteNlnQR5B1HejhW3Y8QdWEk7VtKGSWhDJ7QgBS0oQbMNZHwzKt6mLWhhM1rQihS2ooS2T1ttFZCCZkR8MyKu/0DRt6doQQha4PHNsLhWqKAVImyDClthwhZIfIuDYAEOvIcBC1BgEQYsIoAlOLCAVNpY/MACAniPVB6CAN4RVe9I6jmyeo6kGiNrxiiaERtk9aQNimaaop4mqwcp6kGyup+i6ier3pLAt2Swhwz0kIAuorKLpGzBJthoxYlttOElNjpxsg6crAsn78YruwnKLrx8lqiaJqmniapZgmqSpJ4kqsdIh4x8YMgGUT1AUg0QVX1EsI8A9hKBXgIwcdjbqhGiapgADhKAAQLYTwD68UpbyZAtnGHlPVhZL05h4y1e2YdXvkf/W8A9DJ0fnAGksg+pGEIqR22xDAlMIoFhCDgIAQYclMMOwICd8q2d4u2BvMte2mUn7T6Q9djLOvcl3fuy3j15p4Okw07cZidqPxC32yd0QBI64eIOqLgTKumCSbshsh6orBeq6HWQ9zko+iHKMQdwDApOQMBJm9qD43bg+D44ZQdOOYDTUHAaBs7bQACzcHAWCs7Yg7MQcM4BnIeC72wDAQfewYB3thI78J09uOAAzti+eAAuIYBlGLBsG0QouIQFlrHAEh5csoVpLLCAUS7+CVqxiFYuIZXLSMCmiyjFIkr5J8soYAmlXEECKyhgGQ2sYIAlW00MME8AbczhlTN4YIoAThJVtq6eJoAzh4XAYYD+EJoPu/GfThtc2AYXtSNEbQhRN1bahZF0YaWdNkWLbfSgZLYbjLdI+aqPecNGgGk1wLTsY17yNy14m977G+e9TXP+hhEv7bCvZtBTM+ij6vNU9/mAvR5gj7eyi63s8lK0uyvaPWWtbrJWtqTZVdLESmh0FjW4CuoZgjrnuDp6XC2DX0PhV9O4VeiIalxUJSG8AhNWiQgvR4RWQMLfQEIr7MJfH4SWb0aV70S+2uK8Wg+rXOBXLPPeLESWz0dXvYutmOFVz8ZXTvJrp4XV47H1kwm1I/FtA4rmHmlHH9DaJatBR9fguLUoXh2WX4/i12NiqxFRtQhuPYK/tZuyZUndtqZt76ZuWpM2d5I3LIkbO0lrO6a1bfPqlml1w7y2mbi6bVxY0y+sGt5v6OZXde+W9fNruqlF3fR7/eyifnZZN7WsnVnVjr/TTczpxxa0w7O6kWnd8DvtwJR2cELXP6PpHdP0jWh7JtVdQ6qeAXXnCNjZC24cGDbtTJsw7SZUtwXTb0ENmwjtFkK3hdRuoXRbaM0WWreJ1WxhtRtE7SZes0nUbeG162TtJlm3yDK/czO9dzYuOZtWWOYVF/OCh3new7TsYe5wVXa5ga0u8g5noNtF1eak6GQAPUxVu6OydVHeswZ0rCmal6Sta7KmOWnDO3GLl6jJQ9DgHtfsJG1kiFsYsia6pJUub6FJG1bEzeuS+lVR46a4bkFUsyTYQRgtCLMVZdpBGbcRhm2kvso+qsaeWwvlVkOj6hx4dVDe7I5qaltlRZt20IYduMkCT7TAEneg5m20fhtm2IYaF6zqeYuqnhjfQBA0kkQNFGEdObaeKmigixppCU0U8SYrccvFvGODlbhDNljIxjVW4rqLeYusH98CRzbAgXVwyE3X76oZcNIMOWtH3PSjzrpeF/VbJ3WNJaZuN7ZuP6Zmj9+wJapdF9bvCGo347fszDv2SX3umkG2doSt62WpKrd5ldbo6pW4qrXYNY/ETY/EHaLBQjTu4A1WvHGbqN/G67c9E7d9zNtY/Q7WYMUaqxwja5y4da78+TrTu3rzfL15rs6452veCzRbfc3WAPN2gLm9U9HdrepsV/Z2qbvbgL4OdW8LONCu6WtWDbVpB5rUI626oUbNaItupFE73qwfbdBNNBvGG/RTTcaJev10o3Gq3jDTaJquN8w1mGbqjFa/C1bOpU2/iys2OJc3OZcW/C6951yZ9bsyy7k64Xd1gnN92O/6MOdmv9+tvtDbdSFZdT5Pqn1yqoLzyr0Ly4OKX3k9Kwt88cLz9fPA8lKP6tKA2mJ2U7F/c6F7Z6FfV4F7f777WL7veIHvQL77bL7vbL77Yr7PYqG3pZC1U+h2UORlV+QCL/ZClHgSS5xwpY7UZ26MZ1SnF06uL0juZY4eZQTvV1Tf1zj/N+TAN9jgCmKolX1hk31hlX1xgX1pln15gn1lhH2t3/1mPSuz2i273K3glWvpC5dXpc5VxU4NhcyOAsf+fOZ4vtNsvtNCIWO70HG/iAYtpmBKiKRSPOM51vUF2rMM5fcaGWQdP2WZOGWZPGW16fjHOxOnbVjGT1smzuxMfmyZOrs9fcYyc2579hPL/Lnt+U8sC2e3F85Ylj/ZXvrYun5qZ+2j7ZVT1tWPrZsf7WycsG6f2Nk6brUc39k5ZrUes1iOWnePWnaPWPePWPbSdx1SLQ7Ju/CkXVjyLiJxF2XeRZt3saZdomkXb9olm6ysRKtLotUz0RJi3AoxWiIMW+EGC1e/xdXtxGo3Y7U7IvWmSL0jAzdk4I5KsQEqtvWSDb1kO0m4kSTYOeuzcdZ743TQ9umgnfOsjfOsnW/QG1+jN74k7XxF2vkWsvENZOe73Y1vd3f+sbDxnY31HRv/mN74bnr7u+GN74a3v+1d/6Z3++vW9a9at7+oW/+ibuv8m7VPy7fOPF8783zrZMHqycKt9KzV9OxN4fUV4Y0Vxe1NG7wrK7yrW8wLq8wLW9iLq9hLq+SLW+QLW7BLa7DLW3ZX1uyubFuurVmubW/cWN+4sb1ya33l1vbCnfWFOztzGRtzGTtT9zam7u+MPdgce7gz/Ghz+PFOf+Zmf6al98lm71NLZ9ZWZ5alLXurLdvSlLPVlGOpy9mqy7VU525X51rLc7fLc63Fuds2nudabeTnbufnWrNztrNzrZk525k51gfZ2w+yrRlZ2xnZlptPt29lWa4+2br6xHLh8daFx5ZfHm798nDn+3ub39/f3zu2v3t8f//otiV9ayd1cztlfSu5uU3c2iJp7BA1NgmaG0QNLXENtTFNNXF19bz6yujGcn5tdWRdsX9DYWB9KafueUhNqU/Ny8D6fK/GXN/aQnZDDqspy6M+z7XpqXNLpmtjNqPtIbnjPq3tEbMlk976mNj8hNpxD9+VQWp7gO28g+m+jWvPQHXeRHZfR7ffgndehXVfRrZfg3RcgHT9Dmu7aN/+i33Xz5DWXw/aPuTzafl/y+ezP3xsf/ioTfeGj+4OH90bOWYZPWIZSbeOHLGOHLWOHt395+KQnf9iPp+NyaPr/8zns/khn8/6xPG1icPC9YljG5MnbKxNHl+1lUyeXJs6vjJ5bH3q5Or08ZXpY2szJ1dnj6/MHl2bO7k6f2xl/sjauxNr74+uvEtfXzi+vpq6tpKytpS6vpy+sZa+sXJkfT1lbS15YyNtfSN5bSNpYzP1fbBhLli/FGx4F6abDdMuhunnozQzUeqFaO1cjGqaD76PUc8KgCmB8r0QnJEoJiXyd1LljFI6ofxf7dyHU1vpmifgY2yMwRhj2rGT2+12zjlhk2xykACRcbbbdt/O3X/F7Xttt3PAAWNsbLJAOaejnLOEAso5iyAJFjzdOzNbd3dndqempmr01Fuqr4R0vnP0QZ2D6j2/ImfZGWt1vqkqz1ldYK07Yao97qzPtV3ZaLr8pen8VuuFbc6rXzkvbrdd+9T89SfO65/Zv1ti+XaJ5Zss+1+Wu75Pd32bbf8+xfLdAtcPKfYfYpbvY64fY/YfvZYf5ips/zHs+snj+ils+9Fm/sHm+slm+8Fg+t7o/NFg/V5l+k7t+EFl+VYy/hep4zux+Ruu8QbP/heO6Rpd/zVou0Ybv0zUXSJbL+ON59BjZ7GW80hDM1zbPGpuGdLldapOdamL3+iKX5vyXpiKX+mOPFcdeWk60qFf91iz7ql53UNj5hNtZocmp8OQ89iS+cic89C4+OnY4mfWxY/HgQ4d8NwKPDXFnutjL22xDnP0pSHaaY8+Nwc6jYEue+ClxdNl9HQ7PK+sju5xx1un47XN8tZkeee0vLEb35mNvS5jj13Xa9H1uXXvHep+q3rAre51KgZsikGPot8lGbRJhr2SAZdwyC6Ee4WDbu6wgwv3cYfcLLiDNeJjDbvpcCd9xEcf9pDhTvKInzzsQcBdiBEXZsSDgfsRw37MsGd42DU84h8e9vYPuwbg/v4h7/th13u4/92Qp3vI9WbY3z3o6Rx0vRrydw54ng04nw36n/W7H/c7Hw/4Hve57/U67vd57/W6br+z337vvdXj/O2t7W89nt/exH+Wx3/RxX8UBH5SBH7W+38Qen5Uen/Su78Xya4Z5NctyhtmxXW95GuN/Jpa8vW49JpVdGVMdNUk/toquGwQXLGIrtr4l8YFl+3Cqw7uRQv/kkt4xcO54OBd8gsvB9jnvdzzU4KLMcGlKPdCmHV2gn0uyDk7w78AMNsS7PZFvHOLmS0pLNhKbuNqbssKVtNyRl0OCFvGql3Hqf+UAVnDKtjFLdrLKd3JKt4G5u1gFG1m5+7jnTrIPL6Hc/QQ/9hR1uH93INHBYdOsPcf5u89Idx3krP7mGDnKfHufO72E8Jt+ZLthbwtp0SbiiRbTtM1x6hjR6jyQxTVAYp4L1m2m8LfSRJtI5E/IzG+JNI+ITK/IBPWkkirqZiPyPgVdGQWFZ3JGlwMwjOYwwsZiDR2bwqrf5bzdobVE2O/irG6JtnPp1gvIqzHUeaTEOt+mPkgwLwdZN7xMv/mA//M84lHnsSnH8UDHf5Ih2/6iT/w3B195pp+6g684EUHObEBQaxXGO3jB4dFwX5WdIQ5DWcHRxlRFH0aBQbR1CiePI2jBQmkKIU4TSYHKfgoiJtmEIIgNsrFTHNwQS4yKkdOy1HTInRUhArKMUERIqpGTGuQyTyf/zJwgimsMIYWxTDCKYIgihNOEHiTeH6MxIuQOBNE7jSZEyazJkjsaQozRGFMkMFpKj1Ex0Zp+BiVHKMRo3RMgEYIMBARBjJGR/gYQ0FwaIIx5GX0+sHeMKPXBb7xgG8C4FsH+MoFdnrBVzbwmR185gafW8DHVvCRk/nEBN43g/dszPtG8PY4eMsC/q4H/2YAfzOBfx+LfwfGvyH5v2X5blDc37Jd16niywrpVanwolh8SSC4pOJdkPEuajnnlNwLetZZDfu8idmuZ52zMdrMzLMuequD0RoB2/zUphCt2UtvnqY0TNIbAUp9ggrJptVlkKuWkSFLqFWryOU5tNyt1IKN5ONfkU99QT+6k3JoK+PAHuq+neCeA/Rde1k7DzO2HWBvPQZuPszZlMv68hjFcIhsOkDW7iPp95CUO4ma7UTJFoJ8EwFcR+B8jmevxvM/IVI/IjBWkIhZREomBZdOJqaBI7N01CIqNoU5GGO+n2R2R5gvg2CHH3zoAe+6wJsO8K82lFuL8mnQPgXGpUDbtVi7Ep7thGd74Ss9wysd8OU2+EfmmSUNM+kw9MwX2JnNuEWbMYs24Gd3EBbuQKQvR6QsQwArkWmrEEvTRxelIWc/RqV+Ingp5HfweR1i3ksJ77VM8FrEvcfm3OVzHwp5j7is2xz2bSZIG6ODOhBUM2kq9qiahdZw0AruqJyF13BwCgZHQ+PoaXwNlW/k9cj5PRJun4LfJ+UMqXhDMvgKPXyZFr7UCF9mGklXjaYqRxaNjSzRjS5QjC7QjiY0iIScLB6nirVEuZksHyOqtQT1OF5nIIxpcGYVxjKGNerwRvVIdhyeMwFfFhnJmB7NShlNnY07OuPuF3FLV8DxKuB5GbS89ji6PJ5Or6Vb6BwReOASz6DUMSS2ImRWOM+J4nqRfCua7cQxvRiOFQ86SXQvkWkl05w0ipdKt9HJThbRy6TYWAQXD+/lEW18rFeMc4nxyTyffz+SyEYSuoliL1HqpPAtZJ6TyjZT2HYaaKKCNjptnEazMtF6BtrEwJtBvIE1qgNHx1lDY8whI7tPw+rTc3rUrB4d57WS3aXlvFCwX6g5T2XspyrOQwn7oYJ9V8S6K2PeEjBvieM/ZcR/WBH/eWHwx4zg9yuCPy30/ZDu/S7b92OK/Ooi+eUM1dWlqmupimuzquuz0ssLJZfSpVdnRJdShBfSRJfjxLooERoj1fvxNSFc1RQe4sWUBzClE9hKN/ygc+SAf/RYYPS4a+SgefSEBb7LAd/lg+8eTy7xf97vksBPFIQIoghRFCTzvGRekML2UNgBKuiiMn00mpNK89LRNjrGTSd46Hg7Y9TKQLjAIQtjyAH2mcA+G/OtEXxrYXUZmF0m1gsd87mR9VTLfKJnPVAzH4wx7yiZdzTgTTl4UxWffRBLve8DHnlTH7qAx87Fj9hAPzgLZ6X201OH+cB7Xuo76iySNIujLEISF+HwM2TsDAO3kIxZyEDPcFEp3ITifUL9LqToDanf+9W9fkWfXINRKLFSJUGswas0SLUCJdCSREoyT0nnamksLZOtYoEqHkPLpalE1DFR/Jd48OeY76eY4vqU9OtJ9Y1p8ZUJQq2d3ODCVllHDo2N5urhu7WMNf2UNcPstT3U7GFaxjA5A0nKRhLScfjlOG/OfW/mA0fmQ0fOA+wSMiaLgl4CopYxkWk8RCY/lnkvlnOXvaKHu7SHubQPXNFHXI3ErcLb1z3wrLuHXklFfsQazRHG1t1RXA8rbvik17zSayH1N2HVNz7x117x1aD65pDiFlx1d1RzB669OaC7MyS7NSq+jZLew8jvorQPRtUPkZqn6LGnSP0DuP7JqOIhRvYQJ39KUD7F6V6gNC8w2i6crgtteI4wvEKqXuAVL0jKLrK6i6B7i9G+xWt7CbperPENyvgerX5LVPZQlH1UdS9JO0jQjhB1Izj9IM4IxxgHMMohmnKErh6hqAfJGixJh8XrkHgtimjAYo1IrBzHUOGoKhRFgaKrGCQtgzBGIaipJD0Dq6dgpSCoYFCVVKqMylDwSGoeXsMmKNmkMR5Wx8KK+AwpjypnUyVsUCnFqUR4uYgokxI1UrRWiBHI6GIZRSKiCkUM2kE4+SCKfAJDz0UwDw2wcocIB/DY/RTsMTrhOJFSiGcUollFI7h8kFhAYcNoYD2T1czltjB5DSRBK51Wx6XUimiNUrBJyD/L47QLRefYrDYp2KqU33BKrzlV3zjEXzvDH/J87A6IwwZxOaBOF8RpgbjtUJsT4vBAvIY6v67ep6/3Gus847Xe8bopfeu0rnVWf2FWfz5huJDQn5/v6DDMPZ5L/KM8n4k/83wmzRc95lqPtdZjgXpM0MAYLKCDhcYaQrqGyFhTRNf4x+vHmqd0LRO6luiHPJ+oodn7s8f3czj4iyf4S9j/W3fgVk/or6/Dt94G7r0PPuoN330XedQbfNYf6hyIPOuLdPaH3g2Gugci7wYi3QOh4aFQ/2BkeDDSPxjCDIUQQxHMUAQxFKQPBclDEfpQhDwU4A4GmUNh7mCEORiQ9AeEA2FJf1g4YDv6xJb3zH30sTuvw17S6S554WgddJxHeFoHvBdGnVdw3qtY78/W4C9WeR9DPgRK+9jSIY5slCkZ5chf0+Q9dOlrUNrDJEFllAYVAaIhw3TUZiO9RcsTsQV8NlvM5/L5XBmLJeMJ2WwRyOax+XyQH//VEv/Vgz7KxuTxkEdEqFMS1D4mYq9AjONKcSwZiiVGc8VUtpDKE97GCm4TxPfwwnskySOi+BFF2kGWdNBkL6mSl4yZDNjM4saZ1KbJ+4WRBwXRe7lT93Kjd49M3TkSvH8idPdw4EG+78Fx/71D3od5E3f2T9zeNT1Xv+8P39kX/n1n4O7e4J2dE7e2Tt/cOvm3r6b/9lXk1tbI378K3t4S/Ed5PsH/7zyfxO/7E7d3xe+eTNw5Er9fmLi5NfFnno+6Y63y+WrV0xzN45XaJx+PPVytev6p/OXHmo7PVQ+zVPcytXeWaR5k635frruXI3/xkaIjW/pqjeJ+huJxpriPJxrii0YF4tcccQ838W4g0T+QGB5MdPYluvsnHlWGHleEHxZPPihxPil0PT7peXza/bTU8azE1pFvf5JrfX5m4nn9xKuGUBcs9KJu8k1T+G3D5PumSG/jVH9TdKBh4gkk9LRmargxOtwwPdI4MdroeHTE/fCY8+EBz/2D3pE6H6Leg6xzj9Z6h2rdw9AAvD4wCvMP1nu6od53de73UOfbGkdfjb2nyt1Z4+iqsnVXuJ9XOl6UWztLfX11nv5a5yDE/+iM70l5sBcWGoQFeupDw7DwaIPvJdTXUe1/Xee3tPnNbT5ba2C8Lfhnnk9ovNXvaPH/6zyfoKcl6G0MeJo8fqjXV+v2QdweqMcN9XpqPc5an7vO56zz2muD/oZgEBYMw3A1BmKdKdbaF7sAJ3+6i7puH/2zA9Qv9uK2bCBs3ETaso2wYxN252f4PRtI67dRNu7EHfwMd2wd5vAqzL519I0HwC8OE3I/Ix7ZQNy/KX4VTWm0UrbvJO/eRtu8FxlYhQgtR3oyUa4ctO8ztH0NIpKO9KUho4uQ/hSUIQNlSkPrFqG1aRh1CkaZitZlYVQZWFkayrIQZZtFmRJo4wK0Po4Zm8UqAKw0BSuZxYkAnGgRnr8ArYljVDNoRRwjS4BiMYsvZsjEbI6YC4oT3IGEsD8h6UswBxL0wZn1sJlPYTM5dTMLW2SFx8UFRyW5ufJTp2RH8xTHClR5+crTuerjhcL8w6ITx8VHTqp3lar2FSv2nlbuLFZtK9VsL9fuLxnbXabbXiHbcVq6p1C+tVh5qEh+sEBz+IzkQL60ar+oYq+o+KC09LC8+qCi7Ci/fLfgzP5xE8RshFjNEIsVYtFD7OMQraZGp64xjkH0eohBCRnXQoxmiNkG0YxV64w11jGIwwCxa6BOHdQ1DnHroUYFxKyGmOQQiwrqUENdWqhHXedU1nnGar3aOosUalNArZJau7zWr2jwyGBeaUNA1uQTNwWlzSFVY1jRHJG1uCT1DlG9UwhzixtcAphH1OhV1bsV9X41zCauc0r/yPPxwE56agq95cUB2KlATWGgvDgOLYpXlMQb8uK/hhMbYTPZdTNZ9fEHJfFHlbFnsNi/yPMxvSwyP88zdBUYX540dxw3Pjume5Wre3FE152veX1c03lI05Mn6jsoGj7GHznMH9gneL9T3LNHNnhS+v6I7M0+rGcLPrATF9mBCW3CODdgLJ8QxncRrfsIjr14yw68cTNBtxWv3ogb+wLPW4lnLceJ1uGEOTjuMpx0DUa+DCtOx6hX8Ign+LRTAsJJIbWAO7SbizjA698mwueLKUVSXJGUfCZ0uCa8HxreXZs4AkkcgCb21HpPl/nyKoJnyoL5lYH9kODuWv/hmnhxeTy/MpFbHTpR5T9RlYhcToSuJjzXE84bCf81EXhawjgjY5dKOMVyeomCVSZgFop4Z5SqKpWyWiOvHpPVJCYvJCYuTUbbJyLnJkLno+H2aLQtGjw7M31+crJtYqKFQM8gMJcQ6YtIlFQcP5XASeG/+0r0dovw7ReS7i8l3dtlXZvkXTuVnVsmAhcSthsJy/WE6euE8Yr+2X7j093mJ3tNTw9qX+zVPdvpG6vz6ms9Rqjf0BjUN/mMjQF9Q1Df6DPAvGaYd7zBa6r3jsMsg5XW4SrLSKVpuMI+WmNFVJsQlcaRcjOqyomAOuAQF6rWjoQ40BAbqsaOqbFiqq24mrC+KaxrSoy1x3RtEf/5sO9s1Hsp4r0QcV2Mui+HHZeizisR26Wo7UrEemnCejlqvjhh/qfHS3NXBZPmS0aw2kCrGqdXj4M1erBaR6s0UCqN1CodpdJErzaDEBO12kyvsYAQM63aa4V57fVeW53XUmcR1NoEdWYh1M6vc/DqTeQqM6XaSKrUESsMpEq3CToGVmlpFWpauYZZqSWXq8hlSlqZilmhIJfopTVGMWRcBJkwtEzqW3QDxYbekvGBMsNw6fi7UnNfuba3SN9z2vjmjApfqiGUy3HFAS0srGmMaVrjqra4oi2hbZtQN0e1TZPy1klly/RY66S2Ze5CZULfHJmvJuv7Slt/lfltmel1iX2oJjHUlBhpivc3WZ8ctj3aF+9sjL9pir9rlv89VfF7mvK3NNXt9NHDCsRJlQAnFKIFPKpoZI8sgRhMoAcT5MFY3pNYybPY/zHPR/0hz4d3myy4RxM+Yog6mP98Vv1rV+JWd+JuT+LRe83NpWN/XyZ+yUp09M5k1gtfcoUdHOFrPu8eKHjE4tymsUA5hybjoyWCUTEPJ2Vy5Ay+QtgjEPYJBUOikWz56FIpYrEYkSJCzojoYgVVriCNySkqefyb9fFrmwM3Pg98vcl79Svv9c+l7Z/Izq8Sn10pav1Yce4z5cU1grYcQfNaQuViXNlCXPESQvlSzJkFmKLFozsWjOyIje5bMLovjtiRhtiXhsnPwJ1eRijJ5jd8LmpaL23ZoGjd6Lm0I3BpR/zyLoJZSjWxSWYBw8RgmSg8E0E4jpGMI+XjIz7j26DxTdzYrXh7TNl1QNl7yoSpNOOqzPiqcVylBV9tIVYZEOXjqAo9utyIqRhDlupGStWjxdrhM0p4oXqgUNW5W/Nie0L3Nqjr8eneSfVokR6n1CH4eiJHT2UaQJqBQzEI8fwETpggcGcw4gRaGqcQATJ1lsiakXV9Lu7+RPHyC/XzjUSDbPzxNtPDTdYHWyyPduifbjE+3qh9tkn3dIP5/he2e1+OP/zccvdT+++fj9/7WP/oU8ODtZbba+03Px7/fbXl76tsv60Zv/mR4e5Kw595PuP/Is/H8G/O8/He2+O7u8N1f7f73nbH/a32B7t8v2/23Nnku/ml59YG592vnLfX+3773PNnno/z7584/yvl+aD+++X5oCzTSEfs//nt08imaXTzxFwhm3womB/T4MXWe9D1QVRDENMYRjeFkY1+UXNI3BIQNIdFrVFpa1Tc5uY3eAWNHm6jj98Ul7UlJO1uXJ0bU+vC1zqx0ClJ+5S0zcmFuTgwBwFix0HsxBobocZCq7FQq620Git9vmwMiBWE2EFoAt2SQDbZSDVWYrWVUm0hVU9jWyewLX58oxcPC+KawrjmIL8lLGidELZ7OY1+bnNCdNZDqHcRa6dEZ93sBicJ6iBDbHPbpEPsDIhjbpvYVjulxvZnno/HBnXQq530Gsd8VTnpEMefZf9QCXx7gnw2QWtPgK0JsDnBmKvWBKs9wTmb4J+bxrdPENocDKiTUesC69zMej+n2cdu9LAaIoSWILE5QGxyUiAOKsRHavCQ6t3kOhcFaqfVTPDbw7y2ILdlWnB2bgfs81NXz89Oq3bRoS56zdwuuRkQD73WRYd46XVeBtRDh/oYtT5GvZdRO8VomWI0xRjNMUbrJNg0DTZHGXPVGAUbw4yGMKMpDDaEGLAQozHIgAXmq97PqJ8mt0+Q26ZpbZO01mlw7o0tMVbbJKt1mnt2gtP+4dhr5qZz06GeDxP5GbAgozEMNkXBZjejzgPWuxi1TjrUOb+HUDej1sOo9zFgXmaDj9kYYDX7wYbg3IuZLWFmc4jdEuG0uum1Hnqdh1rnpcJ89Ho/tcFPbwhQmoL0xjCtOURpjpBbo7SWuU97bnYnDeqgQdzUuUOeH1jX1pjW1hjWVevWVmvWVqnWVsrXVEhXl4lXlQpXFgs+Os1bUcTNLuBk5bGX5rLTT7DTjrNTj7MXHmfPnmDP5HJiebypAv5koXDitDh6RhYtUUZLtRNlhsly01S5dbrcHqtwxSs8iQrfTGVgtioEVIeBmsgCyMSC2smU+qkU2PTCxvjCppmFzZ4F5baZcsdsuQsoNyfKdfEyY7xcEytVxkok8dPyWLE4XiT7qEySUypeUaxYWSFYXsTPKuQtyxdmn9GtqtKurFSvrOSlnOQBpwQz+cJEATf9JHdJLndxLjc1l5txKm68HBu/FP9HeT661VXa1VWq1ZWKVRWylWWSlaWinGLhijP87CLe8gJuVj5n6UlOei4n7QRn8QnOohPcBbnc2ZO8RL4gViCMFYqnT0unihVTJeqp0rGpMuN0uTlWbo2XOxLlrplyz2yFD6gILKgMLagKp1RHUyATKdDJhXVTC+unFzXEFzXOLGryZpZ5ssrcy8ud2eX2FfP9tOacSmNOpT5nvoFWvWK+NVeeXSZbXjrfY5x1RrSsSJhZKFhawM/IGz2SQBxOQR5OG2vZaWjdpW7eHjm/f/L8AVPbbmv7HufZvazq9RzoBkblp9Syj8kla+DLA8idWcj9mZhTWbiCFYTTK/m1G0X1m6QNWxSN2zzn9gXO7Y+fP4AMzCAmZlGHl4ozCkUZBe7MUteyMkUtXFI7KoCi3UtKXUtKBRn5wvR8z9JSz3yTaolg8Sl+6kneopPeP28JmSv+0nze0jx99oc24OUV8w3AWWXyrFLZsmLz4nLr4nLHkjLnklJ7WpkxtVyfWq5NLVOnlipTS+zz3arl1uyK+Y7i7Mq5iURL8gVpecIleeIlBZLMM5KlRfLFxbLFpyVpRYzsI7Scg+TEAWJsDxM4xpg9Sp05xMw6wV6WCy4/Rl25Lwp7E4S91df1a+oGzf/+PB/UGR/qdAT1L/J80KUmZg2JXk3jQHCUaiapimevf+eB9eArxbhyJSK2FBFPRUznoCfXIyfXYqY24aZ3YMp0Mdgb0trt5NW7MRs/xa3fgN66hvDJZvTBFejdK1H5s6i8Rej/uDwfzrKT7AXHuQtzeZl53MxTnJQTc+uFPpE5mgBQxzKQx9OQJxYic2cQp0KIfA+iwIYsNKKKNJjTMmyxgFDCJpXQqaUksAzHLkfxK0bEFUPyyn515Xt9VY+p6o29uttT3RWofhWtfhWr7kQfzcIcz8GdXEXIX0cu+pR6Zj2jdAOr/CtO5WZ+9TYRZIe0dpe8breqfq8Wtt/QeMDUeNDadMjZfNjTciTQcjTSemyy9Vi89RjCk4CvDMLXheDrQ/DNYfjOyMj+6OjRCcTJKVThNKYkjquYIdYsINcupMFSwaY0dms6r32p8Nwy8YUs2cVs5eUVmis5uq8/Ml5bab6+ynZjteub1d6/rAl+uyby7dqp79bGv1uLdC1AOlORtnSUJQttysHoV+OUn+BlnxPEXxAFX5K4m8jsLRRwG5W+g07dzSDtZRL2s3GHuNgjfPRxEeqkFJmvQJ1WoUu0c8uJKzfgK8YJlSZilZlcZaFUW6nVNlqNnT5X/3SC++MMGDOc/Z8tW7N/5vkkPgzcFmjoQ56PLKNQml4oWVIoSSsULy4QpRaIFuULU/IFC/L4s3m8mVOc+Cnm9EnG5Alq9Bg5dJjo34/37MY5tuEsG7HGz7HadVjFSqxkOU6wFM9JIzAXkhizFFqMSo3SKEEa2UsjO+gkC4NkZJK0LJKSS5LySSIRiSchseREhpJI1RBJY0SCgYg1EdAWAtJOQDgJIx4C3I8fDuKHIvihSfxgDD+Y+DPPJ244F9efmzuK2WSeT1JSUlJSUlLSfyfy9CJZeuGHuIMzzvQ/8g1cmR/CDZYVO7LmQwMc6cX2JSW2JR/uyU0rHU8r1aeVjqWVatI+3JO7ZP6eXPmy04qsM6rlxerlJdrs+Xty9SvKxleUm7PLLNlltuWl9qwSWWaRLKNAurRAllkIPKwEnkCBZzCgsxHobgbeNQNDTQC65Y/dGmkE+psBZBOAbQXw7QCtHeCcAyTtgKwNYDQD/D8uwgHhWQBsBcBmgNEKKNoA0lmA1Q7oLwC2G4D5OmC8CoxfA8bmnjkHqNo+DC4Czm8AdRugbQN0ZwHDZcBwaX4wdw0cuQLEzwEz7UDoKuC/BkxdBCYuAdPnAc8NAGgDEmeBBW3AynpgTT2QUwdk1wNZ9UBmPbCoGVjSAKQ3ABkwILUJWNgy/0xKK7CuHkhrBLbUAzvqgY0wYE8t8CkMWA8DDkCBIxDgzhHg9i7g7kng9/3zR3G/EHhQ8q9WpaASyK0GoKeB4nKgogRoyANaj/2blvO3Tf88vrn1f/3ptc3A+QPAN+uBK7v+t1v4eSHwSxz4bi3wwwrgpwzgVwvwqwf4NQz8ogO+A4FvSMDPcuBHwf9lN/7aBdzqBu72AI/eA939QP8A8G4A6OwDOnqB4QEAMQigB4G5/0TogwB5EJD0Aep3gOI9IOwHuAMAcwBwPweM3UCgA3B0ApYuQPcWiDwBYG+A6k6grRe4igYuDP+jL2QfAan3gaV3gdkHwIY7QM5dYN0dYOtdYO99oOQZcPQhkPck+feelJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSU9B/ifwCptlJp";var Rv=Uint8Array.from(atob(Cp),i=>i.charCodeAt(0)),vr=new Int8Array(await new Response(new Blob([Rv]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),Ta=()=>({width:0,beauty:0,age:0,cut:"none",hairLength:50,bangs:35,volume:55,line:0,dye:"#392b29",target:85}),Wn=(i,e,t)=>dt.smoothstep(i,e,t),Xn=i=>Math.exp(-i*i),Rp=[],Pp=[],Nu=[],Bl=0;for(let i=0;i<vr.length/3;i++){let[e,t,n]=vr.subarray(3*i,3*i+3);n>vr[3*Bl+2]&&(Bl=i),!(e<0||n<10)&&(e>36&&Math.abs(t+73)<6&&Rp.push(i),e>45&&Math.abs(t+19)<6&&Pp.push(i),e>10&&t>-83&&t<38&&n>45&&Nu.push(i))}function Ip(i,e,t){let n=i.geo.attributes.position.array;function r(u,f){let p=i.rev[u]*3,m=i.rev[f]*3;return Math.hypot(n[p]-n[m],n[p+1]-n[m+1],n[p+2]-n[m+2])}let s=u=>Math.max(...u.map(f=>r(f,e[f]))),a=100*s(Rp)/Math.max(.001,s(Pp)),o=Nu.reduce((u,f)=>u+Math.abs(r(f,Bl)-r(e[f],Bl)),0)/Nu.length,l=Math.max(0,100-o*5e3),c=Math.max(0,100-2*Math.abs(a-t));return{value:(.55*l+.45*c).toFixed(1),balance:Math.round(l),ratio:Math.round(a),match:Math.round(c)}}function Lp(i,e){let t=JSON.stringify(e);if(i.lookKey===t||(i.lookKey=t,i.delta=null,i.tint=null,!e||!e.width&&!e.age&&!e.beauty&&e.cut==="none"))return;let n=i.delta=new Float32Array(vr.length),r=i.tint=new Float32Array(i.count*4),s=e.age/100,a=Math.max(0,s),o=e.beauty/100;for(let l=0;l<i.count;l++){let c=3*i.map[l],u=vr[c],f=Math.abs(u),p=vr[c+1]+290,m=vr[c+2]+40;if(!u&&p===290&&m===40)continue;let g=Wn(f,12,49)*Wn(m,36,78)*Wn(p,178,207),y=g*Xn((p-249)/40),d=g*Xn((p-215)/33),h=e.width/100,_=Xn((f-38)/20)*Xn((p-267)/20)*Wn(m,70,100),b=Xn((f-20+(p-245)*.36)/4)*Xn((p-244)/18)*Wn(m,96,113),v=Xn((p-342)/13)*Xn(u/42)*Wn(m,85,110),A=Xn((p-286)/5)*Xn((f-32)/16)*Wn(m,80,106),S=a*(b*.85+A*.55+v*(.5+.5*Math.cos(.56*p+.002*u*u))*.65);if(n[c]=Math.sign(u)*(.01*h*(y+.4*d)-.007*o*d+.003*s*d),n[c+1]=(.004*o-.007*s)*y+.002*o*_,n[c+2]=.005*h*y+(.003*o-.004*s)*_-.002*S,r[4*l+3]=S*.33,e.cut==="none")continue;let x=e.cut==="part",M=e.cut==="fringe",R=e.cut==="crop",w=Wn(m,28,110),P=Wn(p,312,400),N=249+63*Wn(m,-36,14)+w*(60-e.line-(M?14:0)+4*Math.cos(.1*u)+(x?.12*u:0)),I=Wn(p,N-5,N+5);if(!I)continue;let O=Math.sin(.29*u+.085*(p+m)+(x?.13*p:0)),C=x?Xn((u+26+.24*(p-370))/7)*P:0,B=(.001+e.volume*36e-6*(R?.35:1)*(.35+.65*P))*(1-.5*C+.09*O),U=I*B;n[c]+=U*(u/88+(x?.65*P:0)),n[c+1]+=U*((p-308)/100-(M?1.15*w:0)),n[c+2]+=U*((m-26)/99-(e.cut==="back"?.72*P:0)),r[4*l]=I,r[4*l+1]=1+.22*O-.32*C+.13*Math.sin(.47*u-.12*m)}}function Dp(i,e,t){if(!i.tint)return null;let n=i.tint,r=new He(e.dye),s=new Float32Array(i.stride);for(let a=0;a<i.count;a++){let o=4*a,l=n[o],c=(1-l)*(1-n[o+3]),u=l*n[o+1];s[3*a]=t.r*c+r.r*u,s[3*a+1]=t.g*c+r.g*u,s[3*a+2]=t.b*c+r.b*u}return new Et(s,3)}var Ou={expressions:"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",skin:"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",mirror:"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",joints:[[[1857,.0276762954890728],[1858,.013156934641301632],[1859,.0405847504734993],[1860,.025514669716358185],[1861,.00465953117236495],[3371,.003118241438642144],[4151,.013315267860889435],[4152,.04956856369972229],[4156,.03621049225330353],[5507,.0389256626367569],[5508,.08006499707698822],[5618,.0035755904391407967],[5619,.03671111911535263],[7985,.0276762954890728],[7986,.013156934641301632],[7987,.0405847504734993],[7988,.025514669716358185],[7989,.00465953117236495],[9499,.003118241438642144],[10279,.013315267860889435],[10280,.04956856369972229],[10284,.03621049225330353],[11635,.0389256626367569],[11636,.08006499707698822],[11746,.0035755904391407967],[11747,.03671111911535263],[12358,.09389910846948624],[12417,.017192324623465538],[12418,.05141729488968849],[12423,.03752554580569267],[12449,.05380149558186531]],[[731,.007344434503465891],[732,.017546046525239944],[733,.016032053157687187],[734,.018273696303367615],[735,.006701301783323288],[736,.0068340785801410675],[737,.005878398660570383],[1843,.005339819006621838],[1847,.003810408292338252],[1912,.007697137072682381],[1915,.007175997365266085],[2297,.016163667663931847],[2298,.01792682521045208],[2299,.018347766250371933],[2300,.01746850088238716],[2506,.008087098598480225],[2510,.009095072746276855],[2511,.007751254830509424],[2512,.010348305106163025],[2513,.006829244550317526],[2514,.008954962715506554],[2515,.015175426378846169],[2516,.018736323341727257],[2517,.005871423985809088],[2519,.005794808734208345],[2615,.019157791510224342],[2616,.01517540030181408],[2668,.005075579043477774],[2670,.009970031678676605],[2671,.011541244573891163],[2681,.003586868289858103],[2682,.0050336518324911594],[2683,.00639229454100132],[3060,.005967487581074238],[3061,.007953844964504242],[3062,.007477170322090387],[3065,.006565561518073082],[3415,.0038516600616276264],[3417,.005931174848228693],[3418,.0055165779776871204],[3419,.007383603602647781],[3450,.005182549357414246],[3451,.0061472211964428425],[3552,.0036849568132311106],[3553,.007203001994639635],[3554,.01271014753729105],[3559,.01097344234585762],[4122,.011664888821542263],[4125,.006291541270911694],[4166,.011155850253999233],[4167,.01266203448176384],[4172,.004102177917957306],[4173,.006934397388249636],[6859,.007344434503465891],[6860,.017546046525239944],[6861,.016032053157687187],[6862,.018273696303367615],[6863,.006701301783323288],[6864,.0068340785801410675],[6865,.005878398660570383],[7971,.005339819006621838],[7975,.003810408292338252],[8040,.007697137072682381],[8043,.007175997365266085],[8425,.016163667663931847],[8426,.01792682521045208],[8427,.018347766250371933],[8428,.01746850088238716],[8634,.008087098598480225],[8638,.009095072746276855],[8639,.007751254830509424],[8640,.010348305106163025],[8641,.006829244550317526],[8642,.008954962715506554],[8643,.015175426378846169],[8644,.018736323341727257],[8645,.005871423985809088],[8647,.005794808734208345],[8743,.019157791510224342],[8744,.01517540030181408],[8796,.005075579043477774],[8798,.009970031678676605],[8799,.011541244573891163],[8809,.003586868289858103],[8810,.0050336518324911594],[8811,.00639229454100132],[9188,.005967487581074238],[9189,.007953844964504242],[9190,.007477170322090387],[9193,.006565561518073082],[9543,.0038516600616276264],[9545,.005931174848228693],[9546,.0055165779776871204],[9547,.007383603602647781],[9578,.005182549357414246],[9579,.0061472211964428425],[9680,.0036849568132311106],[9681,.007203001994639635],[9682,.01271014753729105],[9687,.01097344234585762],[10250,.011664888821542263],[10253,.006291541270911694],[10294,.011155850253999233],[10295,.01266203448176384],[10300,.004102177917957306],[10301,.006934397388249636],[12424,.01104763988405466]],[[17053,.5],[17080,.5]],[[17439,.5],[17466,.5]]]};var Pn=17821,Pv=W,Iv=rt,Np=["\u9888\u90E8","\u5934\u90E8","\u5DE6\u773C","\u53F3\u773C","\u4E0B\u988C"],Fu=[-1,0,1,1,1],Lv=["Neck","Head","Eye_L","Eye_R","Jaw"],kl=()=>[...Array(15).fill(0),100,0,0,0,0],ps=()=>({offset:new Float32Array(Pn*3),weights:new Map,pose:kl(),keys:[],curve:"linear",bound:!1,physics:"off",frequency:4,damping:20,kick:12,gravity:9.8,bounce:45,height:65,impulses:[]});async function Dv(i){let e=Uint8Array.from(atob(Ou[i]),r=>r.charCodeAt(0)),t=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer();if(i==="expressions")return new Int8Array(t);if(i==="skin")return new Uint8Array(t);let n=0;return Uint16Array.from(new Int16Array(t),r=>n+=r)}var[Ea,Ca,Nv]=await Promise.all(["skin","mirror","expressions"].map(Dv));function Sr(i,e,t){let n=i.keys;if(!n.length)return i.pose.slice();let r=n.findIndex(l=>l.frame>=e);if(r<0)return n.at(-1).pose.slice();let s=n[r];if(!r||s.frame===e)return s.pose.slice();let a=n[r-1],o=(t[e]-t[a.frame])/(t[s.frame]-t[a.frame]);return i.curve==="step"&&(o=0),i.curve==="smooth"&&(o=o*o*(3-2*o)),a.pose.map((l,c)=>l+(s.pose[c]-l)*o)}function Ov(i,e,t){let n=i.damping/100,r=2*Math.PI*i.frequency,s=r*Math.sqrt(1-n*n),a=0;for(let o of i.impulses){let l=e-t[o.frame];l>=0&&(a+=o.kick*.001*r/s*Math.exp(-n*r*l)*Math.sin(s*l))}return dt.clamp(a,-.025,.025)}function Fv(i,e){let t=i.height*.001,n=Math.sqrt(2*t/i.gravity);if(e<n)return t-.5*i.gravity*e*e;e-=n;let r=i.gravity*n*i.bounce*.01;for(;r>.002;){if(n=2*r/i.gravity,e<n)return Math.max(0,r*e-.5*i.gravity*e*e);e-=n,r*=i.bounce*.01}return 0}function Uv(i,e){let t=Ou.joints.map(a=>{let o=new Pv;for(let[l,c]of a){let u=e[l]*3;o.x+=c*i[u],o.y+=c*i[u+1],o.z+=c*i[u+2]}return o}),n=t[2].clone().sub(t[3]).normalize(),r=t[2].clone().lerp(t[3],.5).sub(t[1]);r.applyAxisAngle(n,-.71).normalize();let s=n.cross(r).normalize();return t.push(t[1].clone().addScaledVector(r,.045).addScaledVector(s,.017)),t}function Uu(i,e){let[t,n,r]=i.slice(e*3,e*3+3).map(dt.degToRad);return new Bt().setFromEuler(new Sn(t,n,r,"YXZ"))}var hs=class{constructor(e,t,n,r,s){if(this.geo=t,this.pts=r,this.photo=s,this.frames=s?t.attributes.position.array.slice():n,this.count=t.attributes.position.count,this.map=Uint16Array.from({length:Pn},(a,o)=>o),this.rev=new Uint16Array(Pn),this.map.length!==this.count)throw Error("\u6A21\u578B\u62D3\u6251\u4E0E\u7ED1\u5B9A\u4E0D\u4E00\u81F4");this.map.forEach((a,o)=>this.rev[a]=o),this.stride=this.count*3,this.floor=1/0;for(let a=1;a<this.stride;a+=3)this.floor=Math.min(this.floor,this.frames[a]);this.scratch=new Float32Array(this.stride),this.rest=new Float32Array(this.stride),this.baseWeights=new Float32Array(Pn*5);for(let a=0;a<Pn;a++){let o=Ea[a]/255,l=Ea[Pn+a]/255,c=Ea[Pn*2+a]/255,u=Math.max(0,1-o-l-c),f=Math.min(u,Ea[3*Pn+a]/255);this.baseWeights.set([o,u-f,l,c,f],a*5)}}adjacent(){if(this.neighbors)return this.neighbors;let e=Array.from({length:Pn},()=>new Set),t=this.geo.index.array;for(let n=0;n<t.length;n+=3)for(let r=0;r<3;r++){let s=this.map[t[n+r]],a=this.map[t[n+(r+1)%3]];e[s].add(a),e[a].add(s)}return this.neighbors=e}weight(e,t,n){let r=e.weights.get(t);return r?r[n]:this.baseWeights[t*5+n]}brush(e,t,n,r,s,a,o,l){let c=this.geo.attributes.position.array,u=this.geo.attributes.normal.array,f=n==="smooth"?this.adjacent():null,p=new Map;for(let m=0;m<Pn;m++){let g=this.rev[m]*3,y=((c[g]-t.x)**2+(c[g+1]-t.y)**2+(c[g+2]-t.z)**2)/(r*r);if(y>=1)continue;let d=(1-y)**2*s,h=(_,b)=>{if(p.get(_)?.fall>=d)return;let v=this.rev[_]*3,A=[0,0,0];for(let S=0;S<3;S++)if(n==="grab")A[S]=l[S]*d*(S===0?b:1);else if(f){let x=0;for(let M of f[_])x+=c[3*this.rev[M]+S]-c[v+S];A[S]=x*d/(f[_].size||1)}else A[S]=u[v+S]*d*(n==="dent"?-.002:.002);p.set(_,{fall:d,delta:A})};h(m,1),a&&h(Ca[m],-1)}for(let[m,{delta:g,fall:y}]of p)if(n==="weight"){let d=Array.from({length:5},(_,b)=>this.weight(e,m,b)*(1-y));d[o]+=y;let h=d.reduce((_,b)=>_+b,0);e.weights.set(m,d.map(_=>_/h))}else for(let d=0;d<3;d++)e.offset[m*3+d]=dt.clamp(e.offset[m*3+d]+g[d],-.05,.05);return p.size}evaluate(e,t,n=this.scratch){let r=Sr(e,t,this.pts),s=r[15]/100,a=this.photo?0:t*this.stride,o=this.frames,l=this.rest;Lp(this,e.look);for(let y=0;y<this.count;y++){let d=3*this.map[y],h=y*3;for(let _=0;_<3;_++){let b=h+_,v=o[a+b];l[b]=(s===1?v:o[b]+s*(v-o[b]))+e.offset[d+_]+(this.delta?.[d+_]||0)}}for(let y=0;y<4;y++){let d=r[16+y]/5e5;if(d)for(let h=0;h<this.count;h++){let _=3*(y*Pn+this.map[h]);for(let b=0;b<3;b++)l[h*3+b]+=d*Nv[_+b]}}let c=Uv(l,this.rev),u=c.map((y,d)=>{let h=new Iv().makeRotationFromQuaternion(Uu(r,d));return h.setPosition(y.clone().sub(y.clone().applyMatrix4(h))),h});for(let y=1;y<5;y++)u[y].premultiply(u[Fu[y]]);this.pivots=c,this.centers=c.map((y,d)=>y.clone().applyMatrix4(u[d]));let f=e.bound&&r.slice(0,15).some(y=>y!==0),p=this.pts[t],m=e.physics==="spring"?Ov(e,p,this.pts):0,g=1/0;f||n.set(l);for(let y=0;y<this.count;y++){let d=y*3,h=this.map[y];if(f){let _=l[d],b=l[d+1],v=l[d+2],A=0,S=0,x=0;for(let M=0;M<5;M++){let R=this.weight(e,h,M);if(!R)continue;let w=u[M].elements;A+=R*(w[0]*_+w[4]*b+w[8]*v+w[12]),S+=R*(w[1]*_+w[5]*b+w[9]*v+w[13]),x+=R*(w[2]*_+w[6]*b+w[10]*v+w[14])}n[d]=A,n[d+1]=S,n[d+2]=x}m&&(n[d+2]+=m*Ea[4*Pn+h]/255),g=Math.min(g,n[d+1])}if(e.physics==="drop"){let y=this.floor-g+Fv(e,p);for(let d=1;d<this.stride;d+=3)n[d]+=y;this.centers.forEach(d=>d.y+=y)}return n}skinned(e,t,n){this.evaluate(e,t);let r=this.pivots.map((u,f)=>{let p=new Jr;return p.name=Lv[f],p.position.copy(u),f&&p.position.sub(this.pivots[Fu[f]]),p});for(let u=1;u<5;u++)r[Fu[u]].add(r[u]);let s=this.geo.clone();s.attributes.position.array.set(this.rest),s.computeVertexNormals(),s.computeBoundingSphere(),s.deleteAttribute("color");let a=[],o=[];for(let u of this.map){let f=[0,1,2,3,4].sort((m,g)=>this.weight(e,u,g)-this.weight(e,u,m)).slice(0,4),p=f.reduce((m,g)=>m+this.weight(e,u,g),0);for(let m of f)a.push(m),o.push(this.weight(e,u,m)/p)}s.setAttribute("skinIndex",new sr(a,4)),s.setAttribute("skinWeight",new je(o,4));let l=new Bs(s,n.clone());l.name="GNM",l.add(r[0]),l.updateMatrixWorld(!0),l.bind(new zs(r));let c=Sr(e,t,this.pts);if(r.forEach((u,f)=>u.quaternion.copy(Uu(c,f))),l.updateMatrixWorld(!0),e.keys.length){let u=[...this.pts,this.end],f=u.map((m,g)=>Sr(e,Math.min(g,this.pts.length-1),this.pts)),p=r.map((m,g)=>new ei(m.name+".quaternion",u,f.flatMap(y=>Uu(y,g).toArray()),e.curve==="step"?mi:Oi));l.animations=[new fr("Pose",this.end,p)]}return l}};var Ra=W,{PI:Ti,sin:Ft,cos:Nt,abs:Bv,pow:Pa}=Math;function Ia([,i,e,t]){let n=e.clone().lerp(t,.5),r=e.clone().sub(t).normalize(),s=r.clone().cross(n.clone().sub(i)).normalize().applyAxisAngle(r,-.78);return new rt().makeBasis(r,s.clone().cross(r),s).setPosition(n)}var Mr=["bob","wave","long","pony"];function kv(i,e){let t=[],n=[],r=[],s=[],a=new He(i.dye),{cut:o}=i,l=e?0:i.volume*.01,c=o==="crop",u=o==="fringe",f=o==="bob",p=o==="pony",m=o==="wave",g=Mr.includes(o),y=772,d=()=>(y=Math.imul(y,1664525)+1013904223>>>0)/4294967296;function h(M,R,w,P,N=19){let I=new Qn(M.map(V=>new Ra(...V))),O=n.length/3,C=8,B,U=Array.from({length:C},()=>.76+.43*d());for(let V=0;V<=N;V++){let D=V/N,q=I.getPoint(D),Y=I.getTangent(D);if(!B){let X=new Ra(q.x,q.y-10,q.z+78).normalize();B=Y.clone().cross(X),B.lengthSq()<.01&&B.set(1,0,0)}B.addScaledVector(Y,-B.dot(Y)).normalize();let H=B.clone().cross(Y),re=Pa(Math.max(0,Ft(Ti*Pa(D,1.36))),.32)*(.99-.19*D)+.008;for(let X=0;X<C;X++){let ae=X*2*Ti/C,pe=q.clone().addScaledVector(B,re*R*Nt(ae)).addScaledVector(H,re*w*Ft(ae));t.push(Nt(ae)*.5+.5,D),n.push(pe.x*.001,pe.y*.001,pe.z*.001);let ge=P*U[X]*(.55+.62*Ft(Ti*D)+.38*Pa(Math.max(0,Nt(11*D+1)),6));if(r.push(a.r*ge,a.g*ge,a.b*ge),V){let ve=O+V*C+X,Le=O+V*C+(X+1)%C;s.push(ve-C,Le-C,ve,Le-C,Le,ve)}}}}let _=e?113:116+l*(c?5:21),b=o==="part"?-.33:.015,v=c?85:89+l*4;function A(M){let R=Math.max(0,Nt(M));return 6+Pa(R,1.6)*(58-i.line+1.4*Ft(17*M)+.65*Nt(37*M))-(Nt(M)<0?77*-Nt(M):0)}let S=(M,R=0)=>[M.x*(v+R),5+M.y*(_-5+R),-78+M.z*(108+R)];for(let M=0;M<=24;M++)for(let R=0;R<=112;R++){let w=2*Ti*R/112,P=M/24,N=Math.acos((A(w)-5)/(_-5))*P,I=S(new Ra(Ft(w)*Ft(N),Nt(N),Nt(w)*Ft(N)),P>.93?-2:0);n.push(...I.map(C=>C*.001)),r.push(a.r*.6,a.g*.6,a.b*.6),t.push(R/112,P);let O=n.length/3-1;R&&M&&s.push(O-114,O-113,O,O-114,O,O-1)}for(let M of[-1,1]){for(let R=0;R<69;R++){let w=(R+d()*.6)/69,P=M*Ti*w,N=Math.max(0,Nt(P)),I=Math.acos((A(P)-5)/(_-5)),O=.91-1.92*w,C=new Ra(b,Nt(O),Ft(O)).normalize(),B=[];for(let U=0;U<=8;U++){let V=U/8,D=P+M*.12*Ft(V*Ti),q=I-V**5*(.035+.054*d()),Y=new Ra(Ft(D)*Ft(q),Nt(q),Nt(D)*Ft(q)),H=C.clone().lerp(Y,V).normalize();if(o==="back"||c||p){let X=q*V;H.set(Ft(D)*Ft(X),Nt(X),Nt(D)*Ft(X))}let re=Ft(V*Ti)*(c?1.7:5+l*7)-1-6*V**9;B.push(S(H,re))}h(B,c?5:8,c?1.4:2.6,.75+.54*d(),16)}if(!e&&!c&&!p&&o!=="back")for(let R=0;R<24;R++){let w=(R+d())/24,P=b*80,N;if(u){let I=M*(w*73);N=[[I*.36,_-5,-60],[I*.6,_-14,-10],[I*.81,81,22-34*w*w],[I,44,36-41*w*w],[I+M*9,21-i.line+d()*17,30-34*w*w]]}else{let I=(g?64:55)+w*23-i.line;N=[[P,_-5,-49-w*28],[P+M*10,_-17,-14-w*18],[P+M*25,I+13,24-w*22],[M*(57+w*22),I-15,16-w*36],[M*(82+w*10),26-45*w,-6-w*39],[M*(87+w*7),g?-43-62*w:3,-21-w*55]]}h(N,R%5===0?2:7,2.7,.78+d()*.64,19)}if(g&&!e){for(let R=0;R<31;R++){let w=(R+d())/31,P=M*65*w,N=66-27*w*w-i.line,I=21-22*w*w;h([[P*.62,N+18,I-2],[P,N+3,I],[P+M*6,N-1-d()*6,I+1],[P+M*(12+d()*6),N-6-d()*10*w,I-6]],.35+d()*.74,.55,.86+d(),8)}for(let R=0;R<8;R++){let w=M*(62+d()*12),P=65+d()*(f?50:110);h([[M*48,75,4],[w,39,10],[w+M*3,-10,14],[w-M*4,-P*.67,27],[w+M*9,-P,48]],.43+d()*.71,.55,.95+d(),16)}}if(g&&i.bangs>0&&!e)for(let R=0;R<22;R++){let w=(R+d())/22,P=M*68*w,N=52-i.bangs*.31+d()*9-i.line*.5,I=[[b*80,_-6,-39],[P*.53,_-20,-2],[P*.85,84,21-26*w*w],[P,56,34-34*w*w],[P+M*10,N-9*w,30-33*w*w]];h(I,1+i.bangs*.044,1.6,.78+d()*.54,15)}if(g&&!p){let R=n.length/3,w=50;for(let P=0;P<=24;P++)for(let N=0;N<=w;N++){let I=P/24,O=N/w,C=.99+O*(Ti-.99),B=(f?126:m?258:300)+(i.hairLength-50)*(f?.55:1.3),U=39-I*(B+39+11*Nt(C*21)),V=Math.max(0,-U-100)*.21,D=M*(82+V+3*Nt(46*C)+Ft(I*10+O*5)*(m?6:1.5))*Ft(C),q=-77+Nt(C)*100+I*(Nt(C)>.08?40:-23);n.push(D*.001,U*.001,q*.001),t.push(4*O,I);let Y=.61+.12*Nt(C*48);r.push(a.r*Y,a.g*Y,a.b*Y);let H=R+P*(w+1)+N;P&&N&&s.push(H-w-2,H-1,H,H-w-2,H,H-w-1)}for(let P=0;P<39;P++){let N=P/38,I=N*1.66,O=Nt(I),C=(f?138:m?273:306)+(i.hairLength-50)*(f?.59:1.35)+d()*30,B=M*(83+d()*19+l*8),U=22-206*N,V=m?6+d()*9:2,D=[[M*68,66,U*.65-20],[B*.91,12,U*.84-10],[B,-65,U],[B+M*V,-C*.5,U+9],[B-M*V,-C*.71,U+23],[B+M*V*.66,-C*.88,U+O*48],[B*(.87+d()*.15),-C+d()*8,U+O*61]];f&&(D.splice(3,3,[B,-C*.73,U+4]),D.at(-1)[0]*=.88),N>.61&&D.forEach((q,Y)=>{Y>1&&(q[0]*=(1-N)/.39,q[2]=-162-(N-.61)*79)}),P<11&&D.forEach((q,Y)=>{Y>2&&(q[2]+=(f?30:87)*Math.sin(1.93*(Y-2)/(D.length-3))+V*Math.cos(Y*2+P*.25),q[0]-=M*(1-P/11)*(f?13:29)*Ft((Y-2)*.53))}),m&&!f&&D.forEach((q,Y)=>{Y>2&&(q[0]+=M*8*Ft(P*.61+Y*1.51),q[2]+=5*Nt(P*.51+Y))}),h(D,7+d()*5,3+d()*3,.59+d()*.75,24)}for(let P=0;P<20;P++){let N=P/20,I=24-N*32,O=(f?127:m?269:288)+(i.hairLength-50)*(f?.56:1.3)-d()*44;h([[M*62,74,-16],[M*(66+N*16),34,I-10],[M*(68+N*28),-44,I],[M*(65+N*43),-O*.56,I+42],[M*(57+N*35),-O*.79,I+88],[M*(52+N*52),-O,I+99]],1+d()*2.8,1.3,.92+d()*.58,18)}for(let P=0;P<8;P++){let N=66+d()*15;h([[b*80,_-7,-38],[M*52,91,15],[M*N,43,15],[M*(N+12),-17,9],[M*(N+5),-80-d()*50,20]],2+d()*3,2,.95+d()*.55)}}}if(p)for(let M=0;M<47;M++){let R=2*Ti*M/47,w=12+d()*25,P=Nt(R)*w,N=Ft(R)*w;h([[0,63,-140],[P*.58,83+N*.42,-180],[P,65,-223+N],[P*1.24,0,-233+N],[P*1.12,-86,-214+N],[P*.65,-172-d()*61-(i.hairLength-50)*2,-197+N]],10,7,.72+d()*.55,24)}let x=new gt;return x.setIndex(s),x.setAttribute("uv",new je(t,2)),x.setAttribute("position",new je(n,3)),x.setAttribute("color",new je(r,3)),x.computeVertexNormals(),x}function zv(){let i=document.createElement("canvas");i.width=128,i.height=256;let e=i.getContext("2d"),t=e.createImageData(i.width,i.height);for(let n=0;n<256;n++)for(let r=0;r<128;r++){let s=r+2*Ft(.03*n+.07*r),a=217+33*Nt(s*1.97)+21*Ft(s*4.71)+11*Nt(s*.39)-28*Pa(Bv(2*n/255-1),4);t.data.set([a,a,a,255],4*(n*128+r))}return e.putImageData(t,0,0),new zn(i)}function zl(){let i=new Tt(new gt,new ur({map:zv(),vertexColors:!0,side:xt,roughness:.74,specularIntensity:.32}));i.name="Hair",i.visible=!1;let e;function t(n,r,s=!1){if(i.visible=!!n&&n.cut!=="none",!i.visible)return;let a={hairLength:50,bangs:35,...n},o=[n.cut,n.volume,n.line,n.dye,a.hairLength,a.bangs,s].join("/");o!==e&&(i.geometry.dispose(),i.geometry=kv(a,s),e=o),r.decompose(i.position,i.quaternion,i.scale)}return{mesh:i,apply:t}}function Zi(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}async function Op(i){if(!/^image\/(jpeg|png|webp|avif|bmp)$/.test(i.type)||i.size>25*1024*1024)throw Error("\u8BF7\u9009\u62E9 25 MB \u5185\u7684 JPG\u3001PNG\u3001WebP\u3001AVIF \u6216 BMP \u56FE\u7247");let e=await createImageBitmap(i),t=Math.min(1,1024/Math.max(e.width,e.height)),n=Zi(Math.max(1,Math.round(e.width*t)),Math.max(1,Math.round(e.height*t)));return n.getContext("2d").drawImage(e,0,0,n.width,n.height),e.close(),n}function Bu(i,e,t=!1){let n=i.width,r=i.height,s=n*r,a=i.getContext("2d").getImageData(0,0,n,r).data,o=new Uint8Array(s).fill(255);if(!e)return o;let l=[];for(let h=0;h<n;h++)l.push(h,s-1-h);for(let h=0;h<r;h++)l.push(n*h,n*(h+1)-1);if(!t&&l.some(h=>a[4*h+3]<180))return o;let c=new Map;for(let h of l){let _=4*h,b=(a[_]>>5)*64+(a[_+1]>>5)*8+(a[_+2]>>5),v=c.get(b)||[0,0,0,0];v[0]++;for(let A=0;A<3;A++)v[A+1]+=a[_+A];c.set(b,v)}let u=[...c.values()].sort((h,_)=>_[0]-h[0]),f=u.filter(h=>h[0]>=u[0][0]*.28).slice(0,4).map(h=>h.slice(1).map(_=>_/h[0])),p=new Uint32Array(s),m=new Uint8Array(s),g=0,y=0;function d(h){if(m[h])return;m[h]=1;let _=h*4,b=1/0;for(let v of f)b=Math.min(b,Math.max(Math.abs(a[_]-v[0]),Math.abs(a[_+1]-v[1]),Math.abs(a[_+2]-v[2])));a[_+3]<10&&(b=0),b<=e?(o[h]=0,p[y++]=h):b<e+10&&(o[h]=Math.round(25.5*(b-e)))}for(l.forEach(d);g<y;){let h=p[g++];h>=n&&d(h-n),h+n<s&&d(h+n),h%n&&d(h-1),h%n!==n-1&&d(h+1)}return y>s*.992&&o.fill(255),o}function Hl(i,e){let{src:t,mask:n}=i,r=t.width,s=t.height;(e.width!==r||e.height!==s)&&(e.width=r,e.height=s);let a=e.getContext("2d"),o=t.getContext("2d").getImageData(0,0,r,s);for(let l=0;l<n.length;l++)o.data[l*4+3]*=n[l]/255;a.putImageData(o,0,0)}function ku(i){let{src:e}=i,t=e.width,n=e.height,r=Zi(t,n);Hl(i,r);let s=r.getContext("2d").getImageData(0,0,t,n).data,a=t,o=-1,l=n,c=-1;for(let f=0;f<t*n;f++)if(s[f*4+3]>90){let p=f%t,m=Math.floor(f/t);a=Math.min(a,p),o=Math.max(o,p),l=Math.min(l,m),c=Math.max(c,m)}if(o<a)return null;let u=Zi(o-a+1,c-l+1);return u.getContext("2d").drawImage(r,-a,-l),u}function Fp(i,e,t){let n=null,r=()=>document.getElementById("maskMode").value;function s(a){let o=e();if(!o||!n)return;let l=i.width,c=i.height,u=i.getBoundingClientRect(),f=(a.clientX-u.left)*l/u.width,p=(a.clientY-u.top)*c/u.height,m=+document.getElementById("brushSize").value*l/u.width,g=Math.max(1,Math.ceil(Math.hypot(n.x-f,n.y-p)/m*2));for(let y=1;y<=g;y++){let d=n.x+(f-n.x)*y/g,h=n.y+(p-n.y)*y/g;for(let _=Math.max(0,Math.floor(h-m));_<=Math.min(c-1,h+m);_++){let b=Math.sqrt(Math.max(0,m**2-(h-_)**2));o.mask.fill(r()==="erase"?0:255,_*l+Math.max(0,Math.floor(d-b)),_*l+Math.min(l,Math.ceil(d+b)))}}n={x:f,y:p},Hl(o,i)}i.onpointerdown=a=>{let o=e();if(!o)return;a.preventDefault(),i.setPointerCapture(a.pointerId),o.prev=o.mask.slice();let l=i.getBoundingClientRect();n={x:(a.clientX-l.left)*i.width/l.width,y:(a.clientY-l.top)*i.height/l.height},s(a)},i.onpointermove=s,i.onlostpointercapture=()=>{n&&(n=null,t())}}var Gl={keep:"AAAAAIACAAAAAAAAAAAAAAAAAAAAAAAAAAAAYPr/rxoAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////////////////////H//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8D///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8pAAD49////////////////////////////////////////////////5////j/////////////////////////////////////////////B/Dz////////////////////////fwQA//8DAP7/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///////////////////////////////////////////////////////////////////////////wAAAACAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAGD6/68aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////////////////////////////////////x///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////A////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////KQAA+Pf///////////////////////////////////////////////+f///4/////////////////////////////////////////////wfw8////////////////////////38EAP//AwD+/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////////////////////////////////////////////////////////////////////////8/AOT/AP8fgP/////A/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////x8=",ring:[2623,2314,2313,2311,752,750,751,748,1927,1925,1926,4148,4117,4140,4141,4306,4302,4300,4301,4296,4337,4335,4334,3501,3499,3495,3496,3530,12373,9658,9624,9623,9627,9629,10462,10463,10465,10424,10429,10428,10430,10434,10269,10268,10245,10276,8054,8053,8055,6876,6879,6878,6880,8439,8441,8442,8751,8668,8667,6379,6380,6377,6375,6373,6370,6368,6364,6367,6362,6360,6358,6356,6357,6355,6353,6349,6350,6169,6167,6885,8321,8320,8322,9492,9494,7994,7993,10277,12415,4149,1865,1866,3366,3364,2194,2192,2193,757,39,41,222,221,225,227,229,228,230,232,234,239,236,240,242,245,247,249,252,251,2539,2540],blend:[[39,255],[41,255],[221,255],[222,255],[225,255],[227,255],[228,255],[229,255],[230,255],[231,229],[232,255],[233,227],[234,255],[235,226],[236,255],[237,228],[238,227],[239,255],[240,255],[241,230],[242,255],[243,233],[245,255],[247,255],[249,255],[251,255],[252,255],[718,4],[720,10],[721,22],[723,46],[724,57],[725,39],[726,28],[727,35],[728,16],[729,66],[730,76],[731,56],[732,88],[733,96],[734,79],[735,114],[736,122],[737,107],[738,141],[739,148],[740,134],[741,167],[742,174],[743,160],[744,193],[745,200],[746,186],[747,219],[748,255],[749,212],[750,255],[751,255],[752,255],[756,228],[757,255],[758,224],[759,202],[760,205],[761,199],[762,176],[763,178],[764,174],[765,151],[766,153],[767,149],[768,126],[769,127],[770,124],[771,102],[772,103],[773,100],[774,78],[775,79],[776,76],[777,54],[778,55],[779,53],[780,31],[781,32],[782,29],[783,7],[784,9],[785,6],[1847,12],[1848,12],[1849,35],[1850,35],[1851,59],[1852,58],[1853,83],[1854,82],[1855,108],[1856,107],[1857,134],[1858,133],[1859,161],[1860,160],[1861,188],[1862,188],[1863,215],[1864,215],[1865,255],[1866,255],[1887,1],[1892,7],[1893,13],[1895,23],[1896,29],[1897,14],[1898,40],[1899,47],[1900,32],[1901,78],[1902,89],[1903,66],[1904,60],[1905,67],[1906,51],[1907,96],[1908,106],[1909,86],[1910,116],[1911,125],[1912,106],[1913,139],[1914,147],[1915,130],[1916,163],[1917,171],[1918,156],[1919,189],[1920,196],[1921,181],[1922,214],[1923,221],[1924,207],[1925,255],[1926,255],[1927,255],[2165,10],[2166,9],[2167,11],[2168,33],[2169,32],[2170,34],[2171,56],[2172,56],[2173,57],[2174,80],[2175,79],[2176,81],[2177,105],[2178,104],[2179,105],[2180,130],[2181,129],[2182,131],[2183,156],[2184,154],[2185,157],[2186,183],[2187,181],[2188,184],[2189,210],[2190,207],[2191,212],[2192,255],[2193,255],[2194,255],[2293,24],[2294,4],[2295,13],[2297,46],[2298,36],[2299,71],[2300,63],[2301,100],[2302,93],[2303,127],[2304,120],[2305,153],[2306,146],[2307,179],[2308,173],[2309,205],[2310,198],[2311,255],[2312,223],[2313,255],[2314,255],[2515,16],[2516,18],[2517,17],[2518,47],[2519,50],[2520,45],[2521,75],[2522,80],[2523,72],[2524,102],[2525,107],[2526,99],[2527,129],[2528,134],[2529,125],[2530,155],[2531,160],[2532,151],[2533,180],[2534,186],[2535,176],[2536,205],[2537,211],[2538,201],[2539,255],[2540,255],[2541,226],[2615,26],[2616,56],[2617,86],[2618,113],[2619,140],[2620,166],[2621,192],[2622,217],[2623,255],[2652,114],[2653,138],[2654,139],[2655,115],[2656,90],[2657,89],[2658,186],[2659,187],[2660,164],[2661,163],[2662,210],[2663,208],[2678,66],[2679,65],[2680,41],[2681,41],[2682,17],[2683,17],[2870,17],[2871,17],[2872,42],[2873,42],[2874,67],[2875,67],[2876,92],[2877,93],[2878,116],[2879,118],[2880,141],[2881,143],[2882,165],[2883,167],[2884,189],[2885,191],[2886,212],[2887,215],[3066,17],[3067,17],[3068,43],[3069,44],[3070,69],[3071,70],[3072,94],[3073,96],[3074,120],[3075,122],[3076,145],[3077,148],[3078,170],[3079,173],[3080,194],[3081,197],[3082,218],[3083,222],[3182,218],[3183,214],[3184,191],[3185,193],[3186,221],[3187,196],[3188,212],[3189,209],[3190,187],[3191,189],[3192,169],[3193,167],[3194,143],[3195,145],[3196,172],[3197,147],[3198,165],[3199,164],[3200,140],[3201,142],[3202,121],[3203,120],[3204,96],[3205,97],[3206,123],[3207,99],[3208,118],[3209,116],[3210,92],[3211,94],[3212,73],[3213,72],[3214,48],[3215,50],[3216,75],[3217,51],[3218,70],[3219,68],[3220,44],[3221,46],[3222,24],[3223,1],[3224,3],[3225,26],[3226,5],[3227,28],[3228,21],[3231,22],[3364,255],[3365,213],[3366,255],[3367,214],[3368,186],[3369,159],[3370,187],[3371,160],[3372,132],[3373,106],[3374,133],[3375,107],[3376,58],[3377,81],[3378,58],[3379,82],[3380,11],[3381,34],[3382,12],[3383,35],[3414,43],[3415,19],[3416,42],[3417,18],[3420,91],[3421,66],[3422,89],[3423,65],[3454,207],[3455,206],[3456,185],[3457,185],[3458,163],[3459,162],[3460,139],[3461,138],[3462,115],[3463,114],[3471,22],[3472,20],[3473,0],[3474,24],[3476,5],[3477,28],[3479,49],[3480,78],[3481,77],[3482,48],[3483,51],[3484,79],[3485,53],[3486,80],[3487,108],[3488,108],[3489,139],[3490,139],[3491,109],[3492,140],[3493,110],[3494,142],[3495,255],[3496,255],[3499,255],[3501,255],[3523,47],[3524,77],[3526,19],[3528,108],[3529,139],[3530,255],[3532,127],[3533,124],[3534,144],[3535,154],[3536,129],[3537,160],[3538,100],[3539,98],[3540,101],[3541,164],[3542,187],[3543,195],[3544,173],[3545,203],[3546,183],[3547,116],[3548,135],[3549,94],[3550,179],[3551,156],[3552,41],[3553,17],[3555,89],[3556,65],[3557,59],[3558,35],[3559,11],[3560,108],[3561,83],[3590,15],[3591,10],[3592,36],[3593,32],[3855,3],[3856,8],[3858,13],[3860,2],[3861,16],[3863,7],[3864,1],[3866,7],[3867,20],[3868,21],[3870,6],[3871,20],[3899,5],[3901,18],[3958,34],[3959,37],[3960,52],[3961,55],[3962,38],[3963,57],[3964,38],[3965,57],[3971,30],[3972,49],[3973,45],[3974,26],[3975,33],[3976,53],[4110,21],[4111,41],[4115,228],[4116,203],[4117,255],[4118,211],[4140,255],[4141,255],[4142,206],[4143,184],[4144,162],[4145,138],[4148,255],[4149,255],[4150,215],[4151,189],[4152,161],[4153,218],[4154,226],[4155,113],[4156,134],[4158,113],[4159,138],[4160,89],[4161,185],[4162,162],[4163,207],[4171,65],[4172,40],[4173,17],[4231,5],[4232,19],[4250,36],[4251,55],[4271,75],[4272,71],[4273,77],[4274,78],[4276,71],[4277,96],[4278,93],[4279,67],[4280,74],[4281,99],[4282,77],[4283,101],[4284,125],[4285,122],[4286,128],[4287,158],[4288,155],[4289,161],[4290,129],[4291,161],[4292,193],[4293,190],[4294,196],[4295,228],[4296,255],[4297,220],[4298,192],[4299,212],[4300,255],[4301,255],[4302,255],[4306,255],[4320,56],[4321,83],[4322,59],[4323,86],[4324,89],[4325,63],[4326,112],[4327,115],[4328,144],[4329,147],[4330,119],[4331,151],[4332,177],[4333,181],[4334,255],[4335,255],[4336,185],[4337,255],[6167,255],[6169,255],[6349,255],[6350,255],[6353,255],[6355,255],[6356,255],[6357,255],[6358,255],[6359,228],[6360,255],[6361,226],[6362,255],[6363,226],[6364,255],[6365,228],[6366,226],[6367,255],[6368,255],[6369,230],[6370,255],[6371,233],[6373,255],[6375,255],[6377,255],[6379,255],[6380,255],[6846,4],[6848,10],[6849,23],[6851,46],[6852,57],[6853,40],[6854,28],[6855,35],[6856,16],[6857,66],[6858,76],[6859,56],[6860,88],[6861,96],[6862,79],[6863,114],[6864,122],[6865,107],[6866,141],[6867,148],[6868,134],[6869,167],[6870,174],[6871,160],[6872,193],[6873,200],[6874,186],[6875,218],[6876,255],[6877,211],[6878,255],[6879,255],[6880,255],[6884,227],[6885,255],[6886,224],[6887,202],[6888,204],[6889,199],[6890,176],[6891,178],[6892,174],[6893,151],[6894,152],[6895,149],[6896,126],[6897,127],[6898,124],[6899,101],[6900,102],[6901,100],[6902,77],[6903,78],[6904,76],[6905,54],[6906,55],[6907,53],[6908,30],[6909,31],[6910,29],[6911,7],[6912,8],[6913,6],[7975,12],[7976,12],[7977,35],[7978,35],[7979,59],[7980,58],[7981,83],[7982,82],[7983,108],[7984,107],[7985,134],[7986,133],[7987,161],[7988,160],[7989,188],[7990,188],[7991,215],[7992,215],[7993,255],[7994,255],[8015,1],[8020,7],[8021,13],[8023,23],[8024,29],[8025,14],[8026,40],[8027,47],[8028,32],[8029,78],[8030,89],[8031,66],[8032,60],[8033,67],[8034,51],[8035,96],[8036,106],[8037,86],[8038,116],[8039,125],[8040,106],[8041,139],[8042,147],[8043,130],[8044,163],[8045,171],[8046,155],[8047,188],[8048,196],[8049,181],[8050,214],[8051,221],[8052,207],[8053,255],[8054,255],[8055,255],[8293,10],[8294,9],[8295,11],[8296,33],[8297,32],[8298,34],[8299,56],[8300,56],[8301,57],[8302,80],[8303,79],[8304,81],[8305,105],[8306,104],[8307,105],[8308,130],[8309,128],[8310,131],[8311,156],[8312,154],[8313,157],[8314,182],[8315,180],[8316,184],[8317,209],[8318,207],[8319,212],[8320,255],[8321,255],[8322,255],[8421,24],[8422,4],[8423,13],[8425,46],[8426,36],[8427,71],[8428,63],[8429,100],[8430,92],[8431,127],[8432,119],[8433,153],[8434,146],[8435,179],[8436,172],[8437,205],[8438,198],[8439,255],[8440,223],[8441,255],[8442,255],[8643,16],[8644,18],[8645,17],[8646,47],[8647,50],[8648,45],[8649,75],[8650,79],[8651,72],[8652,102],[8653,107],[8654,99],[8655,128],[8656,133],[8657,125],[8658,155],[8659,160],[8660,151],[8661,180],[8662,185],[8663,176],[8664,205],[8665,211],[8666,201],[8667,255],[8668,255],[8669,226],[8743,26],[8744,56],[8745,85],[8746,113],[8747,139],[8748,166],[8749,191],[8750,217],[8751,255],[8780,114],[8781,138],[8782,139],[8783,115],[8784,90],[8785,89],[8786,186],[8787,187],[8788,163],[8789,162],[8790,209],[8791,207],[8806,66],[8807,65],[8808,41],[8809,40],[8810,17],[8811,17],[8998,17],[8999,17],[9e3,42],[9001,42],[9002,66],[9003,67],[9004,91],[9005,93],[9006,116],[9007,118],[9008,141],[9009,143],[9010,165],[9011,167],[9012,189],[9013,191],[9014,212],[9015,214],[9194,17],[9195,17],[9196,42],[9197,43],[9198,68],[9199,70],[9200,94],[9201,96],[9202,120],[9203,122],[9204,145],[9205,148],[9206,170],[9207,173],[9208,194],[9209,197],[9210,218],[9211,221],[9310,217],[9311,214],[9312,191],[9313,193],[9314,221],[9315,196],[9316,211],[9317,209],[9318,186],[9319,188],[9320,169],[9321,167],[9322,143],[9323,145],[9324,171],[9325,147],[9326,165],[9327,164],[9328,140],[9329,142],[9330,121],[9331,119],[9332,95],[9333,97],[9334,123],[9335,99],[9336,118],[9337,116],[9338,92],[9339,94],[9340,73],[9341,71],[9342,48],[9343,49],[9344,75],[9345,51],[9346,70],[9347,68],[9348,44],[9349,46],[9350,24],[9351,1],[9352,3],[9353,26],[9354,4],[9355,28],[9356,21],[9359,22],[9492,255],[9493,213],[9494,255],[9495,214],[9496,186],[9497,158],[9498,187],[9499,159],[9500,132],[9501,106],[9502,133],[9503,107],[9504,57],[9505,81],[9506,58],[9507,82],[9508,11],[9509,34],[9510,12],[9511,35],[9542,42],[9543,19],[9544,41],[9545,18],[9548,90],[9549,66],[9550,89],[9551,65],[9582,207],[9583,206],[9584,185],[9585,184],[9586,162],[9587,162],[9588,139],[9589,138],[9590,115],[9591,114],[9599,22],[9600,20],[9602,24],[9604,5],[9605,28],[9607,49],[9608,78],[9609,77],[9610,48],[9611,50],[9612,79],[9613,53],[9614,80],[9615,108],[9616,108],[9617,139],[9618,139],[9619,109],[9620,140],[9621,110],[9622,142],[9623,255],[9624,255],[9627,255],[9629,255],[9651,47],[9652,77],[9654,19],[9656,108],[9657,138],[9658,255],[9660,127],[9661,124],[9662,144],[9663,154],[9664,129],[9665,160],[9666,100],[9667,98],[9668,101],[9669,164],[9670,186],[9671,195],[9672,173],[9673,203],[9674,183],[9675,116],[9676,135],[9677,94],[9678,179],[9679,156],[9680,40],[9681,17],[9683,89],[9684,65],[9685,59],[9686,35],[9687,11],[9688,108],[9689,83],[9718,15],[9719,10],[9720,36],[9721,32],[9983,3],[9984,8],[9986,12],[9988,2],[9989,16],[9991,7],[9992,1],[9994,7],[9995,20],[9996,21],[9998,6],[9999,20],[10027,5],[10029,18],[10086,34],[10087,37],[10088,52],[10089,55],[10090,38],[10091,57],[10092,38],[10093,57],[10099,30],[10100,49],[10101,45],[10102,25],[10103,33],[10104,53],[10238,21],[10239,41],[10243,228],[10244,203],[10245,255],[10246,210],[10268,255],[10269,255],[10270,206],[10271,184],[10272,161],[10273,137],[10276,255],[10277,255],[10278,215],[10279,189],[10280,161],[10281,218],[10282,226],[10283,113],[10284,134],[10286,113],[10287,138],[10288,89],[10289,185],[10290,162],[10291,206],[10299,64],[10300,40],[10301,17],[10359,5],[10360,19],[10378,36],[10379,55],[10399,75],[10400,71],[10401,77],[10402,78],[10404,71],[10405,96],[10406,93],[10407,67],[10408,74],[10409,99],[10410,77],[10411,101],[10412,125],[10413,122],[10414,128],[10415,158],[10416,155],[10417,160],[10418,129],[10419,161],[10420,193],[10421,189],[10422,196],[10423,228],[10424,255],[10425,220],[10426,192],[10427,212],[10428,255],[10429,255],[10430,255],[10434,255],[10448,56],[10449,83],[10450,59],[10451,85],[10452,89],[10453,63],[10454,112],[10455,115],[10456,144],[10457,147],[10458,118],[10459,151],[10460,177],[10461,181],[10462,255],[10463,255],[10464,185],[10465,255],[12340,19],[12341,77],[12343,47],[12370,139],[12373,255],[12374,108],[12415,255],[12416,215],[12417,189],[12418,161],[12419,83],[12420,35],[12421,59],[12422,108],[12423,134],[12424,11]]};var{smoothstep:rn,clamp:zu}=dt,Hv=atob(Gl.keep),Hu=i=>Hv.charCodeAt(i>>3)&1<<(i&7),Up=new Uint8Array(17821);for(let[i,e]of Gl.blend)Up[i]=e;function Bp({person:i,photo:e,still:t,origin:n,triangles:r,faceUV:s}){let a=new hs(i,e,null,[0],!0);a.evaluate(ps(),0);let o=Ia(a.centers).invert(),[l,c,u]=n,f=t.naturalWidth,p=t.naturalHeight,m=Math.hypot(f,p)*Math.sqrt(3)/2,g=Zi(f,p),y=g.getContext("2d");y.drawImage(t,0,0);let d=y.getImageData(0,0,f,p).data;function h(j,xe){let ue=4*(zu(Math.floor(j*f),0,f-1)+f*zu(Math.floor((1-xe)*p),0,p-1));return new He().setRGB(d[ue]/255,d[ue+1]/255,d[ue+2]/255,bt)}let _=.039,b=.044,v=i==="mona",A=[],S=[],x=[],M=[],R=[],w=[],P=[],N=[[],[]],I=Gl.ring,O=I.length,C=new W;for(let j=0;j<17821;j++){C.fromBufferAttribute(e.attributes.position,a.rev[j]);let xe=s?.[2*j]??.5+m*(l+C.x)/(u-C.z)/f,ue=s?.[2*j+1]??.5-m*(c-C.y)/(u-C.z)/p;C.applyMatrix4(o);let Oe=Math.abs(C.x);if(Oe>.024&&Oe<.049&&C.y<-.025&&C.y>-.047&&C.z>-.005){let se=h(xe,ue);P.push(se),N[+(C.x>0)].push(se)}let Ue=v?C.x<0?.058:.073:.069,ze=rn(C.z,-.038,-.002)*rn(C.y,-.112,-.068)*rn(Ue-Oe,0,v?.021:.024)*rn(Math.min(xe,ue,1-xe,1-ue),0,.065);x.push(ze),S.push(xe,ue);let G=Math.atan2(C.x,C.z+.072),ne=rn(Up[j]/255,0,1);C.x=dt.lerp(C.x,_*Math.sin(G),ne),C.z=dt.lerp(C.z,-.072+b*Math.cos(G),ne),C.y=dt.lerp(C.y,-.138,ne*.44),A.push(...C.toArray())}let B=new He;for(let j of["r","g","b"]){let xe=P.map(ue=>ue[j]).sort((ue,Oe)=>ue-Oe);B[j]=xe[Math.floor(xe.length*.56)]??.47}v&&B.multiplyScalar(.78);let U=N.map(j=>{let xe=B.clone();if(!v&&j.length>6)for(let ue of["r","g","b"]){let Oe=j.map(Ue=>Ue[ue]).sort((Ue,ze)=>Ue-ze)[j.length>>1];xe[ue]=zu(Oe,B[ue]*.72,B[ue]*1.18)}return xe});function V(j,xe){let ue=U[0].clone().lerp(U[1],rn(j,-.047,.047)),Oe=Math.exp(-(((xe+.12)/.056)**2)),Ue=1-.2*rn(Math.abs(j),.028,.125);return ue.multiplyScalar((1-.45*Oe)*Ue*(v?1-.48*rn(j,-.04,.061):1))}let D=new zn(g);D.colorSpace=bt;let q=new Yt({map:D,roughness:.94,vertexColors:!0,side:xt}),Y=new Yt({roughness:.94,vertexColors:!0,side:xt}),H=new Yt({color:13028822,roughness:.8,side:xt});for(let j=0;j<17821;j++){let xe=x[j],ue=h(S[2*j],S[2*j+1]),Oe=A[j*3+1],Ue=.48+.52*rn(Oe,-.116,-.078);for(let ze of["r","g","b"])M.push(xe*.98+(1-xe)*Ue*B[ze]/Math.max(.025,ue[ze]))}for(let j=0;j<r.length;j+=3){let xe=r[j],ue=r[j+1],Oe=r[j+2];Hu(xe)&&Hu(ue)&&Hu(Oe)&&(x[xe]+x[ue]+x[Oe]>.01?R:w).push(xe,ue,Oe)}let re=I.map((j,xe)=>1.457-2*Math.PI*xe/O),X=[[-.139,_,b],[-.148,_-.001,b-.002],[-.157,_+.001,b-.001],[-.165,_+.006,b+.001],[-.173,_+.019,b+.006],[-.183,.092,.063],[-.191,.133,.073],[-.201,.169,.079],[-.218,.196,.086],[-.252,.189,.089],[-.32,.146,.09],[-.39,.14,.088],[-.52,.117,.078],[-.62,.125,.08],[-.71,.146,.084]],ae=[],pe=I;for(let[j,[xe,ue,Oe]]of X.entries()){let Ue=[];for(let ze=0;ze<O;ze++){let G=j?A.length/3:I[ze],ne=re[ze],se=ue*Math.sin(ne),_e=Math.exp(-(((Math.abs(se)-.032+.45*(-xe-.14))/.008)**2)),fe=Oe*Math.cos(ne)-.072+.0018*_e*rn(j,0,2)*(1-rn(j,4,7)),nt=Math.max(0,Math.cos(ne)),Ae=.006*Math.cos(29*se)*nt*rn(j,2,5)*(1-rn(j,7,10));if(Ue.push(G),!j){A.splice(G*3,3,se,xe,fe);continue}A.push(se,xe-Ae+.009*rn(j,1,6),fe),S.push(.5,.5),M.push(1,1,1),ae.push([G,se,rn(j,3,8)])}if(j)for(let ze=0;ze<O;ze++){let G=(ze+1)%O;w.push(pe[ze],pe[G],Ue[ze],Ue[ze],pe[G],Ue[G])}pe=Ue}let ge=new gt,ve=new je(A,3);ge.setAttribute("position",ve),ge.setIndex(R.concat(w)),ge.computeVertexNormals();let Le=Array.from(ge.attributes.normal.array),st=new Map,Ee=new Set(R);for(let j=0;j<w.length;j++){let xe=w[j],ue=xe;Ee.has(xe)&&(st.has(xe)||(st.set(xe,A.length/3),A.push(...A.slice(xe*3,xe*3+3)),S.push(.5,.5),Le.push(...Le.slice(xe*3,xe*3+3)),M.push(1,1,1)),ue=st.get(xe),w[j]=ue);let Oe=A[ue*3+1],Ue=A[ue*3],ze=A[ue*3+2];V(Ue,Oe).toArray(M,ue*3)}for(let[j,xe,ue]of[["position",A,3],["normal",Le,3],["uv",S,2],["color",M,3]])ge.setAttribute(j,new je(xe,ue));ge.setIndex(R.concat(w)),ge.addGroup(0,R.length,0),ge.addGroup(R.length,w.length,1);let Je=new Float32Array(A.length/3*4);for(let j of Ee){let xe=A[j*3],ue=A[j*3+1],Oe=V(xe,ue);Je.set([Oe.r,Oe.g,Oe.b,x[j]],j*4)}ge.setAttribute("pigment",new Et(Je,4)),q.onBeforeCompile=j=>{j.vertexShader=`attribute vec4 pigment;varying vec4 vPigment;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPigment=pigment;`),j.fragmentShader=`varying vec4 vPigment;
`+j.fragmentShader.replace("#include <color_fragment>",`
   diffuseColor.rgb=mix(vPigment.rgb,diffuseColor.rgb*.98,vPigment.a);
  `)},Y.onBeforeCompile=j=>{j.vertexShader=`varying vec3 vLocal;
`+j.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),j.fragmentShader=`varying vec3 vLocal;
`+j.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 q=vLocal.xy;
   float cx=abs(q.x);
   float d=q.y+.204-.2*cx;
   float chest=smoothstep(.148,.198,-q.y);
   float dip=exp(-q.x*q.x*4225.-(q.y+.185)*(q.y+.185)*9025.);
   float light=1.+.19*exp(-d*d*4500.)-.17*exp(-(d+.014)*(d+.014)*6500.)-.22*dip;
   light*=1.-.22*smoothstep(.055,.098,cx);
   float grain=fract(sin(dot(floor(q*1700.),vec2(12.9898,78.233)))*43758.5453)-.5;
   diffuseColor.rgb*=mix(1.,light, chest)+grain*${v?".092":".024"};
  `)};let tt=new Tt(ge,[q,Y]);tt.name="Portrait",tt.position.set(0,.734,.072);let le=ge.attributes.position.array.slice(),de=new $e().setFromMatrix4(o),me;function Be(j){let xe=ge.attributes.position;j&&!me&&(me=[12,16,17,18,19].map(Ue=>{let ze=ps();ze.bound=!0,ze.pose[Ue]=Ue===12?16:100;let G=a.evaluate(ze,0).slice(),ne=e.attributes.position.array;for(let se=0;se<G.length;se+=3)C.set(G[se]-ne[se],G[se+1]-ne[se+1],G[se+2]-ne[se+2]).applyMatrix3(de).toArray(G,se);return G}));let ue=new Sn(j?.[5]||0,j?.[6]||0,j?.[7]||0,"YXZ"),Oe=new $e().setFromMatrix4(new rt().makeRotationFromEuler(ue));for(let Ue=0;Ue<17821;Ue++){let ze=3*Ue;if(C.fromArray(le,ze),j){let G=rn(C.y,-.135,-.077);for(let fe=0;fe<5;fe++){let nt=me[fe],Ae=j[fe]*G;C.x+=nt[ze]*Ae,C.y+=nt[ze+1]*Ae,C.z+=nt[ze+2]*Ae}let ne=C.x,se=C.y,_e=C.z;C.applyMatrix3(Oe),C.set(ne+G*(C.x-ne),se+G*(C.y-se),_e+G*(C.z-_e))}xe.setXYZ(Ue,C.x,C.y,C.z)}for(let[Ue,ze]of st)xe.setXYZ(ze,xe.getX(Ue),xe.getY(Ue),xe.getZ(Ue));return xe.needsUpdate=!0,ge.computeVertexNormals(),ge.boundingSphere=null,ue}return{m:tt,skin:B,model:H,drive:Be,real:[q,Y],resize(j){let xe=ge.attributes.position;for(let[ue,Oe,Ue]of ae)xe.setX(ue,Oe*(1+Ue*(j-1)));xe.needsUpdate=!0,ge.boundingSphere=null},dispose(){ge.dispose(),H.dispose(),q.dispose(),Y.dispose(),D.dispose()}}}function kp(i){let e=new dr().load("mona/dress.webp",i);e.colorSpace=bt,e.anisotropy=4;let t=[],n=[],r=[];function s(l,c,u=64){let f=t.length/3;for(let p=0;p<=(l.length-1)*6;p++){let m=Math.min(l.length-2,Math.floor(p/6)),g=p/6-m,y=l[m].map((d,h)=>dt.lerp(d,l[m+1][h],g));for(let d=0;d<=u;d++){let h=2*Math.PI*d/u,[_,b,v,A,S]=c(y,Math.sin(h),Math.cos(h),h);t.push(_,b,v),n.push(A/1024,1-S/1536);let x=f+p*(u+1)+d;d<u&&p&&r.push(x-u-1,x,x+1,x+1,x-u,x-u-1)}}}s([[55,194,.584,.192,.108],[140,179,.511,.197,.113],[245,163,.435,.17,.121],[404,143,.3,.143,.103],[455,144,.26,.148,.105],[650,190,.109,.19,.129],[1e3,278,-.17,.254,.17],[1420,417,-.52,.35,.235],[1500,424,-.59,.364,.245]],([l,c,u,f,p],m,g,y)=>{let d=Math.max(0,1-Math.abs(m)*1.65)*Math.max(0,(245-l)/198)*(g>0?1:.28),h=Math.max(0,(l-455)/1045),_=h*(.012*Math.sin(y*18)+.005*Math.cos(y*29));return[m*(f+_),u-.134*d-.019*Math.abs(m)**3*(1-h)+.005*h*Math.cos(y*18),g*(p+_),512+m*c,l+166*d-108*h*Math.abs(m)**3]},96);for(let l of[-1,1])s([[68,.173,.563,.035,.061,244,13],[100,.187,.528,.072,.101,247,29],[181,.22,.45,.075,.093,254,45],[237,.24,.362,.081,.091,275,58]],([c,u,f,p,m,g,y],d,h)=>[l*u+d*p,f+.018*d*l,h*m,512+l*g+d*y,c-d*l*18],36);let a=new gt;a.setAttribute("position",new je(t,3)),a.setAttribute("uv",new je(n,2)),a.setIndex(r),a.computeVertexNormals();let o=new Tt(a,new Yt({map:e,roughness:.65,side:xt}));return o.name="Jade",o}function zp(){let i=[],e=[],t=[],n=(o,l,c,u)=>{let f=i.length/3;for(let p=0;p<=l*(o.length-1);p++){let m=Math.min(o.length-2,Math.floor(p/l)),g=p/l-m,y=o[m].map((d,h)=>d+(o[m+1][h]-d)*g);for(let d=0;d<=c;d++){let h=d/c*2*Math.PI,[_,b,v,A,S]=u(...y,Math.sin(h),Math.cos(h),h,p);i.push(_,b,v),e.push(...new He(A).multiplyScalar(S).toArray());let x=f+p*(c+1)+d;d<c&&p&&t.push(x-c-1,x,x+1,x+1,x-c,x-c-1)}}},r=(o,l)=>l===1||l===5?9595442:l===3&&Math.cos(o*88)>.27?11962950:3679766;n([[.584,.183,.112],[.565,.197,.116],[.522,.204,.123],[.458,.187,.129],[.356,.158,.114],[.278,.155,.109],[.216,.17,.118],[.09,.205,.142],[-.32,.276,.188],[-.84,.366,.256],[-.89,.381,.26]],6,160,(o,l,c,u,f,p,m)=>{let g=.123*Math.pow(Math.max(0,1-(Math.abs(u)/.84)**2),1.65)*(f>0?1:.31),y=p+.057*Math.sin(p*3+o*4)+.09*o,d=.49*Math.cos(y*31)+.22*Math.cos(p*57-o*7)+.29*Math.sin(y*16),h=m<6?9e-4:o<.27?.004+(.27-o)*.009:.004;return[(l+d*h)*u,o-g*Math.max(0,(o-.278)/.306)-.034*u*u*Math.max(0,(o-.44)/.144),f*(c+d*h),m<=5?r(p,m):m===30?5258020:2629918,.85+d*.38]});for(let o of[-1,1])n([[.562,.165,.022,.042],[.546,.183,.059,.078],[.516,.197,.079,.095],[.465,.214,.088,.099],[.362,.238,.07,.079],[.241,.252,.058,.068],[.21,.252,.061,.067],[.14,.258,.054,.063],[.018,.263,.042,.056],[-.006,.264,.044,.054]],5,88,(l,c,u,f,p,m,g,y)=>{let d=.5*Math.sin(g*15+l*8)+.35*Math.sin(g*9-l*9)+.15*Math.cos(l*166+g*3);return[o*c+(u+d*.004)*p,l-.011*o*p,m*(f+.005*d),y<15?3220762:y>39?r(g,y-40):y===16?7557420:4663582,.77+.33*d]});let s=new gt;s.setAttribute("position",new je(i,3)),s.setAttribute("color",new je(e,3)),s.setIndex(t),s.computeVertexNormals();let a=new Tt(s,new ur({vertexColors:!0,side:xt,roughness:.94,specularIntensity:.23}));return a.name="Velvet",a}var Xe=i=>document.getElementById(i),Vl={top:"\u4E0A\u8863",pants:"\u4E0B\u88C5",dress:"\u8FDE\u8863\u88D9",hat:"\u5E3D\u5B50",shoes:"\u978B\u5C65",glasses:"\u773C\u955C"},La=()=>({wide:100,tall:100,offsetX:0,offsetY:0,twist:0,pair:!1,flip:!1}),ms=i=>new Yt({color:i,roughness:.78,side:xt});function Gu(i,e,t,n=0,r=0,s=0){let a=new Tt(e,t);return i.add(a),a.position.set(n,r,s),a}function hn(i,e,t,n=1){let r=[],s=[],a=[];for(let[c,[u,f,p,m=0,g=0]]of t.entries())for(let y=0;y<=36;y++){let d=2*Math.PI*y/36;r.push(n*m+f*Math.sin(d),u,g+p*Math.cos(d)),s.push(y/36,c/(t.length-1));let h=r.length/3-1;c&&y&&a.push(h-36-2,h-1,h,h-36-2,h,h-36-1)}let l=new gt;return l.setIndex(a),l.setAttribute("position",new je(r,3)),l.setAttribute("uv",new je(s,2)),l.computeVertexNormals(),Gu(i,l,e)}function Gv(){let i=new Gt,e={};for(let g of["top","pants","shoes","body","arms","hands","legs"])e[g]=new Gt,i.add(e[g]),e[g].name=g;let{top:t,pants:n,shoes:r,body:s,arms:a,hands:o,legs:l}=e,c=ms(3758950),u=ms(2572105),f=ms(2699839),p=ms(12946800),m=ms(3681840);hn(t,c,[[.591,.065,.061],[.569,.127,.075],[.536,.218,.094],[.462,.204,.116],[.32,.176,.102],[.15,.164,.094],[.021,.19,.113],[.005,.19,.111]]),hn(t,u,[[.598,.064,.063],[.58,.096,.074],[.572,.118,.08]]),hn(t,u,[[.033,.19,.114],[.005,.19,.114]]),hn(n,f,[[.105,.154,.093],[.029,.18,.107],[-.062,.18,.105],[-.121,.157,.085]]);for(let g of[-1,1]){hn(l,p,[[.056,.058,.079,.056],[-.106,.064,.078,.078],[-.39,.048,.046,.105],[-.51,.051,.055,.108],[-.69,.032,.034,.115],[-.816,.031,.034,.118]],g),hn(a,p,[[.538,.012,.012,.164],[.534,.041,.045,.173],[.518,.057,.067,.191],[.48,.064,.073,.206],[.36,.052,.059,.242],[.237,.041,.046,.251],[.169,.044,.05,.254],[.005,.027,.032,.263]],g),hn(o,p,[[.018,.024,.032,.263],[-.034,.025,.041,.264],[-.062,.021,.039,.266],[-.073,.014,.03,.266]],g);for(let y=0;y<4;y++){let d=(y-1.5)*.018,h=[-.118,-.139,-.145,-.132][y];hn(o,p,[[-.055,.011,.011,.267,d],[-.087,.01,.009,.268,d],[h+.009,.008,.008,.261,d+.004],[h,.002,.002,.257,d+.005]],g)}hn(o,p,[[-.012,.01,.012,.26,.015],[-.042,.014,.014,.251,.033],[-.073,.01,.011,.247,.046],[-.084,.003,.004,.246,.045]],g),hn(t,c,[[.544,.043,.069,.17],[.51,.073,.094,.203],[.46,.074,.09,.219],[.334,.067,.076,.241]],g),hn(t,u,[[.354,.069,.079,.239],[.327,.068,.078,.241]],g),hn(n,f,[[.021,.091,.104,.088],[-.103,.094,.103,.09],[-.22,.082,.085,.1],[-.39,.064,.068,.108],[-.465,.067,.07,.109],[-.61,.054,.062,.115],[-.765,.052,.052,.119]],g),hn(r,m,[[-.774,.041,.054,.119],[-.795,.053,.085,.119,.025],[-.813,.058,.135,.119,.056],[-.85,.058,.14,.119,.061]],g),hn(r,u,[[-.833,.059,.141,.119,.061],[-.855,.059,.141,.119,.061],[-.86,0,0,.119,.061]],g)}return{root:i,sections:e,skin:p,jersey:c}}function Vv(i,e){let t=ku(e);if(!t)return null;let n=new zn(t);n.colorSpace=bt;let r=new Yt({map:n,alphaTest:.32,side:xt,roughness:.83}),s=new Gt;s.name=i+"-fitted";let a=t.width/t.height,o=dt.clamp,[l,c,u,f,p]={top:[o(.59*a,.39,.72),.59,.59,.151,.091],dress:[o(1.16*a,.406,.78),1.16,.59,.147,.086],pants:[.409,.879,.106,.131,.066],shoes:[e.pair?.388:.165,.144,-.722,.218,.046],hat:[.246,o(.246/a,.098,.212),.794+o(.246/a,.098,.212),.164,.102],glasses:[.164,.164/a,.734+.082/a,.123,.034]}[i];if(i==="top"||i==="dress"){let O=t.getContext("2d").getImageData(0,0,t.width,t.height).data,C=[];for(let U=Math.floor(t.height*.36);U<Math.floor(t.height*.68);U+=3){let V=Math.floor(t.width/2),D=V;for(;V>0&&O[4*(U*t.width+V)+3]>90;)V--;for(;D<t.width&&O[4*(U*t.width+D)+3]>90;)D++;C.push((D-V)/t.width)}let B=C.sort((U,V)=>U-V)[Math.floor(C.length*.5)];B>.38&&(l=o((i==="dress"?.354:.386)/B,.39,.78))}let m=80,g=96,y=Zi(m,g),d=y.getContext("2d");d.drawImage(t,0,0,m,g);let h=d.getImageData(0,0,m,g).data,_=(O,C)=>O>=0&&O<m&&C>=0&&C<g&&h[4*(C*m+O)+3]>120,b=new cr(l,c,m,g),v=b.attributes.position,A=[],S=[],x=[],M=[0,0,0],R=0,w=i==="shoes"?.06:i==="glasses"?.115:i==="hat"?-.01:0;for(let O=0;O<v.count;O++){let C=v.getX(O)*2/l,B=.5-v.getY(O)/c,U=i==="top"||i==="dress"?1-.07*Math.sin(Math.PI*B):1,V=.003*Math.cos(C*17+B)*Math.sin(B*Math.PI),D=v.getX(O)*U,q=v.getY(O),Y=i==="pants"?.047*Math.pow(Math.abs(C)*2-1,2):p*C*C,H=f-Y+V;v.setXYZ(O,D,q,H-f),x.push(D,q,H-f,D,q,w*2-H-f)}for(let O=0;O<g;O++)for(let C=0;C<m;C++){if(!_(C,O))continue;let B=O*(m+1)+C,U=B+m+1;for(let D=0;D<3;D++)M[D]+=h[4*(O*m+C)+D];R++,A.push(2*B+1,2*B+3,2*U+1,2*B+3,2*U+3,2*U+1);let V=(D,q)=>S.push(2*D,2*q,2*q+1,2*D,2*q+1,2*D+1);_(C,O-1)||V(B,B+1),_(C,O+1)||V(U+1,U),_(C-1,O)||V(U,B),_(C+1,O)||V(B+1,U+1)}let P=new gt;P.setAttribute("position",new je(x,3)),P.setIndex([...A,...S]),P.computeVertexNormals();let N=ms(new He().setRGB(...M.map(O=>O/Math.max(1,R)/255),bt));b.computeVertexNormals();let I=i==="shoes"&&!e.pair;for(let O of I?[-1,1]:[1]){let C=Gu(s,b,r,I?O*.119:0,0,0);C.scale.x=O;let B=Gu(s,P,N,C.position.x,0,0);B.scale.x=O}return s.userData.anchor=[u,c,f],s}function qv(i,e,t){let[n,r,s]=i.userData.anchor;i.scale.set((e.flip?-1:1)*e.wide/100*t,e.tall/100,1),i.position.set(e.offsetX*.001,n-r*i.scale.y*.5+e.offsetY*.001,s),i.rotation.z=e.twist*Math.PI/180}function Wv(i){if(i){i.removeFromParent();for(let e of i.children)e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose()}}var Hp=new Promise(i=>{try{let e=indexedDB.open("GNMCloset",1);e.onupgradeneeded=()=>e.result.createObjectStore("items"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});function Gp({scene:i,portrait:e,redraw:t,notify:n}){let{root:r,sections:s,skin:a,jersey:o}=Gv(),l=zl(),c,u=!0,f,p=kp(t),m=zp();r.add(p,m);let g=!0;Xe("classicDress").onclick=()=>{g=!0,u=!(u&&m.visible),B()};function y(H){Xe("wearCut").value=H,Xe("wearBangs").value=0,Xe("wearLength").value=72,Xe("wearDye").value="#372424",B()}Xe("tryWave").onclick=()=>y("wave"),Xe("tryLong").onclick=()=>y("long"),Xe("tryDress").onclick=()=>{g=!1,u=!(u&&p.visible),B()};let d={},h={},_=Xe("dressTools"),b=Xe("maskPad"),v=new Gt;i.add(v),v.add(r),r.add(l.mesh),v.visible=!1;let A;function S(H){H&&!A&&(A=Ep(t),v.add(A)),A&&(A.visible=H),r.visible=!H,Xe("seated").setAttribute("aria-pressed",H),document.body.classList.toggle("seated",H),Xe("linCaption").textContent=H?"\u8499\u5A1C\u4E3D\u838E \xB7 \u62D6\u52A8\u65CB\u8F6C\uFF0C\u6362\u88C5\u5207\u6362\u81F3\u7AD9\u59FF":R==="mona"?"\u8499\u5A1C\u4E3D\u838E \xB7 \u5168\u8EAB\u8BD5\u8863":"\u6211\u7684\u5F62\u8C61",window.dispatchEvent(new Event("posechange")),t()}Xe("seated").onclick=()=>{Xe("livePane").hidden||Xe("stopDrive").click(),S(!0)};function x(){A?.visible&&(S(!1),B())}for(let H of["wearFull","tryLong","tryWave","classicDress","tryDress","liveDrive"])Xe(H).addEventListener("click",x,!0);for(let H of["wearCut","faceType","wearDye","wearLength","wearBangs","buildWidth","shirtColor","garment"])for(let re of["input","change"])Xe(H).addEventListener(re,X=>{(X.isTrusted||H!=="faceType")&&x()},!0);let M,R,w="top",P=!0,N=0;Xe("wearCut").innerHTML=Xe("cut").innerHTML;let I=()=>d[w];function O(H){try{d[H]?localStorage.setItem("wear-fit-"+H,JSON.stringify(Object.fromEntries(Object.keys(La()).map(re=>[re,d[H][re]])))):localStorage.removeItem("wear-fit-"+H)}catch{}}function C(H=w){let re=d[H];O(H);let X=re?{...re,src:void 0,prev:void 0,image:re.src.getContext("2d").getImageData(0,0,re.src.width,re.src.height)}:null;Hp.then(ae=>{if(!ae){n("\u5F53\u524D\u6D4F\u89C8\u5668\u4EC5\u672C\u6B21\u4FDD\u7559\u8BD5\u8863\u56FE\u7247");return}let pe=ae.transaction("items","readwrite");pe.onabort=()=>n("\u8863\u6A71\u4FDD\u5B58\u5931\u8D25\uFF0C\u5DF2\u4FDD\u7559\u5F53\u524D\u9884\u89C8"),X?pe.objectStore("items").put(X,H):pe.objectStore("items").delete(H)}).catch(()=>n("\u65E0\u6CD5\u4FDD\u5B58\u5230\u672C\u673A"))}function B(){if(!M)return;let H=+Xe("buildWidth").value/100;M.m.material=P?M.real:M.model,a.color.copy(P?M.skin:new He(13028822)),M.resize(H),p.visible=u&&!g,m.visible=u&&g,m.scale.x=p.scale.x=H,Xe("classicDress").setAttribute("aria-pressed",m.visible),Xe("tryDress").setAttribute("aria-pressed",p.visible);for(let X of["top","pants","dress"])h[X]&&(h[X].visible=!u&&(X==="dress"||!h.dress));for(let[X,ae]of Object.entries(s))ae.scale.x=H;s.top.visible=!u&&!(h.top||h.dress),s.pants.visible=!u&&!(h.pants||h.dress),s.shoes.visible=!h.shoes,s.legs.visible=u||!!(h.pants||h.dress);for(let[X,ae]of Object.entries(h))ae&&qv(ae,d[X],["hat","glasses"].includes(X)?1:H);let re={cut:Xe("wearCut").value,volume:c?.volume??55,line:c?.line??0,dye:Xe("wearDye").value,hairLength:+Xe("wearLength").value,bangs:+Xe("wearBangs").value};Xe("wearLocks").hidden=!Mr.includes(re.cut);for(let X of["wearLength","wearBangs"])Xe(X).parentNode.querySelector("output").textContent=Xe(X).value+"%";r.visible&&l.apply(re,new rt().makeTranslation(0,.734,.072),!!h.hat),t()}function U(H=w){Wv(h[H]),h[H]=d[H]?Vv(H,d[H]):null,h[H]?r.add(h[H]):d[H]&&n("\u6CA1\u6709\u53EF\u89C1\u533A\u57DF\uFF0C\u8BF7\u6062\u590D\u524D\u666F\u6216\u8C03\u4F4E\u53BB\u5E95\u5F3A\u5EA6"),B()}function V(){for(let re of _.querySelectorAll("[data-slot]"))re.classList.toggle("active",re.dataset.slot===w),re.classList.toggle("filled",!!d[re.dataset.slot]);let H=I();if(Xe("adjust").hidden=!H,Xe("pick").textContent=(H?"\u66F4\u6362":"\u4E0A\u4F20")+Vl[w]+"\u56FE\u7247",Xe("pairLabel").hidden=w!=="shoes",Xe("dressNote").hidden=!h.dress||!["top","pants"].includes(w),!!H){Hl(H,b),Xe("undoMask").disabled=!H.prev;for(let re of["threshold",...Object.keys(La())]){let X=Xe(re);X.type==="checkbox"?X.checked=H[re]:(X.value=H[re],X.parentNode.querySelector("output").textContent=X.value+X.dataset.unit)}}}function D(){U(),V(),C()}for(let[H,re]of Object.entries(Vl)){let X=document.createElement("button");X.dataset.slot=H,X.textContent=re,X.onclick=()=>{w=H,V()},Xe("slots").append(X)}for(let H of Object.keys(La())){let re=Xe(H);re.oninput=()=>{let X=I();X&&(re.type==="checkbox"?X[H]=re.checked:(X[H]=+re.value,re.parentNode.querySelector("output").textContent=re.value+re.dataset.unit),O(w),H==="pair"?U():B())},re.onchange=()=>C()}Xe("pick").onclick=()=>Xe("garment").click();async function q(H){if(!H)return;let re=w,X=++N;try{let ae=await Op(H);if(X!==N)return;let pe=32,ge=Bu(ae,pe);if(!ku({src:ae,mask:ge}))throw Error("\u56FE\u7247\u5B8C\u5168\u900F\u660E\uFF0C\u8BF7\u9009\u62E9\u5305\u542B\u5546\u54C1\u7684\u56FE\u7247");["top","dress","pants"].includes(re)&&(u=!1),x(),d[re]={src:ae,mask:ge,threshold:pe,...La()},U(re),V(),C(re),n(Vl[re]+"\u5DF2\u9002\u914D\uFF0C\u53EF\u62D6\u52A8\u6ED1\u5757\u5FAE\u8C03")}catch(ae){n(ae.message||"\u65E0\u6CD5\u6253\u5F00\u56FE\u7247")}}Xe("garment").onchange=H=>{q(H.target.files[0]),H.target.value=""},_.ondragover=H=>H.preventDefault(),_.ondrop=H=>{H.preventDefault(),q(H.dataTransfer.files[0])},Xe("threshold").oninput=H=>{H.target.parentNode.querySelector("output").textContent=H.target.value},Xe("threshold").onchange=H=>{let re=I();re.prev=re.mask.slice(),re.threshold=+H.target.value,re.mask=Bu(re.src,re.threshold,!0),D()},Xe("undoMask").onclick=()=>{let H=I();H.prev&&([H.mask,H.prev]=[H.prev,H.mask],D())},Xe("resetFit").onclick=()=>{Object.assign(I(),La()),D()},Xe("removeItem").onclick=()=>{N++,delete d[w],D()},Xe("clearCloset").onclick=()=>{N++;for(let H of Object.keys(d))delete d[H],U(H),C(H);V()},Fp(b,I,D),Xe("faceType").onchange=()=>{P=Xe("faceType").value==="real",B()},Xe("wearLength").oninput=Xe("wearBangs").oninput=B,Xe("wearCut").onchange=B,Xe("wearDye").oninput=B,Xe("buildWidth").oninput=H=>{Xe("widthText").textContent=H.target.value+"%",B()},Xe("shirtColor").oninput=H=>{o.color.set(H.target.value),t()},Hp.then(H=>{if(!H)return;let re=H.transaction("items").objectStore("items");for(let X of Object.keys(Vl)){let ae=re.get(X);ae.onsuccess=()=>{if(!ae.result||d[X]||N)return;let{image:pe,...ge}=ae.result;try{Object.assign(ge,JSON.parse(localStorage.getItem("wear-fit-"+X)))}catch{}["top","dress","pants"].includes(X)&&(u=!1),ge.src=Zi(pe.width,pe.height),ge.src.getContext("2d").putImageData(pe,0,0),d[X]=ge,U(X),V()}}});function Y(H){let re=e();if(re.person!==R&&(M&&(M.m.removeFromParent(),M.dispose()),R=re.person,g=R==="mona",Xe("seated").hidden=!g,S(g),document.body.classList.toggle("renaissance",R==="mona"),M=Bp(re),r.add(M.m)),c||(y("wave"),Xe("wearDye").value="#261511",Xe("wearLength").value=74),H&&f&&JSON.stringify(H)!==f){x();for(let[X,ae]of Object.entries({cut:"wearCut",hairLength:"wearLength",bangs:"wearBangs",dye:"wearDye"}))Xe(ae).value=H[X]}f=JSON.stringify(H),c=H,v.visible=!0,V(),B()}return{root:v,enter:Y,drive(H){M&&(l.mesh.rotation.copy(M.drive(H)),t())}}}var Xv=W,ql=dt.clamp,Wl=(i,e,t)=>dt.smoothstep(i,e,t);function Vp(i,e){let t=i.pts,n=t.map((s,a)=>{let o=i.evaluate(e,a),l=A=>new Xv().fromArray(o,i.rev[A]*3),[,c,u,f]=i.centers,p=u.clone().sub(f).normalize(),m=u.clone().lerp(f,.5).sub(c),g=p.clone().cross(m).normalize().applyAxisAngle(p,-.78),y=g.clone().cross(p),d=new Bt().setFromRotationMatrix(new rt().makeBasis(p,y,g)),h=A=>l(A(604)).distanceTo(l(A(4926)))*1e3,_=l(4573),b=l(10701),v=l(12282).distanceTo(l(12271))*1e3;return{time:s,q:d,left:h(A=>Ca[A]),right:h(A=>A),smile:Wl(_.distanceTo(b)*1e3,43,64),asym:ql(_.sub(b).dot(y)*100,-.5,.5),open:Math.sqrt(Wl(v,3.5,41))}}),r=n.map((s,a)=>{let o=n[a-1]||s,l=n[a+1]||s,c=(f,p)=>s[f]+p*(o[f]+l[f]-2*s[f]);return{q:s.q.clone().slerp(o.q.clone().slerp(l.q,.5),.38),smile:c("smile",.2),open:c("open",.11),asym:c("asym",.2),left:1-Wl(c("left",.075),4.25,6.6),right:1-Wl(c("right",.075),4.25,6.6)}});for(let s of[-1,1]){let a=0,o=0,l=0,c=0;for(let[u,f]of r.entries()){let p=r[u-1]||f,m=u?t[u]-t[u-1]:.04,g=p.q.clone().invert().multiply(f.q),y=ql(2*(s*g.z+.65*g.x-.55*s*g.y)/m,-4,4),d=.065*f.smile+.035*f.open-.115*y,h=Math.ceil(m*120),_=m/h;for(let b=0;b<h;b++)o+=_*(300*(d-a)-21*o),a+=o*_,c+=_*((145+s*10)*(a-l)-12*c),l+=c*_;f[s>0?"earR":"earL"]={root:ql(a,-.12,.32),flex:ql(3.4*(l-a),-1,1)}}}return r}var Wu=W,It=Math.PI,{sin:ut,cos:sn,sqrt:Xl,abs:_r,exp:Kv}=Math,In=dt.smoothstep,gs=dt.clamp,pn=(i,e=0,t=.46)=>new Yt({color:i,metalness:e,roughness:t});function qp(i,e,t=0,n=0,r=0){return i.add(e),e.position.set(t,n,r),e}var Ln=(i,...e)=>qp(i,new Gt,...e),cn=(i,e,t,...n)=>qp(i,new Tt(e,t),...n),Zv=new zi(1,28,18),Yv=new zi(1,12,8);function wr(i,e,t,n,r,s,a,o){let l=cn(i,Math.max(s,a,o)<6?Yv:Zv,e,t,n,r);return l.scale.set(s,a,o),l}function Ar(i,e,t,...n){let r=new Qn(n.map(s=>new Wu(...s)));return cn(i,new ns(r,Math.max(10,n.length+5),t,6,!1),e)}function br(i,e,t,n=0,r=0,s=0){return cn(i,new $s(t.map(([a,o])=>new ye(a,o)),48),e,n,r,s)}function oi(i,e,t){let n=new gt,r=[],s=[],a=[];for(let o=0;o<=e;o++)for(let l=0;l<=i;l++){let c=l/i,u=o/e,f=o*(i+1)+l;r.push(...t(c,u)),s.push(c,u),l&&o&&a.push(f-i-2,f-i-1,f,f-i-2,f,f-1)}return n.setIndex(a),n.setAttribute("position",new je(r,3)),n.setAttribute("uv",new je(s,2)),n.computeVertexNormals(),n}function Xu(i,e,t,n=.55){let r=document.createElement("canvas");r.width=i,r.height=e;let s=r.getContext("2d"),a=s.createImageData(i,e),o=1701,l=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296-.5;for(let u=0;u<e;u++)for(let f=0;f<i;f++){let p=t((f+.5)/i,1-(u+.5)/e,l());a.data.set([...p,255],(u*i+f)*4)}s.putImageData(a,0,0);let c=pn(16777215,0,n);return c.map=new zn(r),c.map.colorSpace=bt,c}var Vu=(i,e)=>ut(.25*i+.17*e)+ut(.12*i-.31*e)+.56*ut(.54*i+.28*e)+.28*sn(i-e),Yi=(i,e,t)=>i.map((n,r)=>n+(e[r]-n)*t),Wp=[255,233,216],Xp=[162,78,47],wn=(i,e)=>Kv(-i*i-e*e);function qu(i){return 107*Xl(Math.max(0,1-(i/104)**2))*(1+.065*wn((i+38)/32,0)-.035*wn((i-31)/34,0))}function xs(i,e){let t=99*Xl(Math.max(0,1-(e/104)**2-(i/(qu(e)||1))**2*(1-(e/104)**2))),n=_r(i);return t+In(t,0,32)*(17*wn((n-11)/26,(e+36)/21)+6*wn((n-56)/25,(e+33)/26)-6*wn((n-51)/23,e/23))}function jv(i){let e=Xu(768,384,(n,r,s)=>{let a=104*ut((r-.5)*It),o=qu(a)*ut((n-.5)*2*It),l=_r(o),c=Vu(o,a),u=((l-66)/28)**2+((a+4)/39)**2,f=_r(n-.5)<.25?1-u:ut(.07*o)+ut(.1*a)-1.25-3*In(l,70,98),p=Math.max(f,1-((o-34)/25)**2-((a-100)/14)**2),m=In(p+.087*c+s*.12,-.07,.07),g=_r(n-.5)<.23?wn((l-65)/16,(a+33)/10):0,y=_r(n-.5)<.2?wn((l-13)/21,(a+46-4*(l/26)**2)/5):0,d=Yi(Yi(Yi(Wp,Xp,m),[255,111,96],.94*g),[206,93,68],.38*y),h=_r(n-.5)<.25?.32*wn((l-50)/26,a/28)+.26*wn(o/35,(a-62)/20)+.18*wn(o/16,(a+34)/7)+.2*wn((l-87)/23,(a-42)/21):0;return d.map(_=>_*(1-h)+Math.round(s*(2+10*m)))}),t=oi(112,72,(n,r)=>{let s=104*ut((r-.5)*It),a=2*It*(n-.5),o=qu(s)*ut(a);return[o,s,sn(a)>0?xs(o,s):98*sn(a)*ut(r*It)]});cn(i,t,e)}function Jv(i,e,t,n){let r=Ln(i,50,90,0),s=(l,c,u=0)=>{let f=.42+1.74*c,p=(23-20*c)*Xl(Math.min(1,Math.max(0,(1-c)*24)))+u;return[47*(sn(.42)-sn(f))+p*sn(f)*sn(l),54*(ut(f)-ut(.42))-p*ut(f)*sn(l),-19*c+p*ut(l)]},a=oi(32,46,(l,c)=>s(-l*It*2,c));cn(r,a,e);for(let l of[.31,.55,.74,.89]){let c=Array.from({length:25},(u,f)=>s(f*It/12,l,.05));Ar(r,n,.47,...c)}let o=Ln(r);o.rotation.z=-.49,o.rotation.x=-.18,br(o,t,[[24,-7],[25,-6],[25,1],[24,3],[21,3]]),br(o,e,[[24,-8],[26,-7],[26,-5],[24,-4]])}function Qv(){let i=Xu(256,384,(n,r,s)=>{let a=2*It*n,o=sn(a),l=r*206,c=Vu(o*27,l),u=ut(o*4+l*.06)+ut(l*.165-o*2)+.44*c+.24*Vu(o*50,l*2),f=In(u+s*.32,.67,.92),p=-.24+.4*ut(7*r+2),m=ut(a)>0?In(p-o,.045,.105)*In(ut(a),.06,.16):0,g=Yi(Wp,Xp,f*In(o-p,-.03,.12)),y=.25+.52*r+.13*ut(12*r)-.35*wn((o-p+.19)/.14,0),d=Yi([137,37,25],[255,154,123],y);return Yi(g,d,m).map(h=>h*(.78+.22*In(r,.02,.29))+Math.round(s*13))});i.side=xt;let e=(n,r,s)=>{let a=n*It*2,o=Math.pow(Math.max(0,ut(It*r)),.42),l=sn(a),c=(25+17*r)*o,u=ut(6*r+.6),f=ut(a)>0?6*wn((l+.24-.4*ut(7*r+2))/.135,0):0;return[47*ut(2.17*r)+5*ut(9*r)+c*l+34*r*r*s,-211*r+8*o*l+5*s*r*r,14+21*u+o*(14*ut(a)+20*l*l+18*l*u+f)+24*r*r*s]},t=oi(44,54,(n,r)=>e(n,r,0));return t.morphAttributes.position=[-1,1].map(n=>oi(44,54,(r,s)=>e(r,s,n)).attributes.position),{geo:t,fabric:i}}function $v(i){return Xu(192,192,(e,t,n)=>{let r=2*e-1,s=2*t-1,a=Math.hypot(r,s),o=Math.atan2(s,r);if(Math.hypot(r+.23*i,s-.41)<.18||Math.hypot(r-.14*i,s-.28)<.054)return[255,255,254];let l=.14*ut(73*o+2*a)+.095*ut(121*o-4*a)+n*.13,c=gs((.48-.81*s+l)*In(a,.45,.76)*(1-In(a,.8,.95)),0,1),u=Yi([48,22,15],[255,162,52],c);return Yi([22,14,15],u,In(a,.48,.53))},.25)}function eS(i,e,t,n,r,s){let a=Ln(i,53,-2,81);a.rotation.y=.35,a.scale.set(1,1,.61),wr(a,n,0,0,-4,25.2,25.4,22);let o=r(Ln(a),"Gaze"+s);wr(o,pn(16774639),0,0,0,24,24,24);let l=oi(48,14,(u,f)=>{let p=-2*It*u,m=f*18.7;return[m*sn(p),m*ut(p),Xl(24.4**2-m*m)]});for(let u=0;u<l.attributes.position.count;u++){let f=l.attributes.position;l.attributes.uv.setXY(u,.5+f.getX(u)/37.4,.5+f.getY(u)/37.4)}l.computeVertexNormals(),cn(o,l,t);let c=[];for(let u of[1,-1]){let f=r(Ln(a),(u>0?"Upper":"Lower")+s);c.push(f);let p=(y,d,h)=>[h*ut(y),h*sn(y)*ut(d),h*sn(y)*sn(d)],m=oi(36,12,(y,d)=>p((y-.5)*It,u*d*1.65,24.95)),g=pn(u>0?10178871:10900532);g.roughness=.76,g.side=xt,cn(f,m,g),Ar(f,n,u>0?1.25:.6,...Array.from({length:19},(y,d)=>p((d/18-.5)*It,0,25.1))),u>0&&Ar(f,n,.9,[20,0,15],[23,0,11],[26,1,6],[28,3,4])}return{globe:o,lids:c}}function tS(i,e,t){let n=Ln(i,0,62,79);n.rotation.x=-.63;let r=new or;r.moveTo(0,-23);for(let[o,l,c,u,f,p]of[[7,-10,15,-12,21,-6],[41,-10,39,20,16,15],[10,23,-10,23,-16,15],[-39,20,-41,-10,-21,-6],[-15,-12,-7,-10,0,-23]])r.bezierCurveTo(o,l,c,u,f,p);cn(n,new ts(r,{steps:1,depth:3,bevelSize:1,bevelThickness:1,bevelSegments:2}),t);let s=new Qn(r.getPoints(10).map(o=>new Wu(o.x,o.y,4)),!0);cn(n,new ns(s,96,1.2,8,!0),e);for(let o of[-1,1])Ar(n,e,1.15,[21*o,-6,4],[19*o,0,4],[23*o,3,4],[25*o,1,4],[24*o,0,4]);wr(n,e,0,4,6,8,8,6);let a=oi(24,18,(o,l)=>{let c=2*o-1,u=ut(o*It)**.48;return[17*c,8*c*c+6*u*sn(2*It*l),10-6*u*ut(2*It*l)]});cn(n,a,e)}function nS(i,e,t){let n=Ln(i,0,-31,110),r=new or;r.moveTo(0,-7),r.bezierCurveTo(3,-3,17,1,14,6),r.bezierCurveTo(12,10,6,5,0,5),r.bezierCurveTo(-6,5,-12,10,-14,6),r.bezierCurveTo(-17,1,-3,-3,0,-7),cn(n,new ts(r,{depth:2,bevelSize:1.8,bevelThickness:2,bevelSegments:5}),e);for(let c of[-1,1])wr(n,pn(11358267),c*8,.4,3.7,4.3,1.3,1).rotation.z=c*.47;Ar(i,pn(9062713),.65,[0,-36,112],[0,-39,110],[0,-43,108]);function s(c,u,f,p){let m=2*c-1,g=m*(26+4*p),y=ut(It*c),d=-43-4*ut(It*_r(m))+(3+6*p)*m*m-(1.9+18*f)*y*u;return[g,d,xs(g,d)+1.85]}let a=oi(32,8,(c,u)=>s(c,1-u,0,0));a.morphAttributes.position=[[1,0],[0,1]].map(([c,u])=>oi(32,8,(f,p)=>s(f,1-p,c,u)).attributes.position);let o=[];for(let c=0;c<=8;c++)for(let u=0;u<=32;u++){let f=In(ut(It*u/32)-c*.18,.28,.66);o.push(.08+.61*f,.013+.13*f,.01+.14*f)}a.setAttribute("color",new je(o,3));let l=pn(16777215,0,.75);return l.vertexColors=!0,t(cn(i,a,l),"Mouth","morphTargetInfluences")}function Ku(){let i=new Gt;i.name="Lucky",i.scale.setScalar(.001);let e=[],t=[];function n(S,x,M="quaternion"){return S.name=x,e.push([S,M]),S}let r=n(Ln(i,0,8),"Face"),s=pn(16760165,.52,.31),a=pn(8736813,.49,.32),o=pn(12264735,.29,.29),l=pn(16749951,.03,.38),c=pn(3741969),u=new Mn({color:16776434}),f=pn(16759964);f.emissive.set(16741201),f.emissiveIntensity=.85,jv(r),tS(r,s,o);let p=nS(r,l,n),m=pn(13741463,.12,.6);br(i,a,[[27,-119],[27,-93],[33,-90],[33,-80]]);for(let S=0;S<3;S++)br(i,S===1?c:s,[[26,0],[29,1],[29,3],[26,4]],0,-100-S*7);br(i,s,[[0,-154],[46,-154],[49,-152],[50,-149],[49,-146],[46,-145],[44,-122],[44,-117],[40,-114],[25,-114]]),br(i,o,[[48,-149],[50,-147],[50,-137],[48,-124],[45,-118],[41,-118]]);let g=Qv();for(let S of[-1,1]){let R=function(V,D,...q){let Y=new Qn(q.map(([H,re])=>new Wu(H,re,0)));Ar(x,V,D,...Y.getPoints(22).map(({x:H,y:re})=>[H,re,xs(H,re)+.1]))},x=Ln(r);x.scale.x=S;let M=S>0?"R":"L";Jv(x,s,o,a),R(m,.33,[48,86],[39,69],[29,49],[23,24],[22,1],[24,-12],[20,-21]),R(m,.34,[94,-32],[83,-41],[59,-46],[45,-52],[38,-69],[22,-98]),R(s,.95,[91,-35],[84,-40],[72,-44]),R(u,.55,[88,-37.5],[83,-40.5],[75,-43.4]);let w=n(Ln(x,92,49,-4),"Ear"+M),P=n(cn(w,g.geo,S>0?g.fabric.clone():g.fabric),"Silk"+M,"morphTargetInfluences"),N=Ln(x,88,44,40);N.rotation.y=.63,wr(N,a,0,0,0,22,24,13);let I=br(N,s,[[0,7],[17,7],[17,14],[16,17],[14,18],[13,17],[0,17]]);I.rotation.x=It/2,cn(N,new ki(9,9,2),o,0,0,17);let{globe:O,lids:C}=eS(x,S,$v(S),c,n,M),B=n(Ln(x,52,33,xs(52,33)+3.6),"Brow"+M);B.rotation.y=.54;let U=oi(20,10,(V,D)=>{let q=2.8*ut(It*V)**.55;return[(V-.5)*34,3*ut(It*V)-4*V+q*sn(D*2*It),-3*(2*V-1)**2-q*ut(D*2*It)]});cn(B,U,pn(6631453)),t.push({sign:S,ear:w,ribbon:P,globe:O,lids:C,brow:B});for(let V=0;V<3;V++){let D=60+V*5,q=-33+V*.4;wr(x,f,D,q,xs(D,q)+.5,1.5,3.9,1.6).rotation.z=.43}for(let[V,D]of[[0,0],[4,0],[-4,0],[2,4],[-2,4],[2,-4],[-2,-4]]){let q=57+V,Y=-60+D;wr(x,a,q,Y,xs(q,Y),1.3,1.3,1.3)}Ar(i,u,1.35,[S*18,-133,46.4],[S*25,-133,43],[S*32,-133,38])}let y,d,h;function _(){y=null}function b(S,x,M,R){(!y||d!==S||h!==x)&&(y=Vp(S,x),d=S,h=x);let w=y[R];r.quaternion.copy(w.q),r.rotateZ(M.tilt*It/180);let P=gs(M.grin*.006+w.smile*.78,0,1);p.morphTargetInfluences[0]=w.open,p.morphTargetInfluences[1]=P;for(let{sign:N,ear:I,ribbon:O,globe:C,lids:B,brow:U}of t){let V=N>0?w.earR:w.earL,D=N>0?w.right:w.left,q=1-(1-M.blink*.01)*(1-D)*(1-.13*w.smile),Y=(M.swing??100)*.01,H=-N*.66*r.quaternion.z;B[0].rotation.x=-1.16+1.27*q,B[1].rotation.x=.83-.73*q-.13*P*(1-q),C.rotation.set(-.015+.04*w.open,-.165-.026*P-.17*N*w.q.y,0),U.rotation.set(0,.54,.13*P-.16*w.open+N*.12*w.asym),I.rotation.set(-.05+Y*V.root*.44,.05*V.flex*Y,gs(M.ear*It/180+(V.root+H)*Y,-.175,1.42)),O.morphTargetInfluences[0]=gs(-V.flex*Y,0,1),O.morphTargetInfluences[1]=gs(V.flex*Y,0,1)}}let v=e.map(([S,x])=>S[x].clone?.()??S[x].slice());function A(S,x,M,R,w){b(S,x,M,R);let P=S.pts[R+1];if(P===void 0||!(w>S.pts[R]))return;let N=gs((w-S.pts[R])/(P-S.pts[R]),0,1);e.forEach(([I,O],C)=>{O==="quaternion"?v[C].copy(I[O]):v[C].splice(0,2,...I[O])}),b(S,x,M,R+1),e.forEach(([I,O],C)=>{if(O==="quaternion")I[O].slerp(v[C],1-N);else for(let B=0;B<2;B++)I[O][B]=dt.lerp(v[C][B],I[O][B],N)})}return{root:i,update:b,sample:A,tracks:e,invalidate:_}}var Te=i=>document.getElementById(i),Ct=(i,e)=>Te(i).hidden=!e,Ei=(i,e)=>i.classList.toggle("active",e),Zu=["pitch","yaw","roll","mix","blink","smile","brows","pucker"],Yu=["frequency","damping","kick","height","gravity","bounce"],ju=new Promise(i=>{try{let e=indexedDB.open("GNMStudioEdits",1);e.onupgradeneeded=()=>e.result.createObjectStore("models"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function iS(){let i=await ju;return i?new Promise(e=>{let t=i.transaction("models").objectStore("models").getAll();t.onsuccess=()=>e(new Map(t.result.map(n=>[n.key,n.state]))),t.onerror=()=>e(new Map)}):new Map}async function Kp({scene:i,model:e,camera:t,canvas:n,play:r,seek:s,frame:a,time:o,redraw:l,resize:c,notify:u,solid:f,portrait:p,viewMaterial:m}){let g=await iS(),y=new Map,d,h,_,b,v="view",A="raise",S=!1,x=1,M=!0,R=null,w,P,N=zl();i.add(N.mesh);let I=()=>v==="wear",O=new hr(16774635,16767935,1.12);O.visible=!1,i.add(O);let C={tilt:10,ear:0,swing:100,blink:0,grin:40},B={tilt:"tilt",ear:"ear",swing:"swing",lambBlink:"blink",grin:"grin"};function U(F){h.sheep={...C,...h.sheep,...F}}let V=!1,D=null,q,Y,H=f.clone();H.color.set(16777215),H.vertexColors=!0;let re=()=>v==="sculpt"||v==="rig"&&S&&h.bound,X=new Gt,ae=new Qr(new gt,new ar({color:7726288,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}));ae.renderOrder=9,X.add(ae);let pe=Np.map(()=>{let F=new Tt(new zi(.004,12,8),new Mn({depthTest:!1,depthWrite:!1,transparent:!0}));return F.renderOrder=10,X.add(F),F}),ge=new oa(.54,18,7265224,4284524);ge.material.transparent=!0,ge.material.opacity=.65,ge.visible=X.visible=!1,i.add(ge,X);let ve=new Mn({vertexColors:!0,side:xt}),Le=[2181518,5038546,16765784,16737601].map(F=>new He(F)),st=Array.from({length:256},(F,k)=>{let $=k/85,ie=Math.min(2,Math.floor($));return Le[ie].clone().lerp(Le[ie+1],$-ie)});function Ee(){b.undo.push(structuredClone(h)),b.undo.length>18&&b.undo.shift(),b.redo=[]}async function Je(){let F=_,k=h;g.set(F,k);let $=await ju,ie=J=>{_===F&&(Te("saved").textContent=J)};if(!$){ie("\u4EC5\u672C\u6B21\u4F1A\u8BDD");return}try{let J=$.transaction("models","readwrite");J.objectStore("models").put({key:F,state:k},F),J.oncomplete=()=>ie("\u5DF2\u4FDD\u5B58\u5230\u672C\u673A"),J.onabort=()=>ie("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}catch{ie("\u4EC5\u672C\u6B21\u4F1A\u8BDD")}}function tt(F){let k=Sr(h,F,d.pts);for(let[ie,J]of Zu.entries()){let ee=Te(J);if(ie<3){let[he,be]=x===4?[[-3,16],[-5,5],[-4,4]][ie]:x===2||x===3?[-30,30]:[[-45,45],[-65,65],[-45,45]][ie];ee.min=he,ee.max=be}ee.value=k[ie>=3?12+ie:x*3+ie]??0,de(ee)}let $=h.keys.some(ie=>ie.frame===F);Te("keyAdd").textContent=$?"\u66F4\u65B0\u5173\u952E\u5E27":"\u6DFB\u52A0\u5173\u952E\u5E27",Te("keyDel").disabled=Te("keyMove").disabled=!$,Te("keyFrame").value=F+1,document.querySelectorAll("[data-frame]").forEach(ie=>ie.classList.toggle("selected",+ie.dataset.frame===F)),document.querySelectorAll("#keyList button").forEach(ie=>Ei(ie,+ie.dataset.frame===F))}function le(F=a()){if(!d)return;if(N.mesh.visible=!1,P&&(P.root.visible=I()),I()){e.visible=ge.visible=X.visible=!1,O.visible=!0,w&&(w.root.visible=!1),l();return}if(e.visible=v!=="sheep",O.visible=!e.visible,w&&(w.root.visible=!e.visible),!e.visible){w??=Ku(),w.root.parent||i.add(w.root),w.sample(d,h,h.sheep||C,F,o()),X.visible=ge.visible=!1,l();return}w?.invalidate();let k=d.geo,$=k.attributes.position,ie=V?{...h,look:null}:h;d.evaluate(ie,F,$.array),$.needsUpdate=!0,k.computeVertexNormals(),k.computeBoundingSphere(),k.boundingBox=null,N.apply(ie.look,Ia(d.centers));let J=v==="rig"&&S&&h.bound;if((q!==d.tint||Y!==f.color.getHex())&&(D=Dp(d,ie.look,f.color),q=d.tint,Y=f.color.getHex()),v==="look"){let ee=Ip(d,Ca,(h.look||Ta()).target);Te("ratingValue").textContent=ee.value,Te("metrics").textContent="\u5747\u8861 "+ee.balance+" \xB7 \u8F6E\u5ED3 "+ee.match+" \xB7 \u5BBD\u5EA6\u6BD4 "+ee.ratio+"%"}if(J){k.attributes.color===D&&k.deleteAttribute("color"),k.attributes.color||k.setAttribute("color",new Et(new Float32Array($.count*3),3));let ee=k.attributes.color;for(let he=0;he<$.count;he++){let be=st[Math.round(255*d.weight(h,d.map[he],x))];ee.setXYZ(he,be.r,be.g,be.b)}ee.needsUpdate=!0}if(J||(D?k.setAttribute("color",D):k.deleteAttribute("color")),e.material=J?ve:D&&m()===f?H:m(),X.visible=h.bound&&M&&!J&&(v==="rig"||v==="keys"),X.visible){let ee=d.centers;ae.geometry.setFromPoints([ee[0],ee[1],ee[1],ee[2],ee[1],ee[3],ee[1],ee[4]]),ae.geometry.computeBoundingSphere(),pe.forEach((he,be)=>{he.position.copy(ee[be]),he.material.color.set(be===x?16759909:7599829),he.scale.setScalar(be===x?1.45:1)})}ge.visible=h.physics==="drop",ge.position.y=d.floor-1e-4,(v==="rig"||v==="keys")&&tt(F),l()}function de(F){F.parentElement.querySelector("output").textContent=F.value+F.dataset.unit}function me(F){r(!1),s(d.pts[F])}function Be(){Te("markers").replaceChildren(),Te("keyList").replaceChildren();function F(k,$){let ie=document.createElement("button");if(ie.dataset.frame=k.frame,ie.title=($?"\u51B2\u51FB":"\u5173\u952E\u5E27")+" \xB7 \u7B2C "+(k.frame+1)+" \u5E27",ie.setAttribute("aria-label",ie.title),ie.style.left=100*d.pts[k.frame]/d.end+"%",$&&(ie.className="hit"),ie.onclick=()=>me(k.frame),Te("markers").append(ie),!$){let J=document.createElement("button");J.dataset.frame=k.frame,J.textContent="\u25C6 "+(k.frame+1),J.onclick=ie.onclick,Te("keyList").append(J)}}h.keys.forEach(k=>F(k,!1)),h.physics==="spring"&&h.impulses.forEach(k=>F(k,!0))}function j(){let F=v!=="view",k=v==="sculpt",$=v==="rig",ie=v==="keys",J=v==="physics",ee=$&&S&&h.bound;document.body.classList.toggle("editing",F),document.body.classList.toggle("timeline",d.photo&&(v==="sheep"||ie||J||h.keys.length>0||h.physics!=="off")),document.body.classList.toggle("brushing",re()),re()||Ct("ring",!1);for(let be of Te("toolbox").children)Ei(be,be.dataset.tool===v),be.dataset.tool===v&&(Te("toolName").textContent=be.textContent.trim());document.body.classList.toggle("trying",I()),Ct("dressTools",I()),I()&&(P??=Gp({scene:i,portrait:p,redraw:l,notify:u}),nt(),P.enter(h.look));let he=v==="sheep";if(he&&(w??=Ku()),document.body.classList.toggle("lamb",he),Ct("sheepTools",he),Ct("lambPlay",he),he)for(let[be,z]of Object.entries(B))Te(be).value=h.sheep?.[z]??C[z],de(Te(be));Ct("clearEdit",!he),Ct("lookTools",v==="look"),v==="look"&&nt(),Ct("editor",F),Ct("brushTools",k||ee),Ct("brushType",k),Ct("symLabel",k),Ct("clearSculpt",k),Ct("rigTools",$||ie),Ct("bind",$),Ct("bound",h.bound||ie),Ct("boneMode",$),Ct("rotations",!ee),Ct("weightInfo",ee),Ct("mixLabel",!d.photo),Ct("keyTools",ie),Ct("physicsTools",J),Ct("spring",h.physics==="spring"),Ct("drop",h.physics==="drop"),Ct("simPlay",h.physics!=="off"),Te("skinExport").disabled=he||!h.bound,Te("bind").textContent=h.bound?"\u5DF2\u7ED1\u5B9A \xB7 \u89E3\u9664\u7ED1\u5B9A":"\u81EA\u52A8\u7ED1\u5B9A 5 \u6839\u9AA8\u9ABC",Ei(Te("bind"),h.bound),Ei(Te("poseMode"),!S),Ei(Te("weightMode"),S),Ei(Te("showBones"),M),Te("showBones").textContent=M?"\u9690\u85CF\u9AA8\u67B6":"\u663E\u793A\u9AA8\u67B6";for(let be of Te("simMode").children)Ei(be,be.dataset.sim===h.physics);for(let be of Yu)Te(be).value=h[be],de(Te(be));Te("curve").value=h.curve,Te("joint").value=x,Te("keyFrame").max=d.pts.length,Te("undo").disabled=!b.undo.length,Te("redo").disabled=!b.redo.length,Te("guide").textContent=he?"\u5C0F\u7F8A\u8DDF\u968F\u5F53\u524D\u5934\u50CF\u8F6C\u5934\u3001\u7728\u773C\u548C\u5F20\u5634\u3002\u53EF\u901A\u8FC7\u52A8\u753B\u5173\u952E\u5E27\u81EA\u5B9A\u4E49\u52A8\u4F5C\uFF0C\u6216\u5BFC\u51FA\u5C0F\u7F8A\u52A8\u753B GLB\u3002":v==="look"?"\u53C2\u6570\u4F5C\u7528\u4E8E\u6240\u6709\u5E27\u3002\u53D1\u675F\u4F1A\u8DDF\u968F\u5934\u90E8\u8FD0\u52A8\uFF0C\u5E74\u9F84\u6ED1\u5757\u8868\u793A\u6548\u679C\u5F3A\u5EA6\u3002\u957F\u6309\u5BF9\u6BD4\u53EF\u6682\u65F6\u9690\u85CF\u9020\u578B\u3002":k?"\u5DE6\u952E\u6D82\u62B9\uFF0CAlt \u62D6\u52A8\u65CB\u8F6C\u3002\u96D5\u523B\u504F\u79FB\u5E94\u7528\u4E8E\u6B64\u6A21\u578B\u7684\u6240\u6709\u5E27\u3002":ee?"\u5728\u8868\u9762\u6D82\u62B9\u589E\u52A0\u6240\u9009\u9AA8\u9ABC\u7684\u5F71\u54CD\uFF0C\u5176\u4ED6\u6743\u91CD\u81EA\u52A8\u5F52\u4E00\u5316\u3002":$?"\u81EA\u52A8\u6620\u5C04\u9888\u90E8\u3001\u5934\u90E8\u3001\u53CC\u773C\u53CA\u4F30\u7B97\u7684\u4E0B\u988C\u3002\u6A59\u8272\u4E3A\u5F53\u524D\u9AA8\u9ABC\uFF0C\u53EF\u70B9\u51FB\u5207\u6362\u3002":ie?"\u5728\u65F6\u95F4\u8F74\u5B9A\u4F4D\uFF0C\u8C03\u6574\u59FF\u6001\u5E76\u6DFB\u52A0\u9996\u4E2A\u5173\u952E\u5E27\u3002\u4E4B\u540E\u8C03\u6574\u4F1A\u81EA\u52A8\u63D2\u5165\u6216\u66F4\u65B0\u5173\u952E\u5E27\u3002":h.physics==="drop"?"\u6CBF\u7AD6\u76F4\u65B9\u5411\u81EA\u7531\u843D\u4F53\uFF0C\u6700\u4F4E\u70B9\u78B0\u649E\u5730\u9762\u540E\u53CD\u5F39\u3002":h.physics==="spring"?"\u5728\u5F53\u524D\u5E27\u65BD\u52A0\u51B2\u51FB\uFF0C\u9762\u988A\u6309\u963B\u5C3C\u5F39\u7C27\u6A21\u578B\u56DE\u5F39\u3002\u84DD\u70B9\u6807\u8BB0\u51B2\u51FB\u65F6\u523B\u3002":"\u9009\u62E9\u4E00\u79CD\u4EFF\u771F\uFF0C\u7ED3\u679C\u53EF\u9010\u5E27\u67E5\u770B\u6216\u70D8\u7119\u4E3A\u52A8\u753B GLB\u3002",Te("hint").textContent=re()?"\u5DE6\u952E\u6D82\u62B9 \xB7 Alt \u62D6\u52A8\u65CB\u8F6C \xB7 Ctrl+Z \u64A4\u9500":"\u62D6\u52A8\u65CB\u8F6C\u3000\xB7\u3000\u6EDA\u8F6E\u7F29\u653E\u3000\xB7\u3000\u53F3\u952E\u5E73\u79FB",Be(),c(),le()}function xe(){j(),Je()}function ue(F){r(!1),Ee(),F(),xe()}function Oe(F){let k=F?b.redo:b.undo,$=F?b.undo:b.redo;k.length&&(r(!1),$.push(h),h=k.pop(),S=!1,xe())}Te("undo").onclick=()=>Oe(!1),Te("redo").onclick=()=>Oe(!0),window.addEventListener("keydown",F=>{(F.ctrlKey||F.metaKey)&&F.code==="KeyZ"&&!R&&!I()&&F.target.type!=="number"&&(F.preventDefault(),Oe(F.shiftKey))}),Te("clearEdit").onclick=()=>ue(()=>{h=ps(),S=!1}),Te("clearSculpt").onclick=()=>ue(()=>h.offset.fill(0)),Te("resetWeight").onclick=()=>ue(()=>h.weights.clear()),Te("bind").onclick=()=>ue(()=>{h.bound=!h.bound,S=!1}),Te("poseMode").onclick=()=>{S=!1,j()},Te("weightMode").onclick=()=>{r(!1),S=!0,j()},Te("showBones").onclick=()=>{M=!M,j()};function Ue(F){x=F,Te("joint").value=F,le()}Te("joint").onchange=()=>{Ue(+Te("joint").value),Te("joint").blur()};for(let F of Te("toolbox").children)F.onclick=()=>{let k=I();V=!1,r(!1),v=F.dataset.tool,I()!==k&&Te("reset").click(),v==="look"&&Te("modes").firstElementChild.click(),S=!1,v==="keys"&&!h.bound&&(Ee(),h.bound=!0,Je()),j(),document.querySelector("aside").scrollTop=0};for(let F of Te("brushType").children)F.onclick=()=>{A=F.dataset.brush;for(let k of Te("brushType").children)Ei(k,k===F)};for(let F of["radius","pressure"])Te(F).oninput=()=>de(Te(F)),de(Te(F));function ze(F,k){h.keys=h.keys.filter($=>$.frame!==F),h.keys.push({frame:F,pose:k}),h.keys.sort(($,ie)=>$.frame-ie.frame)}function G(F){h.keys.length?ze(a(),F):h.pose=F}for(let F of[...Zu,...Yu]){let k=Te(F),$=!1;k.oninput=()=>{if(r(!1),$||(Ee(),$=!0),Yu.includes(F))h[F]=+k.value;else{let ie=Sr(h,a(),d.pts),J=Zu.indexOf(F);ie[J>=3?12+J:x*3+J]=+k.value,h.bound=!0,G(ie)}de(k),F==="height"&&c(),le()},k.onchange=()=>{$&&($=!1,xe())}}Te("zero").onclick=()=>ue(()=>G(kl())),Te("keyAdd").onclick=()=>ue(()=>{h.bound=!0,ze(a(),Sr(h,a(),d.pts))}),Te("keyDel").onclick=()=>ue(()=>{h.keys=h.keys.filter(F=>F.frame!==a()),h.keys.length||(h.pose=kl())}),Te("curve").onchange=()=>ue(()=>h.curve=Te("curve").value),Te("keyMove").onclick=()=>{let F=+Te("keyFrame").value-1;if(!Number.isInteger(F)||F<0||F>=d.pts.length||h.keys.some(k=>k.frame===F))return u("\u8BF7\u8F93\u5165\u8303\u56F4\u5185\u672A\u5360\u7528\u7684\u5E27\u53F7");ue(()=>{h.keys.find(k=>k.frame===a()).frame=F,h.keys.sort((k,$)=>k.frame-$.frame)}),me(F)},Te("keyPrev").onclick=()=>me(h.keys.filter(F=>F.frame<a()).at(-1)?.frame??0),Te("keyNext").onclick=()=>me(h.keys.find(F=>F.frame>a())?.frame??d.pts.length-1);for(let F of Te("simMode").children)F.onclick=()=>{ue(()=>{h.physics=F.dataset.sim,h.physics==="spring"&&!h.impulses.length&&h.impulses.push({frame:0,kick:h.kick})}),me(0)};Te("impulse").onclick=()=>{a()===d.pts.length-1&&me(0),ue(()=>{h.impulses=h.impulses.filter(F=>F.frame!==a()),h.impulses.push({frame:a(),kick:h.kick})}),r(!0)},Te("clearHits").onclick=()=>ue(()=>h.impulses=[]),Te("simPlay").onclick=()=>{me(0),r(!0)};for(let[F,k]of Object.entries(B)){let $=Te(F),ie=!1;$.oninput=()=>{ie||(Ee(),ie=!0),U({[k]:+$.value}),de($),le()},$.onchange=()=>{ie&&(ie=!1,xe())}}let ne={cute:{tilt:18,ear:7,blink:0,grin:80},laugh:{tilt:-6,ear:24,blink:90,grin:100},listen:{tilt:0,ear:65,blink:0,grin:20}};for(let F of document.querySelectorAll("[data-lamb]"))F.onclick=()=>ue(()=>U(ne[F.dataset.lamb]));Te("lambReset").onclick=()=>ue(()=>delete h.sheep),Te("lambPlay").onclick=()=>{me(0),r(!0)};let se={slim:{width:-75},full:{width:75},pretty:{beauty:78},young:{age:-85},old:{age:90}},_e=["#201c21","#654031","#bb7942","#ead5af","#a73645","#6652aa"],fe=F=>h.look={...Ta(),...h.look,...F};function nt(){let F={...Ta(),...h.look};for(let k in F){let $=Te(k);$.value=F[k],$.type==="range"&&de($)}Ct("lengthRow",Mr.includes(F.cut)),Ct("bangsRow",Mr.includes(F.cut)),Ct("hairOptions",F.cut!=="none");for(let k of document.querySelectorAll("[data-dye]"))Ei(k,k.dataset.dye===F.dye)}for(let F of document.querySelectorAll("[data-preset]"))F.onclick=()=>ue(()=>fe(se[F.dataset.preset]));for(let F of _e){let k=document.createElement("button");k.dataset.dye=F,k.title=F,k.style.background=F,k.onclick=()=>ue(()=>fe({dye:F})),Te("dyes").insertBefore(k,Te("dye"))}for(let F of Object.keys(Ta())){let k=Te(F),$=!1;if(F==="cut"){k.onchange=()=>ue(()=>fe({cut:k.value}));continue}k.oninput=()=>{$||(r(!1),Ee(),$=!0),fe({[F]:F==="dye"?k.value:+k.value}),k.type==="range"&&de(k),F==="hairLength"&&c(),le()},k.onchange=()=>{$&&($=!1,xe())}}Te("repair").onclick=()=>ue(()=>fe({cut:"part",line:6,volume:65})),Te("shuffleLook").onclick=()=>ue(()=>{let F=k=>k[Math.floor(Math.random()*k.length)];fe({cut:F(["crop","back","fringe","part",...Mr]),dye:F(_e),width:F([-50,0,50]),beauty:F([20,60,90]),age:F([-60,0,60])})}),Te("resetLook").onclick=()=>ue(()=>delete h.look),Te("compareLook").onpointerdown=F=>{F.target.setPointerCapture(F.pointerId),V=!0,le()},Te("compareLook").onlostpointercapture=()=>{V=!1,le()};let Ae=new aa,Ke=new ye,L=Te("ring");function T(F){let k=n.getBoundingClientRect(),$=F.clientX-k.left,ie=F.clientY-k.top;if(Ke.set($/k.width*2-1,1-2*ie/k.height),Ae.setFromCamera(Ke,t),re()){let J=2*+Te("radius").value*.001*k.height*t.zoom/(t.top-t.bottom);Object.assign(L.style,{left:$+"px",top:ie+"px",height:J+"px",width:J+"px"}),Ct("ring",!F.altKey)}}function Z(F,k){let $=+Te("pressure").value/100;d.brush(h,F,S?"weight":A,+Te("radius").value*.001,$,!S&&Te("sym").checked,x,k),le()}n.addEventListener("pointerdown",F=>{if(F.button!==0||F.altKey||R)return;if(T(F),X.visible){let $=Ae.intersectObjects(pe,!1)[0];if($){F.stopImmediatePropagation(),Ue(pe.indexOf($.object));return}}if(!re())return;let k=Ae.intersectObject(e,!1)[0];k&&(F.stopImmediatePropagation(),F.preventDefault(),r(!1),n.setPointerCapture(F.pointerId),Ee(),R={id:F.pointerId,point:k.point,plane:new on().setFromNormalAndCoplanarPoint(Ae.ray.direction,k.point)},(A!=="grab"||S)&&Z(k.point))},!0),n.addEventListener("pointermove",F=>{if(re()&&(T(F),!(!R||R.id!==F.pointerId)))if(F.stopImmediatePropagation(),A==="grab"&&!S){let k=Ae.ray.intersectPlane(R.plane,new W);if(!k)return;Z(R.point,k.clone().sub(R.point).toArray()),R.point=k}else{let k=Ae.intersectObject(e,!1)[0];k&&Z(k.point)}},!0),n.addEventListener("pointerleave",()=>Ct("ring",!1));for(let F of["pointerup","lostpointercapture","pointercancel"])n.addEventListener(F,k=>{R?.id===k.pointerId&&(R=null,k.stopImmediatePropagation(),xe())},!0);return{attach(F,k,$,ie,J,ee){V=!1,_=F+(k?"-photo":"-motion"),h=g.get(_)||ps(),y.has(_)||y.set(_,{undo:[],redo:[]}),b=y.get(_),x=1;for(let he of[h.pose,...h.keys.map(be=>be.pose)]){for(;he.length<20;)he.push(0);he[12]=dt.clamp(he[12],-3,16),he[13]=dt.clamp(he[13],-5,5),he[14]=dt.clamp(he[14],-4,4)}d=new hs(F,$,ie,J,k),d.end=ee,S=!1,Te("saved").textContent=g.has(_)?"\u5DF2\u6062\u590D\u7F16\u8F91":"\u672A\u4FEE\u6539",v==="keys"&&!h.bound&&(v="view"),j()},render:le,drive:F=>P?.drive(F),async forget(F){let k=F+"-photo";y.delete(k),g.delete(k);let $=await ju;$&&await new Promise((ie,J)=>{let ee=$.transaction("models","readwrite");ee.objectStore("models").delete(k),ee.oncomplete=ie,ee.onabort=J})},colors:()=>D,sheep:()=>v==="sheep"?w.root:null,lambClip(){let F=w.tracks.map(()=>[]);for(let k=0;k<d.pts.length;k++)w.update(d,h,h.sheep||C,k),w.tracks.forEach(([$,ie],J)=>F[J].push(...$[ie].toArray?.()??$[ie]));return le(),new fr("Lucky",d.end,w.tracks.map(([k,$],ie)=>{let J=$==="quaternion"?ei:Gi;return new J(k.name+"."+$,[...d.pts,d.end],[...F[ie],...F[ie].slice(-F[ie].length/d.pts.length)])}))},painting:re,allowPlay:()=>!I()&&(!d.photo||document.body.classList.contains("timeline")),wear:()=>I()?P.root:null,hair:()=>N.mesh.visible?N.mesh:null,padding:()=>v==="sheep"||I()?0:(h?.physics==="drop"?h.height*.001:0)+(h?.look&&h.look.cut!=="none"?.035:0),extraLength:()=>!I()&&v!=="sheep"&&["long","wave","pony"].includes(h.look?.cut)?Math.max(.02,(h.look.cut==="long"?.115:h.look.cut==="wave"?.068:.035)+((h.look.hairLength??50)-50)*.0014):0,bake(){let F=new Float32Array(d.stride*d.pts.length),k=N.mesh.visible?{mesh:N.mesh,translations:[],rotations:[]}:null;for(let $=0;$<d.pts.length;$++)if(d.evaluate(h,$,F.subarray($*d.stride,($+1)*d.stride)),k){let ie=Ia(d.centers);k.translations.push(...new W().setFromMatrixPosition(ie).toArray()),k.rotations.push(...new Bt().setFromRotationMatrix(ie).toArray())}return le(),{all:F,piece:k}},skin(){let F=d.skinned(h,a(),e.material===ve?m():e.material);return N.mesh.visible&&F.skeleton.bones[1].attach(N.mesh.clone()),F}}}var Zp={type:"change"},Qu={type:"start"},jp={type:"end"},Kl=new vi,Yp=new on,rS=Math.cos(70*dt.DEG2RAD),Wt=new W,mn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ju=1e-6,Zl=class extends la{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new Bt,this._lastTargetPosition=new W,this._quat=new Bt().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ss,this._sphericalDelta=new ss,this._scale=1,this._panOffset=new W,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new W,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=aS.bind(this),this._onPointerDown=sS.bind(this),this._onPointerUp=oS.bind(this),this._onContextMenu=pS.bind(this),this._onMouseWheel=uS.bind(this),this._onKeyDown=fS.bind(this),this._onTouchStart=dS.bind(this),this._onTouchMove=hS.bind(this),this._onMouseDown=lS.bind(this),this._onMouseMove=cS.bind(this),this._interceptControlDown=mS.bind(this),this._interceptControlUp=gS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Zp),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),r<-Math.PI?r+=mn:r>Math.PI&&(r-=mn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Wt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<rS?this.object.lookAt(this.target):(Yp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(Yp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ju||this._lastTargetPosition.distanceToSquared(this.target)>Ju?(this.dispatchEvent(Zp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wt.copy(r).sub(this.target);let s=Wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function sS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function aS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function oS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jp),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function lS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Mt.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Qu)}function cS(i){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function uS(i){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(i.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jp))}function fS(i){this.enabled!==!1&&this._handleKeyDown(i)}function dS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(i),this.state=Mt.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(i),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Mt.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(Qu)}function hS(i){switch(this._trackPointer(i),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Mt.NONE}}function pS(i){this.enabled!==!1&&i.preventDefault()}function mS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jp={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},li=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(e){return new rf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new cf(e)}),this.register(function(e){return new uf(e)}),this.register(function(e){return new ff(e)}),this.register(function(e){return new df(e)}),this.register(function(e){return new af(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new lf(e)}),this.register(function(e){return new hf(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new mf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new xf(e)})}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}setTextureUtils(e){return this.textureUtils=e,this}parse(e,t,n,r){let s=new nf,a=[];for(let o=0,l=this.pluginCallbacks.length;o<l;o++)a.push(this.pluginCallbacks[o](s));s.setPlugins(a),s.setTextureUtils(this.textureUtils),s.writeAsync(e,t,r).catch(n)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,r,s,t)})}},pt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},$u="KHR_mesh_quantization",An={};An[Dt]=pt.NEAREST;An[ls]=pt.NEAREST_MIPMAP_NEAREST;An[da]=pt.NEAREST_MIPMAP_LINEAR;An[Kt]=pt.LINEAR;An[Ko]=pt.LINEAR_MIPMAP_NEAREST;An[wi]=pt.LINEAR_MIPMAP_LINEAR;An[En]=pt.CLAMP_TO_EDGE;An[Gr]=pt.REPEAT;An[Vr]=pt.MIRRORED_REPEAT;var Qp={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},xS=new He,$p=12,yS=1179937895,vS=2,em=8,SS=1313821514,MS=5130562;function Ci(i,e){return i.length===e.length&&i.every(function(t,n){return t===e[n]})}function _S(i){return new TextEncoder().encode(i).buffer}function bS(i){return Ci(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function wS(i,e,t){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let r=e;r<e+t;r++)for(let s=0;s<i.itemSize;s++){let a;i.itemSize>4?a=i.array[r*i.itemSize+s]:(s===0?a=i.getX(r):s===1?a=i.getY(r):s===2?a=i.getZ(r):s===3&&(a=i.getW(r)),i.normalized===!0&&(a=dt.normalize(a,i.array))),n.min[s]=Math.min(n.min[s],a),n.max[s]=Math.max(n.max[s],a)}return n}function tm(i){return Math.ceil(i/4)*4}function ef(i,e=0){let t=tm(i.byteLength);if(t!==i.byteLength){let n=new Uint8Array(t);if(n.set(new Uint8Array(i)),e!==0)for(let r=i.byteLength;r<t;r++)n[r]=e;return n.buffer}return i}function tf(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function AS(i,e){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let t;return e==="image/jpeg"?t=.92:e==="image/webp"&&(t=.8),i.convertToBlob({type:e,quality:t})}else return new Promise(t=>i.toBlob(t,e))}var nf=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r188"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(e){this.plugins=e}setTextureUtils(e){this.textureUtils=e}async writeAsync(e,t,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(e),await Promise.all(this.pending);let r=this,s=r.buffers,a=r.json;n=r.options;let o=r.extensionsUsed,l=r.extensionsRequired,c=new Blob(s,{type:"application/octet-stream"}),u=Object.keys(o),f=Object.keys(l);if(u.length>0&&(a.extensionsUsed=u),f.length>0&&(a.extensionsRequired=f),a.buffers&&a.buffers.length>0&&(a.buffers[0].byteLength=c.size),n.copyright&&(a.asset.copyright=n.copyright),n.binary===!0){let p=new FileReader;p.readAsArrayBuffer(c),p.onloadend=function(){let m=ef(p.result),g=new DataView(new ArrayBuffer(em));g.setUint32(0,m.byteLength,!0),g.setUint32(4,MS,!0);let y=ef(_S(JSON.stringify(a)),32),d=new DataView(new ArrayBuffer(em));d.setUint32(0,y.byteLength,!0),d.setUint32(4,SS,!0);let h=new ArrayBuffer($p),_=new DataView(h);_.setUint32(0,yS,!0),_.setUint32(4,vS,!0);let b=$p+d.byteLength+y.byteLength+g.byteLength+m.byteLength;_.setUint32(8,b,!0);let v=new Blob([h,d,y,g,m],{type:"application/octet-stream"}),A=new FileReader;A.readAsArrayBuffer(v),A.onloadend=function(){t(A.result)}}}else if(a.buffers&&a.buffers.length>0){let p=new FileReader;p.readAsDataURL(c),p.onloadend=function(){let m=p.result;a.buffers[0].uri=m,t(a)}}else t(a)}serializeUserData(e,t){if(Object.keys(e.userData).length===0)return;let n=this.options,r=this.extensionsUsed;try{let s=JSON.parse(JSON.stringify(e.userData));if(n.includeCustomExtensions&&s.gltfExtensions){t.extensions===void 0&&(t.extensions={});for(let a in s.gltfExtensions)t.extensions[a]=s.gltfExtensions[a],r[a]=!0;delete s.gltfExtensions}Object.keys(s).length>0&&(t.extras=s)}catch(s){console.warn("THREE.GLTFExporter: userData of '"+e.name+"' won't be serialized because of JSON.stringify error - "+s.message)}}getUID(e,t=!1){if(this.uids.has(e)===!1){let r=new Map;r.set(!0,this.uid++),r.set(!1,this.uid++),this.uids.set(e,r)}return this.uids.get(e).get(t)}isNormalizedNormalAttribute(e){if(this.cache.attributesNormalized.has(e))return!1;let n=new W;for(let r=0,s=e.count;r<s;r++)if(Math.abs(n.fromBufferAttribute(e,r).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(e){let t=this.cache;if(t.attributesNormalized.has(e))return t.attributesNormalized.get(e);let n=e.clone(),r=new W;for(let s=0,a=n.count;s<a;s++)r.fromBufferAttribute(n,s),r.x===0&&r.y===0&&r.z===0?r.setX(1):r.normalize(),n.setXYZ(s,r.x,r.y,r.z);return t.attributesNormalized.set(e,n),n}applyTextureTransform(e,t){let n=!1,r={};(t.offset.x!==0||t.offset.y!==0)&&(r.offset=t.offset.toArray(),n=!0),t.rotation!==0&&(r.rotation=t.rotation,n=!0),(t.repeat.x!==1||t.repeat.y!==1)&&(r.scale=t.repeat.toArray(),n=!0),n&&(e.extensions=e.extensions||{},e.extensions.KHR_texture_transform=r,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(e,t){if(e===t)return e;function n(m){return m.colorSpace===bt?function(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}:function(y){return y}}e instanceof Bi&&(e=await this.decompressTextureAsync(e)),t instanceof Bi&&(t=await this.decompressTextureAsync(t));let r=e?e.image:null,s=t?t.image:null,a=Math.max(r?r.width:0,s?s.width:0),o=Math.max(r?r.height:0,s?s.height:0),l=tf();l.width=a,l.height=o;let c=l.getContext("2d",{willReadFrequently:!0});c.fillStyle="#00ffff",c.fillRect(0,0,a,o);let u=c.getImageData(0,0,a,o);if(r){c.drawImage(r,0,0,a,o);let m=n(e),g=c.getImageData(0,0,a,o).data;for(let y=2;y<g.length;y+=4)u.data[y]=m(g[y]/256)*256}if(s){c.drawImage(s,0,0,a,o);let m=n(t),g=c.getImageData(0,0,a,o).data;for(let y=1;y<g.length;y+=4)u.data[y]=m(g[y]/256)*256}c.putImageData(u,0,0);let p=(e||t).clone();return p.source=new gi(l),p.colorSpace=Vn,p.channel=(e||t).channel,e&&t&&e.channel!==t.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),p}async buildNormalMapTextureAsync(e,t,n){e instanceof Bi&&(e=await this.decompressTextureAsync(e));let r=e.image,s=tf();s.width=r.width,s.height=r.height;let a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(r,0,0,s.width,s.height);let o=a.getImageData(0,0,s.width,s.height),l=o.data;for(let u=0;u<l.length;u+=4)t&&(l[u+0]=255-l[u+0]),n&&(l[u+1]=255-l[u+1]);a.putImageData(o,0,0);let c=e.clone();return c.source=new gi(s),c}async decompressTextureAsync(e,t=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(e,t)}processBuffer(e){let t=this.json,n=this.buffers;return t.buffers||(t.buffers=[{byteLength:0}]),n.push(e),0}processBufferView(e,t,n,r,s){let a=this.json;a.bufferViews||(a.bufferViews=[]);let o;switch(t){case pt.BYTE:case pt.UNSIGNED_BYTE:o=1;break;case pt.SHORT:case pt.UNSIGNED_SHORT:o=2;break;default:o=4}let l=e.itemSize*o;s===pt.ARRAY_BUFFER&&(l=Math.ceil(l/4)*4);let c=tm(r*l),u=new DataView(new ArrayBuffer(c)),f=0;for(let g=n;g<n+r;g++){for(let y=0;y<e.itemSize;y++){let d;e.itemSize>4?d=e.array[g*e.itemSize+y]:(y===0?d=e.getX(g):y===1?d=e.getY(g):y===2?d=e.getZ(g):y===3&&(d=e.getW(g)),e.normalized===!0&&(d=dt.normalize(d,e.array))),t===pt.FLOAT?u.setFloat32(f,d,!0):t===pt.INT?u.setInt32(f,d,!0):t===pt.UNSIGNED_INT?u.setUint32(f,d,!0):t===pt.SHORT?u.setInt16(f,d,!0):t===pt.UNSIGNED_SHORT?u.setUint16(f,d,!0):t===pt.BYTE?u.setInt8(f,d):t===pt.UNSIGNED_BYTE&&u.setUint8(f,d),f+=o}f%l!==0&&(f+=l-f%l)}let p={buffer:this.processBuffer(u.buffer),byteOffset:this.byteOffset,byteLength:c};return s!==void 0&&(p.target=s),s===pt.ARRAY_BUFFER&&(p.byteStride=l),this.byteOffset+=c,a.bufferViews.push(p),{id:a.bufferViews.length-1,byteLength:0}}processBufferViewImage(e){let t=this,n=t.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(r){let s=new FileReader;s.readAsArrayBuffer(e),s.onloadend=function(){let a=ef(s.result),o={buffer:t.processBuffer(a),byteOffset:t.byteOffset,byteLength:a.byteLength};t.byteOffset+=a.byteLength,r(n.bufferViews.push(o)-1)}})}processAccessor(e,t,n,r){let s=this.json,a={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},o;if(e.array.constructor===Float32Array)o=pt.FLOAT;else if(e.array.constructor===Int32Array)o=pt.INT;else if(e.array.constructor===Uint32Array)o=pt.UNSIGNED_INT;else if(e.array.constructor===Int16Array)o=pt.SHORT;else if(e.array.constructor===Uint16Array)o=pt.UNSIGNED_SHORT;else if(e.array.constructor===Int8Array)o=pt.BYTE;else if(e.array.constructor===Uint8Array)o=pt.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+e.array.constructor.name);if(n===void 0&&(n=0),(r===void 0||r===1/0)&&(r=e.count),r===0)return null;let l=wS(e,n,r),c;t!==void 0&&(c=e===t.index?pt.ELEMENT_ARRAY_BUFFER:pt.ARRAY_BUFFER);let u=this.processBufferView(e,o,n,r,c),f={bufferView:u.id,byteOffset:u.byteOffset,componentType:o,count:r,max:l.max,min:l.min,type:a[e.itemSize]};return e.normalized===!0&&(f.normalized=!0),s.accessors||(s.accessors=[]),s.accessors.push(f)-1}processImage(e,t,n,r="image/png"){if(e!==null){let s=this,a=s.cache,o=s.json,l=s.options,c=s.pending;a.images.has(e)||a.images.set(e,{});let u=a.images.get(e),f=r+":flipY/"+n.toString();if(u[f]!==void 0)return u[f];o.images||(o.images=[]);let p={mimeType:r},m=tf();m.width=Math.min(e.width,l.maxTextureSize),m.height=Math.min(e.height,l.maxTextureSize);let g=m.getContext("2d",{willReadFrequently:!0});if(n===!0&&(g.translate(0,m.height),g.scale(1,-1)),e.data!==void 0){t!==dn&&console.error("GLTFExporter: Only RGBAFormat is supported.",t),(e.width>l.maxTextureSize||e.height>l.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",e);let d=new Uint8ClampedArray(e.height*e.width*4);for(let h=0;h<d.length;h+=4)d[h+0]=e.data[h+0],d[h+1]=e.data[h+1],d[h+2]=e.data[h+2],d[h+3]=e.data[h+3];g.putImageData(new ImageData(d,e.width,e.height),0,0)}else if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&e instanceof OffscreenCanvas)g.drawImage(e,0,0,m.width,m.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");l.binary===!0?c.push(AS(m,r).then(d=>s.processBufferViewImage(d)).then(d=>{p.bufferView=d})):p.uri=Zr.getDataURL(m,r);let y=o.images.push(p)-1;return u[f]=y,y}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(e){let t=this.json;t.samplers||(t.samplers=[]);let n={magFilter:An[e.magFilter],minFilter:An[e.minFilter],wrapS:An[e.wrapS],wrapT:An[e.wrapT]};return t.samplers.push(n)-1}async processTextureAsync(e){let n=this.options,r=this.cache,s=this.json;if(r.textures.has(e))return r.textures.get(e);s.textures||(s.textures=[]),e instanceof Bi&&(e=await this.decompressTextureAsync(e,n.maxTextureSize));let a=e.userData.mimeType,o=this.processImage(e.image,e.format,e.flipY,a),l={sampler:this.processSampler(e)};a==="image/webp"?(l.extensions=l.extensions||{},l.extensions.EXT_texture_webp={source:o},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):l.source=o,e.name&&(l.name=e.name),await this._invokeAllAsync(async function(u){u.writeTexture&&await u.writeTexture(e,l)});let c=s.textures.push(l)-1;return r.textures.set(e,c),c}async processMaterialAsync(e,t){let n=this.cache,r=this.json,s=t!==void 0&&t.hasAttribute("tangent"),a=e.normalMap?e.uuid+":"+s:e.uuid;if(n.materials.has(a))return n.materials.get(a);if(e.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;r.materials||(r.materials=[]);let o={pbrMetallicRoughness:{}};e.isMeshStandardMaterial!==!0&&e.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let l=e.color.toArray().concat([e.opacity]);if(Ci(l,[1,1,1,1])||(o.pbrMetallicRoughness.baseColorFactor=l),e.isMeshStandardMaterial?(o.pbrMetallicRoughness.metallicFactor=e.metalness,o.pbrMetallicRoughness.roughnessFactor=e.roughness):(o.pbrMetallicRoughness.metallicFactor=0,o.pbrMetallicRoughness.roughnessFactor=1),e.metalnessMap||e.roughnessMap){let u=await this.buildMetalRoughTextureAsync(e.metalnessMap,e.roughnessMap),f={index:await this.processTextureAsync(u),texCoord:u.channel};this.applyTextureTransform(f,u),o.pbrMetallicRoughness.metallicRoughnessTexture=f}if(e.map){let u={index:await this.processTextureAsync(e.map),texCoord:e.map.channel};this.applyTextureTransform(u,e.map),o.pbrMetallicRoughness.baseColorTexture=u}if(e.emissive){let u=e.emissive;if(Math.max(u.r,u.g,u.b)>0&&(o.emissiveFactor=e.emissive.toArray()),e.emissiveMap){let p={index:await this.processTextureAsync(e.emissiveMap),texCoord:e.emissiveMap.channel};this.applyTextureTransform(p,e.emissiveMap),o.emissiveTexture=p}}if(e.normalMap){let u=e.normalScale,f=u.x<0,p=s?u.y<0:u.y>0,m=e.normalMap;if(f||p){n.normalMaps.has(e.normalMap)===!1&&n.normalMaps.set(e.normalMap,{});let y=n.normalMaps.get(e.normalMap),d=`${f}:${p}`;y[d]===void 0&&(y[d]=await this.buildNormalMapTextureAsync(e.normalMap,f,p)),m=y[d]}let g={index:await this.processTextureAsync(m),texCoord:e.normalMap.channel};Math.abs(u.x)!==1&&(g.scale=Math.abs(u.x)),this.applyTextureTransform(g,e.normalMap),o.normalTexture=g}if(e.aoMap){let u={index:await this.processTextureAsync(e.aoMap),texCoord:e.aoMap.channel};e.aoMapIntensity!==1&&(u.strength=e.aoMapIntensity),this.applyTextureTransform(u,e.aoMap),o.occlusionTexture=u}e.transparent?o.alphaMode="BLEND":e.alphaTest>0&&(o.alphaMode="MASK",o.alphaCutoff=e.alphaTest),e.side===xt&&(o.doubleSided=!0),e.name!==""&&(o.name=e.name),this.serializeUserData(e,o),await this._invokeAllAsync(async function(u){u.writeMaterialAsync&&await u.writeMaterialAsync(e,o)});let c=r.materials.push(o)-1;return n.materials.set(a,c),c}async processMeshAsync(e){let t=this.cache,n=this.json,r=[e.geometry.uuid];if(Array.isArray(e.material))for(let v=0,A=e.material.length;v<A;v++)r.push(e.material[v].uuid);else r.push(e.material.uuid);let s=r.join(":");if(t.meshes.has(s))return t.meshes.get(s);let a=e.geometry,o;e.isLineSegments?o=pt.LINES:e.isLineLoop?o=pt.LINE_LOOP:e.isLine?o=pt.LINE_STRIP:e.isPoints?o=pt.POINTS:o=e.material.wireframe?pt.LINES:pt.TRIANGLES;let l={},c={},u=[],f=[],p={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},m=a.getAttribute("normal");m!==void 0&&!this.isNormalizedNormalAttribute(m)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),a.setAttribute("normal",this.createNormalizedNormalAttribute(m)));let g=null;for(let v in a.attributes){if(v.slice(0,5)==="morph")continue;let A=a.attributes[v];if(v=p[v]||v.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(v)&&!v.startsWith("_")&&(v="_"+v),t.attributes.has(this.getUID(A))){c[v]=t.attributes.get(this.getUID(A));continue}g=null;let x=A.array;v==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),g=li.Utils.toTypedBufferAttribute(A,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!v.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${v}" converted to type FLOAT.`),g=li.Utils.toTypedBufferAttribute(A,Float32Array));let M=this.processAccessor(g||A,a);M!==null&&(v.startsWith("_")||this.detectMeshQuantization(v,A),c[v]=M,t.attributes.set(this.getUID(A),M))}if(m!==void 0&&a.setAttribute("normal",m),Object.keys(c).length===0)return null;if(e.morphTargetInfluences!==void 0&&e.morphTargetInfluences.length>0){let v=[],A=[],S={};if(e.morphTargetDictionary!==void 0)for(let x in e.morphTargetDictionary)S[e.morphTargetDictionary[x]]=x;for(let x=0;x<e.morphTargetInfluences.length;++x){let M={},R=!1;for(let w in a.morphAttributes){if(w!=="position"&&w!=="normal"){R||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),R=!0);continue}let P=a.morphAttributes[w][x],N=w.toUpperCase(),I=a.attributes[w];if(t.attributes.has(this.getUID(P,!0))){M[N]=t.attributes.get(this.getUID(P,!0));continue}let O=P.clone();if(!a.morphTargetsRelative)for(let C=0,B=P.count;C<B;C++)for(let U=0;U<P.itemSize;U++)U===0&&O.setX(C,P.getX(C)-I.getX(C)),U===1&&O.setY(C,P.getY(C)-I.getY(C)),U===2&&O.setZ(C,P.getZ(C)-I.getZ(C)),U===3&&O.setW(C,P.getW(C)-I.getW(C));M[N]=this.processAccessor(O,a),t.attributes.set(this.getUID(I,!0),M[N])}f.push(M),v.push(e.morphTargetInfluences[x]),e.morphTargetDictionary!==void 0&&A.push(S[x])}l.weights=v,A.length>0&&(l.extras={},l.extras.targetNames=A)}let y=Array.isArray(e.material);if(y&&a.groups.length===0)return null;let d=!1;if(y&&a.index===null){let v=[];for(let A=0,S=a.attributes.position.count;A<S;A++)v[A]=A;a.setIndex(v),d=!0}let h=y?e.material:[e.material],_=y?a.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let v=0,A=_.length;v<A;v++){let S={mode:o,attributes:c};if(this.serializeUserData(a,S),f.length>0&&(S.targets=f),a.index!==null){let M=this.getUID(a.index);(_[v].start!==void 0||_[v].count!==void 0)&&(M+=":"+_[v].start+":"+_[v].count),t.attributes.has(M)?S.indices=t.attributes.get(M):(S.indices=this.processAccessor(a.index,a,_[v].start,_[v].count),t.attributes.set(M,S.indices)),S.indices===null&&delete S.indices}let x=await this.processMaterialAsync(h[_[v].materialIndex],a);x!==null&&(S.material=x),u.push(S)}d===!0&&a.setIndex(null),l.primitives=u,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(v){v.writeMesh&&v.writeMesh(e,l)});let b=n.meshes.push(l)-1;return t.meshes.set(s,b),b}detectMeshQuantization(e,t){if(this.extensionsUsed[$u])return;let n;switch(t.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}t.normalized&&(n+=" normalized");let r=e.split("_",1)[0];Jp[r]&&Jp[r].includes(n)&&(this.extensionsUsed[$u]=!0,this.extensionsRequired[$u]=!0)}processCamera(e){let t=this.json;t.cameras||(t.cameras=[]);let n=e.isOrthographicCamera,r={type:n?"orthographic":"perspective"};return n?r.orthographic={xmag:(e.right-e.left)/(2*e.zoom),ymag:(e.top-e.bottom)/(2*e.zoom),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near}:r.perspective={aspectRatio:e.aspect,yfov:dt.degToRad(e.getEffectiveFOV()),zfar:e.far<=0?.001:e.far,znear:e.near<0?0:e.near},e.name!==""&&(r.name=e.name),t.cameras.push(r)-1}processAnimation(e,t){let n=this.json,r=this.nodeMap;n.animations||(n.animations=[]),e=li.Utils.mergeMorphTargetTracks(e.clone(),t);let s=e.tracks,a=[],o=[];for(let c=0;c<s.length;++c){let u=s[c],f=_t.parseTrackName(u.name),p=_t.findNode(t,f.nodeName),m=Qp[f.propertyName];if(f.objectName==="bones"&&(p.isSkinnedMesh===!0?p=p.skeleton.getBoneByName(f.objectIndex):p=void 0),!p||!m){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',u.name);continue}let g=1,y=u.values.length/u.times.length;m===Qp.morphTargetInfluences&&(y/=p.morphTargetInfluences.length);let d;u.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(d="CUBICSPLINE",y/=3):u.getInterpolation()===mi?d="STEP":d="LINEAR",o.push({input:this.processAccessor(new Et(u.times,g)),output:this.processAccessor(new Et(u.values,y)),interpolation:d}),a.push({sampler:o.length-1,target:{node:r.get(p),path:m}})}let l={name:e.name||"clip_"+n.animations.length,samplers:o,channels:a};return this.serializeUserData(e,l),n.animations.push(l),n.animations.length-1}processSkin(e){let t=this.json,n=this.nodeMap,r=t.nodes[n.get(e)],s=e.skeleton;if(s===void 0)return null;let a=e.skeleton.bones[0];if(a===void 0)return null;let o=[],l=new Float32Array(s.bones.length*16),c=new rt;for(let f=0;f<s.bones.length;++f)o.push(n.get(s.bones[f])),c.copy(s.boneInverses[f]),c.multiply(e.bindMatrix).toArray(l,f*16);return t.skins===void 0&&(t.skins=[]),t.skins.push({inverseBindMatrices:this.processAccessor(new Et(l,16)),joints:o,skeleton:n.get(a)}),r.skin=t.skins.length-1}async processNodeAsync(e){let t=this.json,n=this.options,r=this.nodeMap;if(t.nodes||(t.nodes=[]),e.pivot!==null)return await this._processNodeWithPivotAsync(e);let s={};if(n.trs){let o=e.quaternion.toArray(),l=e.position.toArray(),c=e.scale.toArray();Ci(o,[0,0,0,1])||(s.rotation=o),Ci(l,[0,0,0])||(s.translation=l),Ci(c,[1,1,1])||(s.scale=c)}else e.matrixAutoUpdate&&e.updateMatrix(),bS(e.matrix)===!1&&(s.matrix=e.matrix.elements);if(e.name!==""&&(s.name=String(e.name)),this.serializeUserData(e,s),e.isMesh||e.isLine||e.isPoints){let o=await this.processMeshAsync(e);o!==null&&(s.mesh=o)}else e.isCamera&&(s.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let a=t.nodes.push(s)-1;if(r.set(e,a),e.children.length>0){let o=[];for(let l=0,c=e.children.length;l<c;l++){let u=e.children[l];if(u.visible||n.onlyVisible===!1){let f=await this.processNodeAsync(u);f!==null&&o.push(f)}}o.length>0&&(s.children=o)}return await this._invokeAllAsync(function(o){o.writeNode&&o.writeNode(e,s)}),a}async _processNodeWithPivotAsync(e){let t=this.json,n=this.options,r=this.nodeMap,s=e.pivot,a={},o=e.quaternion.toArray(),l=[e.position.x+s.x,e.position.y+s.y,e.position.z+s.z],c=e.scale.toArray();Ci(o,[0,0,0,1])||(a.rotation=o),Ci(l,[0,0,0])||(a.translation=l),Ci(c,[1,1,1])||(a.scale=c),a.extras={pivot:s.toArray()},e.name!==""&&(a.name=String(e.name)),this.serializeUserData(e,a);let u=t.nodes.push(a)-1;r.set(e,u);let f={},p=[-s.x,-s.y,-s.z];if(Ci(p,[0,0,0])||(f.translation=p),e.isMesh||e.isLine||e.isPoints){let y=await this.processMeshAsync(e);y!==null&&(f.mesh=y)}else e.isCamera&&(f.camera=this.processCamera(e));e.isSkinnedMesh&&this.skins.push(e);let g=[t.nodes.push(f)-1];if(e.children.length>0){let y=[];for(let d=0,h=e.children.length;d<h;d++){let _=e.children[d];if(_.visible||n.onlyVisible===!1){let b=await this.processNodeAsync(_);b!==null&&y.push(b)}}y.length>0&&(f.children=y)}return a.children=g,await this._invokeAllAsync(function(y){y.writeNode&&y.writeNode(e,a)}),u}async processSceneAsync(e){let t=this.json,n=this.options;t.scenes||(t.scenes=[],t.scene=0);let r={};e.name!==""&&(r.name=e.name),t.scenes.push(r);let s=[];for(let a=0,o=e.children.length;a<o;a++){let l=e.children[a];if(l.visible||n.onlyVisible===!1){let c=await this.processNodeAsync(l);c!==null&&s.push(c)}}s.length>0&&(r.nodes=s),this.serializeUserData(e,r)}async processObjectsAsync(e){let t=new Fi;t.name="AuxScene";for(let n=0;n<e.length;n++)t.children.push(e[n]);await this.processSceneAsync(t)}async processInputAsync(e){let t=this.options;e=e instanceof Array?e:[e],await this._invokeAllAsync(function(r){r.beforeParse&&r.beforeParse(e)});let n=[];for(let r=0;r<e.length;r++)e[r]instanceof Fi?await this.processSceneAsync(e[r]):n.push(e[r]);n.length>0&&await this.processObjectsAsync(n);for(let r=0;r<this.skins.length;++r)this.processSkin(this.skins[r]);if(e.length===1)for(let r=0;r<t.animations.length;++r)this.processAnimation(t.animations[r],e[0]);else for(let r=0;r<e.length;r++){let s=t.animations[r]||[];for(let a=0;a<s.length;++a)this.processAnimation(s[a],e[r])}await this._invokeAllAsync(function(r){r.afterParse&&r.afterParse(e)})}async _invokeAllAsync(e){for(let t=0,n=this.plugins.length;t<n;t++)await e(this.plugins[t])}},rf=class{constructor(e){this.writer=e,this.name="KHR_lights_punctual"}writeNode(e,t){if(!e.isLight)return;if(!e.isDirectionalLight&&!e.isPointLight&&!e.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",e);return}let n=this.writer,r=n.json,s=n.extensionsUsed,a={};e.name&&(a.name=e.name),a.color=e.color.toArray(),a.intensity=e.intensity,e.isDirectionalLight?a.type="directional":e.isPointLight?(a.type="point",e.distance>0&&(a.range=e.distance)):e.isSpotLight&&(a.type="spot",e.distance>0&&(a.range=e.distance),a.spot={},a.spot.innerConeAngle=(1-e.penumbra)*e.angle,a.spot.outerConeAngle=e.angle),e.decay!==void 0&&e.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),e.target&&(e.target.parent!==e||e.target.position.x!==0||e.target.position.y!==0||e.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),s[this.name]||(r.extensions=r.extensions||{},r.extensions[this.name]={lights:[]},s[this.name]=!0);let o=r.extensions[this.name].lights;o.push(a),t.extensions=t.extensions||{},t.extensions[this.name]={light:o.length-1}}},sf=class{constructor(e){this.writer=e,this.name="KHR_materials_unlit"}async writeMaterialAsync(e,t){if(!e.isMeshBasicMaterial)return;let r=this.writer.extensionsUsed;t.extensions=t.extensions||{},t.extensions[this.name]={},r[this.name]=!0,t.pbrMetallicRoughness.metallicFactor=0,t.pbrMetallicRoughness.roughnessFactor=.9}},af=class{constructor(e){this.writer=e,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.clearcoat===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.clearcoatFactor=e.clearcoat,e.clearcoatMap){let a={index:await n.processTextureAsync(e.clearcoatMap),texCoord:e.clearcoatMap.channel};n.applyTextureTransform(a,e.clearcoatMap),s.clearcoatTexture=a}if(s.clearcoatRoughnessFactor=e.clearcoatRoughness,e.clearcoatRoughnessMap){let a={index:await n.processTextureAsync(e.clearcoatRoughnessMap),texCoord:e.clearcoatRoughnessMap.channel};n.applyTextureTransform(a,e.clearcoatRoughnessMap),s.clearcoatRoughnessTexture=a}if(e.clearcoatNormalMap){let a={index:await n.processTextureAsync(e.clearcoatNormalMap),texCoord:e.clearcoatNormalMap.channel};e.clearcoatNormalScale.x!==1&&(a.scale=e.clearcoatNormalScale.x),n.applyTextureTransform(a,e.clearcoatNormalMap),s.clearcoatNormalTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},of=class{constructor(e){this.writer=e,this.name="KHR_materials_dispersion"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.dispersion===0)return;let r=this.writer.extensionsUsed,s={};s.dispersion=e.dispersion,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},lf=class{constructor(e){this.writer=e,this.name="KHR_materials_iridescence"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.iridescence===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.iridescenceFactor=e.iridescence,e.iridescenceMap){let a={index:await n.processTextureAsync(e.iridescenceMap),texCoord:e.iridescenceMap.channel};n.applyTextureTransform(a,e.iridescenceMap),s.iridescenceTexture=a}if(s.iridescenceIor=e.iridescenceIOR,s.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,s.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,e.iridescenceThicknessMap){let a={index:await n.processTextureAsync(e.iridescenceThicknessMap),texCoord:e.iridescenceThicknessMap.channel};n.applyTextureTransform(a,e.iridescenceThicknessMap),s.iridescenceThicknessTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},cf=class{constructor(e){this.writer=e,this.name="KHR_materials_transmission"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.transmissionFactor=e.transmission,e.transmissionMap){let a={index:await n.processTextureAsync(e.transmissionMap),texCoord:e.transmissionMap.channel};n.applyTextureTransform(a,e.transmissionMap),s.transmissionTexture=a}t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},uf=class{constructor(e){this.writer=e,this.name="KHR_materials_volume"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.transmission===0)return;let n=this.writer,r=n.extensionsUsed,s={};if(s.thicknessFactor=e.thickness,e.thicknessMap){let a={index:await n.processTextureAsync(e.thicknessMap),texCoord:e.thicknessMap.channel};n.applyTextureTransform(a,e.thicknessMap),s.thicknessTexture=a}e.attenuationDistance!==1/0&&(s.attenuationDistance=e.attenuationDistance),s.attenuationColor=e.attenuationColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},ff=class{constructor(e){this.writer=e,this.name="KHR_materials_ior"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.ior===1.5)return;let r=this.writer.extensionsUsed,s={};s.ior=e.ior,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},df=class{constructor(e){this.writer=e,this.name="KHR_materials_specular"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.specularIntensity===1&&e.specularColor.equals(xS)&&!e.specularIntensityMap&&!e.specularColorMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.specularIntensityMap){let a={index:await n.processTextureAsync(e.specularIntensityMap),texCoord:e.specularIntensityMap.channel};n.applyTextureTransform(a,e.specularIntensityMap),s.specularTexture=a}if(e.specularColorMap){let a={index:await n.processTextureAsync(e.specularColorMap),texCoord:e.specularColorMap.channel};n.applyTextureTransform(a,e.specularColorMap),s.specularColorTexture=a}s.specularFactor=e.specularIntensity,s.specularColorFactor=e.specularColor.toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},hf=class{constructor(e){this.writer=e,this.name="KHR_materials_sheen"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.sheen==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.sheenRoughnessMap){let a={index:await n.processTextureAsync(e.sheenRoughnessMap),texCoord:e.sheenRoughnessMap.channel};n.applyTextureTransform(a,e.sheenRoughnessMap),s.sheenRoughnessTexture=a}if(e.sheenColorMap){let a={index:await n.processTextureAsync(e.sheenColorMap),texCoord:e.sheenColorMap.channel};n.applyTextureTransform(a,e.sheenColorMap),s.sheenColorTexture=a}s.sheenRoughnessFactor=e.sheenRoughness,s.sheenColorFactor=e.sheenColor.clone().multiplyScalar(e.sheen).toArray(),t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},pf=class{constructor(e){this.writer=e,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(e,t){if(!e.isMeshPhysicalMaterial||e.anisotropy==0)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.anisotropyMap){let a={index:await n.processTextureAsync(e.anisotropyMap),texCoord:e.anisotropyMap.channel};n.applyTextureTransform(a,e.anisotropyMap),s.anisotropyTexture=a}s.anisotropyStrength=e.anisotropy,s.anisotropyRotation=e.anisotropyRotation,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},mf=class{constructor(e){this.writer=e,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.emissiveIntensity===1)return;let r=this.writer.extensionsUsed,s={};s.emissiveStrength=e.emissiveIntensity,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},gf=class{constructor(e){this.writer=e,this.name="EXT_materials_bump"}async writeMaterialAsync(e,t){if(!e.isMeshStandardMaterial||e.bumpScale===1&&!e.bumpMap)return;let n=this.writer,r=n.extensionsUsed,s={};if(e.bumpMap){let a={index:await n.processTextureAsync(e.bumpMap),texCoord:e.bumpMap.channel};n.applyTextureTransform(a,e.bumpMap),s.bumpTexture=a}s.bumpFactor=e.bumpScale,t.extensions=t.extensions||{},t.extensions[this.name]=s,r[this.name]=!0}},xf=class{constructor(e){this.writer=e,this.name="EXT_mesh_gpu_instancing"}writeNode(e,t){if(!e.isInstancedMesh)return;let n=this.writer,r=e,s=new Float32Array(r.count*3),a=new Float32Array(r.count*4),o=new Float32Array(r.count*3),l=r.instanceColor?new Float32Array(r.count*3):null,c=new rt,u=new W,f=new Bt,p=new W,m=new He;for(let y=0;y<r.count;y++)r.getMatrixAt(y,c),c.decompose(u,f,p),u.toArray(s,y*3),f.toArray(a,y*4),p.toArray(o,y*3),l!==null&&(r.getColorAt(y,m),m.toArray(l,y*3));let g={TRANSLATION:n.processAccessor(new Et(s,3)),ROTATION:n.processAccessor(new Et(a,4)),SCALE:n.processAccessor(new Et(o,3))};l!==null&&(g._COLOR_0=n.processAccessor(new Et(l,3))),t.extensions=t.extensions||{},t.extensions[this.name]={attributes:g},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};li.Utils={insertKeyframe:function(i,e){let n=i.getValueSize(),r=new i.TimeBufferType(i.times.length+1),s=new i.ValueBufferType(i.values.length+n),a=i.createInterpolant(new i.ValueBufferType(n)),o;if(i.times.length===0){r[0]=e;for(let l=0;l<n;l++)s[l]=0;o=0}else if(e<i.times[0]){if(Math.abs(i.times[0]-e)<.001)return 0;r[0]=e,r.set(i.times,1),s.set(a.evaluate(e),0),s.set(i.values,n),o=0}else if(e>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-e)<.001)return i.times.length-1;r[r.length-1]=e,r.set(i.times,0),s.set(i.values,0),s.set(a.evaluate(e),i.values.length),o=r.length-1}else for(let l=0;l<i.times.length;l++){if(Math.abs(i.times[l]-e)<.001)return l;if(i.times[l]<e&&i.times[l+1]>e){r.set(i.times.slice(0,l+1),0),r[l+1]=e,r.set(i.times.slice(l+1),l+2),s.set(i.values.slice(0,(l+1)*n),0),s.set(a.evaluate(e),(l+1)*n),s.set(i.values.slice((l+1)*n),(l+2)*n),o=l+1;break}}return i.times=r,i.values=s,o},mergeMorphTargetTracks:function(i,e){let t=[],n={},r=i.tracks;for(let s=0;s<r.length;++s){let a=r[s],o=_t.parseTrackName(a.name),l=_t.findNode(e,o.nodeName);if(o.propertyName!=="morphTargetInfluences"||o.propertyIndex===void 0){t.push(a);continue}if(a.createInterpolant!==a.InterpolantFactoryMethodDiscrete&&a.createInterpolant!==a.InterpolantFactoryMethodLinear){if(a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),a=a.clone(),a.setInterpolation(Oi)}let c=l.morphTargetInfluences.length,u=l.morphTargetDictionary[o.propertyIndex];if(u===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+o.propertyIndex);let f;if(n[l.uuid]===void 0){f=a.clone();let m=new f.ValueBufferType(c*f.times.length);for(let g=0;g<f.times.length;g++)m[g*c+u]=f.values[g];f.name=(o.nodeName||"")+".morphTargetInfluences",f.values=m,n[l.uuid]=f,t.push(f);continue}let p=a.createInterpolant(new a.ValueBufferType(1));f=n[l.uuid];for(let m=0;m<f.times.length;m++)f.values[m*c+u]=p.evaluate(f.times[m]);for(let m=0;m<a.times.length;m++){let g=this.insertKeyframe(f,a.times[m]);f.values[g*c+u]=a.values[m]}}return i.tracks=t,i},toTypedBufferAttribute:function(i,e){let t=new Et(new e(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return t.array.set(i.array),t;for(let n=0,r=i.count;n<r;n++)for(let s=0;s<i.itemSize;s++)t.setComponent(n,s,i.getComponent(n,s));return t}};var Yl=class{parse(e){let t="",n=0,r=0,s=0,a=new W,o=new He,l=new W,c=new ye,u=[];function f(g){let y=0,d=0,h=0,_=g.geometry,b=new $e,v=_.getAttribute("position"),A=_.getAttribute("normal"),S=_.getAttribute("uv"),x=_.getAttribute("color"),M=_.getIndex();if(t+="o "+g.name+`
`,g.material&&g.material.name&&(t+="usemtl "+g.material.name+`
`),v!==void 0)for(let R=0,w=v.count;R<w;R++,y++)a.fromBufferAttribute(v,R),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z,x!==void 0&&(o.fromBufferAttribute(x,R),ft.workingToColorSpace(o,bt),t+=" "+o.r+" "+o.g+" "+o.b),t+=`
`;if(S!==void 0)for(let R=0,w=S.count;R<w;R++,h++)c.fromBufferAttribute(S,R),t+="vt "+c.x+" "+c.y+`
`;if(A!==void 0){b.getNormalMatrix(g.matrixWorld);for(let R=0,w=A.count;R<w;R++,d++)l.fromBufferAttribute(A,R),l.applyMatrix3(b).normalize(),t+="vn "+l.x+" "+l.y+" "+l.z+`
`}if(M!==null)for(let R=0,w=M.count;R<w;R+=3){for(let P=0;P<3;P++){let N=M.getX(R+P)+1;u[P]=n+N+(A||S?"/"+(S?r+N:"")+(A?"/"+(s+N):""):"")}t+="f "+u.join(" ")+`
`}else for(let R=0,w=v.count;R<w;R+=3){for(let P=0;P<3;P++){let N=R+P+1;u[P]=n+N+(A||S?"/"+(S?r+N:"")+(A?"/"+(s+N):""):"")}t+="f "+u.join(" ")+`
`}n+=y,r+=h,s+=d}function p(g){let y=0,d=g.geometry,h=g.type,_=d.getAttribute("position"),b=d.getIndex();if(t+="o "+g.name+`
`,_!==void 0)for(let v=0,A=_.count;v<A;v++,y++)a.fromBufferAttribute(_,v),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z+`
`;if(h==="Line"){if(t+="l ",b!==null)for(let v=0,A=b.count;v<A;v++){let S=b.getX(v)+1;t+=n+S+" "}else for(let v=1,A=_.count;v<=A;v++)t+=n+v+" ";t+=`
`}if(h==="LineSegments")if(b!==null)for(let v=0,A=b.count-1;v<A;v+=2){let S=b.getX(v)+1,x=b.getX(v+1)+1;t+="l "+(n+S)+" "+(n+x)+`
`}else for(let v=1,A=v+1,S=_.count;v<S;v+=2,A=v+1)t+="l "+(n+v)+" "+(n+A)+`
`;n+=y}function m(g){let y=0,d=g.geometry,h=d.getAttribute("position"),_=d.getAttribute("color");if(t+="o "+g.name+`
`,h!==void 0){for(let b=0,v=h.count;b<v;b++,y++)a.fromBufferAttribute(h,b),a.applyMatrix4(g.matrixWorld),t+="v "+a.x+" "+a.y+" "+a.z,_!==void 0&&(o.fromBufferAttribute(_,b),ft.workingToColorSpace(o,bt),t+=" "+o.r+" "+o.g+" "+o.b),t+=`
`;t+="p ";for(let b=1,v=h.count;b<=v;b++)t+=n+b+" ";t+=`
`}n+=y}return e.traverse(function(g){g.isMesh===!0&&f(g),g.isLine===!0&&p(g),g.isPoints===!0&&m(g)}),t}};var yf=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"}]];var vf=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];var Sf=[["path",{d:"m11 10 3 3"}],["path",{d:"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"}],["path",{d:"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"}]];var Mf=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];var _f=[["path",{d:"m6 9 6 6 6-6"}]];var Da=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];var bf=[["circle",{cx:"12",cy:"12",r:"10"}]];var wf=[["path",{d:"M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"}]];var Af=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Tf=[["path",{d:"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16"}]];var Ef=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var Cf=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];var Rf=[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]];var Pf=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];var If=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var Lf=[["circle",{cx:"11",cy:"4",r:"2"}],["circle",{cx:"18",cy:"8",r:"2"}],["circle",{cx:"20",cy:"16",r:"2"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z"}]];var Df=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var Nf=[["path",{d:"M22 17a10 10 0 0 0-20 0"}],["path",{d:"M6 17a6 6 0 0 1 12 0"}],["path",{d:"M10 17a2 2 0 0 1 4 0"}]];var Of=[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13"}]];var Ff=[["path",{d:"m17 2 4 4-4 4"}],["path",{d:"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{d:"m7 22-4-4 4-4"}],["path",{d:"M21 13v1a4 4 0 0 1-4 4H3"}]];var Uf=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Bf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]];var kf=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];var zf=[["path",{d:"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"}]];var Hf=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var jl=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];var Gf=[["path",{d:"M13.971 4.285A2 2 0 0 1 17 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z"}],["path",{d:"M21 20V4"}]];var Vf=[["path",{d:"M10.029 4.285A2 2 0 0 0 7 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}],["path",{d:"M3 4v16"}]];var qf=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var Wf=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87"}],["circle",{cx:"9",cy:"7",r:"4"}]];var Jl=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var Xf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var Kf=[["circle",{cx:"11",cy:"11",r:"8"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11"}]];var TS={Shirt:zf,PawPrint:Lf,Sparkles:jl,Brush:Sf,Bone:yf,Diamond:wf,Waves:Jl,MousePointer2:Cf,Undo2:qf,Redo2:Of,RotateCcw:Uf,Users:Wf,Box:vf,ChevronDown:_f,CircleHelp:Da,Camera:Mf,Download:Af,ZoomIn:Xf,ZoomOut:Kf,Scan:kf,Maximize:Ef,Mouse:Rf,ScanFace:Bf,Orbit:Pf,SlidersHorizontal:Hf,Circle:bf,Hexagon:Tf,Rainbow:Nf,StepBack:Gf,Play:Df,Pause:If,StepForward:Vf,Repeat:Ff},Ie=i=>document.getElementById(i);function im(i){let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("viewBox","0 0 24 24");for(let[t,n]of Object.entries({fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round"}))e.setAttribute(t,n);for(let[t,n]of TS[i]){let r=document.createElementNS(e.namespaceURI,t);for(let[s,a]of Object.entries(n))r.setAttribute(s,a);e.append(r)}return e}document.querySelectorAll("[data-i]").forEach(i=>i.replaceWith(im(i.dataset.i)));var nm;function ys(i){Ie("toast").hidden=!1,Ie("toast").textContent=i,clearTimeout(nm),nm=setTimeout(()=>Ie("toast").hidden=!0,2800)}function Tr(i,e){if(window.Android6M){let n=new FileReader;n.onload=()=>Android6M.save(e,n.result.split(",")[1]),n.readAsDataURL(i);return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function ES(){let i=new Ol({antialias:!0,alpha:!0});i.setPixelRatio(Math.min(devicePixelRatio,2));let e=Ie("viewport"),t=new Fi,n=new pr(-1,1,1,-1,.01,8);e.append(i.domElement),n.position.set(0,0,1);let r=new Zl(n,i.domElement);r.minZoom=.35,r.maxZoom=8,r.zoomSpeed=.85,r.rotateSpeed=.65;let s=new Gt;t.add(s),s.add(new hr(15332607,16377046,.52));for(let[ne,se,_e,fe,nt]of[[-3,4,4,2.1,16774893],[4,1,2,.58,12179711],[2,2,-3,3.4,14152703],[-2,-1,-2,1.2,11258351]]){let Ae=new sa(nt,fe);Ae.position.set(ne,se,_e),s.add(Ae)}s.children.forEach(ne=>ne.userData.base=ne.intensity);let a=new Yt({roughness:.73,side:xt}),o=new Mn({color:7791826,wireframe:!0}),l=new ea({side:xt}),c={solid:a,wire:o,normal:l},u=async ne=>{let se=await fetch(ne);if(!se.ok)throw Error(ne);return se.arrayBuffer()},f=async ne=>{let se=new Image;return se.src=ne,await se.decode(),se},p,m,g,y,d,h=a,_,b,v,A,S,x,M,R,w,P,N,I,O=new Tt(new gt,a);t.add(O),O.frustumCulled=!1;async function C(ne){let[se,_e,fe]=await Promise.all([u("mona/head.bin"),u("index.bin"),f("mona/portrait.webp")]),nt=Float32Array.from(new Int16Array(se,12,17821*3),Ae=>Ae/12e4);if(nt.length!==17821*3)throw Error("\u793A\u4F8B\u7F51\u683C\u4E0D\u5B8C\u6574");p=Float32Array.from(new Uint16Array(se,12+17821*6),Ae=>Ae/65535),m=Array.from(new Float32Array(se,0,3)),x?.dispose(),R?.dispose(),x=new gt,x.setAttribute("position",new Et(nt,3)),x.setIndex(new Et(new Uint16Array(_e),1)),x.computeVertexNormals(),R=x.clone(),S=nt,w=fe,P=[],I=ne,Ie("person").value=ne,Ie("source").value="photo",Ie("source").disabled=!0}await C("mona");let B={xyz:S,picture:w,origin:m,uv:p},U=Ie("ref").getContext("2d"),V=Ie("cube").firstElementChild.getContext("2d"),D=!0,q=-1,Y=!1,H=!0,re=0,X,ae=!0;function pe(){s.quaternion.copy(n.quaternion),i.render(t,n),ae=!1,V.clearRect(0,0,176,176);let ne=["X","Y","Z"].map((se,_e)=>{let fe=new W().setComponent(_e,1).applyQuaternion(n.quaternion.clone().invert());return{name:se,x:88+fe.x*56,y:88-fe.y*56,z:fe.z,c:["#fa9092","#81e8b3","#83beff"][_e]}}).sort((se,_e)=>se.z-_e.z);for(let{x:se,y:_e,name:fe,c:nt}of ne)V.strokeStyle=V.fillStyle=nt,V.lineWidth=3,V.beginPath(),V.moveTo(88,88),V.lineTo(se,_e),V.stroke(),V.beginPath(),V.arc(se,_e,15,0,7),V.fill(),V.fillStyle="#121a24",V.font="bold 19px sans-serif",V.textAlign="center",V.fillText(fe,se,_e+7)}function ge(){return g?.wear?.()&&document.body.classList.contains("seated")}window.addEventListener("posechange",()=>{ve(),Ie("reset").click()});function ve(){let ne=e.clientWidth,se=e.clientHeight;if(!ne||!se)return;i.setSize(ne,se,!1);let _e=ne/se,fe=g?.padding()||0,nt=g?.extraLength()||0,Ae=ge()?Math.max(.565,.382/_e):g?.wear?.()?Math.max(ne<741?1.29:1.02,.48/_e):g?.sheep?.()?Math.max(ne<741?.24:.195,.211/_e):(fe+nt)/2+Math.max(I==="xc"?.226:.198,.171/_e);Object.assign(n,{left:-Ae*_e,right:Ae*_e,top:Ae+(fe-nt)/2,bottom:-Ae+(fe-nt)/2}),n.updateProjectionMatrix(),ae=!0}new ResizeObserver(ve).observe(e),ve(),Ie("wearFaceZoom").onclick=()=>{if(Ie("reset").click(),ge()){r.target.y=n.position.y=.288,n.zoom=n.top/Math.max(.245,.21*n.top/n.right),n.updateProjectionMatrix(),r.update(),ae=!0;return}r.target.y=.675,n.position.y=.675,n.zoom=3.6,I==="mona"&&(n.position.x=.225,n.position.z=.974,Ie("view").textContent="\u8096\u50CF\u89C6\u56FE"),n.updateProjectionMatrix(),r.update(),ae=!0},Ie("wearFull").onclick=()=>Ie("reset").click(),r.addEventListener("change",()=>ae=!0),r.addEventListener("start",()=>{Ie("view").textContent="\u81EA\u7531\u89C6\u89D2",Ie("angles").querySelectorAll("button").forEach(ne=>ne.classList.remove("active"))});function Le(ne,se){Ie(ne).querySelectorAll("button").forEach(_e=>_e.classList.toggle("active",_e===se))}function st(ne){let se=+ne.dataset.angle*Math.PI/180;r.target.set(0,0,0),n.position.set(Math.sin(se),0,Math.cos(se)),n.zoom=1,n.updateProjectionMatrix(),r.update(),ae=!0,Ie("view").textContent=ne.textContent+"\u89C6\u56FE",Le("angles",ne)}Ie("angles").querySelectorAll("button").forEach(ne=>ne.onclick=()=>st(ne)),Ie("reset").onclick=()=>st(Ie("angles").firstElementChild),i.domElement.ondblclick=()=>{g?.painting()||Ie("reset").click()};for(let[ne,se]of[["plus",1.22],["minus",1/1.22]])Ie(ne).onclick=()=>{n.zoom=dt.clamp(n.zoom*se,.35,8),n.updateProjectionMatrix(),ae=!0};Ie("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),Ie("modes").querySelectorAll("button").forEach(ne=>ne.onclick=()=>{O.material=h=c[ne.dataset.mode],Le("modes",ne),g?.render(),ae=!0});for(let[ne,se]of[["\u74F7\u767D","#dce4f0"],["\u9676\u571F","#cd9579"],["\u9752\u7389","#83cfb5"],["\u96FE\u84DD","#8aaed6"],["\u77F3\u58A8","#657284"]]){let _e=document.createElement("button");_e.style.background=se,_e.title=ne,_e.setAttribute("aria-label",ne),_e.onclick=()=>{a.color.set(se),Ie("modes").firstElementChild.click(),Le("colors",_e),ae=!0},Ie("colors").append(_e)}Ie("colors").firstElementChild.click(),Ie("light").oninput=()=>{let ne=Ie("light").value;Ie("value").textContent=ne+"%",s.children.forEach(se=>se.intensity=se.userData.base*ne/100),ae=!0},Ie("grid").onclick=()=>{let ne=Ie("grid").classList.toggle("active");Ie("grid").setAttribute("aria-checked",ne),Ie("stage").classList.toggle("plain",!ne)};function Ee(ne){let se=0,_e=v;for(;_e-se>1;){let fe=se+_e>>1;_[fe]<=ne?se=fe:_e=fe}return se}function Je(ne,se,_e,fe,nt=!1,Ae=0){let L=nt?Math.min(N,300*fe/_e):N;ne.drawImage(P[Math.floor(se/25)],se%5*300,Math.floor(se%25/5)*N+(N-L)*.4,300,L,Ae,0,_e,fe)}function tt(ne){return"00:"+ne.toFixed(2).padStart(5,"0")}function le(ne){re=Math.max(0,Math.min(b,ne));let se=Ee(re),_e=se!==q;(_e||g.sheep())&&(q=se,g.render(se)),_e&&(D||Je(U,se,300,N),Ie("frame").textContent=se+1+" / "+v+" \u5E27"),Ie("time").innerHTML=tt(re)+" <span>/ "+tt(b)+"</span>",Ie("pin").style.left=100*re/b+"%",Ie("seek").value=1e4*re/b}function de(ne){Y=ne&&g.allowPlay(),Y&&re>=b&&le(0),X=performance.now(),Ie("play").replaceChildren(im(Y?"Pause":"Play")),Ie("play").setAttribute("aria-label",Y?"\u6682\u505C":"\u64AD\u653E")}Ie("play").onclick=()=>de(!Y),Ie("loop").onclick=()=>{H=!H,Ie("loop").classList.toggle("active",H)},Ie("seek").oninput=()=>{de(!1),le(b*Ie("seek").value/1e4)};for(let[ne,se]of[["prev",-1],["next",1]])Ie(ne).onclick=()=>{de(!1),le(_[Math.max(0,Math.min(v-1,q+se))])};function me(){let ne=Ie("strip"),se=ne.clientWidth;if(!se)return;ne.width=se*2,ne.height=92;let _e=ne.getContext("2d"),fe=Math.max(3,Math.round(se/54));for(let Ae=0;Ae<fe;Ae++){let Ke=Math.round(ne.width*Ae/fe),L=Math.round(ne.width*(Ae+1)/fe)-Ke-2;D?_e.drawImage(w,0,0,w.width,w.width,Ke,0,L,92):Je(_e,Ee((Ae+.5)*b/fe),L,92,!0,Ke)}Ie("ticks").replaceChildren();let nt=Math.min(Math.floor(b),se<520?4:7);for(let Ae=0;Ae<=nt;Ae++){let Ke=document.createElement("span");Ke.textContent=tt(Math.round(b*Ae/nt)).slice(0,5),Ie("ticks").append(Ke)}}new ResizeObserver(me).observe(Ie("strip"));function Be(){de(!1),D=Ie("source").value==="photo",document.body.classList.toggle("photo",D),O.geometry!==x&&O.geometry.dispose(),O.geometry=D?R.clone():x,_=D?Array.from({length:120},(se,_e)=>_e/30):y,v=_.length,b=D?4:d,q=0,re=0;let ne=O.geometry;Ie("stats").textContent=ne.attributes.position.count.toLocaleString()+" \u9876\u70B9   \xB7   "+((ne.index?.count||ne.attributes.position.count)/3).toLocaleString()+" \u4E09\u89D2\u9762",Ie("badge").textContent=D?"\u9759\u6001":"\u540C\u6B65",U.canvas.height=D?Math.round(300*w.height/w.width):N,D&&U.drawImage(w,0,0,300,U.canvas.height),g.attach(I,D,ne,S,_,b),q=-1,le(0),me(),Ie("reset").click(),ae=!0}g=await Kp({scene:t,model:O,camera:n,canvas:i.domElement,play:de,seek:le,frame:()=>Math.max(q,0),time:()=>re,redraw:()=>ae=!0,resize:ve,notify:ys,solid:a,portrait:()=>({person:I,photo:R,still:w,origin:m,faceUV:p,triangles:x.index.array}),viewMaterial:()=>h}),Be(),me();let j=od({template:B,editor:g,notify:ys,replace(ne,se,_e){g.wear()||document.querySelector("[data-tool=wear]").click(),I=ne,w=se,p=_e.uv,S=_e.xyz,m=_e.origin,R.dispose(),R=x.clone(),R.attributes.position.array.set(S),R.computeVertexNormals(),Ie("faceType").value="real",Be(),Ie("faceType").dispatchEvent(new Event("change")),document.querySelector("aside").scrollTop=0}});ld({faces:j,source:i.domElement,paint:pe,save:Tr,wear:()=>!!g.wear(),rotate:ne=>{n.position.sub(r.target).applyAxisAngle(n.up,ne).add(r.target),r.update()}});function xe(){let ne=location.hash.slice(1);([...document.querySelectorAll("[data-tool]")].find(_e=>_e.dataset.tool===ne)||document.querySelector("[data-tool=wear]")).click()}xe(),window.addEventListener("hashchange",xe),window.Android6M&&Ie("apk").remove();for(let ne of["support","wechat"])Ie(ne).onclick=()=>{Ie("qrTitle").textContent=ne==="support"?"\u6253\u8D4F \xB7 \u5FAE\u4FE1 / \u652F\u4ED8\u5B9D":"\u5FAE\u4FE1 \xB7 Spinor_T",Ie("qrImage").src=ne+".jpg",Ie("qr").showModal()};Ie("help").onclick=()=>document.querySelector("dialog").showModal(),Ie("close").onclick=()=>document.querySelector("dialog").close(),document.addEventListener("keydown",ne=>{if(document.querySelector("dialog[open]")||ne.ctrlKey||ne.altKey||ne.metaKey||["SELECT","INPUT"].includes(ne.target.tagName)&&ne.target.id!=="seek")return;let se={KeyR:"reset",KeyF:"full",Space:"play",ArrowLeft:"prev",ArrowRight:"next"}[ne.code];se&&(g.allowPlay()||["reset","full"].includes(se))&&(ne.preventDefault(),Ie(se).click())}),Ie("export").onclick=()=>{Ie("menu").hidden=!Ie("menu").hidden},document.addEventListener("click",ne=>{ne.target.closest("#export")||(Ie("menu").hidden=!0)});let ue=()=>"6M-",Oe=()=>ue()+(g.wear()?"\u8BD5\u8863\u642D\u914D":g.sheep()?"\u798F\u6C14\u5C0F\u7F8A-"+(q+1):D?I==="mona"?"\u8499\u5A1C\u4E3D\u838E":"\u6211\u7684\u5F62\u8C61":"\u8868\u60C5-"+(q+1));Ie("shot").onclick=()=>{pe();let ne=Oe();i.domElement.toBlob(se=>Tr(se,ne+".png"))};function Ue(ne){let se=g.colors();return ne.material=a.clone(),se&&(ne.geometry.setAttribute("color",se.clone()),ne.material.color.set(16777215),ne.material.vertexColors=!0),ne}function ze(){if(de(!1),g.wear())return g.wear().children.find(_e=>_e.visible).clone();if(g.sheep())return g.sheep().clone();let ne=O.geometry.clone();ne.deleteAttribute("color");let se=Ue(new Tt(ne,a));if(g.hair()){let _e=g.hair().clone();_e.material=_e.material.clone(),_e.material.map=null,se.add(_e)}return se}Ie("skinExport").onclick=async()=>{de(!1);let ne=Oe();try{let se=Ue(g.skin()),_e=await new li().parseAsync(se,{binary:!0,animations:se.animations});Tr(new Blob([_e]),ne+"-\u7ED1\u5B9A.glb"),ys("\u5DF2\u5BFC\u51FA\u9AA8\u9ABC\u4E0E\u8499\u76AE")}catch(se){console.error(se),ys("\u7ED1\u5B9A\u5BFC\u51FA\u5931\u8D25")}},Ie("obj").onclick=()=>{let ne=ze();g.sheep()?(ne.scale.setScalar(1),ne.updateMatrixWorld(!0)):(ne.scale.setScalar(1e3),ne.updateMatrixWorld(!0)),Tr(new Blob([new Yl().parse(ne)]),Oe()+"-\u6BEB\u7C73.obj")},Ie("glb").onclick=async()=>{let ne=Oe();Tr(new Blob([await new li().parseAsync(ze(),{binary:!0})]),ne+".glb")},Ie("anim").onclick=async()=>{if(de(!1),g.sheep()){let ne=g.lambClip(),se=await new li().parseAsync(g.sheep(),{binary:!0,animations:[ne]});Tr(new Blob([se]),ue()+"\u798F\u6C14\u5C0F\u7F8A\u52A8\u753B.glb");return}ys("\u6B63\u5728\u751F\u6210\u52A8\u753B GLB\u2026"),setTimeout(()=>{Tr(CS(g.bake(),O.geometry.index.array,_,b,a.color,g.colors()),ue()+(D?"\u9759\u6001\u59FF\u6001\u52A8\u753B.glb":"\u8868\u60C5\u52A8\u753B.glb")),ys("\u5DF2\u751F\u6210\u5B8C\u6574\u52A8\u753B")},60)};function G(ne){if(Y){let se=re+Math.max(0,ne-X)*parseFloat(Ie("speed").value)/1e3;X=ne,se>=b&&(H?se%=b:de(!1)),le(se)}ae&&pe(),requestAnimationFrame(G)}Ie("loading").hidden=!0,requestAnimationFrame(G)}ES().catch(i=>{console.error(i),Ie("loading").textContent="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u548C\u672C\u5730\u6587\u4EF6\uFF1A"+i.message});function CS({all:i,piece:e},t,n,r,s,a){let o=n.length,l=i.length/o,c=[],u=[],f=[],p=0;function m(S,x,M,R){let w=u.length;u.push({buffer:0,byteOffset:p,byteLength:S.byteLength,target:R});let P={bufferView:w,componentType:S instanceof Uint16Array?5123:5126,count:S.length/M,type:x};if(M===3){P.min=[1/0,1/0,1/0],P.max=[-1/0,-1/0,-1/0];for(let I=0;I<S.length;I++){let O=I%3;P.min[O]=Math.min(P.min[O],S[I]),P.max[O]=Math.max(P.max[O],S[I])}}c.push(S),p+=S.byteLength;let N=(4-p%4)%4;return N&&(c.push(new Uint8Array(N)),p+=N),f.push(P)-1}let g=i.slice(0,l),y={attributes:{POSITION:m(g,"VEC3",3,34962)},indices:m(t,"SCALAR",1,34963),material:0,targets:[]};a&&(y.attributes.COLOR_0=m(a.array,"VEC3",3,34962),s=new He(16777215));let d=new Float32Array((o+1)*(o-1));for(let S=1;S<o;S++){let x=i.slice(S*l,(S+1)*l);for(let M=0;M<l;M++)x[M]-=g[M];y.targets.push({POSITION:m(x,"VEC3",3,34962)}),d[S*(o-1)+S-1]=1}d[d.length-1]=1;let h=new Float32Array([...n,r]),_=m(h,"SCALAR",1),b=m(d,"SCALAR",1);Object.assign(f[_],{min:[0],max:[h[o]]});let v={asset:{version:"2.0",generator:"6M"},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:"GNM Head"}],meshes:[{primitives:[y],weights:Array(o-1).fill(0)}],materials:[{doubleSided:!0,pbrMetallicRoughness:{baseColorFactor:[...s.toArray(),1],metallicFactor:0,roughnessFactor:.73}}],animations:[{name:"Expression",samplers:[{input:_,output:b,interpolation:"STEP"}],channels:[{sampler:0,target:{node:0,path:"weights"}}]}],buffers:[{byteLength:p}],bufferViews:u,accessors:f};if(e){let S=e.mesh.geometry,x=S.attributes,M={POSITION:m(x.position.array,"VEC3",3,34962),NORMAL:m(x.normal.array,"VEC3",3,34962),COLOR_0:m(x.color.array,"VEC3",3,34962)};if(!(S.index.array instanceof Uint16Array))throw Error("\u53D1\u675F\u9876\u70B9\u8D85\u51FA\u7D22\u5F15\u8303\u56F4");v.meshes.push({primitives:[{attributes:M,indices:m(S.index.array,"SCALAR",1,34963),material:1}]}),v.materials.push({doubleSided:!0,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.64}}),v.nodes.push({name:"Hair",mesh:1,translation:e.translations.slice(0,3),rotation:e.rotations.slice(0,4)}),v.scenes[0].nodes.push(1);for(let[R,w,P]of[["translation",e.translations,3],["rotation",e.rotations,4]]){let N=m(new Float32Array([...w,...w.slice(-P)]),"VEC"+P,P),I=v.animations[0],O=I.samplers.length;I.samplers.push({input:_,output:N,interpolation:"STEP"}),I.channels.push({sampler:O,target:{node:1,path:R}})}v.buffers[0].byteLength=p}let A=JSON.stringify(v);for(;A.length%4;)A+=" ";return new Blob([new Uint32Array([1179937895,2,28+A.length+p,A.length,1313821514]),A,new Uint32Array([p,5130562]),...c],{type:"model/gltf-binary"})}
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
