(()=>{var Cr=Math.PI/180,ki=n=>Math.sin(n*Cr),Rr=n=>Math.cos(n*Cr);function Z0(n,t=35.68,e=139.76){let i=n/864e5-10957.5,s=(280.46+.9856474*i)%360,r=357.528+.9856003*i,o=s+1.915*ki(r)+.02*ki(2*r),a=23.439-4e-7*i,c=Math.atan2(Rr(a)*ki(o),Rr(o))/Cr,l=Math.asin(ki(a)*ki(o))/Cr,h=n/864e5%1*360-180+e+s-c;return{elevation:Math.asin(ki(t)*ki(l)+Rr(t)*Rr(l)*Rr(h))/Cr,morning:ki(h)<0}}var J0=["344368","1c2c50","0c1531","263552","1c2641","526589","99b4ed","879bcb","596781",.32,.87,0],$0=["bc8495","495989","192e5c","645977","343758","b18697","ecac9e","a5b1de","806b85",.62,1.02,0],K0=["ffb17a","917fa4","345689","b99392","686182","ffce91","ffad66","bdbee2","ad8e84",1.65,1.28,0],j0=["ffcfab","919dbe","466899","cca9a5","797ba0","ffe3c6","ffd0a3","c2cfee","a09bac",1.48,1.33,0],Q0=["ffdeab","69a5d4","235899","dac5af","828faa","fff0c5","ffd495","c8d9f6","bcb4ab",3.05,1.55,0],t1=["a8d7fb","259af0","0c4fc0","b5d5f2","74a8d6","fffcf5","fff6de","cce6ff","abb6c7",3.75,1.68,1];function ef(n){let{elevation:t,morning:e}=Z0(n),i=[[-11,J0],[-5,$0],[-.833,e?j0:K0],[7,Q0],[18,t1]],s=1;for(;s<i.length-1&&t>i[s][0];)s++;let[r,o]=i[s-1],[a,c]=i[s],l=Math.max(0,Math.min(1,(t-r)/(a-r))),h=l*l*(3-2*l);return o.map((f,d)=>{let u=(p,_)=>p+(_-p)*h;return d>=9?u(f,c[d]):[0,2,4].map(p=>u(parseInt(f.slice(p,p+2),16),parseInt(c[d].slice(p,p+2),16))/255)})}var Xf=0,xh=1,qf=2;var go=1,Yf=2,cr=3,Ln=0,je=1,Xe=2,ds=0,hr=1,_h=2,yh=3,vh=4,Zf=5;var ps=100,Jf=101,$f=102,Kf=103,jf=104,Qf=200,td=201,ed=202,nd=203,Mh=204,Sh=205,id=206,sd=207,rd=208,od=209,ad=210,ld=211,cd=212,hd=213,ud=214,Na=0,Ua=1,Fa=2,Hs=3,Oa=4,Ba=5,za=6,ka=7,xo=0,fd=1,dd=2,hi=0,bh=1,wh=2,Th=3,Ah=4,Eh=5,Rh=6,Ch=7;var Ih=300,Di=301,Zi=302,_o=303,yo=304,Ws=1e3,ti=1001,Ga=1002,De=1003,ml=1004;var Ph=1005;var fn=1006,pd=1007;var ms=1008;var _n=1009,Lh=1010,Dh=1011,ur=1012,gl=1013,Yn=1014,dn=1015,Zn=1016,xl=1017,_l=1018,gs=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,Jn=1023,ii=1026,ui=1027,yl=1028,vl=1029,Ji=1030,Ml=1031;var Sl=1033,vo=33776,Mo=33777,So=33778,bo=33779,bl=35840,wl=35841,Tl=35842,Al=35843,El=36196,Rl=37492,Cl=37496,Il=37488,Pl=37489,wo=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Gl=37816,Vl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,$l=36283,Kl=36284,To=36285,jl=36286;var Gr=2300,Va=2301,Pa=2302,rh=2303,oh=2400,ah=2401,lh=2402;var md=3200;var fr=0,gd=1,Ni="",Be="srgb",Vr="srgb-linear",Hr="linear",Me="srgb";var La=7680;var xd=519,_d=512,yd=513,vd=514,Bh=515,Md=516,Sd=517,zh=518,kh=519,bd=35044,Gh=35048;var Vh="300 es",In=2e3,Xs=2001;function e1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var n1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n1.Float16Array=Float16Array);function i1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wd(){let n=qs("canvas");return n.style.display="block",n}var nf={},Ys=null;function Hh(...n){let t="THREE."+n.shift();Ys?Ys("log",t,...n):console.log(t,...n)}function Td(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qt(...n){n=Td(n);let t="THREE."+n.shift();if(Ys)Ys("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Zt(...n){n=Td(n);let t="THREE."+n.shift();if(Ys)Ys("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ei(...n){let t=n.join(" ");t in nf||(nf[t]=!0,qt(...n))}function Ad(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ed={[Na]:Na,[Fa]:za,[Oa]:Oa,[Hs]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:Hs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sf=1234567,Gs=Math.PI/180,cs=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Wh(n,t){return(n%t+t)%t}function s1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function r1(n,t,e){return n!==t?(e-n)/(t-n):0}function Br(n,t,e){return(1-e)*n+e*t}function o1(n,t,e,i){return Br(n,t,1-Math.exp(-e*i))}function a1(n,t=1){return t-Math.abs(Wh(n,t*2)-t)}function l1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function c1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function h1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function u1(n,t){return n+Math.random()*(t-n)}function f1(n){return n*(.5-Math.random())}function d1(n){n!==void 0&&(sf=n);let t=sf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p1(n){return n*Gs}function m1(n){return n*cs}function g1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function x1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ao(n){return Math.pow(2,Math.floor(Math.log2(n)))}function _1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*p,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*p,a*l);break;case"ZYZ":n.set(c*p,c*u,a*h,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Cd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ve={DEG2RAD:Gs,RAD2DEG:cs,generateUUID:xs,clamp:ae,euclideanModulo:Wh,mapLinear:s1,inverseLerp:r1,lerp:Br,damp:o1,pingpong:a1,smoothstep:l1,smootherstep:c1,randInt:h1,randFloat:u1,randFloatSpread:f1,seededRandom:d1,degToRad:p1,radToDeg:m1,isPowerOfTwo:g1,ceilPowerOfTwo:x1,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:_1,normalize:Cd,denormalize:Rd},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||c!==d||l!==u||h!==p){let g=c*d+l*u+h*p+f*_;g<0&&(d=-d,u=-u,p=-p,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,a=Math.sin(a*v)/w,c=c*m+d*a,l=l*m+u*a,h=h*m+p*a,f=f*m+_*a}else{c=c*m+d*a,l=l*m+u*a,h=h*m+p*a,f=f*m+_*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-a*u,t[e+2]=l*p+h*u+a*d-c*f,t[e+3]=h*p-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),u=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new B,rf=new bn,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],_=s[0],g=s[3],m=s[6],v=s[1],w=s[4],S=s[7],I=s[2],T=s[5],y=s[8];return r[0]=o*_+a*v+c*I,r[3]=o*g+a*w+c*T,r[6]=o*m+a*S+c*y,r[1]=l*_+h*v+f*I,r[4]=l*g+h*w+f*T,r[7]=l*m+h*S+f*y,r[2]=d*_+u*v+p*I,r[5]=d*g+u*w+p*T,r[8]=d*m+u*S+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Qt,of=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function y1(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:t,whitePoint:i,transfer:Hr,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:of,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}var de=y1();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{As===void 0&&(As=qs("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=As}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v1=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ha.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var M1=0,Uc=new B,on=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=fn,o=ms,a=Jn,c=_n,l=n.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=xs(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ih;on.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,S=(u+1)/2,I=(m+1)/2,T=(h+d)/4,y=(f+_)/4,x=(p+g)/4;return w>S&&w>I?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=y/i):S>I?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=x/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=y/r,s=x/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=t,c.height=e,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Wa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Wr=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xa=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,c,l,h,f,d,u,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,u,p,_,g)}set(t,e,i,s,r,o,a,c,l,h,f,d,u,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=p+u*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,_=l*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,_=l*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+_,e[1]=c*f,e[5]=_*l+d,e[9]=u*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*c,u=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S1,t,b1)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Gi.crossVectors(i,Mn),Gi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Gi.crossVectors(i,Mn)),Gi.normalize(),jo.crossVectors(Mn,Gi),s[0]=Gi.x,s[4]=jo.x,s[8]=Mn.x,s[1]=Gi.y,s[5]=jo.y,s[9]=Mn.y,s[2]=Gi.z,s[6]=jo.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],_=i[6],g=i[10],m=i[14],v=i[3],w=i[7],S=i[11],I=i[15],T=s[0],y=s[4],x=s[8],b=s[12],M=s[1],A=s[5],P=s[9],R=s[13],E=s[2],U=s[6],k=s[10],O=s[14],z=s[3],D=s[7],G=s[11],N=s[15];return r[0]=o*T+a*M+c*E+l*z,r[4]=o*y+a*A+c*U+l*D,r[8]=o*x+a*P+c*k+l*G,r[12]=o*b+a*R+c*O+l*N,r[1]=h*T+f*M+d*E+u*z,r[5]=h*y+f*A+d*U+u*D,r[9]=h*x+f*P+d*k+u*G,r[13]=h*b+f*R+d*O+u*N,r[2]=p*T+_*M+g*E+m*z,r[6]=p*y+_*A+g*U+m*D,r[10]=p*x+_*P+g*k+m*G,r[14]=p*b+_*R+g*O+m*N,r[3]=v*T+w*M+S*E+I*z,r[7]=v*y+w*A+S*U+I*D,r[11]=v*x+w*P+S*k+I*G,r[15]=v*b+w*R+S*O+I*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],g=t[11],m=t[15],v=c*u-l*d,w=a*u-l*f,S=a*d-c*f,I=o*u-l*h,T=o*d-c*h,y=o*f-a*h;return e*(_*v-g*w+m*S)-i*(p*v-g*I+m*T)+s*(p*w-_*I+m*y)-r*(p*S-_*T+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],g=t[14],m=t[15],v=e*a-i*o,w=e*c-s*o,S=e*l-r*o,I=i*c-s*a,T=i*l-r*a,y=s*l-r*c,x=h*_-f*p,b=h*g-d*p,M=h*m-u*p,A=f*g-d*_,P=f*m-u*_,R=d*m-u*g,E=v*R-w*P+S*A+I*M-T*b+y*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/E;return t[0]=(a*R-c*P+l*A)*U,t[1]=(s*P-i*R-r*A)*U,t[2]=(_*y-g*T+m*I)*U,t[3]=(d*T-f*y-u*I)*U,t[4]=(c*M-o*R-l*b)*U,t[5]=(e*R-s*M+r*b)*U,t[6]=(g*S-p*y-m*w)*U,t[7]=(h*y-d*S+u*w)*U,t[8]=(o*P-a*M+l*x)*U,t[9]=(i*M-e*P-r*x)*U,t[10]=(p*T-_*S+m*v)*U,t[11]=(f*S-h*T-u*v)*U,t[12]=(a*b-o*A-c*x)*U,t[13]=(e*A-i*b+s*x)*U,t[14]=(_*w-p*I-g*v)*U,t[15]=(h*I-f*w+d*v)*U,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,p=r*f,_=o*h,g=o*f,m=a*f,v=c*l,w=c*h,S=c*f,I=i.x,T=i.y,y=i.z;return s[0]=(1-(_+m))*I,s[1]=(u+S)*I,s[2]=(p-w)*I,s[3]=0,s[4]=(u-S)*T,s[5]=(1-(d+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(p+w)*y,s[9]=(g-v)*y,s[10]=(1-(d+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length(),a=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zn.copy(this);let l=1/o,h=1/a,f=1/c;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=In,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===In)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Xs)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=In,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===In)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Xs)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Es=new B,zn=new ie,S1=new B(0,0,0),b1=new B(1,1,1),Gi=new B,jo=new B,Mn=new B,lf=new ie,cf=new bn,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w1=0,hf=new B,Rs=new bn,Mi=new ie,Qo=new B,Ir=new B,T1=new B,A1=new bn,uf=new B(1,0,0),ff=new B(0,1,0),df=new B(0,0,1),pf={type:"added"},E1={type:"removed"},Cs={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,ke=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new ri,i=new bn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Qt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(uf,t)}rotateY(t){return this.rotateOnAxis(ff,t)}rotateZ(t){return this.rotateOnAxis(df,t)}translateOnAxis(t,e){return hf.copy(t).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uf,t)}translateY(t){return this.translateOnAxis(ff,t)}translateZ(t){return this.translateOnAxis(df,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qo.copy(t):Qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ir,Qo,this.up):Mi.lookAt(Qo,Ir,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pf),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E1),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pf),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,T1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,A1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};ke.DEFAULT_UP=new B(0,1,0);var we=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new we,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new we,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new we,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new we;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=Wh(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return de.workingToColorSpace(sn.copy(this),t),Math.round(ae(sn.r*255,0,255))*65536+Math.round(ae(sn.g*255,0,255))*256+Math.round(ae(sn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Be){de.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(ss),kn.s===0&&(kn.h=ss.h),ss.s===0&&(ss.h=kn.h);let i=Br(kn.h,ss.h,e),s=Br(kn.s,ss.s,e),r=Br(kn.l,ss.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Gt;Gt.NAMES=Id;var Xr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new B,Si=new B,kc=new B,bi=new B,Is=new B,Ps=new B,mf=new B,Gc=new B,Vc=new B,Hc=new B,Wc=new Te,Xc=new Te,qc=new Te,Ks=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Gn.subVectors(s,e),Si.subVectors(i,e),kc.subVectors(t,e);let o=Gn.dot(Gn),a=Gn.dot(Si),c=Gn.dot(kc),l=Si.dot(Si),h=Si.dot(kc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,i),qc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wc,r.x),o.addScaledVector(Xc,r.y),o.addScaledVector(qc,r.z),o}static isFrontFacing(t,e,i,s){return Gn.subVectors(i,e),Si.subVectors(t,e),Gn.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Gn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,i),Ps.subVectors(r,i),Gc.subVectors(t,i);let c=Is.dot(Gc),l=Ps.dot(Gc);if(c<=0&&l<=0)return e.copy(i);Vc.subVectors(t,s);let h=Is.dot(Vc),f=Ps.dot(Vc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(i).addScaledVector(Is,o);Hc.subVectors(t,r);let u=Is.dot(Hc),p=Ps.dot(Hc);if(p>=0&&u<=p)return e.copy(r);let _=u*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(Ps,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return mf.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(mf,a);let m=1/(g+_+d);return o=_*m,a=d*m,e.copy(i).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},oi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),ea.subVectors(this.max,Pr),Ls.subVectors(t.a,Pr),Ds.subVectors(t.b,Pr),Ns.subVectors(t.c,Pr),!Yc(C1,Ls,Ds,Ns,ea)))return!1;Vi.subVectors(Ds,Ls),Hi.subVectors(Ns,Ds),rs.subVectors(Ls,Ns);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-rs.z,rs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,rs.z,0,-rs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-rs.y,rs.x,0];return Yc(e,Ls,Ds,Ns,ea)?(na.crossVectors(Vi,Hi),e=[na.x,na.y,na.z],Yc(e,Ls,Ds,Ns,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,ta=new oi,Ls=new B,Ds=new B,Ns=new B,Vi=new B,Hi=new B,rs=new B,Pr=new B,ea=new B,na=new B,os=new B,C1=[1,0,0,0,1,0,0,0,1];function Yc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),c=t.dot(os),l=e.dot(os),h=i.dot(os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var We=new B,ia=new xt,I1=0,ze=class extends si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bd,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cd(t,this.array)}};var js=class extends ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qs=class extends ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},P1=new oi,Lr=new B,Zc=new B,Tn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):P1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Zc)),this.expandByPoint(Lr.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L1=0,Cn=new ie,Jc=new ke,Us=new B,Sn=new oi,Dr=new oi,jn=new B,sa=new B,ra=new B,ye=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e1(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,i){return Cn.makeTranslation(t,e,i),this.applyMatrix4(Cn),this}scale(t,e,i){return Cn.makeScale(t,e,i),this.applyMatrix4(Cn),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,Sn.min),ra.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(sa.addVectors(Sn.min,Dr.min),ra.addVectors(Sn.max,Dr.max),Sn.expandByPoint(sa),Sn.expandByPoint(ra)):(Sn.expandByPoint(Dr.min),Sn.expandByPoint(Dr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(jn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jn.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),jn.add(Us)),s=Math.max(s,i.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ze(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new B,c[b]=new B;let h=new B,f=new B,d=new B,u=new xt,p=new xt,_=new xt,g=new B,m=new B;function v(b,M,A){l[b]=l[M]=l[A]=1,h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),d.fromBufferAttribute(i,A),u.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),_.fromBufferAttribute(r,A),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(P),a[b].add(g),a[M].add(g),a[A].add(g),c[b].add(m),c[M].add(m),c[A].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let b=0,M=w.length;b<M;++b){let A=w[b],P=A.start,R=A.count;for(let E=P,U=Math.min(t.count,P+R);E<U;E+=3)v(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let S=new B,I=new B,T=new B,y=new B;function x(b){T.fromBufferAttribute(s,b),y.copy(T);let M=a[b];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),I.crossVectors(y,M);let P=I.dot(c[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,P)}for(let b=0,M=i.count;b<M;++b)l[b]&&x(b);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(h),c.add(h),l.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?u=c[_]*a.data.stride+a.offset:u=c[_]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new ze(d,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new B,D1=new B,N1=new Qt,Hn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$c.subVectors(i,e).cross(D1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||N1.getNormalMatrix(t),s=this.coplanarPoint($c).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U1=0,Wn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=hr,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=Sh,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Hn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new B,Kc=new B,oa=new B,aa=new B,tr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Kc.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),c=-aa.dot(oa),l=aa.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*c-a,d=o*a-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Kc).addScaledVector(oa,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=i.x-o.x,v=i.y-o.y,w=i.z-o.z,S=Math.abs(c),I=Math.abs(l),T=Math.abs(h),y,x,b,M,A,P,R,E,U,k,O,z;if(S>=I&&S>=T?(b=c,P=f,U=p,z=m,c>=0?(y=l,x=h,M=d,A=u,R=_,E=g,k=v,O=w):(y=h,x=l,M=u,A=d,R=g,E=_,k=w,O=v)):I>=T?(b=l,P=d,U=_,z=v,l>=0?(y=h,x=c,M=u,A=f,R=g,E=p,k=w,O=m):(y=c,x=h,M=f,A=u,R=p,E=g,k=m,O=w)):(b=h,P=u,U=g,z=w,h>=0?(y=c,x=l,M=f,A=d,R=p,E=_,k=m,O=v):(y=l,x=c,M=d,A=f,R=_,E=p,k=v,O=m)),b===0)return null;let D=y/b,G=x/b,N=1/b,q=M-D*P,J=A-G*P,W=R-D*U,it=E-G*U,ct=k-D*z,Mt=O-G*z,$=ct*it-Mt*W,yt=q*Mt-J*ct,Xt=W*J-it*q;if(s){if($<0||yt<0||Xt<0)return null}else if(($<0||yt<0||Xt<0)&&($>0||yt>0||Xt>0))return null;let ft=$+yt+Xt;if(ft===0)return null;let _t=N*($*P+yt*U+Xt*z);return(ft>0?_t<0:_t>0)?null:this.at(_t/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gf=new ie,as=new tr,la=new Tn,xf=new B,ca=new B,ha=new B,ua=new B,_f=new B,yf=new B,vf=new B,fa=new xt,da=new xt,pa=new xt,jc=new Te,ma=new Te,Mf=new B,ga=new B,te=class extends ke{constructor(t=new ye,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){ma.setScalar(0);for(let l=0,h=o.length;l<h;l++){let f=c[l];f!==0&&(jc.fromBufferAttribute(o[l],e),a?ma.addScaledVector(jc,f):ma.addScaledVector(jc.sub(i),f))}i.add(ma)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),la.copy(i.boundingSphere),la.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(la.containsPoint(as.origin)===!1&&(as.intersectSphere(la,xf)===null||as.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(gf.copy(r).invert(),as.copy(t.ray).applyMatrix4(gf),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),w=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,I=w;S<I;S+=3){let T=a.getX(S),y=a.getX(S+1),x=a.getX(S+2);s=xa(this,m,t,i,l,h,f,T,y,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),S=a.getX(g+2);s=xa(this,o,t,i,l,h,f,v,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,u.start),w=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,I=w;S<I;S+=3){let T=S,y=S+1,x=S+2;s=xa(this,m,t,i,l,h,f,T,y,x),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let g=p,m=_;g<m;g+=3){let v=g,w=g+1,S=g+2;s=xa(this,o,t,i,l,h,f,v,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function F1(n,t,e,i,s,r,o,a){let c;if(t.side===je?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ln,a),c===null)return null;ga.copy(a),ga.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ga);return l<e.near||l>e.far?null:{distance:l,point:ga.clone(),object:n}}function xa(n,t,e,i,s,r,o,a,c,l){n.getVertexAttribute("position",a,ca),n.getVertexAttribute("position",c,ha),n.getVertexAttribute("position",l,ua);let h=F1(n,t,e,i,ca,ha,ua,Mf);if(h){let f=new B;Ks.getBarycoord(Mf,ca,ha,ua,f),s&&(n.getVertexAttribute("uv",a,fa),n.getVertexAttribute("uv",c,da),n.getVertexAttribute("uv",l,pa),h.uv=new xt().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),r&&(n.getVertexAttribute("uv1",a,fa),n.getVertexAttribute("uv1",c,da),n.getVertexAttribute("uv1",l,pa),h.uv1=new xt().addScaledVector(fa,f.x).addScaledVector(da,f.y).addScaledVector(pa,f.z)),o&&(n.getVertexAttribute("normal",a,_f),n.getVertexAttribute("normal",c,yf),n.getVertexAttribute("normal",l,vf),h.normal=new B().addScaledVector(_f,f.x).addScaledVector(yf,f.y).addScaledVector(vf,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};Ks.getNormal(ca,ha,ua,d.normal),h.face=d,h.barycoord=f}return h}var Yr=class extends on{constructor(t=null,e=1,i=1,s,r,o,a,c,l=De,h=De,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class extends ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new ie,Sf=new ie,_a=[],bf=new oi,O1=new ie,Nr=new te,Ur=new Tn,Ri=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),bf.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Fs),Ur.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Sf.multiplyMatrices(i,Fs),Nr.matrixWorld=Sf,Nr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=r,c.object=this,e.push(c)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Yr(new Float32Array(s*this.count),s,this.count,yl,dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new Tn,B1=new xt(.5,.5),ya=new B,ai=class{constructor(t=new Hn,e=new Hn,i=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=In,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],g=r[10],m=r[11],v=r[12],w=r[13],S=r[14],I=r[15];if(s[0].setComponents(l-o,u-h,m-p,I-v).normalize(),s[1].setComponents(l+o,u+h,m+p,I+v).normalize(),s[2].setComponents(l+a,u+f,m+_,I+w).normalize(),s[3].setComponents(l-a,u-f,m-_,I-w).normalize(),i)s[4].setComponents(c,d,g,S).normalize(),s[5].setComponents(l-c,u-d,m-g,I-S).normalize();else if(s[4].setComponents(l-c,u-d,m-g,I-S).normalize(),e===In)s[5].setComponents(l+c,u+d,m+g,I+S).normalize();else if(e===Xs)s[5].setComponents(c,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=B1.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new ie,qa=class n{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ai),i[s].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ai),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var li=class extends Wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ya=new B,Za=new B,Tf=new ie,Fr=new tr,va=new Tn,Qc=new B,Af=new B,Ja=class extends ke{constructor(t=new ye,e=new li){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ya.fromBufferAttribute(e,s-1),Za.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ya.distanceTo(Za);t.setAttribute("lineDistance",new $t(i,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(s),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;Tf.copy(s).invert(),Fr.copy(t.ray).applyMatrix4(Tf);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=l){let m=h.getX(_),v=h.getX(_+1),w=Ma(this,t,Fr,c,m,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(u),m=Ma(this,t,Fr,c,_,g,p-1);m&&e.push(m)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=l){let m=Ma(this,t,Fr,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ma(this,t,Fr,c,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Ya.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ya,Za,Qc,Af)>i)return;Qc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Qc);if(!(l<t.near||l>t.far))return{distance:l,point:Af.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Ef=new B,Rf=new B,Xn=class extends Ja{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Ef.fromBufferAttribute(e,s),Rf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ef.distanceTo(Rf);t.setAttribute("lineDistance",new $t(i,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zr=class extends on{constructor(t=[],e=Di,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qn=class extends on{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends on{constructor(t,e,i=Yn,s,r,o,a=De,c=De,l,h=ii,f=1){if(h!==ii&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Ci{constructor(t,e=Yn,i=Di,s,r,o=De,a=De,c,l=ii){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ge=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function p(_,g,m,v,w,S,I,T,y,x,b){let M=S/y,A=I/x,P=S/2,R=I/2,E=T/2,U=y+1,k=x+1,O=0,z=0,D=new B;for(let G=0;G<k;G++){let N=G*A-R;for(let q=0;q<U;q++){let J=q*M-P;D[_]=J*v,D[g]=N*w,D[m]=E,l.push(D.x,D.y,D.z),D[_]=0,D[g]=0,D[m]=T>0?1:-1,h.push(D.x,D.y,D.z),f.push(q/y),f.push(1-G/x),O+=1}}for(let G=0;G<x;G++)for(let N=0;N<y;N++){let q=d+N+U*G,J=d+N+U*(G+1),W=d+(N+1)+U*(G+1),it=d+(N+1)+U*G;c.push(q,J,it),c.push(J,W,it),z+=6}a.addGroup(u,z,b),u+=z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var er=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new B,h=new xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},an=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,_=[],g=i/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function v(){let S=new B,I=new B,T=0,y=(e-t)/i;for(let x=0;x<=r;x++){let b=[],M=x/r,A=M*(e-t)+t;for(let P=0;P<=s;P++){let R=P/s,E=R*c+a,U=Math.sin(E),k=Math.cos(E);I.x=A*U,I.y=-M*i+g,I.z=A*k,f.push(I.x,I.y,I.z),S.set(U,y,k).normalize(),d.push(S.x,S.y,S.z),u.push(R,1-M),b.push(p++)}_.push(b)}for(let x=0;x<s;x++)for(let b=0;b<r;b++){let M=_[b][x],A=_[b+1][x],P=_[b+1][x+1],R=_[b][x+1];(t>0||b!==0)&&(h.push(M,A,R),T+=3),(e>0||b!==r-1)&&(h.push(A,P,R),T+=3)}l.addGroup(m,T,0),m+=T}function w(S){let I=p,T=new xt,y=new B,x=0,b=S===!0?t:e,M=S===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),p++;let A=p;for(let P=0;P<=s;P++){let E=P/s*c+a,U=Math.cos(E),k=Math.sin(E);y.x=b*k,y.y=g*M,y.z=b*U,f.push(y.x,y.y,y.z),d.push(0,M,0),T.x=U*.5+.5,T.y=k*.5*M+.5,u.push(T.x,T.y),p++}for(let P=0;P<s;P++){let R=I+P,E=A+P;S===!0?h.push(E,E+1,R):h.push(E+1,E,R),x+=3}l.addGroup(m,x,S===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sa=new B,ba=new B,th=new B,wa=new Ks,Kr=class extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Gs*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],f=new Array(3),d=new Map,u=[];for(let p=0;p<c;p+=3){o?(l[0]=o.getX(p),l[1]=o.getX(p+1),l[2]=o.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:_,b:g,c:m}=wa;if(_.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),wa.getNormal(th),f[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let w=(v+1)%3,S=f[v],I=f[w],T=wa[h[v]],y=wa[h[w]],x=`${S}_${I}`,b=`${I}_${S}`,M=d.get(b);M?(th.dot(M.normal)<=r&&(u.push(T.x,T.y,T.z),u.push(y.x,y.y,y.z)),d.set(b,null)):d.has(x)||d.set(x,{index0:l[v],index1:l[w],normal:th.clone()})}}for(let p of d.values())if(p){let{index0:_,index1:g}=p;Sa.fromBufferAttribute(a,_),ba.fromBufferAttribute(a,g),u.push(Sa.x,Sa.y,Sa.z),u.push(ba.x,ba.y,ba.z)}this.setAttribute("position",new $t(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,c=new ie;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends An{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$a=class extends nr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Cf=new B,If=new B,eh=new qh,nh=new qh,ih=new qh,gn=class extends An{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(If.subVectors(s[0],s[1]).add(s[0]),l=If);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Cf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Cf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),eh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,_,g),nh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,_,g),ih.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),nh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),ih.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(eh.calc(c),nh.calc(c),ih.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function z1(n,t){let e=1-n;return e*e*t}function k1(n,t){return 2*(1-n)*n*t}function G1(n,t){return n*n*t}function zr(n,t,e,i){return z1(n,t)+k1(n,e)+G1(n,i)}function V1(n,t){let e=1-n;return e*e*e*t}function H1(n,t){let e=1-n;return 3*e*e*n*t}function W1(n,t){return 3*(1-n)*n*n*t}function X1(n,t){return n*n*n*t}function kr(n,t,e,i,s){return V1(n,t)+H1(n,e)+W1(n,i)+X1(n,s)}var jr=class extends An{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends An{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(kr(t,s.x,r.x,o.x,a.x),kr(t,s.y,r.y,o.y,a.y),kr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends An{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends An{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends An{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends An{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Pf(a,c.x,l.x,h.x,f.x),Pf(a,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Qa=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:gn,CubicBezierCurve:jr,CubicBezierCurve3:Ka,EllipseCurve:nr,LineCurve:Qr,LineCurve3:ja,QuadraticBezierCurve:to,QuadraticBezierCurve3:eo,SplineCurve:no}),tl=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Qa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},io=class extends tl{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Qr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new to(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new jr(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new no(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new nr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pn=class extends io{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new io().fromJSON(s))}return this}};function q1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Pd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=K1(n,t,r,e)),n.length>80*e){a=n[0],c=n[1];let h=a,f=c;for(let d=e;d<s;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<c&&(c=p),u>h&&(h=u),p>f&&(f=p)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return so(r,o,e,a,c,l,0),o}function Pd(n,t,e,i,s){let r;if(s===lm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Lf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Lf(o/i|0,n[o],n[o+1],r);return r&&ir(r,r.next)&&(oo(r),r=r.next),r}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ir(e,e.next)||Le(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function so(n,t,e,i,s,r,o){if(!n)return;!o&&r&&nm(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Z1(n,i,s,r):Y1(n)){t.push(c.i,n.i,l.i),oo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=J1(hs(n),t),so(n,t,e,i,s,r,2)):o===2&&$1(n,t,e,i,s,r):so(hs(n),t,e,i,s,r,1);break}}}function Y1(n){let t=n.prev,e=n,i=n.next;if(Le(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),u=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Or(s,a,r,c,o,l,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Z1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Le(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,c,l),p=Math.min(h,f,d),_=Math.max(a,c,l),g=Math.max(h,f,d),m=ch(u,p,t,e,i),v=ch(_,g,t,e,i),w=n.prevZ,S=n.nextZ;for(;w&&w.z>=m&&S&&S.z<=v;){if(w.x>=u&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Or(a,h,c,f,l,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0||(w=w.prevZ,S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Or(a,h,c,f,l,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;w&&w.z>=m;){if(w.x>=u&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==o&&Or(a,h,c,f,l,d,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;S&&S.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Or(a,h,c,f,l,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function J1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ir(i,s)&&Dd(i,e,e.next,s)&&ro(i,s)&&ro(s,i)&&(t.push(i.i,e.i,s.i),oo(e),oo(e.next),e=n=s),e=e.next}while(e!==n);return hs(e)}function $1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let c=Nd(o,a);o=hs(o,o.next),c=hs(c,c.next),so(o,t,e,i,s,r,0),so(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function K1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Pd(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(sm(l))}s.sort(j1);for(let r=0;r<s.length;r++)e=Q1(s[r],e);return e}function j1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Q1(n,t){let e=tm(n,t);if(!e)return t;let i=Nd(e,n);return hs(i,i.next),hs(e,e.next)}function tm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ir(n,e))return e;do{if(ir(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Ld(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);ro(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&em(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function em(n,t){return Le(n.prev,n,t.prev)<0&&Le(t.next,n,n.next)<0}function nm(n,t,e,i){let s=n;do s.z===0&&(s.z=ch(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,im(s)}function im(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ch(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function sm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ld(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Or(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Ld(n,t,e,i,s,r,o,a)}function rm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!om(n,t)&&(ro(n,t)&&ro(t,n)&&am(n,t)&&(Le(n.prev,n,t.prev)||Le(n,t.prev,t))||ir(n,t)&&Le(n.prev,n,n.next)>0&&Le(t.prev,t,t.next)>0)}function Le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ir(n,t){return n.x===t.x&&n.y===t.y}function Dd(n,t,e,i){let s=Aa(Le(n,t,e)),r=Aa(Le(n,t,i)),o=Aa(Le(e,i,n)),a=Aa(Le(e,i,t));return!!(s!==r&&o!==a||s===0&&Ta(n,e,t)||r===0&&Ta(n,i,t)||o===0&&Ta(e,n,i)||a===0&&Ta(e,t,i))}function Ta(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Aa(n){return n>0?1:n<0?-1:0}function om(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Dd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ro(n,t){return Le(n.prev,n,n.next)<0?Le(n,t,n.next)>=0&&Le(n,n.prev,t)>=0:Le(n,t,n.prev)<0||Le(n,n.next,t)<0}function am(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nd(n,t){let e=hh(n.i,n.x,n.y),i=hh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Lf(n,t,e,i){let s=hh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var uh=class{static triangulate(t,e,i=2){return q1(t,e,i)}},ni=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Df(t),Nf(i,t);let o=t.length;e.forEach(Df);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Nf(i,e[c]);let a=uh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Df(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var us=class n extends ye{constructor(t=new Pn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:cm,w,S=!1,I,T,y,x;if(m){w=m.getSpacedPoints(h),S=!0,d=!1;let j=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,j),T=new B,y=new B,x=new B}d||(g=0,u=0,p=0,_=0);let b=a.extractPoints(l),M=b.shape,A=b.holes;!ni.isClockWise(M)&&(M=M.reverse());for(let j=0,nt=A.length;j<nt;j++){let st=A[j];ni.isClockWise(st)&&(A[j]=st.reverse())}function R(j){let st=10000000000000001e-36,vt=j[0];for(let ut=1;ut<=j.length;ut++){let zt=ut%j.length,Ut=j[zt],ee=Ut.x-vt.x,re=Ut.y-vt.y,ue=ee*ee+re*re,X=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(vt.x),Math.abs(vt.y)),Ve=st*X*X;if(ue<=Ve){j.splice(zt,1),ut--;continue}vt=Ut}}R(M),A.forEach(R);let E=A.length,U=M;for(let j=0;j<E;j++){let nt=A[j];M=M.concat(nt)}function k(j,nt,st){return nt||Zt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,st)}let O=M.length;function z(j,nt,st){let vt,ut,zt,Ut=j.x-nt.x,ee=j.y-nt.y,re=st.x-j.x,ue=st.y-j.y,X=Ut*Ut+ee*ee,Ve=Ut*ue-ee*re;if(Math.abs(Ve)>Number.EPSILON){let ce=Math.sqrt(X),Se=Math.sqrt(re*re+ue*ue),wt=nt.x-ee/ce,Fe=nt.y+Ut/ce,Yt=st.x-ue/Se,jt=st.y+re/Se,F=((Yt-wt)*ue-(jt-Fe)*re)/(Ut*ue-ee*re);vt=wt+Ut*F-j.x,ut=Fe+ee*F-j.y;let C=vt*vt+ut*ut;if(C<=2)return new xt(vt,ut);zt=Math.sqrt(C/2)}else{let ce=!1;Ut>Number.EPSILON?re>Number.EPSILON&&(ce=!0):Ut<-Number.EPSILON?re<-Number.EPSILON&&(ce=!0):Math.sign(ee)===Math.sign(ue)&&(ce=!0),ce?(vt=-ee,ut=Ut,zt=Math.sqrt(X)):(vt=Ut,ut=ee,zt=Math.sqrt(X/2))}return new xt(vt/zt,ut/zt)}let D=[];for(let j=0,nt=U.length,st=nt-1,vt=j+1;j<nt;j++,st++,vt++)st===nt&&(st=0),vt===nt&&(vt=0),D[j]=z(U[j],U[st],U[vt]);let G=[],N,q=D.concat();for(let j=0,nt=E;j<nt;j++){let st=A[j];N=[];for(let vt=0,ut=st.length,zt=ut-1,Ut=vt+1;vt<ut;vt++,zt++,Ut++)zt===ut&&(zt=0),Ut===ut&&(Ut=0),N[vt]=z(st[vt],st[zt],st[Ut]);G.push(N),q=q.concat(N)}let J;if(g===0)J=ni.triangulateShape(U,A);else{let j=[],nt=[];for(let st=0;st<g;st++){let vt=st/g,ut=u*Math.cos(vt*Math.PI/2),zt=p*Math.sin(vt*Math.PI/2)+_;for(let Ut=0,ee=U.length;Ut<ee;Ut++){let re=k(U[Ut],D[Ut],zt);yt(re.x,re.y,-ut),vt===0&&j.push(re)}for(let Ut=0,ee=E;Ut<ee;Ut++){let re=A[Ut];N=G[Ut];let ue=[];for(let X=0,Ve=re.length;X<Ve;X++){let ce=k(re[X],N[X],zt);yt(ce.x,ce.y,-ut),vt===0&&ue.push(ce)}vt===0&&nt.push(ue)}}J=ni.triangulateShape(j,nt)}let W=J.length,it=p+_;for(let j=0;j<O;j++){let nt=d?k(M[j],q[j],it):M[j];S?(y.copy(I.normals[0]).multiplyScalar(nt.x),T.copy(I.binormals[0]).multiplyScalar(nt.y),x.copy(w[0]).add(y).add(T),yt(x.x,x.y,x.z)):yt(nt.x,nt.y,0)}for(let j=1;j<=h;j++)for(let nt=0;nt<O;nt++){let st=d?k(M[nt],q[nt],it):M[nt];S?(y.copy(I.normals[j]).multiplyScalar(st.x),T.copy(I.binormals[j]).multiplyScalar(st.y),x.copy(w[j]).add(y).add(T),yt(x.x,x.y,x.z)):yt(st.x,st.y,f/h*j)}for(let j=g-1;j>=0;j--){let nt=j/g,st=u*Math.cos(nt*Math.PI/2),vt=p*Math.sin(nt*Math.PI/2)+_;for(let ut=0,zt=U.length;ut<zt;ut++){let Ut=k(U[ut],D[ut],vt);yt(Ut.x,Ut.y,f+st)}for(let ut=0,zt=A.length;ut<zt;ut++){let Ut=A[ut];N=G[ut];for(let ee=0,re=Ut.length;ee<re;ee++){let ue=k(Ut[ee],N[ee],vt);S?yt(ue.x,ue.y+w[h-1].y,w[h-1].x+st):yt(ue.x,ue.y,f+st)}}}ct(),Mt();function ct(){let j=s.length/3;if(d){let nt=0,st=O*nt;for(let vt=0;vt<W;vt++){let ut=J[vt];Xt(ut[2]+st,ut[1]+st,ut[0]+st)}nt=h+g*2,st=O*nt;for(let vt=0;vt<W;vt++){let ut=J[vt];Xt(ut[0]+st,ut[1]+st,ut[2]+st)}}else{for(let nt=0;nt<W;nt++){let st=J[nt];Xt(st[2],st[1],st[0])}for(let nt=0;nt<W;nt++){let st=J[nt];Xt(st[0]+O*h,st[1]+O*h,st[2]+O*h)}}i.addGroup(j,s.length/3-j,0)}function Mt(){let j=s.length/3,nt=0;$(U,nt),nt+=U.length;for(let st=0,vt=A.length;st<vt;st++){let ut=A[st];$(ut,nt),nt+=ut.length}i.addGroup(j,s.length/3-j,1)}function $(j,nt){let st=j.length;for(;--st>=0;){let vt=st,ut=st-1;ut<0&&(ut=j.length-1);for(let zt=0,Ut=h+g*2;zt<Ut;zt++){let ee=O*zt,re=O*(zt+1),ue=nt+vt+ee,X=nt+ut+ee,Ve=nt+ut+re,ce=nt+vt+re;ft(ue,X,Ve,ce)}}}function yt(j,nt,st){c.push(j),c.push(nt),c.push(st)}function Xt(j,nt,st){_t(j),_t(nt),_t(st);let vt=s.length/3,ut=v.generateTopUV(i,s,vt-3,vt-2,vt-1);dt(ut[0]),dt(ut[1]),dt(ut[2])}function ft(j,nt,st,vt){_t(j),_t(nt),_t(vt),_t(nt),_t(st),_t(vt);let ut=s.length/3,zt=v.generateSideWallUV(i,s,ut-6,ut-3,ut-2,ut-1);dt(zt[0]),dt(zt[1]),dt(zt[3]),dt(zt[1]),dt(zt[2]),dt(zt[3])}function _t(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function dt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return hm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qa[s.type]().fromJSON(s)),new n(i,t.options)}},cm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-f),new xt(d,1-p),new xt(_,1-m)]:[new xt(a,1-c),new xt(h,1-f),new xt(u,1-p),new xt(g,1-m)]}};function hm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ii=class n extends ye{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,f=new B,d=new xt,u=new B,p=new B,_=new B,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(p)}for(let v=0;v<=e;v++){let w=i+v*h*s,S=Math.sin(w),I=Math.cos(w);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*S,f.y=t[T].y,f.z=t[T].x*I,o.push(f.x,f.y,f.z),d.x=v/e,d.y=T/(t.length-1),a.push(d.x,d.y);let y=c[3*T+0]*S,x=c[3*T+1],b=c[3*T+0]*I;l.push(y,x,b)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let S=w+v*t.length,I=S,T=S+t.length,y=S+t.length+1,x=S+1;r.push(I,T,x),r.push(y,x,T)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ke=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,u=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let w=0;w<l;w++){let S=w*f-r;p.push(S,-v,0),_.push(0,0,1),g.push(w/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+l*m,S=v+l*(m+1),I=v+1+l*(m+1),T=v+1+l*m;u.push(w,S,T),u.push(S,I,T)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var fs=class n extends ye{constructor(t=new Pn([new xt(0,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function l(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;ni.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];ni.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=ni.triangulateShape(u,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];u=u.concat(v)}for(let g=0,m=u.length;g<m;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,m=_.length;g<m;g++){let v=_[g],w=v[0]+f,S=v[1]+f,I=v[2]+f;i.push(w,S,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return um(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function um(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Pi=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new B,d=new B,u=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let v=[],w=m/i,S=o+w*a,I=t*Math.cos(S),T=Math.sqrt(t*t-I*I),y=0;m===0&&o===0?y=.5/e:m===i&&c===Math.PI&&(y=-.5/e);for(let x=0;x<=e;x++){let b=x/e,M=s+b*r;f.x=-T*Math.cos(M),f.y=I,f.z=T*Math.sin(M),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(b+y,1-w),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let w=h[m][v+1],S=h[m][v],I=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&u.push(w,S,T),(m!==i-1||c<Math.PI)&&u.push(S,I,T)}this.setIndex(u),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xn=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new B,u=new B,p=new B;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let m=0;m<=s;m++){let v=m/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(m/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,S=(s+1)*_+g;c.push(m,v,S),c.push(v,w,S)}this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ci=class n extends ye{constructor(t=new eo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new xt,h=new B,f=[],d=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function _(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),v(),m()}function g(w){h=t.getPointAt(w/e,h);let S=o.normals[w],I=o.binormals[w];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,x=Math.sin(y),b=-Math.cos(y);c.x=b*S.x+x*I.x,c.y=b*S.y+x*I.y,c.z=b*S.z+x*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let S=1;S<=s;S++){let I=(s+1)*(w-1)+(S-1),T=(s+1)*w+(S-1),y=(s+1)*w+S,x=(s+1)*(w-1)+S;p.push(I,T,x),p.push(T,y,x)}}function v(){for(let w=0;w<=e;w++)for(let S=0;S<=s;S++)l.x=w/e,l.y=S/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Qa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=_s(n[e]);for(let s in i)t[s]=i[s]}return t}function Uf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Ud={clone:_s,merge:ln},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},el=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Li=class extends Wn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Gt(16777215),this.specular=new Gt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sr=class extends Wn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Gt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nl=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Os(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ea(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ah:r=t,a=2*e-i;break;case lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ah:o=t,c=2*i-e;break;case lh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-u)*g+(1.5+u)*_+.5*p,S=u*g-u*_;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+v*o[l+I]+w*o[c+I]+S*o[f+I];return r}},rl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},ol=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends Xi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[l+p],g=o[c+p],m=u*d+p*2,v=f[m],w=f[m+1],S=t*d+p*2,I=h[S],T=h[S+1],y=gm(i,e,v,I,s);r[p]=Fd(y,_,w,T,g)}return r}};function Fd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function mm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function gm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Fd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=mm(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Os(e,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Os(t.times,Array),values:Os(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ea(t.settings)&&(i.settings={inTangents:Os(t.settings.inTangents,Array),outTangents:Os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ea(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ea(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Zt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Zt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&i1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Zt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ff(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Va;var qi=class extends Rn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="number";var hl=class extends Xi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ao=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Gr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ul.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bf(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bf(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new fl,rr=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,dl=class extends rr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Da.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Bs.get(o);f===void 0&&(f=[],Bs.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=qs("img");function c(){h(),e&&e(this);let f=Bs.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Bs.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Da.remove(`image:${t}`);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(f)}Bs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Da.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var or=class extends rr{constructor(t){super(t)}load(t,e,i,s){let r=new on,o=new dl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ar=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},lo=class extends ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sh=new ie,zf=new B,kf=new B,co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zf.setFromMatrixPosition(t.matrixWorld),e.position.copy(zf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Xs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ra=new B,Ca=new bn,Qn=new B,ho=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Ca,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ra,Ca,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new B,Gf=new xt,Vf=new xt,rn=class extends ho{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Gf,Vf),e.subVectors(Vf,Gf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fh=class extends co{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=cs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},uo=class extends ar{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var fo=class extends ho{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dh=class extends co{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zs=-90,ks=1,lr=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(zs,ks,t,e);s.layers=this.layers,this.add(s);let r=new rn(zs,ks,t,e);r.layers=this.layers,this.add(r);let o=new rn(zs,ks,t,e);o.layers=this.layers,this.add(o);let a=new rn(zs,ks,t,e);a.layers=this.layers,this.add(a);let c=new rn(zs,ks,t,e);c.layers=this.layers,this.add(c);let l=new rn(zs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===In)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pl=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zh="\\[\\]\\.:\\/",xm=new RegExp("["+Zh+"]","g"),Jh="[^"+Zh+"]",_m="[^"+Zh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",Jh),vm=/(WCOD+)?/.source.replace("WCOD",_m),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),bm=new RegExp("^"+ym+vm+Mm+Sm+"$"),wm=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],ph=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(i)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=ph;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F3=new Float32Array(1);var Hf=new ie,mo=class{constructor(t,e,i=0,s=1/0){this.ray=new tr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hf),this}intersectObject(t,e=!0,i=[]){return mh(t,this,i,e),i.sort(Wf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)mh(t[s],this,i,e);return i.sort(Wf),i}};function Wf(n,t){return n.distance-t.distance}function mh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)mh(r[o],t,e,!0)}}var gh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function $h(n,t,e,i){let s=Tm(i);switch(e){case Fh:return n*t;case yl:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case Ji:return n*t*2/s.components*s.byteLength;case Ml:return n*t*2/s.components*s.byteLength;case Oh:return n*t*3/s.components*s.byteLength;case Jn:return n*t*4/s.components*s.byteLength;case Sl:return n*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:case Al:return Math.max(n,16)*Math.max(t,8)/4;case bl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case El:case Rl:case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cl:case wo:case Ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case To:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(n){switch(n){case _n:case Lh:return{byteLength:1,components:1};case ur:case Dh:case Zn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Yn:case gl:case dn:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Lm(n){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,f),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let f=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:o,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Pg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,t2=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,n2=`#define STANDARD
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
}`,i2=`#define STANDARD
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
}`,s2=`#define TOON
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
}`,r2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 color;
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
}`,h2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:tg,color_vertex:eg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:_g,gradientmap_pars_fragment:yg,lightmap_pars_fragment:vg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:bg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:Dg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:$g,normal_fragment_maps:Kg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:vx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:bx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Nx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:zx,distance_vert:kx,distance_frag:Gx,equirect_vert:Vx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:$x,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:t2,meshphong_frag:e2,meshphysical_vert:n2,meshphysical_frag:i2,meshtoon_vert:s2,meshtoon_frag:r2,points_vert:o2,points_frag:a2,shadow_vert:l2,shadow_frag:c2,sprite_vert:h2,sprite_frag:u2},Co=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:ds});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=fn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new te(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Di||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(n,t,e){return new Co(n,{minFilter:ms,generateMipmaps:t,type:Zn,colorSpace:Vr,depthBuffer:e})}function pr(n,t,e){return new En({name:n,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:je,blending:ds,depthTest:!1,depthWrite:!1})}function Bd(n){return pr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(n){return pr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f2=256,kd=256,d2=512,Qh=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ao(6/r),16),f2),a=Math.min(2*o,kd),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=nc(o,!1,!1),i.texture.minFilter=fn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p2());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Di||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),kd),d2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p2(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},di={basic:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:ln([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:ln([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:ln([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:ln([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:ln([Dt.points,Dt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:ln([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:ln([Dt.common,Dt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:ln([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:ln([Dt.sprite,Dt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:ln([Dt.common,Dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:ln([Dt.lights,Dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};di.physical={uniforms:ln([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ql={r:0,b:0,g:0},m2=new ie,op=new Qt;op.set(-1,0,0,0,1,0,0,0,1);function g2(n,t,e,i,s,r){let o=new Gt(0),a=s===!0?0:1,c,l,h=null,f=0,d=null,u=new WeakMap,p=null;function _(I){let T=I.isScene===!0?I.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Di||y===Zi||y===_o||y===yo)&&I.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(I):T=t.get(T)}return T}function g(I){let T=I.background,y=u.get(I);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},u.set(I,y));let x=I.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==x){let b=T.image;if(!(b&&(T.isCubeTexture===!0?b.length===6&&b.includes(void 0)===!1:b.height>0)))return null;p===null&&(p=new Qh(n)),y.renderTarget=p.fromTexture(T,x,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=x}return y.renderTarget.texture}function m(I){let T=!1,y=_(I);y===null?w(o,a):y&&y.isColor&&(w(y,1),T=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(I,T){let y=_(T);y&&y.isCubeTexture?(l===void 0&&(l=new te(new Ge(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:_s(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(x,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(op),l.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,(h!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new te(new Ke(2,2),new En({name:"BackgroundMaterial",uniforms:_s(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=de.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function w(I,T){I.getRGB(Ql,Yh(n)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,T,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(I,T=1){o.set(I),a=T,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,w(o,a)},render:m,addToRenderList:v,dispose:S}}function x2(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(A,P,R,E,U){let k=!1,O=f(A,E,R,P);r!==O&&(r=O,l(r.object)),k=u(A,E,R,U),k&&p(A,E,R,U),U!==null&&t.update(U,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(A,P,R,E),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function f(A,P,R,E){let U=E.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let O=A.isInstancedMesh===!0?A.id:0,z=k[O];z===void 0&&(z={},k[O]=z);let D=z[R.id];D===void 0&&(D={},z[R.id]=D);let G=D[U];return G===void 0&&(G=d(c()),D[U]=G),G}function d(A){let P=[],R=[],E=[];for(let U=0;U<e;U++)P[U]=0,R[U]=0,E[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:E,object:A,attributes:{},index:null}}function u(A,P,R,E){let U=r.attributes,k=P.attributes,O=0,z=R.getAttributes();for(let D in z)if(z[D].location>=0){let N=U[D],q=k[D];if(q===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),N===void 0||N.attribute!==q||q&&N.data!==q.data)return!0;O++}return r.attributesNum!==O||r.index!==E}function p(A,P,R,E){let U={},k=P.attributes,O=0,z=R.getAttributes();for(let D in z)if(z[D].location>=0){let N=k[D];N===void 0&&(D==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),D==="instanceColor"&&A.instanceColor&&(N=A.instanceColor));let q={};q.attribute=N,N&&N.data&&(q.data=N.data),U[D]=q,O++}r.attributes=U,r.attributesNum=O,r.index=E}function _(){let A=r.newAttributes;for(let P=0,R=A.length;P<R;P++)A[P]=0}function g(A){m(A,0)}function m(A,P){let R=r.newAttributes,E=r.enabledAttributes,U=r.attributeDivisors;R[A]=1,E[A]===0&&(n.enableVertexAttribArray(A),E[A]=1),U[A]!==P&&(n.vertexAttribDivisor(A,P),U[A]=P)}function v(){let A=r.newAttributes,P=r.enabledAttributes;for(let R=0,E=P.length;R<E;R++)P[R]!==A[R]&&(n.disableVertexAttribArray(R),P[R]=0)}function w(A,P,R,E,U,k,O){O===!0?n.vertexAttribIPointer(A,P,R,U,k):n.vertexAttribPointer(A,P,R,E,U,k)}function S(A,P,R,E){_();let U=E.attributes,k=R.getAttributes(),O=P.defaultAttributeValues;for(let z in k){let D=k[z];if(D.location>=0){let G=U[z];if(G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){let N=G.normalized,q=G.itemSize,J=t.get(G);if(J===void 0)continue;let W=J.buffer,it=J.type,ct=J.bytesPerElement,Mt=it===n.INT||it===n.UNSIGNED_INT||G.gpuType===gl;if(G.isInterleavedBufferAttribute){let $=G.data,yt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Xt=G.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let ft=0;ft<D.locationSize;ft++)m(D.location+ft,$.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ft=0;ft<D.locationSize;ft++)g(D.location+ft);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ft=0;ft<D.locationSize;ft++)w(D.location+ft,q/D.locationSize,it,N,yt*ct,(Xt+q/D.locationSize*ft)*ct,Mt)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<D.locationSize;$++)m(D.location+$,G.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<D.locationSize;$++)g(D.location+$);n.bindBuffer(n.ARRAY_BUFFER,W);for(let $=0;$<D.locationSize;$++)w(D.location+$,q/D.locationSize,it,N,q*ct,q/D.locationSize*$*ct,Mt)}}else if(O!==void 0){let N=O[z];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(D.location,N);break;case 3:n.vertexAttrib3fv(D.location,N);break;case 4:n.vertexAttrib4fv(D.location,N);break;default:n.vertexAttrib1fv(D.location,N)}}}}v()}function I(){b();for(let A in i){let P=i[A];for(let R in P){let E=P[R];for(let U in E){let k=E[U];for(let O in k)h(k[O].object),delete k[O];delete E[U]}}delete i[A]}}function T(A){if(i[A.id]===void 0)return;let P=i[A.id];for(let R in P){let E=P[R];for(let U in E){let k=E[U];for(let O in k)h(k[O].object),delete k[O];delete E[U]}}delete i[A.id]}function y(A){for(let P in i){let R=i[P];for(let E in R){let U=R[E];if(U[A.id]===void 0)continue;let k=U[A.id];for(let O in k)h(k[O].object),delete k[O];delete U[A.id]}}}function x(A){for(let P in i){let R=i[P],E=A.isInstancedMesh===!0?A.id:0,U=R[E];if(U!==void 0){for(let k in U){let O=U[k];for(let z in O)h(O[z].object),delete O[z];delete U[k]}delete R[E],Object.keys(R).length===0&&delete i[P]}}}function b(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function _2(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let u=0;u<h;u++)d+=l[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function y2(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Jn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let x=y===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==_n&&y!==dn&&!x&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:S,maxSamples:I,samples:T}}function v2(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Hn,a=new Qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,w=v*4,S=m.clippingState||null;c.value=S,S=h(p,d,w,u);for(let I=0;I!==w;++I)S[I]=e[I];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,p!==!0||g===null){let m=u+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=u;w!==_;++w,S+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Gd=256,M2=3,S2=20,ap=256,lp=16,b2=3,w2=new B,T2=new Gt,ic=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=w2}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,u=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(T2));let g=new lr(i,s,h);return g.position.copy(a),g.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=u,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gd,Ao(t))}_fromTexture(t,e){t.mapping===Di||t.mapping===Zi?this._setSize(t.image.length===0?Gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),i=Math.log2(t)-M2;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A2(),this._integrationMaterial=E2());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-b2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(ap*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R2());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function A2(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ap}u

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
	`)}function E2(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function R2(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S2}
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
	`)}function C2(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===_o||u===yo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Co(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===_o||u===yo,_=u===Di||u===Zi;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ic(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&c(v)?(i===null&&(i=new ic(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===_o?d.mapping=Di:u===yo&&(d.mapping=Zi),d}function c(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function l(d){let u=d.target;u.removeEventListener("dispose",l);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function I2(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ei("WebGLRenderer: "+i+" extension not supported."),s}}}function P2(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?Qs:js,S=new w(Math.ceil(v/3)*6,1),I=S.array;if(_!==null){let y=_.array;m=_.version;for(let x=0,b=0;x<v;x+=3){let M=y[x+0],A=y[x+1],P=y[x+2];I[b++]=M,I[b++]=A,I[b++]=A,I[b++]=P,I[b++]=P,I[b++]=M}}else{m=g.version;for(let y=0,x=0;y<v;y+=3){let b=y+0,M=y+1,A=y+2;I[x++]=b,I[x++]=M,I[x++]=M,I[x++]=A,I[x++]=A,I[x++]=b}}S.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,S)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:u}}function L2(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function D2(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Zt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N2(n,t,e){let i=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let b=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let S=a.attributes.position.count*w,I=1;S>t.maxTextureSize&&(I=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*I*4*f),y=new Wr(T,S,I,f);y.type=dn,y.needsUpdate=!0;let x=w*4;for(let M=0;M<f;M++){let A=g[M],P=m[M],R=v[M],E=S*I*4*M;for(let U=0;U<A.count;U++){let k=U*x;u===!0&&(s.fromBufferAttribute(A,U),T[E+k+0]=s.x,T[E+k+1]=s.y,T[E+k+2]=s.z,T[E+k+3]=0),p===!0&&(s.fromBufferAttribute(P,U),T[E+k+4]=s.x,T[E+k+5]=s.y,T[E+k+6]=s.z,T[E+k+7]=0),_===!0&&(s.fromBufferAttribute(R,U),T[E+k+8]=s.x,T[E+k+9]=s.y,T[E+k+10]=s.z,T[E+k+11]=R.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new xt(S,I)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<l.length;_++)u+=l[_];let p=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function U2(n,t,e,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var F2={[bh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function O2(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ye;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new te(h,f),u=new fo(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,v=null,w=[],S=!1,I=performance.now();this.setSize=function(T,y){o.setSize(T,y),a!==null&&a.setSize(T,y),c!==null&&c.setSize(T,y);for(let x=0;x<w.length;x++){let b=w[x];b.setSize&&b.setSize(T,y)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let y=o.width,x=o.height;w.length>0&&a===null&&(a=new wn(y,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),c=new wn(y,x,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&w.some(M=>M.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Ci(y,x),r===!0&&(l.format=ui,l.type=gs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let M=0;M<w.length;M++){let A=w[M];A.setSize&&A.setSize(y,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(T,y){if(g||T.toneMapping===hi&&w.length===0)return!1;if(v=y,y!==null){let x=y.width,b=y.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return S===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=hi,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;let y=performance.now(),x=(y-I)/1e3;I=y;let b=o,M=a;for(let A=0;A<w.length;A++){let P=w[A];P.enabled!==!1&&(P.render(T,M,b,x),P.needsSwap!==!1&&(b=M,M=M===a?c:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,f.defines={},de.getTransfer(p)===Me&&(f.defines.SRGB_TRANSFER="");let A=F2[_];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(v),T.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var cp=new on,hp=new Ci(1,1),up=new Jr(1),fp=new Wr,dp=new Xa,pp=new Zr,Vd=[],Hd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function mr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function rc(n,t){let e=Hd[t];e===void 0&&(e=new Int32Array(t),Hd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function k2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function G2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function V2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),Je(e,i)}}function H2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Xd.set(i),n.uniformMatrix3fv(this.addr,!1,Xd),Je(e,i)}}function W2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),Je(e,i)}}function X2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function q2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Y2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function Z2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function J2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function $2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function K2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function j2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function oc(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function Q2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oc(hp):r=cp,e.setTexture2D(t||r,s)}function t_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dp,s)}function e_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oc(up):r=pp,e.setTextureCube(t||r,s)}function n_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fp,s)}function i_(n){switch(n){case 5126:return B2;case 35664:return z2;case 35665:return k2;case 35666:return G2;case 35674:return V2;case 35675:return H2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return J2;case 36294:return $2;case 36295:return K2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(n,t){n.uniform1fv(this.addr,t)}function r_(n,t){let e=mr(t,this.size,2);n.uniform2fv(this.addr,e)}function o_(n,t){let e=mr(t,this.size,3);n.uniform3fv(this.addr,e)}function a_(n,t){let e=mr(t,this.size,4);n.uniform4fv(this.addr,e)}function l_(n,t){let e=mr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function c_(n,t){let e=mr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function h_(n,t){let e=mr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function u_(n,t){n.uniform1iv(this.addr,t)}function f_(n,t){n.uniform2iv(this.addr,t)}function d_(n,t){n.uniform3iv(this.addr,t)}function p_(n,t){n.uniform4iv(this.addr,t)}function m_(n,t){n.uniform1uiv(this.addr,t)}function g_(n,t){n.uniform2uiv(this.addr,t)}function x_(n,t){n.uniform3uiv(this.addr,t)}function __(n,t){n.uniform4uiv(this.addr,t)}function y_(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oc(hp):o=cp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function v_(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dp,r[o])}function M_(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oc(up):o=pp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function S_(n,t,e){let i=this.cache,s=t.length,r=rc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function b_(n){switch(n){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}var tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Yd(n,t){n.seq.push(t),n.map[t.id]=t}function w_(n,t,e){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),o=Kh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yd(e,l===void 0?new tu(a,n,t):new eu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new nu(a),Yd(e,f)),e=f}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);w_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Zd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var T_=37297,A_=0;function E_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Jd=new Qt;function R_(n){de._getMatrix(Jd,de.workingColorSpace,n);let t=`mat3( ${Jd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case Hr:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $d(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E_(n.getShaderSource(t),a)}else return r}function C_(n,t){let e=R_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[bh]:"Linear",[wh]:"Reinhard",[Th]:"Cineon",[Ah]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Eh]:"Custom"};function P_(n,t){let e=I_[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new B;function L_(){de.getLuminanceCoefficients(tc);let n=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function N_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ro(n){return n!==""}function Kd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(n){return n.replace(F_,O_)}function O_(n,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return iu(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(B_,z_)}function z_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var k_={[go]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function G_(n){return k_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[Zi]:"ENVMAP_MODE_REFRACTION"};function H_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[xo]:"ENVMAP_BLENDING_MULTIPLY",[fd]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function X_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":W_[n.combine]||"ENVMAP_BLENDING_NONE"}function q_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=G_(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),f=X_(e),d=D_(e),u=N_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ro).join(`
`),g.length>0&&(g+=`
`)):(_=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),g=[tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?le.tonemapping_pars_fragment:"",e.toneMapping!==hi?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=iu(o),o=Kd(o,e),o=jd(o,e),a=iu(a),a=Kd(a,e),a=jd(a,e),o=Qd(o),a=Qd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,w=m+g+a,S=Zd(s,s.VERTEX_SHADER,v),I=Zd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,I),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(M){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(I)||"",E=A.trim(),U=P.trim(),k=R.trim(),O=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,I);else{let D=$d(s,S,"vertex"),G=$d(s,I,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+E+`
`+D+`
`+G)}else E!==""?qt("WebGLProgram: Program Info Log:",E):(U===""||k==="")&&(z=!1);z&&(M.diagnostics={runnable:O,programLog:E,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:g}})}s.deleteShader(S),s.deleteShader(I),y=new dr(s,p),x=U_(s,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(p,T_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=I,this}var Y_=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ru(t),e.set(t,i)),i}},ru=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function Z_(n){return n===Ji||n===wo||n===To}function J_(n,t,e,i,s,r){let o=new Js,a=new su,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,x,b,M,A,P){let R=M.fog,E=A.geometry,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?M.environment:null,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||U,k),z=d[y.type],D=i.precision;y.precision!==null&&(D=i.getMaxPrecision(y.precision),D!==y.precision&&qt("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));let G=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,N=G!==void 0?G.length:0,q=0;E.morphAttributes.position!==void 0&&(q=1),E.morphAttributes.normal!==void 0&&(q=2),E.morphAttributes.color!==void 0&&(q=3);let J,W,it,ct;if(z){let Lt=di[z];J=Lt.vertexShader,W=Lt.fragmentShader}else{J=y.vertexShader,W=y.fragmentShader;let Lt=a.getVertexShaderStage(y),oe=a.getFragmentShaderStage(y);a.update(y,Lt,oe),it=Lt.id,ct=oe.id}let Mt=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),yt=A.isInstancedMesh===!0,Xt=A.isBatchedMesh===!0,ft=!!y.map,_t=!!y.matcap,dt=!!O,j=dt&&O.isPMREMTexture===!0,nt=!!y.aoMap,st=!!y.lightMap,vt=!!y.bumpMap&&y.wireframe===!1,ut=!!y.normalMap,zt=!!y.displacementMap,Ut=!!y.emissiveMap,ee=!!y.metalnessMap,re=!!y.roughnessMap,ue=y.anisotropy>0,X=y.clearcoat>0,Ve=y.diffuseRoughness>0,ce=y.dispersion>0,Se=y.retroreflectivity>0,wt=y.iridescence>0,Fe=y.sheen>0,Yt=y.transmission>0,jt=ue&&!!y.anisotropyMap,F=X&&!!y.clearcoatMap,C=X&&!!y.clearcoatNormalMap,Y=X&&!!y.clearcoatRoughnessMap,pt=Ve&&!!y.diffuseRoughnessMap,ht=wt&&!!y.iridescenceMap,Tt=wt&&!!y.iridescenceThicknessMap,Et=Fe&&!!y.sheenColorMap,at=Fe&&!!y.sheenRoughnessMap,lt=!!y.specularMap,At=!!y.specularColorMap,Ft=!!y.specularIntensityMap,V=Yt&&!!y.transmissionMap,rt=Yt&&!!y.thicknessMap,mt=!!y.gradientMap,bt=!!y.alphaMap,It=y.alphaTest>0,Pt=!!y.alphaHash,Jt=!!y.extensions,gt=hi;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let se=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Vt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:W,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:Xt,batchingColor:Xt&&A._colorsTexture!==null,instancing:yt,instancingColor:yt&&A.instanceColor!==null,instancingMorph:yt&&A.morphTexture!==null,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ft,matcap:_t,envMap:dt,envMapMode:dt&&O.mapping,envMapPMREM:j,envMapMaxLod:j?se.length-1:null,envMapSize:j?se[0].width:null,aoMap:nt,lightMap:st,bumpMap:vt,normalMap:ut,displacementMap:zt,emissiveMap:Ut,normalMapObjectSpace:ut&&y.normalMapType===gd,normalMapTangentSpace:ut&&y.normalMapType===fr,packedNormalMap:ut&&y.normalMapType===fr&&Z_(y.normalMap.format),metalnessMap:ee,roughnessMap:re,anisotropy:ue,anisotropyMap:jt,clearcoat:X,clearcoatMap:F,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:Ve,diffuseRoughnessMap:pt,dispersion:ce,retroreflection:Se,iridescence:wt,iridescenceMap:ht,iridescenceThicknessMap:Tt,sheen:Fe,sheenColorMap:Et,sheenRoughnessMap:at,specularMap:lt,specularColorMap:At,specularIntensityMap:Ft,transmission:Yt,transmissionMap:V,thicknessMap:rt,gradientMap:mt,opaque:y.transparent===!1&&y.blending===hr&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:It,alphaHash:Pt,combine:y.combine,mapUv:ft&&u(y.map.channel),aoMapUv:nt&&u(y.aoMap.channel),lightMapUv:st&&u(y.lightMap.channel),bumpMapUv:vt&&u(y.bumpMap.channel),normalMapUv:ut&&u(y.normalMap.channel),displacementMapUv:zt&&u(y.displacementMap.channel),emissiveMapUv:Ut&&u(y.emissiveMap.channel),metalnessMapUv:ee&&u(y.metalnessMap.channel),roughnessMapUv:re&&u(y.roughnessMap.channel),anisotropyMapUv:jt&&u(y.anisotropyMap.channel),clearcoatMapUv:F&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(y.sheenRoughnessMap.channel),specularMapUv:lt&&u(y.specularMap.channel),specularColorMapUv:At&&u(y.specularColorMap.channel),specularIntensityMapUv:Ft&&u(y.specularIntensityMap.channel),transmissionMapUv:V&&u(y.transmissionMap.channel),thicknessMapUv:rt&&u(y.thicknessMap.channel),alphaMapUv:bt&&u(y.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ut||ue),vertexNormals:!!E.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!E.attributes.uv&&(ft||bt),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||E.attributes.normal===void 0&&ut===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:q,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:ft&&y.map.isVideoTexture===!0&&de.getTransfer(y.map.colorSpace)===Me,decodeVideoTextureEmissive:Ut&&y.emissiveMap.isVideoTexture===!0&&de.getTransfer(y.emissiveMap.colorSpace)===Me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Jt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&y.extensions.multiDraw===!0||Xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let b in y.defines)x.push(b),x.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(g(x,y),m(x,y)),x.push(y.customProgramCacheKey),x.join()}function g(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapPMREM),y.push(x.envMapMaxLod),y.push(x.envMapSize),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.diffuseRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.numSunLights),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numSunLightShadows),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbeGrids),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function m(y,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let x=d[y.type],b;if(x){let M=di[x];b=Ud.clone(M.uniforms)}else b=y.uniforms;return b}function w(y,x){let b=h.get(x);return b!==void 0?++b.usedTimes:(b=new q_(n,x,y,s),l.push(b),h.set(x,b)),b}function S(y){if(--y.usedTimes===0){let x=l.indexOf(y);l[x]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function I(y){a.remove(y)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:S,releaseShaderCache:I,programs:l,dispose:T}}function $_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function K_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ep(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function np(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,_,g,m){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},n[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=m),t++,v}function c(d,u,p,_,g,m,v){v.reversedDepth===!0&&(g=-g);let w=a(d,u,p,_,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function l(d,u,p,_,g,m){let v=a(d,u,p,_,g,m);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||K_),i.length>1&&i.sort(u||ep),s.length>1&&s.sort(u||ep)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function j_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new np,n.set(i,[o])):s>=r.length?(o=new np,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Q_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Gt};break;case"SpotLight":e={position:new B,direction:new B,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ey=0;function ny(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iy(n){let t=new Q_,e=ty(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new ie,o=new ie;function a(l){let h=0,f=0,d=0,u=0,p=0,_=0,g=0,m=0,v=0,w=0,S=0,I=0,T=0,y=0,x=0,b=0;l.sort(ny);for(let A=0,P=l.length;A<P;A++){let R=l[A],E=R.color,U=R.intensity,k=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ji?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=E.r*U,f+=E.g*U,d+=E.b*U;else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,G=e.get(R);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[p]=G,i.sunShadowMap[p]=O;let N=D.getViewportCount();for(let q=0;q<N;q++)i.sunShadowMatrix[_+q]=D.getMatrix(q),i.sunShadowCascade[_+q]=D._cascadeData[q];_+=N,p++}i.sun[u]=z,u++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let D=R.shadow,G=e.get(R);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=R.shadow.matrix,I++}i.directional[g]=z,g++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(E).multiplyScalar(U),z.distance=k,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[v]=z;let D=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,D.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[v]=D.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=O,y++}v++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(E).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[w]=z,w++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let D=R.shadow,G=e.get(R);G.shadowIntensity=D.intensity,G.shadowBias=D.bias,G.shadowNormalBias=D.normalBias,G.shadowRadius=D.radius,G.shadowMapSize=D.mapSize,G.shadowCameraNear=D.camera.near,G.shadowCameraFar=D.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=R.shadow.matrix,T++}i.point[m]=z,m++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),i.hemi[S]=z,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let M=i.hash;(M.sunLength!==u||M.directionalLength!==g||M.pointLength!==m||M.spotLength!==v||M.rectAreaLength!==w||M.hemiLength!==S||M.numSunShadows!==p||M.numDirectionalShadows!==I||M.numPointShadows!==T||M.numSpotShadows!==y||M.numSpotMaps!==x)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=w,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,M.sunLength=u,M.directionalLength=g,M.pointLength=m,M.spotLength=v,M.rectAreaLength=w,M.hemiLength=S,M.numSunShadows=p,M.numDirectionalShadows=I,M.numPointShadows=T,M.numSpotShadows=y,M.numSpotMaps=x,i.version=ey++)}function c(l,h){let f=0,d=0,u=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let S=l[v];if(S.isSunLight){let I=i.sun[f];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),f++}else if(S.isDirectionalLight){let I=i.directional[d];I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),d++}else if(S.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let I=i.rectArea[_];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),I.halfWidth.set(S.width*.5,0,0),I.halfHeight.set(0,S.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(S.matrixWorld),I.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(S.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function ip(n){let t=new iy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ip(n),t.set(s,[a])):r>=o.length?(a=new ip(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ay=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],ly=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],sp=new ie,Eo=new B,jh=new B;function cy(n,t,e){let i=new ai,s=new xt,r=new xt,o=new Te,a=new nl,c=new il,l={},h=e.maxTextureSize,f={[Ln]:je,[je]:Ln,[Xe]:Xe},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:ry,fragmentShader:oy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new te(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let m=this.type;this.render=function(T,y,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Yf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let b=n.getRenderTarget(),M=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ds),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=m!==this.type;R&&y.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(U=>U.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,U=T.length;E<U;E++){let k=T[E],O=k.shadow;if(O===void 0){qt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let D=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=D,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===cr){if(k.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new wn(s.x,s.y,{format:Ji,type:Zn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new Ci(s.x,s.y,dn),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=ii,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De}else k.isPointLight?(O.map=new Co(s.x),O.map.depthTexture=new Jr(s.x,Yn)):(O.map=new wn(s.x,s.y),O.map.depthTexture=new Ci(s.x,s.y,Yn)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=ii,this.type===go?(O.map.depthTexture.compareFunction=D?zh:Bh,O.map.depthTexture.minFilter=fn,O.map.depthTexture.magFilter=fn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let G=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,x);let N=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:x.layers;for(let q=0;q<G;q++){let J=O.getCamera(q);if(k.isPointLight){let W=O.camera,it=O.matrix,ct=k.distance||W.far;ct!==W.far&&(W.far=ct,W.updateProjectionMatrix()),Eo.setFromMatrixPosition(k.matrixWorld),W.position.copy(Eo),jh.copy(W.position),jh.add(ay[q]),W.up.copy(ly[q]),W.lookAt(jh),W.updateMatrixWorld(),it.makeTranslation(-Eo.x,-Eo.y,-Eo.z),sp.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O._frustum.setFromProjectionMatrix(sp,W.coordinateSystem,W.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,q),n.clear();else{q===0&&(n.setRenderTarget(O.map),n.clear());let W=O.getViewport(q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}i=O.getFrustum(q),S(y,x,J,k,N,this.type)}O.isPointLightShadow!==!0&&this.type===cr&&v(O,x),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,A)};function v(T,y){let x=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new wn(s.x,s.y,{format:Ji,type:Zn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,x,d,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,x,u,_,null)}function w(T,y,x,b){let M=null,A=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=x.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let P=M.uuid,R=y.uuid,E=l[P];E===void 0&&(E={},l[P]=E);let U=E[R];U===void 0&&(U=M.clone(),E[R]=U,y.addEventListener("dispose",I)),M=U}if(M.visible=y.visible,M.wireframe=y.wireframe,b===cr?M.side=y.shadowSide!==null?y.shadowSide:y.side:M.side=y.shadowSide!==null?y.shadowSide:f[y.side],M.alphaMap=y.alphaMap,M.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,M.map=y.map,M.clipShadows=y.clipShadows,M.clippingPlanes=y.clippingPlanes,M.clipIntersection=y.clipIntersection,M.displacementMap=y.displacementMap,M.displacementScale=y.displacementScale,M.displacementBias=y.displacementBias,M.wireframeLinewidth=y.wireframeLinewidth,M.linewidth=y.linewidth,x.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=n.properties.get(M);P.light=x}return M}function S(T,y,x,b,M,A){if(T.visible===!1)return;if(T.layers.test(M)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===cr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let E=t.update(T),U=T.material;if(Array.isArray(U)){let k=E.groups;for(let O=0,z=k.length;O<z;O++){let D=k[O],G=U[D.materialIndex];if(G&&G.visible){let N=w(T,G,b,A);T.onBeforeShadow(n,T,y,x,E,N,D),n.renderBufferDirect(x,null,E,N,T,D),T.onAfterShadow(n,T,y,x,E,N,D)}}}else if(U.visible){let k=w(T,U,b,A);T.onBeforeShadow(n,T,y,x,E,k,null),n.renderBufferDirect(x,null,E,k,T,null),T.onAfterShadow(n,T,y,x,E,k,null)}}let R=T.children;for(let E=0,U=R.length;E<U;E++)S(R[E],y,x,b,M,A)}function I(T){T.target.removeEventListener("dispose",I);for(let x in l){let b=l[x],M=T.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}function hy(n,t){function e(){let V=!1,rt=new Te,mt=null,bt=new Te(0,0,0,0);return{setMask:function(It){mt!==It&&!V&&(n.colorMask(It,It,It,It),mt=It)},setLocked:function(It){V=It},setClear:function(It,Pt,Jt,gt,se){se===!0&&(It*=gt,Pt*=gt,Jt*=gt),rt.set(It,Pt,Jt,gt),bt.equals(rt)===!1&&(n.clearColor(It,Pt,Jt,gt),bt.copy(rt))},reset:function(){V=!1,mt=null,bt.set(-1,0,0,0)}}}function i(){let V=!1,rt=!1,mt=null,bt=null,It=null;return{setReversed:function(Pt){if(rt!==Pt){let Jt=t.get("EXT_clip_control");Pt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),rt=Pt;let gt=It;It=null,this.setClear(gt)}},getReversed:function(){return rt},setTest:function(Pt){Pt?$(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(Pt){mt!==Pt&&!V&&(n.depthMask(Pt),mt=Pt)},setFunc:function(Pt){if(rt&&(Pt=Ed[Pt]),bt!==Pt){switch(Pt){case Na:n.depthFunc(n.NEVER);break;case Ua:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}bt=Pt}},setLocked:function(Pt){V=Pt},setClear:function(Pt){It!==Pt&&(It=Pt,rt&&(Pt=1-Pt),n.clearDepth(Pt))},reset:function(){V=!1,mt=null,bt=null,It=null,rt=!1}}}function s(){let V=!1,rt=null,mt=null,bt=null,It=null,Pt=null,Jt=null,gt=null,se=null;return{setTest:function(Vt){V||(Vt?$(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(Vt){rt!==Vt&&!V&&(n.stencilMask(Vt),rt=Vt)},setFunc:function(Vt,Lt,oe){(mt!==Vt||bt!==Lt||It!==oe)&&(n.stencilFunc(Vt,Lt,oe),mt=Vt,bt=Lt,It=oe)},setOp:function(Vt,Lt,oe){(Pt!==Vt||Jt!==Lt||gt!==oe)&&(n.stencilOp(Vt,Lt,oe),Pt=Vt,Jt=Lt,gt=oe)},setLocked:function(Vt){V=Vt},setClear:function(Vt){se!==Vt&&(n.clearStencil(Vt),se=Vt)},reset:function(){V=!1,rt=null,mt=null,bt=null,It=null,Pt=null,Jt=null,gt=null,se=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,I=null,T=null,y=null,x=new Gt(0,0,0),b=0,M=!1,A=null,P=null,R=null,E=null,U=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=z>=2);let G=null,N={},q=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),W=new Te().fromArray(q),it=new Te().fromArray(J);function ct(V,rt,mt,bt){let It=new Uint8Array(4),Pt=n.createTexture();n.bindTexture(V,Pt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Jt=0;Jt<mt;Jt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,bt,0,n.RGBA,n.UNSIGNED_BYTE,It):n.texImage2D(rt+Jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,It);return Pt}let Mt={};Mt[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Hs),ut(!1),zt(xh),$(n.CULL_FACE),st(ds);function $(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function yt(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Xt(V,rt){return V===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===rt&&d[n.READ_FRAMEBUFFER]===rt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,rt),d[n.DRAW_FRAMEBUFFER]=rt,d[n.READ_FRAMEBUFFER]=rt,!0):d[V]===rt?!1:(n.bindFramebuffer(V,rt),d[V]=rt,!0)}function ft(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),d[V]||null}function _t(V,rt){let mt=p,bt=!1;if(V){mt=u.get(rt),mt===void 0&&(mt=[],u.set(rt,mt));let It=V.textures;if(mt.length!==It.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Pt=0,Jt=It.length;Pt<Jt;Pt++)mt[Pt]=n.COLOR_ATTACHMENT0+Pt;mt.length=It.length,bt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,bt=!0);bt&&n.drawBuffers(mt)}function dt(V){return _!==V?(n.useProgram(V),_=V,!0):!1}let j={[ps]:n.FUNC_ADD,[Jf]:n.FUNC_SUBTRACT,[$f]:n.FUNC_REVERSE_SUBTRACT};j[Kf]=n.MIN,j[jf]=n.MAX;let nt={[Qf]:n.ZERO,[td]:n.ONE,[ed]:n.SRC_COLOR,[Mh]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[rd]:n.DST_COLOR,[id]:n.DST_ALPHA,[nd]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[od]:n.ONE_MINUS_DST_COLOR,[sd]:n.ONE_MINUS_DST_ALPHA,[ld]:n.CONSTANT_COLOR,[cd]:n.ONE_MINUS_CONSTANT_COLOR,[hd]:n.CONSTANT_ALPHA,[ud]:n.ONE_MINUS_CONSTANT_ALPHA};function st(V,rt,mt,bt,It,Pt,Jt,gt,se,Vt){if(V===ds){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&($(n.BLEND),g=!0),V!==Zf){if(V!==m||Vt!==M){if((v!==ps||I!==ps)&&(n.blendEquation(n.FUNC_ADD),v=ps,I=ps),Vt)switch(V){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Zt("WebGLState: Invalid blending: ",V);break}else switch(V){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _h:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yh:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",V);break}w=null,S=null,T=null,y=null,x.set(0,0,0),b=0,m=V,M=Vt}return}It=It||rt,Pt=Pt||mt,Jt=Jt||bt,(rt!==v||It!==I)&&(n.blendEquationSeparate(j[rt],j[It]),v=rt,I=It),(mt!==w||bt!==S||Pt!==T||Jt!==y)&&(n.blendFuncSeparate(nt[mt],nt[bt],nt[Pt],nt[Jt]),w=mt,S=bt,T=Pt,y=Jt),(gt.equals(x)===!1||se!==b)&&(n.blendColor(gt.r,gt.g,gt.b,se),x.copy(gt),b=se),m=V,M=!1}function vt(V,rt){V.side===Xe?yt(n.CULL_FACE):$(n.CULL_FACE);let mt=V.side===je;rt&&(mt=!mt),ut(mt),V.blending===hr&&V.transparent===!1?st(ds):st(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let bt=V.stencilWrite;a.setTest(bt),bt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ee(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ut(V){A!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),A=V)}function zt(V){V!==Xf?($(n.CULL_FACE),V!==P&&(V===xh?n.cullFace(n.BACK):V===qf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),P=V}function Ut(V){V!==R&&(O&&n.lineWidth(V),R=V)}function ee(V,rt,mt){V?($(n.POLYGON_OFFSET_FILL),(E!==rt||U!==mt)&&(E=rt,U=mt,o.getReversed()&&(rt=-rt,mt=-mt),n.polygonOffset(rt,mt))):yt(n.POLYGON_OFFSET_FILL)}function re(V){V?$(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function ue(V){V===void 0&&(V=n.TEXTURE0+k-1),G!==V&&(n.activeTexture(V),G=V)}function X(V,rt,mt){mt===void 0&&(G===null?mt=n.TEXTURE0+k-1:mt=G);let bt=N[mt];bt===void 0&&(bt={type:void 0,texture:void 0},N[mt]=bt),(bt.type!==V||bt.texture!==rt)&&(G!==mt&&(n.activeTexture(mt),G=mt),n.bindTexture(V,rt||Mt[V]),bt.type=V,bt.texture=rt)}function Ve(){let V=N[G];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function ce(){try{n.compressedTexImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function wt(){try{n.texSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function F(){try{n.texStorage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function C(){try{n.texStorage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function Y(){try{n.texImage2D(...arguments)}catch(V){Zt("WebGLState:",V)}}function pt(){try{n.texImage3D(...arguments)}catch(V){Zt("WebGLState:",V)}}function ht(V){return f[V]!==void 0?f[V]:n.getParameter(V)}function Tt(V,rt){f[V]!==rt&&(n.pixelStorei(V,rt),f[V]=rt)}function Et(V){W.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function at(V){it.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),it.copy(V))}function lt(V,rt){let mt=l.get(rt);mt===void 0&&(mt=new WeakMap,l.set(rt,mt));let bt=mt.get(V);bt===void 0&&(bt=n.getUniformBlockIndex(rt,V.name),n.uniformBlockBinding(rt,bt,bt),mt.set(V,bt))}function At(V,rt,mt){let It=l.get(rt).get(V);c[It]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,It,mt),c[It]=mt)}function Ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,N={},d={},c={},u=new WeakMap,p=[],_=null,g=!1,m=null,v=null,w=null,S=null,I=null,T=null,y=null,x=new Gt(0,0,0),b=0,M=!1,A=null,P=null,R=null,E=null,U=null,W.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:yt,bindFramebuffer:Xt,getBoundFramebuffer:ft,drawBuffers:_t,useProgram:dt,setBlending:st,setMaterial:vt,setFlipSided:ut,setCullFace:zt,setLineWidth:Ut,setPolygonOffset:ee,setScissorTest:re,activeTexture:ue,bindTexture:X,unbindTexture:Ve,compressedTexImage2D:ce,compressedTexImage3D:Se,texImage2D:Y,texImage3D:pt,pixelStorei:Tt,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:At,texStorage2D:F,texStorage3D:C,texSubImage2D:wt,texSubImage3D:Fe,compressedTexSubImage2D:Yt,compressedTexSubImage3D:jt,scissor:Et,viewport:at,reset:Ft}}function uy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(F=>p.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(F,C){return g?new OffscreenCanvas(F,C):qs("canvas")}function v(F,C,Y){let pt=1,ht=jt(F);if((ht.width>Y||ht.height>Y)&&(pt=Y/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Tt=Math.floor(pt*ht.width),Et=Math.floor(pt*ht.height);d===void 0&&(d=m(Tt,Et));let at=C?m(Tt,Et):d;return at.width=Tt,at.height=Et,at.getContext("2d").drawImage(F,0,0,Tt,Et),qt("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Tt+"x"+Et+")."),at}else return"data"in F&&qt("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),F;return F}function w(F){return F.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function S(F){n.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(F,C,Y,pt,ht,Tt=!1){if(F!==null){if(n[F]!==void 0)return n[F];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Et;pt&&(Et=t.get("EXT_texture_norm16"),Et||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=C;if(C===n.RED&&(Y===n.FLOAT&&(at=n.R32F),Y===n.HALF_FLOAT&&(at=n.R16F),Y===n.UNSIGNED_BYTE&&(at=n.R8),Y===n.UNSIGNED_SHORT&&Et&&(at=Et.R16_EXT),Y===n.SHORT&&Et&&(at=Et.R16_SNORM_EXT)),C===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.R8UI),Y===n.UNSIGNED_SHORT&&(at=n.R16UI),Y===n.UNSIGNED_INT&&(at=n.R32UI),Y===n.BYTE&&(at=n.R8I),Y===n.SHORT&&(at=n.R16I),Y===n.INT&&(at=n.R32I)),C===n.RG&&(Y===n.FLOAT&&(at=n.RG32F),Y===n.HALF_FLOAT&&(at=n.RG16F),Y===n.UNSIGNED_BYTE&&(at=n.RG8),Y===n.UNSIGNED_SHORT&&Et&&(at=Et.RG16_EXT),Y===n.SHORT&&Et&&(at=Et.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RG8UI),Y===n.UNSIGNED_SHORT&&(at=n.RG16UI),Y===n.UNSIGNED_INT&&(at=n.RG32UI),Y===n.BYTE&&(at=n.RG8I),Y===n.SHORT&&(at=n.RG16I),Y===n.INT&&(at=n.RG32I)),C===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Y===n.UNSIGNED_INT&&(at=n.RGB32UI),Y===n.BYTE&&(at=n.RGB8I),Y===n.SHORT&&(at=n.RGB16I),Y===n.INT&&(at=n.RGB32I)),C===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Y===n.UNSIGNED_INT&&(at=n.RGBA32UI),Y===n.BYTE&&(at=n.RGBA8I),Y===n.SHORT&&(at=n.RGBA16I),Y===n.INT&&(at=n.RGBA32I)),C===n.RGB&&(Y===n.UNSIGNED_SHORT&&Et&&(at=Et.RGB16_EXT),Y===n.SHORT&&Et&&(at=Et.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),C===n.RGBA){let lt=Tt?Hr:de.getTransfer(ht);Y===n.FLOAT&&(at=n.RGBA32F),Y===n.HALF_FLOAT&&(at=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(at=lt===Me?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Et&&(at=Et.RGBA16_EXT),Y===n.SHORT&&Et&&(at=Et.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function y(F,C){let Y;return F?C===null||C===Yn||C===gs?Y=n.DEPTH24_STENCIL8:C===dn?Y=n.DEPTH32F_STENCIL8:C===ur&&(Y=n.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Yn||C===gs?Y=n.DEPTH_COMPONENT24:C===dn?Y=n.DEPTH_COMPONENT32F:C===ur&&(Y=n.DEPTH_COMPONENT16),Y}function x(F,C){return w(F)===!0||F.isFramebufferTexture&&F.minFilter!==De&&F.minFilter!==fn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function b(F){let C=new WeakRef(F);i.get(F).__ref=C,p.add(C),_.register(F,C,C)}function M(F){let C=i.get(F).__ref;C!==void 0&&(p.delete(C),_.unregister(C))}function A(F){R(F.target)}function P(F){E(F.target)}function R(F){F.removeEventListener("dispose",A),M(F),k(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function E(F){F.removeEventListener("dispose",P),M(F),z(F)}function U(){for(let F of p){let C=F.deref();C!==void 0&&(C.isRenderTarget===!0?E(C):R(C))}p.clear(),f.clear()}function k(F){let C=i.get(F);if(C.__webglInit===void 0)return;let Y=F.source,pt=u.get(Y);if(pt){let ht=pt[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&O(F),Object.keys(pt).length===0&&u.delete(Y)}i.remove(F)}function O(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let Y=F.source,pt=u.get(Y);delete pt[C.__cacheKey],o.memory.textures--}function z(F){let C=i.get(F);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Y=F.depthTexture;if(Y&&Y.renderTarget===F&&R(Y),F.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let Tt=0;Tt<C.__webglFramebuffer[ht].length;Tt++)n.deleteFramebuffer(C.__webglFramebuffer[ht][Tt]);else n.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)n.deleteFramebuffer(C.__webglFramebuffer[ht]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let pt=F.textures;for(let ht=0,Tt=pt.length;ht<Tt;ht++){let Et=i.get(pt[ht]);Et.__webglTexture&&(n.deleteTexture(Et.__webglTexture),o.memory.textures--),i.remove(pt[ht])}i.remove(F)}let D=0;function G(){D=0}function N(){return D}function q(F){D=F}function J(){let F=D;return F>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,F}function W(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.mipmapsAutoUpdate),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function it(F,C){let Y=i.get(F);if(F.isVideoTexture&&Fe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Y.__version!==F.version){let pt=F.image;if(pt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,F,C);return}}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+C)}function ct(F,C){let Y=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){st(Y,F,C);return}else F.isExternalTexture&&(Y.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+C)}function Mt(F,C){let Y=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){st(Y,F,C);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+C)}function $(F,C){let Y=i.get(F);if(F.version>0&&Y.__version!==F.version){vt(Y,F,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+C)}let yt={[Ws]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},Xt={[De]:n.NEAREST,[ml]:n.NEAREST_MIPMAP_NEAREST,[Ph]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[pd]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},ft={[_d]:n.NEVER,[kh]:n.ALWAYS,[yd]:n.LESS,[Bh]:n.LEQUAL,[vd]:n.EQUAL,[zh]:n.GEQUAL,[Md]:n.GREATER,[Sd]:n.NOTEQUAL};function _t(F,C){let Y=C.magFilter,pt=C.minFilter;if(C.type===dn&&C.format!==ii&&C.format!==ui&&t.has("OES_texture_float_linear")===!1&&((Y!==De||pt!==De&&pt!==ml)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=De,pt=pt!==De&&pt!==fn&&C.mipmaps.length>0?ml:De),n.texParameteri(F,n.TEXTURE_WRAP_S,yt[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,yt[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,yt[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Xt[Y]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Xt[pt]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ft[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===De||C.minFilter!==Ph&&C.minFilter!==ms||C.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function dt(F,C){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",A),b(C));let pt=C.source,ht=u.get(pt);ht===void 0&&(ht={},u.set(pt,ht));let Tt=W(C);if(Tt!==F.__cacheKey){ht[Tt]===void 0&&(ht[Tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ht[Tt].usedTimes++;let Et=ht[F.__cacheKey];Et!==void 0&&(ht[F.__cacheKey].usedTimes--,Et.usedTimes===0&&O(C)),F.__cacheKey=Tt,F.__webglTexture=ht[Tt].texture}return Y}function j(F,C,Y){return Math.floor(Math.floor(F/Y)/C)}function nt(F,C,Y,pt){let Tt=F.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Y,pt,C.data);else{Tt.sort((Ft,V)=>Ft.start-V.start);let Et=0;for(let Ft=1;Ft<Tt.length;Ft++){let V=Tt[Et],rt=Tt[Ft],mt=V.start+V.count,bt=j(rt.start,C.width,4),It=j(V.start,C.width,4);rt.start<=mt+1&&bt===It&&j(rt.start+rt.count-1,C.width,4)===bt?V.count=Math.max(V.count,rt.start+rt.count-V.start):(++Et,Tt[Et]=rt)}Tt.length=Et+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),At=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Ft=0,V=Tt.length;Ft<V;Ft++){let rt=Tt[Ft],mt=Math.floor(rt.start/4),bt=Math.ceil(rt.count/4),It=mt%C.width,Pt=Math.floor(mt/C.width),Jt=bt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,It),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(n.TEXTURE_2D,0,It,Pt,Jt,gt,Y,pt,C.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function st(F,C,Y){let pt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(pt=n.TEXTURE_3D);let ht=dt(F,C),Tt=C.source;e.bindTexture(pt,F.__webglTexture,n.TEXTURE0+Y);let Et=i.get(Tt);if(Tt.version!==Et.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let gt=de.getPrimaries(de.workingColorSpace),se=C.colorSpace===Ni?null:de.getPrimaries(C.colorSpace),Vt=C.colorSpace===Ni||gt===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let lt=v(C.image,!1,s.maxTextureSize);lt=Yt(C,lt);let At=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),V=T(C.internalFormat,At,Ft,C.normalized,C.colorSpace,C.isVideoTexture);_t(pt,C);let rt,mt=C.mipmaps,bt=C.isVideoTexture!==!0,It=Et.__version===void 0||ht===!0,Pt=Tt.dataReady,Jt=x(C,lt);if(C.isDepthTexture)V=y(C.format===ui,C.type),It&&(bt?e.texStorage2D(n.TEXTURE_2D,1,V,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,V,lt.width,lt.height,0,At,Ft,null));else if(C.isDataTexture)if(mt.length>0){bt&&It&&e.texStorage2D(n.TEXTURE_2D,Jt,V,mt[0].width,mt[0].height);for(let gt=0,se=mt.length;gt<se;gt++)rt=mt[gt],bt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,rt.width,rt.height,At,Ft,rt.data):e.texImage2D(n.TEXTURE_2D,gt,V,rt.width,rt.height,0,At,Ft,rt.data);C.generateMipmaps=!1}else bt?(It&&e.texStorage2D(n.TEXTURE_2D,Jt,V,lt.width,lt.height),Pt&&nt(C,lt,At,Ft)):e.texImage2D(n.TEXTURE_2D,0,V,lt.width,lt.height,0,At,Ft,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){bt&&It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,V,mt[0].width,mt[0].height,lt.depth);for(let gt=0,se=mt.length;gt<se;gt++)if(rt=mt[gt],C.format!==Jn)if(At!==null)if(bt){if(Pt)if(C.layerUpdates.size>0){let Vt=$h(rt.width,rt.height,C.format,C.type);for(let Lt of C.layerUpdates){let oe=rt.data.subarray(Lt*Vt/rt.data.BYTES_PER_ELEMENT,(Lt+1)*Vt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Lt,rt.width,rt.height,1,At,oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,lt.depth,At,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,V,rt.width,rt.height,lt.depth,0,rt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,rt.width,rt.height,lt.depth,At,Ft,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,V,rt.width,rt.height,lt.depth,0,At,Ft,rt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{bt&&It&&e.texStorage2D(n.TEXTURE_2D,Jt,V,mt[0].width,mt[0].height);for(let gt=0,se=mt.length;gt<se;gt++)rt=mt[gt],C.format!==Jn?At!==null?bt?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,rt.width,rt.height,At,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,V,rt.width,rt.height,0,rt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,rt.width,rt.height,At,Ft,rt.data):e.texImage2D(n.TEXTURE_2D,gt,V,rt.width,rt.height,0,At,Ft,rt.data)}else if(C.isDataArrayTexture)if(bt){if(It&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Jt,V,lt.width,lt.height,lt.depth),Pt)if(C.layerUpdates.size>0){let gt=$h(lt.width,lt.height,C.format,C.type);for(let se of C.layerUpdates){let Vt=lt.data.subarray(se*gt/lt.data.BYTES_PER_ELEMENT,(se+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,lt.width,lt.height,1,At,Ft,Vt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,Ft,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V,lt.width,lt.height,lt.depth,0,At,Ft,lt.data);else if(C.isData3DTexture)bt?(It&&e.texStorage3D(n.TEXTURE_3D,Jt,V,lt.width,lt.height,lt.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,Ft,lt.data)):e.texImage3D(n.TEXTURE_3D,0,V,lt.width,lt.height,lt.depth,0,At,Ft,lt.data);else if(C.isFramebufferTexture){if(It)if(bt)e.texStorage2D(n.TEXTURE_2D,Jt,V,lt.width,lt.height);else{let gt=lt.width,se=lt.height;for(let Vt=0;Vt<Jt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,V,gt,se,0,At,Ft,null),gt>>=1,se>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let gt=n.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),f.add(C),gt.onpaint=oe=>{let He=oe.changedElements;for(let On of f)He.includes(On.image)&&(On.needsUpdate=!0)},gt.requestPaint();return}let se;try{se=gt.getElementImageDefaultSize(lt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;gt.requestPaint();return}let Vt=Math.ceil(se.width),Lt=Math.ceil(se.height);if(Vt===0||Lt===0)return;(It||F.__width!==Vt||F.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=Vt,F.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Vt,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(bt&&It){let gt=jt(mt[0]);e.texStorage2D(n.TEXTURE_2D,Jt,V,gt.width,gt.height)}for(let gt=0,se=mt.length;gt<se;gt++)rt=mt[gt],bt?Pt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,At,Ft,rt):e.texImage2D(n.TEXTURE_2D,gt,V,At,Ft,rt);C.generateMipmaps=!1}else if(bt){if(It){let gt=jt(lt);e.texStorage2D(n.TEXTURE_2D,Jt,V,gt.width,gt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,Ft,lt)}else e.texImage2D(n.TEXTURE_2D,0,V,At,Ft,lt);w(C)&&C.mipmapsAutoUpdate===!0&&S(pt),Et.__version=Tt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function vt(F,C,Y){if(C.image.length!==6)return;let pt=dt(F,C),ht=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Y);let Tt=i.get(ht);if(ht.version!==Tt.__version||pt===!0){e.activeTexture(n.TEXTURE0+Y);let Et=de.getPrimaries(de.workingColorSpace),at=C.colorSpace===Ni?null:de.getPrimaries(C.colorSpace),lt=C.colorSpace===Ni||Et===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let At=C.isCompressedTexture||C.image[0].isCompressedTexture,Ft=C.image[0]&&C.image[0].isDataTexture,V=[];for(let Lt=0;Lt<6;Lt++)!At&&!Ft?V[Lt]=v(C.image[Lt],!0,s.maxCubemapSize):V[Lt]=Ft?C.image[Lt].image:C.image[Lt],V[Lt]=Yt(C,V[Lt]);let rt=V[0],mt=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),It=T(C.internalFormat,mt,bt,C.normalized,C.colorSpace),Pt=C.isVideoTexture!==!0,Jt=Tt.__version===void 0||pt===!0,gt=ht.dataReady,se=x(C,rt);_t(n.TEXTURE_CUBE_MAP,C);let Vt;if(C.isDepthTexture){if(It=y(C.format===ui,C.type),Jt)if(Pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,rt.width,rt.height,0,mt,bt,null)}else if(At){Pt&&Jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,It,rt.width,rt.height);for(let Lt=0;Lt<6;Lt++){Vt=V[Lt].mipmaps;for(let oe=0;oe<Vt.length;oe++){let He=Vt[oe];C.format!==Jn?mt!==null?Pt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,It,He.width,He.height,0,He.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,0,0,He.width,He.height,mt,bt,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe,It,He.width,He.height,0,mt,bt,He.data)}}}else{if(Vt=C.mipmaps,Pt&&Jt){Vt.length>0&&se++;let Lt=jt(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,It,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ft){Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,V[Lt].width,V[Lt].height,mt,bt,V[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,V[Lt].width,V[Lt].height,0,mt,bt,V[Lt].data);for(let oe=0;oe<Vt.length;oe++){let On=Vt[oe].image[Lt].image;Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,0,0,On.width,On.height,mt,bt,On.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,It,On.width,On.height,0,mt,bt,On.data)}}else{Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,mt,bt,V[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,mt,bt,V[Lt]);for(let oe=0;oe<Vt.length;oe++){let He=Vt[oe];Pt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,0,0,mt,bt,He.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,oe+1,It,mt,bt,He.image[Lt])}}}w(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Tt.__version=ht.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function ut(F,C,Y,pt,ht,Tt){let Et=r.convert(Y.format,Y.colorSpace),at=r.convert(Y.type),lt=T(Y.internalFormat,Et,at,Y.normalized,Y.colorSpace),At=i.get(C),Ft=i.get(Y);if(Ft.__renderTarget=C,!At.__hasExternalTextures){let V=Math.max(1,C.width>>Tt),rt=Math.max(1,C.height>>Tt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Tt,lt,V,rt,C.depth,0,Et,at,null):e.texImage2D(ht,Tt,lt,V,rt,0,Et,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),wt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ht,Ft.__webglTexture,0,Se(C)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ht,Ft.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(F,C,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let pt=C.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,Tt=y(C.stencilBuffer,ht),Et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;wt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(C),Tt,C.width,C.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(C),Tt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Et,n.RENDERBUFFER,F)}else{let pt=C.textures;for(let ht=0;ht<pt.length;ht++){let Tt=pt[ht],Et=r.convert(Tt.format,Tt.colorSpace),at=r.convert(Tt.type),lt=T(Tt.internalFormat,Et,at,Tt.normalized,Tt.colorSpace);wt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(C),lt,C.width,C.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(C),lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,lt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ut(F,C,Y){let pt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(C.depthTexture);ht.__renderTarget=C;let Tt=pt?C.depthTexture.image[0]:C.depthTexture.image;(!ht.__webglTexture||Tt.width!==C.width||Tt.height!==C.height)&&(Tt.width=C.width,Tt.height=C.height,C.depthTexture.needsUpdate=!0),pt?$(C.depthTexture,0):it(C.depthTexture,0);let Et=ht.__webglTexture,at=Se(C),lt=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,At=C.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===ii)wt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,lt,Et,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,At,lt,Et,0);else if(C.depthTexture.format===ui)wt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,lt,Et,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,At,lt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(F){let C=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let pt=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),pt){let ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=pt}if(F.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let pt=0;pt<6;pt++)Ut(C.__webglFramebuffer[pt],F,pt);else F.texture.mipmaps.length>0?Ut(C.__webglFramebuffer[0],F,0):Ut(C.__webglFramebuffer,F,0);else if(Y){C.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[pt]),C.__webglDepthbuffer[pt]===void 0)C.__webglDepthbuffer[pt]=n.createRenderbuffer(),zt(C.__webglDepthbuffer[pt],F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),zt(C.__webglDepthbuffer,F,!1);else{let ht=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(F,C,Y){let pt=i.get(F);C!==void 0&&ut(pt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&ee(F)}function ue(F){let C=F.texture,Y=i.get(F),pt=i.get(C);F.addEventListener("dispose",P),b(F);let ht=F.textures,Tt=F.isWebGLCubeRenderTarget===!0,Et=ht.length>1;if(Et||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=C.version,o.memory.textures++),Tt){Y.__webglFramebuffer=[];for(let at=0;at<6;at++)if(C.mipmaps.length>0){Y.__webglFramebuffer[at]=[];for(let lt=0;lt<C.mipmaps.length;lt++)Y.__webglFramebuffer[at][lt]=n.createFramebuffer()}else Y.__webglFramebuffer[at]=n.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let at=0;at<C.mipmaps.length;at++)Y.__webglFramebuffer[at]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Et)for(let at=0,lt=ht.length;at<lt;at++){let At=i.get(ht[at]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&wt(F)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let at=0;at<ht.length;at++){let lt=ht[at];Y.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[at]);let At=r.convert(lt.format,lt.colorSpace),Ft=r.convert(lt.type),V=T(lt.internalFormat,At,Ft,lt.normalized,lt.colorSpace,F.isXRRenderTarget===!0),rt=Se(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,V,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Y.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(Y.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),_t(n.TEXTURE_CUBE_MAP,C);for(let at=0;at<6;at++)if(C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ut(Y.__webglFramebuffer[at][lt],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else ut(Y.__webglFramebuffer[at],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);w(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let at=0,lt=ht.length;at<lt;at++){let At=ht[at],Ft=i.get(At),V=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,Ft.__webglTexture),_t(V,At),ut(Y.__webglFramebuffer,F,At,n.COLOR_ATTACHMENT0+at,V,0),w(At)&&S(V)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,pt.__webglTexture),_t(at,C),C.mipmaps.length>0)for(let lt=0;lt<C.mipmaps.length;lt++)ut(Y.__webglFramebuffer[lt],F,C,n.COLOR_ATTACHMENT0,at,lt);else ut(Y.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,at,0);w(C)?S(at):C.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ee(F)}function X(F){let C=F.textures;for(let Y=0,pt=C.length;Y<pt;Y++){let ht=C[Y];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let Tt=I(F),Et=i.get(ht).__webglTexture;e.bindTexture(Tt,Et),S(Tt),e.unbindTexture()}}}let Ve=[];function ce(F){if(F.samples>0){if(wt(F)===!1){let C=F.textures,Y=F.width,pt=F.height,ht=n.COLOR_BUFFER_BIT,Tt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Et=i.get(F),at=C.length>1;if(at)for(let At=0;At<C.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let At=0;At<C.length;At++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Ft=i.get(C[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ft,0)}n.blitFramebuffer(0,0,Y,pt,0,0,Y,pt,ht,n.NEAREST),c===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+At),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Ve.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let At=0;At<C.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Et.__webglColorRenderbuffer[At]);let Ft=i.get(C[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Et.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,Ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Se(F){return Math.min(s.maxSamples,F.samples)}function wt(F){let C=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Fe(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function Yt(F,C){let Y=F.colorSpace,pt=F.format,ht=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Vr&&Y!==Ni&&(de.getTransfer(Y)===Me?(pt!==Jn||ht!==_n)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",Y)),C}function jt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=J,this.resetTextureUnits=G,this.getTextureUnits=N,this.setTextureUnits=q,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=Mt,this.setTextureCube=$,this.rebindTextures=re,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=wt,this.dispose=U}function fy(n,t){function e(i,s=Ni){let r,o=de.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===ur)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===Oh)return n.RGB;if(i===Jn)return n.RGBA;if(i===ii)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===yl)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===Ji)return n.RG;if(i===Ml)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===vo||i===Mo||i===So||i===bo)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===wl||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Rl||i===Cl||i===Il||i===Pl||i===wo||i===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Rl)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wo)return r.COMPRESSED_RG11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Zl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yl)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Kl||i===To||i===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new En({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",g=new ou,m={},v=e.getContextAttributes(),w=null,S=null,I=[],T=[],y=new xt,x=null,b=null,M=new rn;M.viewport=new Te;let A=new rn;A.viewport=new Te;let P=[M,A],R=new pl,E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=I[W];return it===void 0&&(it=new $s,I[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=I[W];return it===void 0&&(it=new $s,I[W]=it),it.getGripSpace()},this.getHand=function(W){let it=I[W];return it===void 0&&(it=new $s,I[W]=it),it.getHandSpace()};function k(W){let it=T.indexOf(W.inputSource);if(it===-1)return;let ct=I[it];ct!==void 0&&(ct.update(W.inputSource,W.frame,l||o),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let W=0;W<I.length;W++){let it=T[W];it!==null&&(T[W]=null,I[W].disconnect(it))}E=null,U=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(w),u=null,d=null,f=null,s=null,S=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(y.width,y.height,!1),b!==null){let W=b.camera;W.fov=b.fov,W.zoom=b.zoom,W.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,$=null;v.depth&&($=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=v.stencil?ui:ii,Mt=v.stencil?gs:Yn);let yt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new wn(d.textureWidth,d.textureHeight,{format:Jn,type:_n,depthTexture:new Ci(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new wn(u.framebufferWidth,u.framebufferHeight,{format:Jn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(W){for(let it=0;it<W.removed.length;it++){let ct=W.removed[it],Mt=T.indexOf(ct);Mt>=0&&(T[Mt]=null,I[Mt].disconnect(ct))}for(let it=0;it<W.added.length;it++){let ct=W.added[it],Mt=T.indexOf(ct);if(Mt===-1){for(let yt=0;yt<I.length;yt++)if(yt>=T.length){T.push(ct),Mt=yt;break}else if(T[yt]===null){T[yt]=ct,Mt=yt;break}if(Mt===-1)break}let $=I[Mt];$&&$.connect(ct)}}function D(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let it=W.near,ct=W.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),R.near=A.near=M.near=it,R.far=A.far=M.far=ct,(E!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),E=R.near,U=R.far),R.layers.mask=W.layers.mask|6,M.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let Mt=W.parent,$=R.cameras;D(R,Mt);for(let yt=0;yt<$.length;yt++)D($[yt],Mt);R.projectionMatrix.copy(M.projectionMatrix),R.projectionMatrixInverse.copy(M.projectionMatrixInverse),b===null&&W.isPerspectiveCamera&&(b={camera:W,fov:W.fov,zoom:W.zoom}),G(W,R,Mt)};function G(W,it,ct){ct===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=cs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(W){return m[W]};let N=null;function q(W,it){if(h=it.getViewerPose(l||o),p=it,h!==null){let ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let Mt=!1;ct.length!==R.cameras.length&&(R.cameras.length=0,Mt=!0);for(let ft=0;ft<ct.length;ft++){let _t=ct[ft],dt=null;if(u!==null)dt=u.getViewport(_t);else{let nt=f.getViewSubImage(d,_t);dt=nt.viewport,ft===0&&(t.setRenderTargetTextures(S,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(S))}let j=P[ft];j===void 0&&(j=new rn,j.layers.enable(ft),j.viewport=new Te,P[ft]=j),j.matrix.fromArray(_t.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(_t.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(dt.x,dt.y,dt.width,dt.height),ft===0&&(R.matrix.copy(j.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Mt===!0&&R.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let ft=f.getDepthInformation(ct[0]);ft&&ft.isValid&&ft.texture&&g.init(ft,s.renderState)}if($&&$.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let ft=0;ft<ct.length;ft++){let _t=ct[ft].camera;if(_t){let dt=m[_t];dt||(dt=new $r,m[_t]=dt);let j=f.getCameraImage(_t);dt.sourceTexture=j}}}}for(let ct=0;ct<I.length;ct++){let Mt=T[ct],$=I[ct];Mt!==null&&$!==void 0&&$.update(Mt,it,l||o)}N&&N(W,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let J=new rp;J.setAnimationLoop(q),this.setAnimationLoop=function(W){N=W},this.dispose=function(){}}},my=new ie,mp=new Qt;mp.set(-1,0,0,0,1,0,0,0,1);function gy(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,v,w):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,S=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xy(n,t,e,i){let s={},r={};function o(v,w){let S=w.program;i.uniformBlockBinding(v,S,s[v.id])}function a(v,w){let S=s[v.id];S===void 0&&(p(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",g));let I=w.program;i.updateUBOMapping(v,I);let T=t.render.frame;r[v.id]!==T&&(l(v),r[v.id]=T)}function c(v){let w=n.createBuffer(),S=v.__size,I=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,I),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(v){let w=s[v.id],S=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,y=S.length;T<y;T++){let x=S[T];if(Array.isArray(x))for(let b=0,M=x.length;b<M;b++)h(x[b],T,b,I);else h(x,T,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,S,I){if(d(v,w,S,I)===!0){let T=v.__offset,y=v.value;if(Array.isArray(y)){let x=0;for(let b=0;b<y.length;b++){let M=y[b],A=_(M,!0);f(M,v.__data,x),x+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,v.__data)}}function f(v,w,S){typeof v=="number"||typeof v=="boolean"?w[S]=v:v.isMatrix3?(w[S]=v.elements[0],w[S+1]=v.elements[1],w[S+2]=v.elements[2],w[S+3]=0,w[S+4]=v.elements[3],w[S+5]=v.elements[4],w[S+6]=v.elements[5],w[S+7]=0,w[S+8]=v.elements[6],w[S+9]=v.elements[7],w[S+10]=v.elements[8],w[S+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-S),S):v.toArray(w,S)}function d(v,w,S,I){let T=v.value,y=w+"_"+S;if(Array.isArray(T)){I[y]===void 0&&(I[y]=[]);let x=I[y],b=!1;for(let M=0;M<T.length;M++)u(T[M],x,M)===!0&&(b=!0);return b}return u(T,I,y)}function u(v,w,S){if(w[S]===void 0)return typeof v=="number"||typeof v=="boolean"?w[S]=v:ArrayBuffer.isView(v)?w[S]=v.slice():w[S]=v.clone(),!0;{let I=w[S];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return w[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function p(v){let w=v.uniforms,S=0,I=16;for(let y=0,x=w.length;y<x;y++){let b=Array.isArray(w[y])?w[y]:[w[y]];for(let M=0,A=b.length;M<A;M++){let P=b[M],R=Array.isArray(P.value)?P.value:[P.value],E=Array.isArray(w[y])||Array.isArray(P.value),U=S;for(let O=0,z=R.length;O<z;O++){let D=R[O],G=_(D,E),N=S%I,q=N%G.boundary,J=N+q;S+=q,J!==0&&I-J<G.storage&&(S+=I-J),O===0&&(U=S),S+=G.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((S-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let T=S%I;return T>0&&(S+=I-T),v.__size=S,v.__cache={},this}function _(v,w){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(v){let w=v.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function yy(){return fi===null&&(fi=new Yr(_y,16,16,Ji,Zn),fi.name="DFG_LUT",fi.minFilter=fn,fi.magFilter=fn,fi.wrapS=ti,fi.wrapT=ti,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var sc=class{constructor(t={}){let{canvas:e=wd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=_n}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,g=new Set([Sl,Ml,vl]),m=new Set([_n,Yn,ur,gs,xl,_l]),v=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,T=null,y=[],x=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,P=null,R=null,E=null,U=null;this._outputColorSpace=Be;let k=0,O=0,z=null,D=-1,G=null,N=new Te,q=new Te,J=null,W=new Gt(0),it=0,ct=e.width,Mt=e.height,$=1,yt=null,Xt=null,ft=new Te(0,0,ct,Mt),_t=new Te(0,0,ct,Mt),dt=!1,j=new ai,nt=new qa,st=!1,vt=!1,ut=new ie,zt=new B,Ut=new Te,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ue(){return z===null?$:1}let X=i;function Ve(L,H){return e.getContext(L,H)}let ce,Se,wt,Fe,Yt,jt,F,C,Y,pt,ht,Tt,Et,at,lt,At,Ft,V,rt,mt,bt,It,Pt;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),X===null){let H="webgl2";if(X=Ve(H,L),X===null)throw Ve(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(L){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Zt("WebGLRenderer: "+L.message),L}function Jt(){ce=new I2(X),ce.init(),bt=new fy(X,ce),Se=new y2(X,ce,t,bt),wt=new hy(X,ce),Se.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),R=X.createFramebuffer(),E=X.createFramebuffer(),U=X.createFramebuffer(),Fe=new D2(X),Yt=new $_,jt=new uy(X,ce,wt,Yt,Se,bt,Fe),F=new C2(M),C=new Lm(X),It=new x2(X,C),Y=new P2(X,C,Fe,It),pt=new U2(X,Y,C,It,Fe),V=new N2(X,Se,jt),lt=new v2(Yt),ht=new J_(M,F,ce,Se,It,lt),Tt=new gy(M,Yt),Et=new j_,at=new sy(ce),Ft=new g2(M,F,wt,pt,p,c),At=new cy(M,pt,Se),Pt=new xy(X,Fe,Se,wt),rt=new _2(X,ce,Fe),mt=new L2(X,ce,Fe),Fe.programs=ht.programs,M.capabilities=Se,M.extensions=ce,M.properties=Yt,M.renderLists=Et,M.shadowMap=At,M.state=wt,M.info=Fe}_!==_n&&(b=new O2(_,e.width,e.height,a,s,r));let gt=new au(M,X);this.xr=gt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(L){L===void 0||L===$||($=L,this.setSize(ct,Mt,!1))},this.getSize=function(L){return L.set(ct,Mt)},this.setSize=function(L,H,et=!0){if(gt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=L,Mt=H,e.width=Math.floor(L*$),e.height=Math.floor(H*$),et===!0&&(e.style.width=L+"px",e.style.height=H+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(ct*$,Mt*$).floor()},this.setDrawingBufferSize=function(L,H,et){ct=L,Mt=H,$=et,e.width=Math.floor(L*et),e.height=Math.floor(H*et),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,L,H)},this.setEffects=function(L){if(_===_n){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let H=0;H<L.length;H++)if(L[H].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(ft)},this.setViewport=function(L,H,et,Z){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,H,et,Z),wt.viewport(N.copy(ft).multiplyScalar(ue()).round())},this.getScissor=function(L){return L.copy(_t)},this.setScissor=function(L,H,et,Z){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,H,et,Z),wt.scissor(q.copy(_t).multiplyScalar(ue()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(L){wt.setScissorTest(dt=L)},this.setOpaqueSort=function(L){yt=L},this.setTransparentSort=function(L){Xt=L},this.getClearColor=function(L){return L.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,et=!0){let Z=0;if(L){let K=!1;if(z!==null){let Rt=z.texture.format;K=g.has(Rt)}if(K){let Rt=z.texture.type,Ot=m.has(Rt),Ct=Ft.getClearColor(),Nt=Ft.getClearAlpha(),Ht=Ct.r,Kt=Ct.g,fe=Ct.b;Ot?(v[0]=Ht,v[1]=Kt,v[2]=fe,v[3]=Nt,X.clearBufferuiv(X.COLOR,0,v)):(w[0]=Ht,w[1]=Kt,w[2]=fe,w[3]=Nt,X.clearBufferiv(X.COLOR,0,w))}else Z|=X.COLOR_BUFFER_BIT}H&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),P=L},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),b!==null&&b.dispose(),Ft.dispose(),Et.dispose(),at.dispose(),jt.dispose(),Yt.dispose(),F.dispose(),pt.dispose(),Y.dispose(),It.dispose(),Pt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Xu),gt.removeEventListener("sessionend",qu),es.stop()};function se(L){L.preventDefault(),Hh("WebGLRenderer: Context Lost."),A=!0}function Vt(){Hh("WebGLRenderer: Context Restored."),A=!1;let L=Fe.autoReset,H=At.enabled,et=At.autoUpdate,Z=At.needsUpdate,K=At.type;Jt(),Fe.autoReset=L,At.enabled=H,At.autoUpdate=et,At.needsUpdate=Z,At.type=K}function Lt(L){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function oe(L){let H=L.target;H.removeEventListener("dispose",oe),He(H)}function He(L){On(L),Yt.remove(L)}function On(L){let H=Yt.get(L).programs;H!==void 0&&(H.forEach(function(et){ht.releaseProgram(et)}),(L.isShaderMaterial||L.isNodeMaterial)&&ht.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,et,Z,K,Rt){H===null&&(H=ee);let Ot=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ct=X0(L,H,et,Z,K);wt.setMaterial(Z,Ot);let Nt=et.index,Ht=1;if(Z.wireframe===!0){if(Nt=Y.getWireframeAttribute(et),Nt===void 0)return;Ht=2}let Kt=et.drawRange,fe=et.attributes.position,kt=Kt.start*Ht,he=(Kt.start+Kt.count)*Ht;Rt!==null&&(kt=Math.max(kt,Rt.start*Ht),he=Math.min(he,(Rt.start+Rt.count)*Ht)),Nt!==null?(kt=Math.max(kt,0),he=Math.min(he,Nt.count)):fe!=null&&(kt=Math.max(kt,0),he=Math.min(he,fe.count));let Oe=he-kt;if(Oe<0||Oe===1/0)return;It.setup(K,Z,Ct,et,Nt);let Ae,be=rt;if(Nt!==null&&(Ae=C.get(Nt),be=mt,be.setIndex(Ae)),K.isMesh)Z.wireframe===!0?(wt.setLineWidth(Z.wireframeLinewidth*ue()),be.setMode(X.LINES)):be.setMode(X.TRIANGLES);else if(K.isLine){let tn=Z.linewidth;tn===void 0&&(tn=1),wt.setLineWidth(tn*ue()),K.isLineSegments?be.setMode(X.LINES):K.isLineLoop?be.setMode(X.LINE_LOOP):be.setMode(X.LINE_STRIP)}else K.isPoints?be.setMode(X.POINTS):K.isSprite&&be.setMode(X.TRIANGLES);if(K.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let tn=K._multiDrawStarts,Bt=K._multiDrawCounts,un=K._multiDrawCount,_e=Nt?C.get(Nt).bytesPerElement:1,ns=Yt.get(Z).currentProgram.getUniforms();for(let en=0;en<un;en++)ns.setValue(X,"_gl_DrawID",en),be.render(tn[en]/_e,Bt[en])}else if(K.isInstancedMesh)be.renderInstances(kt,Oe,K.count);else if(et.isInstancedBufferGeometry){let tn=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Bt=Math.min(et.instanceCount,tn);be.renderInstances(kt,Oe,Bt)}else be.render(kt,Oe)};function Wu(L,H,et,Z){P!==null&&L.isNodeMaterial&&P.setObject(Z,L),st===!0&&lt.setState(L,et,!1),L.transparent===!0&&L.side===Xe&&L.forceSinglePass===!1?(L.side=je,L.needsUpdate=!0,Er(L,H,Z),L.side=Ln,L.needsUpdate=!0,Er(L,H,Z),L.side=Xe):Er(L,H,Z)}this.compile=function(L,H,et=null){et===null&&(et=L),P!==null&&P.renderStart(L,H,et),T=at.get(et),T.init(H),x.push(T),et.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),L!==et&&L.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),P!==null&&P.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,st=lt.init(this.clippingPlanes,vt),st===!0&&lt.setGlobalState(this.clippingPlanes,H),P!==null&&At.render(T.state.shadowsArray,et,H);let Z=new Set;return L.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Ct=Rt[Ot];Wu(Ct,et,H,K),Z.add(Ct)}else Wu(Rt,et,H,K),Z.add(Rt)}),T=x.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(L,H,et=null){let Z=this.compile(L,H,et);return new Promise(K=>{function Rt(){if(Z.forEach(function(Ot){let Nt=Yt.get(Ot).currentProgram;(Nt===void 0||Nt.isReady())&&Z.delete(Ot)}),Z.size===0){K(L);return}setTimeout(Rt,10)}ce.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ic=null;function H0(L){Ic&&Ic(L)}function Xu(){es.stop()}function qu(){es.start()}let es=new rp;es.setAnimationLoop(H0),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(L){Ic=L,gt.setAnimationLoop(L),L===null?es.stop():es.start()},gt.addEventListener("sessionstart",Xu),gt.addEventListener("sessionend",qu),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(L,H);let et=gt.enabled===!0&&gt.isPresenting===!0,Z=b!==null&&(z===null||et)&&b.begin(M,z);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(H),H=gt.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,H,z),T=at.get(L,x.length),T.init(H),T.state.textureUnits=jt.getTextureUnits(),x.push(T),ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?nt.setFromArrayCamera(H):j.setFromProjectionMatrix(ut,In,H.reversedDepth),vt=this.localClippingEnabled,st=lt.init(this.clippingPlanes,vt),I=Et.get(L,y.length),I.init(),y.push(I),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ot=M.xr.getDepthSensingMesh();Ot!==null&&Pc(Ot,H,-1/0,M.sortObjects)}Pc(L,H,0,M.sortObjects),I.finish(),P!==null&&P.updateLights(T.state.lightsArray),M.sortObjects===!0&&I.sort(yt,Xt),re=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,re&&Ft.addToRenderList(I,L),this.info.autoReset===!0&&this.info.reset(),st===!0&&lt.beginShadows();let K=T.state.shadowsArray;if(At.render(K,L,H),st===!0&&lt.endShadows(),(Z&&b.hasRenderPass())===!1){let Ot=I.opaque,Ct=I.transmissive;if(T.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Ct.length>0)for(let Ht=0,Kt=Nt.length;Ht<Kt;Ht++){let fe=Nt[Ht];Zu(Ot,Ct,L,fe)}re&&Ft.render(L);for(let Ht=0,Kt=Nt.length;Ht<Kt;Ht++){let fe=Nt[Ht];Yu(I,L,fe,fe.viewport)}}else Ct.length>0&&Zu(Ot,Ct,L,H),re&&Ft.render(L),Yu(I,L,H)}z!==null&&O===0&&(jt.updateMultisampleRenderTarget(z),jt.updateRenderTargetMipmap(z)),Z&&b.end(M),L.isScene===!0&&L.onAfterRender(M,L,H),It.resetDefaultState(),D=-1,G=null,x.pop(),x.length>0?(T=x[x.length-1],jt.setTextureUnits(T.state.textureUnits),st===!0&&lt.setGlobalState(M.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,P!==null&&P.renderEnd()};function Pc(L,H,et,Z){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)et=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)T.pushLight(L),L.castShadow&&T.pushShadow(L);else if(L.isSprite){let Ot=H.isArrayCamera?nt:j;if(!L.frustumCulled||L.intersectsFrustum(Ot)){Z&&Ut.setFromMatrixPosition(L.matrixWorld).applyMatrix4(ut);let Ct=pt.update(L),Nt=L.material;Nt.visible&&I.push(L,Ct,Nt,et,Ut.z,null,H)}}else if(L.isMesh||L.isLine||L.isPoints){let Ot=H.isArrayCamera?nt:j;if(!L.frustumCulled||L.intersectsFrustum(Ot)){let Ct=pt.update(L),Nt=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ut.copy(L.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ut.copy(Ct.boundingSphere.center)),Ut.applyMatrix4(L.matrixWorld).applyMatrix4(ut)),Array.isArray(Nt)){let Ht=Ct.groups;for(let Kt=0,fe=Ht.length;Kt<fe;Kt++){let kt=Ht[Kt],he=Nt[kt.materialIndex];he&&he.visible&&I.push(L,Ct,he,et,Ut.z,kt,H)}}else Nt.visible&&I.push(L,Ct,Nt,et,Ut.z,null,H)}}}let Rt=L.children;for(let Ot=0,Ct=Rt.length;Ot<Ct;Ot++)Pc(Rt[Ot],H,et,Z)}function Yu(L,H,et,Z){let{opaque:K,transmissive:Rt,transparent:Ot}=L;T.setupLightsView(et),st===!0&&lt.setGlobalState(M.clippingPlanes,et),Z&&wt.viewport(N.copy(Z)),K.length>0&&$o(K,H,et),Rt.length>0&&$o(Rt,H,et),Ot.length>0&&$o(Ot,H,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Zu(L,H,et,Z){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let kt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new wn(1,1,{generateMipmaps:!0,type:kt?Zn:_n,minFilter:ms,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Rt=T.state.transmissionRenderTarget[Z.id],Ot=Z.viewport||N;Rt.setSize(Ot.z*M.transmissionResolutionScale,Ot.w*M.transmissionResolutionScale);let Ct=M.getRenderTarget(),Nt=M.getActiveCubeFace(),Ht=M.getActiveMipmapLevel();M.setRenderTarget(Rt),M.getClearColor(W),it=M.getClearAlpha(),it<1&&M.setClearColor(16777215,.5),M.clear(),re&&Ft.render(et);let Kt=M.toneMapping;M.toneMapping=hi;let fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),st===!0&&lt.setGlobalState(M.clippingPlanes,Z),$o(L,et,Z),jt.updateMultisampleRenderTarget(Rt),jt.updateRenderTargetMipmap(Rt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let he=0,Oe=H.length;he<Oe;he++){let Ae=H[he],{object:be,geometry:tn,material:Bt,group:un}=Ae;if(Bt.side===Xe&&be.layers.test(Z.layers)){let _e=Bt.side;Bt.side=je,Bt.needsUpdate=!0,Ju(be,et,Z,tn,Bt,un),Bt.side=_e,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(jt.updateMultisampleRenderTarget(Rt),jt.updateRenderTargetMipmap(Rt))}M.setRenderTarget(Ct,Nt,Ht),M.setClearColor(W,it),fe!==void 0&&(Z.viewport=fe),M.toneMapping=Kt}function $o(L,H,et){let Z=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Rt=L.length;K<Rt;K++){let Ot=L[K],{object:Ct,geometry:Nt,group:Ht}=Ot,Kt=Ot.material;Kt.allowOverride===!0&&Z!==null&&(Kt=Z),Ct.layers.test(et.layers)&&Ju(Ct,H,et,Nt,Kt,Ht)}}function Ju(L,H,et,Z,K,Rt){P!==null&&K.isNodeMaterial&&P.setObject(L,K),L.onBeforeRender(M,H,et,Z,K,Rt),L.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),K.onBeforeRender(M,H,et,Z,L,Rt),K.transparent===!0&&K.side===Xe&&K.forceSinglePass===!1?(K.side=je,K.needsUpdate=!0,M.renderBufferDirect(et,H,Z,K,L,Rt),K.side=Ln,K.needsUpdate=!0,M.renderBufferDirect(et,H,Z,K,L,Rt),K.side=Xe):M.renderBufferDirect(et,H,Z,K,L,Rt),L.onAfterRender(M,H,et,Z,K,Rt)}function $u(L){let H=0;for(let et of L)et.texture!==null&&H++;return H}function Er(L,H,et){H.isScene!==!0&&(H=ee);let Z=Yt.get(L),K=T.state.lights,Rt=T.state.shadowsArray,Ot=K.state.version,Ct=ht.getParameters(L,K.state,Rt,H,et,T.state.lightProbeGridArray),Nt=ht.getProgramCacheKey(Ct),Ht=Z.programs;Z.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;let Kt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;Z.envMap=F.get(L.envMap||Z.environment,Kt),Z.envMapRotation=Z.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,Ht===void 0&&(L.addEventListener("dispose",oe),Ht=new Map,Z.programs=Ht,Z.programVariants=new Map);let fe=Ht.get(Nt);if(fe!==void 0){if(Z.currentProgram===fe&&Z.lightsStateVersion===Ot)return ju(L,Ct),fe}else Ct.uniforms=ht.getUniforms(L),P!==null&&L.isNodeMaterial&&P.build(L,et,Ct),L.onBeforeCompile(Ct,M),fe=ht.acquireProgram(Ct,Nt),Ht.set(Nt,fe),Z.uniforms=Ct.uniforms;let kt=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(kt.clippingPlanes=lt.uniform),ju(L,Ct),Z.needsLights=Y0(L),Z.lightsStateVersion=Ot,Z.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=$u(T.state.lightProbeGridArray),Z.currentProgram=fe,Z.uniformsList=null,fe}function W0(L,H,et,Z,K){let Rt=Yt.get(L),Ot=Rt.currentProgram.id+","+Z+","+K,Ct=Rt.programVariants.get(Ot);return Ct===void 0?(Ct=Er(L,H,et),Rt.programVariants.set(Ot,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=Z,Rt.toneMapping=K),Ct}function Ku(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=dr.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function ju(L,H){let et=Yt.get(L);et.outputColorSpace=H.outputColorSpace,et.batching=H.batching,et.batchingColor=H.batchingColor,et.instancing=H.instancing,et.instancingColor=H.instancingColor,et.instancingMorph=H.instancingMorph,et.skinning=H.skinning,et.morphTargets=H.morphTargets,et.morphNormals=H.morphNormals,et.morphColors=H.morphColors,et.morphTargetsCount=H.morphTargetsCount,et.numClippingPlanes=H.numClippingPlanes,et.numIntersection=H.numClipIntersection,et.vertexAlphas=H.vertexAlphas,et.vertexTangents=H.vertexTangents,et.toneMapping=H.toneMapping}function X0(L,H,et,Z,K){H.isScene!==!0&&(H=ee),jt.resetTextureUnits();let Rt=H.fog,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ct=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:de.workingColorSpace,Nt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ht=F.get(Z.envMap||Ot,Nt),Kt=Z.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,fe=!!et.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),kt=!!et.morphAttributes.position,he=!!et.morphAttributes.normal,Oe=!!et.morphAttributes.color,Ae=hi;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ae=M.toneMapping);let be=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,tn=be!==void 0?be.length:0,Bt=Yt.get(Z),un=T.state.lights;if(st===!0&&(vt===!0||L!==G)){let Ce=L===G&&Z.id===D;lt.setState(Z,L,Ce)}let _e=!1,ns=!1;Z.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==un.state.version||K.isBatchedMesh&&Bt.batching===!1||!K.isBatchedMesh&&Bt.batching===!0||K.isBatchedMesh&&Bt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Bt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Bt.instancing===!1||!K.isInstancedMesh&&Bt.instancing===!0||K.isSkinnedMesh&&Bt.skinning===!1||!K.isSkinnedMesh&&Bt.skinning===!0||K.isInstancedMesh&&Bt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Bt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Bt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Bt.instancingMorph===!1&&K.morphTexture!==null||Bt.envMap!==Ht||Z.fog===!0&&Bt.fog!==Rt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==lt.numPlanes||Bt.numIntersection!==lt.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==fe||Bt.morphTargets!==kt||Bt.morphNormals!==he||Bt.morphColors!==Oe||Bt.morphTargetsCount!==tn||Bt.numLightProbeGrids!==$u(T.state.lightProbeGridArray)?_e=!0:(Bt.outputColorSpace!==Ct||Bt.toneMapping!==Ae)&&(ns=!0):(_e=!0,Bt.__version=Z.version);let en=Bt.currentProgram;(_e===!0||ns===!0)&&(en=ns===!0?W0(Z,H,K,Ct,Ae):Er(Z,H,K),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,en,Bt));let Ko=!1,zi=!1,is=!1,ge=en.getUniforms(),$e=Bt.uniforms;if(wt.useProgram(en.program)&&(Ko=!0,zi=!0,is=!0),Z.id!==D&&(D=Z.id,zi=!0),Ko||G!==L){wt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),ge.setValue(X,"projectionMatrix",L.projectionMatrix),ge.setValue(X,"viewMatrix",L.matrixWorldInverse);let qe=ge.map.cameraPosition;qe!==void 0&&qe.setValue(X,zt.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&ge.setValue(X,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ge.setValue(X,"isOrthographic",L.isOrthographicCamera===!0),G!==L&&(G=L,zi=!0,is=!0)}if(Bt.needsLights&&(un.state.sunShadowMap.length>0&&ge.setValue(X,"sunShadowMap",un.state.sunShadowMap,jt),un.state.directionalShadowMap.length>0&&ge.setValue(X,"directionalShadowMap",un.state.directionalShadowMap,jt),un.state.spotShadowMap.length>0&&ge.setValue(X,"spotShadowMap",un.state.spotShadowMap,jt),un.state.pointShadowMap.length>0&&ge.setValue(X,"pointShadowMap",un.state.pointShadowMap,jt)),K.isSkinnedMesh){ge.setOptional(X,K,"bindMatrix"),ge.setOptional(X,K,"bindMatrixInverse");let Ce=K.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ge.setValue(X,"boneTexture",Ce.boneTexture,jt))}K.isBatchedMesh&&(ge.setOptional(X,K,"batchingTexture"),ge.setValue(X,"batchingTexture",K._matricesTexture,jt),ge.setOptional(X,K,"batchingIdTexture"),ge.setValue(X,"batchingIdTexture",K._indirectTexture,jt),ge.setOptional(X,K,"batchingColorTexture"),K._colorsTexture!==null&&ge.setValue(X,"batchingColorTexture",K._colorsTexture,jt));let Bn=et.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&V.update(K,et,en),(zi||Bt.receiveShadow!==K.receiveShadow)&&(Bt.receiveShadow=K.receiveShadow,ge.setValue(X,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&($e.envMapIntensity.value=H.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=yy()),zi){if(ge.setValue(X,"toneMappingExposure",M.toneMappingExposure),Bt.needsLights&&q0($e,is),Rt&&Z.fog===!0&&Tt.refreshFogUniforms($e,Rt),Tt.refreshMaterialUniforms($e,Z,$,Mt,T.state.transmissionRenderTarget[L.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ce=S,qe=0;for(let Kn of T.state.lightProbeGridArray)Kn.texture!==null&&(Ce.textures[qe]=Kn.texture,Ce.min[qe]=Kn.boundingBox.min,Ce.max[qe]=Kn.boundingBox.max,Ce.resolution[qe]=Kn.resolution,Ce.intensity[qe]=Kn.intensity,qe++);for(let Kn in Ce)Ce[Kn].length=qe;$e.probesSH.value=Ce.textures,$e.probesMin.value=Ce.min,$e.probesMax.value=Ce.max,$e.probesResolution.value=Ce.resolution,$e.probesIntensity.value=Ce.intensity}dr.upload(X,Ku(Bt),$e,jt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(dr.upload(X,Ku(Bt),$e,jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ge.setValue(X,"center",K.center),ge.setValue(X,"modelViewMatrix",K.modelViewMatrix),ge.setValue(X,"normalMatrix",K.normalMatrix),ge.setValue(X,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Ce=Z.uniformsGroups;for(let qe=0,Kn=Ce.length;qe<Kn;qe++){let tf=Ce[qe];Pt.update(tf,en),Pt.bind(tf,en)}}return en}function q0(L,H){L.ambientLightColor.needsUpdate=H,L.sunLights.needsUpdate=H,L.sunLightShadows.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function Y0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(L,H,et){let Z=Yt.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Yt.get(L.texture).__webglTexture=H,Yt.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:et,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let et=Yt.get(L);et.__webglFramebuffer=H,et.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(L,H=0,et=0){z=L,k=H,O=et;let Z=null,K=!1,Rt=!1;if(L){let Ct=Yt.get(L);if(Ct.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,Ct.__webglFramebuffer),N.copy(L.viewport),q.copy(L.scissor),J=L.scissorTest,wt.viewport(N),wt.scissor(q),wt.setScissorTest(J),D=-1;return}else if(Ct.__webglFramebuffer===void 0)jt.setupRenderTarget(L);else if(Ct.__hasExternalTextures)jt.rebindTextures(L,Yt.get(L.texture).__webglTexture,Yt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Kt=L.depthTexture;if(Ct.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(L.width!==Kt.image.width||L.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(L)}}let Nt=L.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Rt=!0);let Ht=Yt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?Z=Ht[H][et]:Z=Ht[H],K=!0):L.samples>0&&jt.useMultisampledRTT(L)===!1?Z=Yt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ht)?Z=Ht[et]:Z=Ht,N.copy(L.viewport),q.copy(L.scissor),J=L.scissorTest}else N.copy(ft).multiplyScalar($).round(),q.copy(_t).multiplyScalar($).round(),J=dt;if(et!==0&&(Z=R),wt.bindFramebuffer(X.FRAMEBUFFER,Z)&&wt.drawBuffers(L,Z),wt.viewport(N),wt.scissor(q),wt.setScissorTest(J),K){let Ct=Yt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,et)}else if(Rt){let Ct=H;for(let Nt=0;Nt<L.textures.length;Nt++){let Ht=Yt.get(L.textures[Nt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Nt,Ht.__webglTexture,et,Ct)}}else if(L!==null&&et!==0){let Ct=Yt.get(L.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ct.__webglTexture,et)}D=-1};function Qu(L){let H=Yt.get(L);return(H.__readFormat!==L.format||H.__readType!==L.type)&&(H.__readFormat=L.format,H.__readType=L.type,H.__formatReadable=Se.textureFormatReadable(L.format),H.__typeReadable=Se.textureTypeReadable(L.type)),H}this.readRenderTargetPixels=function(L,H,et,Z,K,Rt,Ot,Ct=0){if(!(L&&L.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Yt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let Ht=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Nt);try{let Kt=L.textures[Ct],fe=Kt.format,kt=Kt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ct);let he=Qu(Kt);if(he.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-Z&&et>=0&&et<=L.height-K&&X.readPixels(H,et,Z,K,bt.convert(fe),bt.convert(kt),Rt)}finally{wt.bindFramebuffer(X.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,H,et,Z,K,Rt,Ot,Ct=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Yt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(Nt=Nt[Ot]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(H>=0&&H<=L.width-Z&&et>=0&&et<=L.height-K){let Ht=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Nt);let Kt=L.textures[Ct],fe=Kt.format,kt=Kt.type;L.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ct);let he=Qu(Kt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Oe),X.bufferData(X.PIXEL_PACK_BUFFER,Rt.byteLength,X.STREAM_READ),X.readPixels(H,et,Z,K,bt.convert(fe),bt.convert(kt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(X.READ_FRAMEBUFFER,Ht);let Ae=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ad(X,Ae,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Oe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Rt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Oe),X.deleteSync(Ae),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,et=0){let Z=Math.pow(2,-et),K=Math.floor(L.image.width*Z),Rt=Math.floor(L.image.height*Z),Ot=H!==null?H.x:0,Ct=H!==null?H.y:0;jt.setTexture2D(L,0),wt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,et,0,0,Ot,Ct,K,Rt),wt.unbindTexture()},this.copyTextureToTexture=function(L,H,et=null,Z=null,K=0,Rt=0){let Ot,Ct,Nt,Ht,Kt,fe,kt,he,Oe,Ae=L.isCompressedTexture?L.mipmaps[Rt]:L.image;if(et!==null)Ot=et.max.x-et.min.x,Ct=et.max.y-et.min.y,Nt=et.isBox3?et.max.z-et.min.z:1,Ht=et.min.x,Kt=et.min.y,fe=et.isBox3?et.min.z:0;else{let ge=Math.pow(2,-K);Ot=Math.floor(L.width*ge),Ct=Math.floor(L.height*ge),L.isDataArrayTexture?Nt=Ae.depth:L.isData3DTexture?Nt=Math.floor(Ae.depth*ge):Nt=1,Ht=0,Kt=0,fe=0}Z!==null?(kt=Z.x,he=Z.y,Oe=Z.z):(kt=0,he=0,Oe=0);let be=bt.convert(H.format),tn=bt.convert(H.type),Bt;H.isData3DTexture?(jt.setTexture3D(H,0),Bt=X.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(jt.setTexture2DArray(H,0),Bt=X.TEXTURE_2D_ARRAY):(jt.setTexture2D(H,0),Bt=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,H.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,H.unpackAlignment);let un=wt.getParameter(X.UNPACK_ROW_LENGTH),_e=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),ns=wt.getParameter(X.UNPACK_SKIP_PIXELS),en=wt.getParameter(X.UNPACK_SKIP_ROWS),Ko=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Ae.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ae.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ht),wt.pixelStorei(X.UNPACK_SKIP_ROWS,Kt),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,fe);let zi=L.isDataArrayTexture||L.isData3DTexture,is=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let ge=Yt.get(L),$e=Yt.get(H),Bn=Yt.get(ge.__renderTarget),Ce=Yt.get($e.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Bn.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let qe=0;qe<Nt;qe++)zi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.get(L).__webglTexture,K,fe+qe),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Yt.get(H).__webglTexture,Rt,Oe+qe)),X.blitFramebuffer(Ht,Kt,Ht+Ot,Kt+Ct,kt,he,kt+Ot,he+Ct,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(K!==0||L.isRenderTargetTexture||Yt.has(L)){let ge=Yt.get(L),$e=Yt.get(H);wt.bindFramebuffer(X.READ_FRAMEBUFFER,E),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,U);for(let Bn=0;Bn<Nt;Bn++)zi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ge.__webglTexture,K,fe+Bn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ge.__webglTexture,K),is?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,$e.__webglTexture,Rt,Oe+Bn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,$e.__webglTexture,Rt),K!==0?X.blitFramebuffer(Ht,Kt,Ht+Ot,Kt+Ct,kt,he,kt+Ot,he+Ct,X.COLOR_BUFFER_BIT,X.NEAREST):is?X.copyTexSubImage3D(Bt,Rt,kt,he,Oe+Bn,Ht,Kt,Ot,Ct):X.copyTexSubImage2D(Bt,Rt,kt,he,Ht,Kt,Ot,Ct);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else is?L.isDataTexture||L.isData3DTexture?X.texSubImage3D(Bt,Rt,kt,he,Oe,Ot,Ct,Nt,be,tn,Ae.data):H.isCompressedArrayTexture?X.compressedTexSubImage3D(Bt,Rt,kt,he,Oe,Ae.width,Ae.height,Nt,be,Ae.data):X.texSubImage3D(Bt,Rt,kt,he,Oe,Ot,Ct,Nt,be,tn,Ae):L.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Rt,kt,he,Ot,Ct,be,tn,Ae.data):L.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Rt,kt,he,Ae.width,Ae.height,be,Ae.data):X.texSubImage2D(X.TEXTURE_2D,Rt,kt,he,Ot,Ct,be,tn,Ae);wt.pixelStorei(X.UNPACK_ROW_LENGTH,un),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,_e),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,ns),wt.pixelStorei(X.UNPACK_SKIP_ROWS,en),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,Ko),Rt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&X.generateMipmap(Bt),wt.unbindTexture()},this.initRenderTarget=function(L){Yt.get(L).__webglFramebuffer===void 0&&jt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?jt.setTextureCube(L,0):L.isData3DTexture?jt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?jt.setTexture2DArray(L,0):jt.setTexture2D(L,0),wt.unbindTexture()},this.resetState=function(){k=0,O=0,z=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function Io(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ye;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=gp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=gp(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function gp(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?dn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ze(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var vy=new Float64Array(1),PS=new Int32Array(vy.buffer);function xp(n,t,e){let i=new Map,s=new Map;function r(o,a,c){o.has(a)||o.set(a,[]),o.get(a).push(c)}for(let o of t){let a=o.material,c=o.geometry;if(o.parent!==n||!o.visible||!a.isMeshToonMaterial||a.transparent||a.emissive.getHex()||o.children.some(f=>f.material!==e||!f.isLineSegments)||c.attributes.color||!c.attributes.normal||c.attributes.position.count>2200||c.drawRange.count!==1/0)continue;let h=[o.position.toArray().map(f=>Math.floor(f/5)).join(","),String(o.userData.id),a.map?.id,a.side,a.alphaTest,o.castShadow,o.receiveShadow,!!c.index,Object.keys(c.attributes).sort(),a.customProgramCacheKey()].join("|");r(i,h,o)}for(let o of i.values()){if(o.length<2)continue;let a=o[0],c=[];for(let d of o){d.updateMatrix();let u=d.geometry.clone().applyMatrix4(d.matrix),p=new Float32Array(u.attributes.position.count*3);for(let _=0;_<p.length;_+=3)d.material.color.toArray(p,_);u.setAttribute("color",new ze(p,3)),c.push(u)}let l=Io(c);if(!l)continue;let h=a.material.clone();h.onBeforeCompile=a.material.onBeforeCompile,h.color.set(16777215),h.vertexColors=!0;let f=new te(l,h);f.castShadow=a.castShadow,f.receiveShadow=a.receiveShadow,f.userData.id=a.userData.id;for(let d of o){for(let u of d.children)u.updateMatrix(),r(s,f,u.geometry.clone().applyMatrix4(u.matrix).applyMatrix4(d.matrix));n.remove(d)}n.add(f)}for(let[o,a]of s)o.add(new Xn(Io(a),e));t.clear()}var lu="landing-3",vs=n=>{try{let t=new URL(n);if(/^https?:$/.test(t.protocol)&&!t.username&&!t.password)return t.href}catch{}return""};function cu(...n){let t=new Map;for(let e of n.flat()){if(typeof e.id!="string"||!Number.isSafeInteger(e.updated)||!e.deleted&&(!vs(e.url)||!Array.isArray(e.tags)||!e.tags.every(s=>typeof s=="string")||typeof e.title!="string"))throw Error("\u30C7\u30FC\u30BF\u5F62\u5F0F\u304C\u7570\u306A\u308A\u307E\u3059");let i=t.get(e.id);(!i||i.updated<e.updated||i.updated===e.updated&&JSON.stringify(e)>JSON.stringify(i))&&t.set(e.id,e)}return[...t.values()].sort((e,i)=>e.id.localeCompare(i.id))}async function _p(){let n=await new Promise((t,e)=>{let i=indexedDB.open("landing-scraps",1);i.onupgradeneeded=()=>i.result.createObjectStore("pages"),i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)});return t=>new Promise((e,i)=>{let s=n.transaction("pages","readwrite"),r=s.objectStore("pages"),o=r.get(lu),a;s.oncomplete=()=>e(a),s.onabort=()=>i(s.error||Error("\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F")),o.onsuccess=()=>{try{let c=o.result??JSON.parse(localStorage.getItem(lu)||"[]").flatMap(([l,h],f)=>vs(h)?[{id:"old-"+vs(h),url:vs(h),title:l,tags:[],created:0,updated:1}]:[]);a=cu(c,t||[]),(t||!o.result)&&r.put(a,lu)}catch(c){s.abort(),i(c)}}})}var hu=n=>JSON.stringify({format:"landing-scraps-1",rows:n});function uu(n){let t=JSON.parse(n);if(t.format!=="landing-scraps-1"||!Array.isArray(t.rows))throw Error("\u5C02\u7528\u306E\u30D0\u30C3\u30AF\u30A2\u30C3\u30D7\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044");return cu(t.rows)}async function yp(n,t,e){if(!/^[\w-]+\/[\w.-]+$/.test(n)||n.endsWith("/.")||n.endsWith("/.."))throw Error("\u6240\u6709\u8005\u540D/\u30EA\u30DD\u30B8\u30C8\u30EA\u540D\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let i="https://api.github.com/repos/"+n,s=(u,p)=>fetch(i+u,{method:p?"PUT":"GET",redirect:"error",cache:"no-store",credentials:"omit",headers:{Authorization:"Bearer "+t,Accept:"application/vnd.github+json"},body:p&&JSON.stringify(p)}),r=await s("");if(!r.ok)throw Error("\u63A5\u7D9A\u5148\u307E\u305F\u306F\u30A2\u30AF\u30BB\u30B9\u6A29\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let o=await r.json();if(o.visibility!=="private"||o.full_name.toLowerCase()!==n.toLowerCase())throw Error("\u975E\u516C\u958B\u306E\u5C02\u7528\u30EA\u30DD\u30B8\u30C8\u30EA\u3060\u3051\u306B\u63A5\u7D9A\u3067\u304D\u307E\u3059");let a="/contents/scrapbook.json",c=await s(a);if(!c.ok&&c.status!==404)throw Error("GitHub\u304B\u3089\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F");let l=c.ok?await c.json():null;if(l&&(!l.content||l.type!=="file"))throw Error("\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u3081\u307E\u305B\u3093\u3002\u30D5\u30A1\u30A4\u30EB\u306E\u7A2E\u985E\u3068\u30B5\u30A4\u30BA\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044");let h=l?new TextDecoder().decode(Uint8Array.from(atob(l.content),u=>u.charCodeAt(0))):"",f=cu(await e(),l?uu(h):[]),d=hu(f);if(d!==h&&f.length){let u=new TextEncoder().encode(d);if(u.length>95e4)throw Error("\u540C\u671F\u4E0A\u9650\u3092\u8D85\u3048\u307E\u3057\u305F\u3002JSON\u3067\u4FDD\u5B58\u3057\u3066\u304F\u3060\u3055\u3044");let p=btoa(Array.from(u,g=>String.fromCharCode(g)).join(""));if(!(await s(a,{message:"Update scrapbook",content:p,sha:l?.sha})).ok)throw Error("\u66F8\u304D\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u6A29\u9650\u3068\u7AF6\u5408\u3092\u78BA\u8A8D\u3057\u3066\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044")}return e(f)}function vp(n,t,e){let i=document.createElement("dialog");i.id="scraps",i.setAttribute("aria-label","\u30B9\u30AF\u30E9\u30C3\u30D7\u5E33"),i.innerHTML=`
 <div class="spine">
  <div class="folio"><time></time><span class="stamp"></span></div>
  <div class="tabs"></div><div class="tags"></div>
  <button class="storage">\u4FDD\u5B58\u3068\u540C\u671F</button>
 </div>
 <div class="paper">
  <div class="bar"><input type="search" placeholder="\u30BF\u30A4\u30C8\u30EB\u30FB\u30E1\u30E2\u30FB\u30BF\u30B0\u3092\u691C\u7D22" aria-label="\u691C\u7D22"></div>
  <div class="pocket"><button class="write" aria-keyshortcuts="n">\u8CBC\u308B</button><button class="random">\u5076\u7136\u306E\u4E00\u679A</button><button class="shut">\u9589\u3058\u308B</button></div>
  <div class="tools"><strong></strong><button class="mode">\u4E00\u89A7\u8868\u793A</button></div>
  <div class="pages"></div>
 </div>
 <dialog class="sheet"><form>
  <h3>\u5207\u308A\u629C\u304D\u3092\u8CBC\u308B</h3>
  <label>URL<input name="url" required type="url" placeholder="https://"></label>
  <label>\u30BF\u30A4\u30C8\u30EB<input name="title" placeholder="\u7A7A\u6B04\u306A\u3089\u30B5\u30A4\u30C8\u540D"></label>
  <label>\u30BF\u30B0<input name="tags" placeholder="\u6280\u8853\u3001\u3042\u3068\u3067\u8A66\u3059"></label>
  <label>\u3072\u3068\u3053\u3068<textarea name="memo" rows="3" placeholder="\u3069\u3053\u304C\u6C17\u306B\u306A\u3063\u305F\uFF1F"></textarea></label>
  <div class="actions"><button type="button" class="cancel">\u623B\u308B</button><button type="button" class="remove">\u524A\u9664</button><button class="new">\u4FDD\u5B58</button></div>
 </form></dialog>
 <dialog class="sheet backup"><h3>\u4FDD\u5B58\u3068\u540C\u671F</h3>
 <p>\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306B\u81EA\u52D5\u4FDD\u5B58\u3002\u7AEF\u672B\u3092\u79FB\u308B\u3068\u304D\u306FJSON\u3067\u6301\u3061\u51FA\u305B\u307E\u3059\u3002</p>
 <button class="export">JSON\u3092\u66F8\u304D\u51FA\u3059</button><button class="import">\u53D6\u308A\u8FBC\u3080</button><input hidden type="file" accept=".json">
 <hr><h3>GitHub \u3068\u540C\u671F</h3>
 <p>README\u4ED8\u304D\u3067\u4F5C\u6210\u3057\u305F\u5C02\u7528\u306E\u975E\u516C\u958B\u30EA\u30DD\u30B8\u30C8\u30EA\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u5168\u4EF6\u3092 scrapbook.json \u306B\u7D71\u5408\u3057\u307E\u3059\u3002\u524A\u9664\u3082\u53CD\u6620\u3057\u3001\u540C\u3058\u9805\u76EE\u306F\u66F4\u65B0\u65E5\u6642\u306E\u65B0\u3057\u3044\u65B9\u3092\u63A1\u7528\u3057\u307E\u3059\u3002\u5C65\u6B74\u306B\u306F\u4EE5\u524D\u306E\u5185\u5BB9\u3082\u6B8B\u308A\u307E\u3059\u3002</p>
 <form><label>\u6240\u6709\u8005\u540D / \u30EA\u30DD\u30B8\u30C8\u30EA\u540D<input name="repo" required placeholder="username/my-scraps"></label>
 <label>\u4ECA\u56DE\u3060\u3051\u4F7F\u3046\u30C8\u30FC\u30AF\u30F3<input name="token" required type="password" autocomplete="off"></label>
 <p>\u305D\u306E\u30EA\u30DD\u30B8\u30C8\u30EA\u3060\u3051\u306B Contents \u306E\u8AAD\u307F\u66F8\u304D\u3092\u8A31\u53EF\u3057\u305F fine-grained token \u3092\u4F7F\u7528\u3057\u3066\u304F\u3060\u3055\u3044\u3002</p>
 <div class="actions"><button type="button" class="cancel">\u9589\u3058\u308B</button><button class="new">\u4ECA\u3059\u3050\u540C\u671F</button></div></form></dialog>`,document.body.append(i);let s=N=>i.querySelector(N),r=s(".pages"),o=s("[type=search]"),a=s(".sheet"),c=s("form"),l=s(".backup"),h=s("[type=file]"),f,d=[],u,p=0,_=!1,g=[],m=null,v=["\u3059\u3079\u3066","\u3042\u3068\u3067\u8AAD\u3080","\u304A\u6C17\u306B\u5165\u308A","\u8AAD\u3093\u3060","\u4FDD\u7BA1"],w=(N,q,J,W="")=>{let it=document.createElement(q);return it.className=W,it.textContent=J,N.append(it),it};function S(N,q,J,W=""){let it=w(N,"button",q,W);return it.onclick=J,it}let I=N=>async q=>{q?.preventDefault();try{await N(q)}catch(J){alert(J.message||"\u4FDD\u5B58\u306B\u5931\u6557\u3057\u307E\u3057\u305F")}},T=()=>d.filter(N=>!N.deleted).sort((N,q)=>q.created-N.created);async function y(N){d=await f(N),E()}function x(N,q){return y([{...N,...q,updated:Math.max(Date.now(),N.updated+1)}])}function b(){m=null,g=[],o.value="",p=0}function M(N){u=N,c.reset(),s(".remove").hidden=!N,s("h3").textContent=N?"\u5207\u308A\u629C\u304D\u3092\u7DE8\u96C6":"\u5207\u308A\u629C\u304D\u3092\u8CBC\u308B";for(let q of["title","url","memo","tags"])c.elements[q].value=q==="tags"?N?.tags.join("\u3001")||"":N?.[q]||"";D(a)}function A(N,q){let J=w(q,"article",""),W=w(J,"div","","info");w(W,"small",new URL(N.url).hostname.replace(/^www\./,"")+"\u3000"+(N.created?new Date(N.created).toLocaleDateString("ja-JP"):""));let it=w(W,"a",N.title);it.href=vs(N.url),it.target="_blank",it.rel="noopener noreferrer",N.memo&&w(W,"p",N.memo);let ct=w(W,"div","","chips");for(let $ of N.tags)S(ct,"#"+$,()=>{b(),g=[$],E()});let Mt=w(J,"div","","actions");S(Mt,N.star?"\u2605":"\u2606",I(()=>x(N,{star:!N.star})),N.star?"fav":"").setAttribute("aria-label",N.star?"\u304A\u6C17\u306B\u5165\u308A\u89E3\u9664":"\u304A\u6C17\u306B\u5165\u308A\u306B\u8FFD\u52A0"),S(Mt,N.read?"\u672A\u8AAD\u306B\u623B\u3059":"\u8AAD\u3093\u3060",I(()=>x(N,{read:!N.read}))),S(Mt,N.archived?"\u623B\u3059":"\u4FDD\u7BA1",I(()=>x(N,{archived:!N.archived}))),S(Mt,"\u7DE8\u96C6",()=>M(N))}function P(){let N=new Date,q=s(".folio time"),J=[N.getFullYear(),N.getMonth()+1,N.getDate()];q.dateTime=J.map(W=>String(W).padStart(2,"0")).join("-"),q.textContent=J.join(". ")+"\u3000"+"\u65E5\u6708\u706B\u6C34\u6728\u91D1\u571F"[N.getDay()]}let R;function E(){let N=T(),q=[...new Set(N.flatMap($=>$.tags))],J=s(".stamp");J.textContent="No. "+String(N.length).padStart(4,"0"),J.title="\u5207\u308A\u629C\u304D\u306E\u7DCF\u6570\u3000"+N.length+"\u4EF6",J.setAttribute("aria-label",J.title),g=g.filter($=>q.includes($)),s(".tabs").replaceChildren(),s(".tags").replaceChildren(),v.forEach(($,yt)=>S(s(".tabs"),$,()=>{b(),p=yt,E()},p===yt&&!m?"on":""));for(let $ of q)S(s(".tags"),"#"+$,()=>{m=null,g=g.includes($)?g.filter(yt=>yt!==$):g.concat($),E()},g.includes($)?"on":"");let W=o.value.trim().toLowerCase(),it=N.filter($=>[!0,!$.archived&&!$.read,$.star,$.read&&!$.archived,$.archived][p]&&g.every(yt=>$.tags.includes(yt))&&[$.title,$.memo,$.url,...$.tags].join(" ").toLowerCase().includes(W));if(N.some($=>$.id===m)||(m=null),s(".tools strong").textContent=m?"\u5076\u7136\u306E\u4E00\u679A":v[p],s(".mode").textContent=_?"\u30B9\u30AF\u30E9\u30C3\u30D7\u8868\u793A":"\u4E00\u89A7\u8868\u793A",r.replaceChildren(),!N.length){let $=w(r,"div","","empty");w($,"div","","photo"),w($,"h3","\u6700\u521D\u306E\u4E00\u679A"),w($,"p",`\u6C17\u306B\u306A\u3063\u305F\u8A18\u4E8B\u306EURL\u3092\u8CBC\u3063\u3066\u304A\u304F\u3002
\u3072\u3068\u3053\u3068\u6DFB\u3048\u3066\u3082\u3001\u3042\u3068\u304B\u3089\u3067\u3082\u3002`),S($,"\uFF0B \u5207\u308A\u629C\u304D\u3092\u8CBC\u308B",()=>M(),"new");return}if(!it.length){w(r,"p","\u8A72\u5F53\u3059\u308B\u5207\u308A\u629C\u304D\u306F\u3042\u308A\u307E\u305B\u3093"),S(r,"\u7D5E\u308A\u8FBC\u307F\u3092\u89E3\u9664",()=>{b(),E()});return}let ct=w(r,"div","",_?"rows":"cards"),Mt=it;if(m)Mt=N.filter($=>$.id===m);else if(!_&&!p&&!W&&!g.length&&N.length>1){let $=new Date,yt=Math.floor(Date.UTC($.getFullYear(),$.getMonth(),$.getDate())/864e5),Xt=N.filter(ft=>!ft.read&&!ft.archived&&ft.id!==N[0].id);if(Xt.length){let ft=Xt[yt%Xt.length];Mt=[ft,...N.filter(_t=>_t!==ft)],ct.classList.add("rediscover")}}Mt.forEach($=>A($,ct)),m&&S(r,"\u3059\u3079\u3066\u306B\u623B\u308B",()=>{b(),E()})}function U(){let N=T().filter(J=>!J.archived),q=N.length>1?N.filter(J=>J.id!==m):N;b(),m=q[Math.floor(Math.random()*q.length)]?.id,E(),r.scrollTop=0}s(".mode").onclick=()=>{_=!_,E()},s(".write").onclick=()=>M(),s(".random").onclick=U,s(".shut").onclick=t,o.oninput=()=>{m=null,E()};let k=document.createElement("div");k.id="paperDesk",i.before(k);let O=null,z=N=>N.target===k&&!a.open&&!l.open;k.addEventListener("pointermove",N=>{k.classList.toggle("over-object",z(N)&&!!e(N))}),k.addEventListener("pointerdown",N=>{O=N.isPrimary&&N.button===0&&z(N)?N:null}),k.addEventListener("pointercancel",()=>{O=null}),k.addEventListener("click",N=>{let q=O;if(O=null,!q||!z(N)||Math.hypot(N.clientX-q.clientX,N.clientY-q.clientY)>=6)return;k.classList.remove("over-object");let J=e(q);J==="pencil"?M():J==="ticket"?U():t()}),i.oncancel=N=>{N.preventDefault(),t()},i.onclose=()=>{clearInterval(R),a.close(),l.close(),n()};for(let N of[a,l])N.querySelector(".cancel").onclick=()=>N.close();c.onsubmit=I(async()=>{let N=Object.fromEntries(new FormData(c)),q=vs(N.url);if(!q)throw Error("http \u307E\u305F\u306F https \u306EURL\u3092\u6307\u5B9A\u3057\u3066\u304F\u3060\u3055\u3044");if(T().some(it=>it.url===q&&it.id!==u?.id))throw Error("\u3053\u306EURL\u306F\u4FDD\u5B58\u6E08\u307F\u3067\u3059");let J=[...new Set(N.tags.split(/[\s,、#]+/).filter(Boolean))],W=u||{id:crypto.randomUUID(),created:Date.now(),updated:0};b(),await x(W,{title:N.title.trim()||new URL(q).hostname,url:q,memo:N.memo.trim(),tags:J}),a.close()}),s(".remove").onclick=I(async()=>{confirm("\u3053\u306E\u5207\u308A\u629C\u304D\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F")&&(await y([{id:u.id,updated:Math.max(Date.now(),u.updated+1),deleted:!0}]),T().length||(b(),E()),a.close())});function D(N){if(a.open||l.open)return;let q=document.activeElement;s(".paper").inert=s(".spine").inert=!0,N.onclose=()=>{s(".paper").inert=s(".spine").inert=!1,i.open&&q?.focus()},N.show()}s(".storage").onclick=()=>D(l),s(".export").onclick=I(async()=>{let N=document.createElement("a");N.href=URL.createObjectURL(new Blob([hu(await f())],{type:"application/json"})),N.download="scrapbook.json",N.click(),setTimeout(()=>URL.revokeObjectURL(N.href),3e4)}),s(".import").onclick=()=>h.click(),h.onchange=I(async()=>{let N=h.files[0];if(h.value="",!N)return;let q=uu(await N.text());confirm("\u66F4\u65B0\u65E5\u6642\u306E\u65B0\u3057\u3044\u5185\u5BB9\u3092\u512A\u5148\u3057\u3066\u7D71\u5408\u3057\u307E\u3059\u3002\u524A\u9664\u3082\u53CD\u6620\u3057\u307E\u3059\u304B\uFF1F")&&(b(),await y(q),l.close())});let G=l.querySelector("form");return l.addEventListener("close",()=>G.reset()),G.onsubmit=I(async()=>{let N=G.querySelector(".new");N.disabled=!0;let{repo:q,token:J}=Object.fromEntries(new FormData(G));G.elements.token.value="";try{d=await yp(q.trim(),J.trim(),f),b(),E(),l.close(),alert("\u540C\u671F\u3057\u307E\u3057\u305F")}finally{N.disabled=!1}}),i.onkeydown=N=>{if(N.stopPropagation(),N.key==="Escape"&&(a.open||l.open)){N.preventDefault(),(a.open?a:l).close();return}if(N.key==="Escape"){t();return}a.open||l.open||N.ctrlKey||N.metaKey||N.isComposing||N.target===o||(N.key==="/"&&(N.preventDefault(),o.focus()),N.key.toLowerCase()==="n"&&M())},I(async()=>{i.open||(s(".storage").hidden=!1,f??=await _p(),d=await f(),b(),E(),P(),i.show(),i.focus({preventScroll:!0}),R=setInterval(P,3e4))})}var ac=[{id:"PLJkZnKqNkn18",title:"Holizna",artist:"Vol. 1",vinyl:"#26384b",label:"#bc512d"}];function Mp(n,t){let e=0,i,s=!1,r=!1,o,a=0,c=document.createElement("div"),l=n.querySelector("[role=status]");c.className="video";let h=n.querySelector(".shelf");function f(P,R){let E=document.createElement("button");return E.className="disc",E.style.setProperty("--vinyl",P.vinyl),E.style.setProperty("--label",P.label),E.innerHTML="<i></i><strong></strong><small></small>",E.querySelector("strong").textContent=P.title,E.querySelector("small").textContent=P.artist,E.onclick=()=>{if(R===e)return A();e=R,t(P,R),M()},h.append(E),E}let d=ac.map(f),u=document.createElement("button");u.className="slot",u.setAttribute("aria-label","\u30C7\u30A3\u30B9\u30AF\u3092\u8FFD\u52A0\uFF08\u30ED\u30C3\u30AF\u4E2D\uFF09"),u.title="\u8FFD\u52A0\u306F\u30ED\u30C3\u30AF\u4E2D\u3067\u3059",u.disabled=!0,u.innerHTML="<i>\uFF0B</i><span></span>",h.append(u),t(ac[0],0);let p=document.createElement("div");p.id="portable",p.hidden=!0,p.innerHTML=`<div class="rim"><i></i> FIELD RECEIVER <b>FR\u201308</b><button aria-label="\u96FB\u6E90\u3092\u5207\u308B">\u23FB</button></div>
 <div class="bezel"></div><div class="keys"><button aria-label="\u524D\u306E\u52D5\u753B">\u25C0\u25C0</button><button aria-label="\u518D\u751F\u30FB\u4E00\u6642\u505C\u6B62">\u25B6</button><button aria-label="\u6B21\u306E\u52D5\u753B">\u25B6\u25B6</button><span></span><input aria-label="\u97F3\u91CF" type="range" min="0" max="100" value="35"></div>`,p.querySelector(".bezel").append(c),document.body.append(p);let[_,g,m,v]=p.querySelectorAll("button"),w=p.querySelector("input"),S=matchMedia("(max-width:760px),(max-height:560px),(pointer:coarse)"),I=document.createElement("button"),T=document.createElement("button");I.className="fold",I.textContent="\u2212",I.setAttribute("aria-label","\u4E00\u6642\u505C\u6B62\u3057\u3066\u5C0F\u3055\u304F\u3059\u308B"),_.before(I),T.className="cassette",T.setAttribute("aria-label","\u30D7\u30EC\u30FC\u30E4\u30FC\u3092\u958B\u3044\u3066\u518D\u751F"),T.innerHTML="<b>FR\u201308</b><span>\u25C9\u3000\u25C9</span><em>\u25B6</em>",p.append(T),My(p);function y(P){p.classList.toggle("pocketed",P),p.dispatchEvent(new Event("fit"))}I.onclick=()=>{if(!s)return M();i.pauseVideo(),y(!0)},T.onclick=()=>{l.textContent="",y(!1),s?i.playVideo():M(!0)},S.addEventListener("change",()=>{!S.matches&&p.classList.contains("pocketed")&&(s?y(!1):b())}),_.onclick=b,g.onclick=()=>{s&&i.previousVideo()},v.onclick=()=>{s&&i.nextVideo()},m.onclick=A,w.oninput=()=>{s&&(i.unMute(),i.setVolume(+w.value))};function x(){p.classList.toggle("lit",r),m.textContent=r?"\u2161":"\u25B6",d.forEach((P,R)=>{P.setAttribute("aria-pressed",String(e===R)),P.classList.toggle("playing",R===e&&r),P.title=e===R&&r?"\u4E00\u6642\u505C\u6B62":"\u518D\u751F"})}function b(){p.hidden=!0,p.classList.remove("pocketed"),document.body.classList.remove("carrying"),a++,clearTimeout(o),i?.destroy(),c.replaceChildren(),i=null,s=r=!1,x(),l.textContent=""}function M(P=!1){if(b(),p.hidden=!1,p.dispatchEvent(new Event("fit")),document.body.classList.add("carrying"),S.matches&&!P){y(!0);return}let R=a,E=()=>{if(R!==a)return;b();let O=document.createElement("a");O.href="https://www.youtube.com/playlist?list="+ac[e].id,O.target="_blank",O.rel="noopener",O.textContent="\u518D\u751F\u3067\u304D\u307E\u305B\u3093\u3002YouTube\u3067\u958B\u304F \u2197",l.replaceChildren(O)};l.textContent="YouTube \u306B\u63A5\u7D9A\u4E2D\u2026",o=setTimeout(E,15e3);function U(){if(R!==a)return;let O=document.createElement("div");c.append(O),i=new window.YT.Player(O,{width:"100%",height:202,playerVars:{listType:"playlist",list:ac[e].id,playsinline:1,origin:location.origin},events:{onReady:z=>{R===a&&(clearTimeout(o),s=!0,l.textContent="",z.target.setVolume(+w.value),!document.hidden&&!p.classList.contains("pocketed")&&z.target.playVideo())},onStateChange:z=>{if(R===a){if(z.data===1&&p.classList.contains("pocketed")){z.target.pauseVideo();return}r=z.data===1,x(),r&&(l.textContent="")}},onAutoplayBlocked:()=>{R===a&&(l.textContent="\u52D5\u753B\u5185\u306E \u25B6 \u3092\u62BC\u3057\u3066\u304F\u3060\u3055\u3044\u3002")},onError:E}})}if(window.YT?.Player)return U();window.onYouTubeIframeAPIReady=U;let k=document.createElement("script");k.src="https://www.youtube.com/iframe_api",k.onerror=E,document.head.append(k)}function A(){if(p.classList.contains("pocketed"))return T.click();if(!i)return M();s&&(r?i.pauseVideo():i.playVideo())}return document.addEventListener("visibilitychange",()=>{document.hidden&&s&&i.pauseVideo()}),new IntersectionObserver(([P])=>{s&&P.intersectionRatio<.5&&i.pauseVideo()},{threshold:.5}).observe(c),x(),{playing:()=>r,toggle:A,unit:p}}function My(n){let t=document.createElement("canvas");t.width=600,t.height=580;let e=t.getContext("2d"),i=81,s=()=>(i=i*16807%2147483647)/2147483647;for(let m=0;m<4400;m++){let v=m%2,w=s()*600,S=s()*580,I=s()**3*22;e.fillStyle=m%3?"#352a1d38":"#fff6dc85",e.fillRect(v?w<300?I:600-I:w,v?S:S<290?I:580-I,v?1:1+s()*7,v?s()*5:1)}for(let m=0;m<110;m++)e.fillStyle=m%2?"#30251855":"#fff8d788",e.fillRect(s()*590,s()<.4?s()*60:515+s()*60,s()*12,1);n.style.setProperty("--wear","url("+t.toDataURL()+") center/100% 100%");let r=n.querySelector(".rim"),o=document.createElement("button");o.className="grip",o.title="\u5DE6\u4E0A\u3092\u30C9\u30E9\u30C3\u30B0\u3057\u3066\u30B5\u30A4\u30BA\u5909\u66F4\uFF08\u77E2\u5370\u30AD\u30FC\u3067\u3082\u8ABF\u6574\uFF09",o.setAttribute("aria-label","\u30B5\u30A4\u30BA\u5909\u66F4"),r.prepend(o),r.title="\u30C9\u30E9\u30C3\u30B0\u3067\u79FB\u52D5\u30FB\u30C0\u30D6\u30EB\u30AF\u30EA\u30C3\u30AF\u3067\u53F3\u4E0B\u306B\u623B\u3059",r.tabIndex=0,r.setAttribute("aria-label","\u30D7\u30EC\u30FC\u30E4\u30FC\u3092\u79FB\u52D5\u3002\u77E2\u5370\u30AD\u30FC\u3067\u79FB\u52D5\u3001Home\u3067\u5143\u306B\u623B\u3059");let a=r.lastElementChild;a.title="\u96FB\u6E90\u3092\u5207\u308B";let c=matchMedia("(max-width:760px),(max-height:560px),(pointer:coarse)"),l=()=>c.matches?216:296,h=16,f=22,d=l(),u,p=(m,v,w)=>Math.max(v,Math.min(m,w));function _(){if(n.hidden)return;let m=c.matches?16:30;d=p(d,200+m,Math.min(660,innerWidth-12,(innerHeight-106)*16/9+30)),n.style.width=d+"px",n.style.setProperty("--picture",Math.max(200,Math.round((d-m)*9/16))+"px"),h=p(h,6,innerWidth-n.offsetWidth-6),f=p(f,14,innerHeight-n.offsetHeight-5),n.style.right=h+"px",n.style.bottom=f+"px"}function g(){h=16,f=22,d=l(),_()}r.ondblclick=m=>{m.target!==a&&g()},r.onpointerdown=m=>{m.target===a||m.target.closest(".fold")||m.button!==0||!m.isPrimary||(u={x:m.clientX,y:m.clientY,right:h,bottom:f,width:d,resize:m.target===o},r.setPointerCapture(m.pointerId))},r.onpointermove=m=>{if(!u||!r.hasPointerCapture(m.pointerId))return;let v=u.x-m.clientX,w=u.y-m.clientY;u.resize?d=u.width+(Math.abs(v)>=Math.abs(w)?v:w):(h=u.right+v,f=u.bottom+w),_()},r.onlostpointercapture=()=>{u=null},r.onkeydown=m=>{if(m.target===a)return;if(m.key==="Home")return g();let v={ArrowLeft:16,ArrowRight:-16,ArrowUp:16,ArrowDown:-16}[m.key];v&&(m.preventDefault(),m.target===o?d+=v:/Left|Right/.test(m.key)?h+=v:f+=v,_())},n.addEventListener("fit",_),c.addEventListener("change",g),window.addEventListener("resize",_)}function fu(n,t,e,i,s=!1){let a=[],c=new Ge,l=new Ee,h=new an(.21,.21,.124,20),f=new xn(.061,.011,6,14),d=new Ee({side:Xe}),u=D=>new Ee({map:e(512,256,G=>{G.fillStyle="#edece3",G.fillRect(0,0,512,256);let N=()=>(D=Math.imul(D,1664525)+1013904223>>>0)/4294967296;for(let q=0;q<15;q++){let J=q<10?q%2*511:256+(q%2?1:-1)*169,W=N()*256,it=60+N()*270;for(let ct=0;ct<it;ct++)J+=(N()-.5)*3,W+=(N()-.5)*4,G.fillStyle=["#424b2975","#808d4155","#9da54a66"][ct%3],G.fillRect(J+(N()-N())*28,W+(N()-N())*14,1+N()*5,1+N()*3)}})}),p=new Ye,_=new Ye({color:6655640,transparent:!0,opacity:.16,depthWrite:!1}),g=e(384,90,D=>{D.fillStyle="#182324",D.fillRect(0,0,384,90),D.fillStyle="#ffdc92",D.textAlign="center",D.font="bold 68px serif",D.fillText("\u56DE\u3000\u9001",192,70)}),m=new Ye({map:g}),v=new Ee({map:e(512,128,D=>{D.fillStyle="#f3f0eb",D.fillRect(0,0,512,128);for(let N=0;N<256;N++)D.fillStyle=N%4?"#603b2410":"#5637201d",D.fillRect(N*147%512,0,1+N%3,10+N*37%110);let G=D.createLinearGradient(0,80,0,128);G.addColorStop(0,"#39291d00"),G.addColorStop(1,"#39291d55"),D.fillStyle=G,D.fillRect(0,0,512,128)})});function w(D,G,N,q){return new Ee({map:e(D,160,J=>{let W=()=>(N=Math.imul(N,1664525)+1013904223>>>0)/4294967296;J.fillStyle=G,J.fillRect(0,0,D,160);let it=J.createLinearGradient(0,0,0,160);it.addColorStop(0,"#381f1c52"),it.addColorStop(.12,"#e9c08d26"),it.addColorStop(.67,"#e9bb8c0c"),it.addColorStop(1,"#261c1b86"),J.fillStyle=it,J.fillRect(0,0,D,160);for(let ct=0;ct<D*.17;ct++){let Mt=W()*D,$=W()*160,yt=15+W()*54,Xt=J.createRadialGradient(Mt,$,0,Mt,$,yt);Xt.addColorStop(0,ct%3?"#ffd4aa0d":"#3c232219"),Xt.addColorStop(1,"#98766500"),J.fillStyle=Xt,J.fillRect(Mt-yt,$-yt,yt*2,yt*2)}for(let ct of q)for(let Mt=0;Mt<24;Mt++){let $=ct*D+(W()-W())*24,yt=15+W()**2*120,Xt=J.createLinearGradient($,0,$,yt);Xt.addColorStop(0,"#41282139"),Xt.addColorStop(1,"#52352800"),J.fillStyle=Xt,J.fillRect($,0,1+W()*4,yt)}for(let ct=0;ct<D*1.6;ct++)J.fillStyle=ct%2?"#fce2bc0b":"#281e2010",J.fillRect(W()*D,W()*160,1,W()*63);for(let ct=0;ct<D/19;ct++){let Mt=W()*D,$=ct%5?158-W()**3*21:W()*150;for(let yt=0;yt<15;yt++)J.fillStyle=["#55302598","#b0724190","#402926ac","#c1ae847a"][yt%4],J.fillRect(Mt+(W()-W())*12,$+(W()-W())*5,1+W()*5,1+W()*2)}})})}let S=w(480,s?"#396c69":"#99513c",710,[.068,.17,.49,.81,.93]),I=w(162,s?"#305f60":"#934632",41,[.05,.49,.95]);function T(D){let G=u((s?751:131)+D*293),N=[13745301,13284750,14271647][D],q=s?[3631203,3169632,4222568][D]:[9980726,9454387,10046776][D],J=w(1200,(s?["#316866","#315d61","#40716c"]:["#984632","#903e30","#9c5039"])[D],(s?501:301)+D,[.025,.15,.297,.43,.57,.703,.85,.975]),W=new Ye({map:e(192,72,ft=>{ft.fillStyle=s?"#244849":"#742e20",ft.fillRect(0,0,192,72),ft.fillStyle="#edd6a7",ft.textAlign="center",ft.font="bold 52px serif",ft.fillText(String((s?501:301)+D),96,54)})}),it=new we,ct=new Map,Mt=new ke;function $(ft,_t,dt,j,nt,st,vt=1,ut=1,zt=1,Ut=0,ee=0,re=0){Mt.position.set(j,nt,st),Mt.scale.set(vt,ut,zt),Mt.rotation.set(Ut,ee,re),Mt.updateMatrix(),ct.has(ft)||ct.set(ft,new Map);let ue=ct.get(ft);ue.has(_t)||ue.set(_t,[]),ue.get(_t).push([Mt.matrix.clone(),dt])}let yt=(ft,_t,dt,j,nt,st,vt,ut=l,zt=0)=>$(c,ut,vt,ft,_t,dt,j,nt,st,zt);yt(0,.682,0,1.91,.145,4.84,7820093),yt(0,.55,0,1.41,.17,4.27,3159353),yt(0,2.64,0,1.96,.14,4.88,5726563,v),yt(0,2.731,0,1.74,.069,4.79,7370869,G);let Xt=1-D;yt(0,2.776,0,1.19,.046,1.93,5393985),yt(0,2.809,0,1.12,.129,1.85,7633267,v),yt(0,2.882,0,1.16,.027,1.88,8488317,v);for(let ft of[-.79,0,.79])yt(0,2.902,ft,1.17,.019,.034,6577745);for(let ft of[-1,1]){let _t=(nt,st,vt,ut,zt,Ut=.933,ee=.054,re=v)=>yt(ft*Ut,nt,st,ee,vt,ut,zt,re);for(let nt of[[2.19,-.26],[-1.96,-.56,.02],[.35,-2.16,-1.94]][D]){let st=ft*nt;for(let ut=0;ut<17;ut++){let zt=st+.016*ut+.026*Math.sin(ut*7);_t(2.668+.015*Math.cos(ut),zt,.037+.031*Math.sin(ut*2),.046,ut%3?5857846:8753223,.984,.028,l)}let vt=3+Math.floor(6*Math.abs(Math.sin(nt*3.4+ft)));for(let ut=0;ut<vt;ut++){let zt=2.673-ut*.041,Ut=st+.097+.022*Math.sin(ut);_t(zt,Ut,.058,.014,4806191,.999,.014,l),$(i,d,ut%2?7832887:10069076,ft*1.01,zt,Ut,.067,.096,.07,0,ft*1.57,ut%2?.79:-.73)}}_t(.948,0,.633,4.84,16777215,.933,.054,J),_t(1.344,0,.16,4.84,N),_t(1.345,0,.061,4.84,q,.965,.012),_t(2.507,0,.168,4.84,N),_t(.634,0,.065,4.84,3159353,.965,.025),_t(.981,0,.126,.335,16777215,.966,.012,W);for(let nt of[-2.29,2.29])for(let st=0;st<4;st++)_t(.74+st*.14,nt,.016,.016,8409147,.965,.015);_t(1.427,0,.043,4.84,7820093,.961,.034);let dt=[-2.42,-1.69,-.98,-.327,.327,.98,1.69,2.42];for(let nt of dt)_t(1.922,nt*.992,1.014,.069,N);for(let nt=0;nt<7;nt++){let st=(dt[nt]+dt[nt+1])/2,vt=dt[nt+1]-dt[nt]-.064,ut=nt===1||nt===5;_t(1.92,st,.966,vt,16777215,.936,.006,_);for(let zt of[-1,1])_t(1.92,st+zt*vt/2,.99,.023,7820093,.96,.028);if(_t(2.167,st,.031,vt,11840142,.964,.026),_t(2.411,st,.028,vt,7820093,.965,.025),ut){_t(1.025,st,.77,vt,14796696,.973,.02),_t(.946,st,.592,vt,16777215,.986,.012,I),_t(1.345,st,.061,vt,q,.986,.012),_t(1.508,st+.212,.129,.025,11180145,.993,.024),_t(1.55,st,1.85,.021,7820093,.996,.021),_t(.608,st,.056,vt+.13,3159353,1,.17),_t(.638,st,.015,vt*.74,10524281,1.072,.022,l);for(let zt of[-1,1])_t(.95,st+zt*(vt/2-.014),.61,.021,6503986,.998,.014,l),_t(1.446,st+zt*(vt/2-.014),.125,.027,9864037,.999,.012,l);_t(2.5,st,.05,vt+.145,6706502,.986,.05)}}let j=[4612202,8798006,3496019][D];for(let nt of[-1.96,0,1.96]){if(nt*Xt>1.6)continue;let st=nt===0?1.86:.51;_t(.923,nt,.34,st,8409657,.69,.4,l),_t(1.102,nt,.114,st,j,.68,.45,l),_t(1.329,nt,.41,st,j,.858,.097,l),_t(1.538,nt,.046,st,11768419,.851,.12,l)}_t(2.395,0,.029,4.36,9861968,.514,.028,l),_t(2.549,0,.033,3.92,16768925,.31,.104,p),_t(2.355,0,.042,4.59,16766868,.891,.027,p);for(let nt of[-1.86,-.94,.94,1.86])nt*Xt<1.6&&_t(1.586,nt,1.64,.032,12166528,.514,.032,l);for(let nt=0;nt<9;nt++){let st=(nt-4)*.47;st*Xt>1.6||(_t(2.299,st,.19,.028,11765080,.514,.018,l),$(f,p,16772039,ft*.514,2.147,st,1,1,1,0,Math.PI/2))}for(let nt of[-1.56,1.56])ft===1&&yt(0,.521,nt,1.16,.23,.82,3159353),$(h,l,2106154,ft*.61,.399,nt,1,1,1,0,0,Math.PI/2);for(let nt=-3;nt<=3;nt++)_t(2.81,nt*.239,.078,.119,3159353,.566,.019,l)}for(let ft of[-1,1]){let _t=D===0&&ft===1||D===2&&ft===-1,dt=(j,nt,st,vt,ut,zt=2.41,Ut=l,ee=.05)=>yt(j,nt,ft*zt,st,vt,ee,ut,Ut);if(dt(0,.949,1.91,.633,16777215,2.41,S),dt(0,1.35,1.91,.17,N,2.41,v),dt(0,1.35,1.91,.064,q,2.44),dt(0,2.508,1.91,.168,N,2.41,v),dt(0,.56,.225,.165,3159353,2.53,l,.285),!_t){dt(0,1.93,1.92,1.02,N),dt(0,1.57,.78,1.85,3159353,2.47,l,.124),dt(0,1.58,.62,1.73,7820093,2.54),dt(0,1.925,.48,.69,2635834,2.57);continue}dt(0,.606,1.76,.126,4275512,2.41,v,.146),dt(0,.553,.438,.184,6444620,2.491,l,.067),dt(0,.557,.294,.207,6773065,2.67,l,.092),dt(0,.557,.184,.117,2303783,2.721,l,.018),dt(0,.512,.105,.036,9075042,2.734,l,.042);for(let j of[-1,1])dt(j*.113,.567,.027,.032,10653812,2.72,l,.022),dt(j*.54,.6,.143,.156,5393474,2.496,l,.06),dt(j*.54,.6,.061,.049,3026988,2.529,l,.018);dt(0,1.93,.061,1,N),dt(0,1.07,1.81,.65,5398878,1.685),dt(0,2.412,1.81,.32,6648683,1.685);for(let j of[-.86,-.292,.292,.86])dt(j,1.824,.06,.89,7820093,1.685);dt(0,1.814,1.7,.824,16777215,1.685,_,.01),dt(0,2.392,.485,.091,14797209,1.721),dt(-ft*.426,.949,.102,.4,3159353,1.931),dt(-ft*.426,1.162,.445,.105,5784120,1.931,l,.365),dt(-ft*.426,1.47,.424,.56,5784120,1.778,l,.09),dt(-ft*.426,1.76,.38,.058,11768937,1.778,l,.09),dt(0,1.103,1.67,.7,3425608,2.278,l,.21),dt(0,1.467,1.68,.08,5597028,2.228,l,.324),dt(-ft*.414,1.567,.56,.165,3159353,2.276,l,.135);for(let j of[.28,.44,.58])$(h,p,15062693,-ft*j,1.57,ft*2.205,.245,.08,.245,Math.PI/2),dt(-ft*j,1.58,.01,.053,3159353,2.198,l,.008);dt(-ft*.414,1.652,.596,.027,6583153,2.254,l,.208),dt(-ft*.414,1.563,.346,.054,5594973,2.348,l,.014);for(let j of[.14,.707])dt(-ft*j,1.59,.023,.17,12167305,2.144,l,.023),dt(-ft*j,1.685,.084,.043,3159353,2.144,l,.05);dt(ft*.678,1.675,.11,.33,3159353,2.235,l,.103),dt(ft*.678,1.845,.149,.056,11112548,2.235,l,.133),dt(0,2.516,.737,.18,16777215,2.448,m);for(let j of[-1,1]){dt(j*.898,1.93,.115,1,N),dt(j*.44,1.93,.807,.994,2702923,2.407,_,.012),dt(j*.44,2.235,.807,.028,3159353,2.443),dt(j*.44,1.6,.53,.019,3159353,2.448),dt(j*.62,.74,.42,.036,12167045,2.442),dt(j*.44,1.451,.798,.028,6442817,2.443),dt(j*.44,1.474,.77,.017,11771006,2.454);for(let nt of[.1,.86])for(let st of[.704,1.205])dt(j*nt,st,.025,.026,7622721,2.439);for(let[nt,st,vt]of[[.151,2.46,3159353],[.119,2.495,12166791],[.095,2.523,ft===1?16768151:13519156]])$(h,nt===.095?p:l,vt,j*.642,1,ft*st,nt/.21,.4,nt/.21,Math.PI/2)}}if(D===1&&!s){for(let ft of[-1,1])for(let _t of[-1,1])for(let dt of[-1,1])yt(ft*.32,3.343+dt*.224,_t*.31,.036,.038,.77,3159353,l,dt*_t*.626);yt(0,3.79,0,1.04,.035,.11,3159353),yt(0,2.897,0,.79,.054,.15,3159353)}for(let[ft,_t]of ct)for(let[dt,j]of _t){let nt=new Ri(ft,dt,j.length);j.forEach(([st,vt],ut)=>{nt.setMatrixAt(ut,st),nt.setColorAt(ut,new Gt(vt))}),it.add(nt)}a.push(it),n.add(it)}for(let D=0;D<3;D++)T(D);let y=a.slice(1).map(()=>{let D=new te(c,new Ee({color:2566442}));return n.add(D),D}),x=t.getLength();function b(D){let G=ve.clamp(D/x,0,1),N=t.getPointAt(G);return(D<0||D>x)&&N.addScaledVector(t.getTangentAt(G),D-G*x),N}let M=new B(1,1,0),A=0,P=1/0;for(let D=0;D<x;D+=.25){let G=b(D).distanceToSquared(M);G<P&&(P=G,A=D)}let R=66,E={west:s},U=s?2.55:3.06,k=s?2*R:R,O=s?15+R/2:15,z=(x+3+5.48-A)/U-O+k;return(D,G)=>{let N=D*.001+z,q=x+3-N%k*U;return a.forEach((J,W)=>{let it=q+W*5.48;if(J.visible=!G&&it>-3&&it<x+3,!J.visible)return;let ct=b(it-1.56),Mt=b(it+1.56);J.position.copy(ct).lerp(Mt,.5);let $=ct.sub(Mt);J.rotation.y=Math.atan2($.x,$.z)}),y.forEach((J,W)=>{let it=a[W],ct=a[W+1];if(J.visible=it.visible&&ct.visible,!J.visible)return;let Mt=new B(0,1.54,-2.34).applyQuaternion(it.quaternion).add(it.position),$=new B(0,1.54,2.34).applyQuaternion(ct.quaternion).add(ct.position);J.position.lerpVectors(Mt,$,.5),J.scale.set(.71,1.67,Mt.distanceTo($)),J.lookAt($)}),E.trip=Math.floor(N/k),E.secondsToPass=(q+5.48-A)/U,G?null:E}}var Po=new B;function Dn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Po.copy(t),Po[i]=0,Po.normalize();let l=.5*o/(o+a),h=1-Po.angleTo(n)/c;return Math.sign(Po[e])===1?h*l:a/(o+a)+l+l*(1-h)}var $i=class n extends Ge{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=f.length/6,_=new B,g=.5/o;for(let m=0,v=0;m<f.length;m+=3,v+=2)switch(c.fromArray(f,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[m+0]=h.x*Math.sign(c.x)+l.x*r,f[m+1]=h.y*Math.sign(c.y)+l.y*r,f[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),u[v+0]=Dn(_,l,"z","y",r,i),u[v+1]=1-Dn(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),u[v+0]=1-Dn(_,l,"z","y",r,i),u[v+1]=1-Dn(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),u[v+0]=1-Dn(_,l,"x","z",r,t),u[v+1]=Dn(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),u[v+0]=1-Dn(_,l,"x","z",r,t),u[v+1]=1-Dn(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),u[v+0]=1-Dn(_,l,"x","y",r,t),u[v+1]=1-Dn(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),u[v+0]=Dn(_,l,"x","y",r,t),u[v+1]=1-Dn(_,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Sp(n,t,e){let i=new we,s=new we;i.position.set(-.12,.775,-.39),i.rotation.y=Math.PI/2-.11,s.position.set(0,.038,-.119),s.rotation.x=-.29,i.add(s);let r=12367523,o=6710622,a=2698802;function c(m,v,w,S,I,T,y,x,b=.001){let M=new te(new $i(I,T,y,1,b),new Ee({color:x}));return M.position.set(v,w,S),M.castShadow=M.receiveShadow=!0,m.add(M),M}let l=(...m)=>c(i,...m),h=(...m)=>c(s,...m);l(0,.011,0,.341,.021,.257,o,.006);let f=l(0,.023,0,.346,.017,.26,16777215,.005);f.material.map=t(512,384,m=>{m.fillStyle="#bcb6a3",m.fillRect(0,0,512,384);for(let v of[115,381]){let w=m.createRadialGradient(v,328,4,v,328,74);w.addColorStop(0,"#f3eace55"),w.addColorStop(1,"#f3eace00"),m.fillStyle=w,m.fillRect(v-74,254,148,130)}for(let v=0;v<90;v++)m.fillStyle=v%2?"#f9edcd70":"#76675236",m.fillRect(v*83%512,380-v*19%14,v%8+1,1)}),l(0,.015,.13,.33,.002,.001,a),l(.067,.022,.13,.131,.005,.002,a),l(.134,.028,.131,.013,.003,.003,o);for(let m=0;m<13;m++)l(.173,.022,-.092+m*.006,.002,.009,.003,a);for(let m of[-1,1])l(m*.122,.039,-.117,.058,.025,.025,o,.008),l(m*.122,.043,-.117,.049,.024,.026,r,.008),h(m*.151,.24,.011,.011,.004,.002,o);l(0,.032,-.025,.308,.003,.135,a);let d=t(1024,450,m=>{m.fillStyle="#34373a",m.fillRect(0,0,1024,450),["Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Del","~ 1 2 3 4 5 6 7 8 9 0 - = Back","Tab Q W E R T Y U I O P [ ]","Caps A S D F G H J K L ; : Enter","Shift Z X C V B N M , . / Shift \u2191","Ctrl Fn Alt Space Alt Ctrl \u2190 \u2193 \u2192"].forEach((w,S)=>{let I=w.split(" "),T=I.map(b=>b==="Space"?5.4:b.length>1&&S?1.43:1),y=1024/T.reduce((b,M)=>b+M,0),x=0;I.forEach((b,M)=>{let A=T[M]*y,P=S*75;m.fillStyle="#655f56",m.fillRect(x+3,P+3,A-6,69),m.fillStyle=S&&b.length===1?"#dfd9c7":"#a9a594",m.fillRect(x+3,P+2,A-7,61),m.fillStyle="#35393a",m.font="bold 21px monospace",["A","S","E","N","Space","Enter"].includes(b)&&(m.fillStyle="#fff8dd48",m.beginPath(),m.ellipse(x+A*.5,P+34,A*.36,23,0,0,Math.PI*2),m.fill(),m.fillStyle="#646358"),b!=="Space"&&m.fillText(b,x+10,P+30),x+=A})})});l(0,.035,-.025,.303,.005,.13,16777215).material.map=d,l(.128,.032,-.103,.027,.002,.01,o),l(.128,.034,-.103,.023,.003,.007,9672071),l(.109,.033,-.103,.004,.002,.003,9747832),l(0,.032,.079,.088,.002,.065,o),l(0,.033,.073,.084,.002,.049,9933958);for(let m of[-1,1])l(m*.021,.034,.105,.04,.004,.011,13419694);for(let m=0;m<3;m++)l(-.143+m*.009,.033,.114,.005,.002,.002,m?o:9816689);l(.129,.032,.087,.026,.001,.031,5664130),l(.129,.033,.094,.021,.001,.007,13617583),l(-.116,.019,-.14,.015,.014,.028,a);for(let m=0;m<4;m++)l(-.116,.019,-.155-m*.003,.011,.011,.0016,o);for(let m of[-1,1])for(let v=0;v<11;v++)l(m*.158,.032,-.068+v*.007,.009,.001,.002,o);let u=i.localToWorld(new B(-.116,.019,-.164));h(0,.128,0,.343,.247,.019,r,.007),h(0,.132,.009,.303,.228,.005,o,.003),h(0,.132,.012,.296,.222,.003,a),h(0,.013,.011,.044,.007,.002,o);let p=t(320,240,m=>{let v=m.createLinearGradient(0,0,0,176);v.addColorStop(0,"#215790"),v.addColorStop(1,"#9cdbdf"),m.fillStyle=v,m.fillRect(0,0,320,240);let w=[[60,143,41],[101,132,48],[136,110,50],[171,79,45],[205,87,37],[228,117,42],[258,139,32],[191,133,45]];for(let[S,I,T]of w)for(let[y,x]of[[0,"#8aabc9"],[-8,"#c4d6dd"],[-15,"#fff4d8"]]){m.fillStyle=x;for(let b=-T;b<T;b+=4){let M=Math.round(Math.sqrt(T*T-b*b)/4)*4;m.fillRect(S-M,I+y+b,2*M,4)}}for(let S=0;S<320;S+=3)m.fillStyle="#486c84",m.fillRect(S,145+Math.round(9*Math.sin(S*.053)+5*Math.cos(S*.08)),3,40);m.fillStyle="#38798a",m.fillRect(0,165,320,75);for(let S=0;S<130;S++)m.fillStyle=S%3?"#538e99":"#a3c4bb",m.fillRect(S*137%320,166+S*71%73,3+S%15,1);m.fillStyle="#233f47",m.fillRect(0,211,320,5);for(let S=0;S<7;S++)m.fillRect(S*54+12,215,7,25);for(let S=0;S<3;S++){let I=116+45*S;m.fillStyle="#993f2c",m.fillRect(I,194,44,16),m.fillStyle="#ffda95",m.fillRect(I,195,44,8),m.fillStyle="#354654";for(let T=0;T<7;T++)m.fillRect(I+2+T*6,196,4,5)}m.fillStyle="#233f47",m.fillRect(49,92,4,120),m.fillRect(33,102,38,4);for(let S=0;S<320;S++)m.fillRect(S,Math.round(102+22*Math.sin((S-51)*.009)),1,1);m.fillStyle="#1534421a";for(let S=0;S<240;S+=2)m.fillRect(0,S,320,1)}),_=new te(new Ke(.288,.216),new Ye({map:p}));_.position.set(0,.132,.014),s.add(_),i.updateMatrixWorld(!0);let g=[];i.traverse(m=>{m.isMesh&&g.push(m)});for(let m of g)m.userData.id=e,n.attach(m);return{port:u,screen:_}}var Sy=new Gt,pn=new Int32Array(12),by=Math.sqrt(3),lc=1/3;function Lo(n,t){let e=new ze(n,t);return e.setUsage(Gh),e}function Do(n,t){n.clearUpdateRanges(),n.addUpdateRange(0,t),n.needsUpdate=!0}function wy(n,t,e,i,s){if(i!=null){if(i.isColor===!0)return i;if(Array.isArray(i))return s.setRGB(Math.min(Math.abs(i[0]),1),Math.min(Math.abs(i[1]),1),Math.min(Math.abs(i[2]),1));try{return s.set(i)}catch{}}return s.setRGB(n,t,e)}function bp(n,t,e,i,s,r,o,a){let c=s*3;if(o[s]!==a){o[s]=a;let l=n[t-1]-n[t+1],h=n[t-e]-n[t+e],f=n[t-i]-n[t+i],d=l*l+h*h+f*f;if(d>0){let u=1/Math.sqrt(d);l*=u,h*=u,f*=u}r[c]=l,r[c+1]=h,r[c+2]=f}return c}function Ty(n,t,e){return n[t]<e|(n[t+1]<e)<<1|(n[t+2]<e)<<2|(n[t+3]<e)<<3|(n[t+4]<e)<<4|(n[t+5]<e)<<5|(n[t+6]<e)<<6|(n[t+7]<e)<<7|(n[t+8]<e)<<8|(n[t+9]<e)<<9|(n[t+10]<e)<<10|(n[t+11]<e)<<11|(n[t+12]<e)<<12|(n[t+13]<e)<<13|(n[t+14]<e)<<14|(n[t+15]<e)<<15|(n[t+16]<e)<<16|(n[t+17]<e)<<17|(n[t+18]<e)<<18|(n[t+19]<e)<<19|(n[t+20]<e)<<20|(n[t+21]<e)<<21|(n[t+22]<e)<<22|(n[t+23]<e)<<23|(n[t+24]<e)<<24|(n[t+25]<e)<<25|(n[t+26]<e)<<26|(n[t+27]<e)<<27|(n[t+28]<e)<<28|(n[t+29]<e)<<29|(n[t+30]<e)<<30|(n[t+31]<e)<<31}var hc=class extends te{constructor(t,e,i=!1,s=!1,r=1e4){let o=new ye;o.boundingSphere=new Tn(new B,by),o.setDrawRange(0,0),super(o,e),this.isMarchingCubes=!0,this.isolation=80,this.resolution=0,this.size=0,this.size2=0,this.size3=0,this.halfsize=0,this.delta=0,this.yd=0,this.zd=0,this.field=new Float32Array(0),this.palette=null;let a=r*3,c=r*3,l=c>=65535?Uint32Array:Uint16Array;this.indexArray=new l(a),this.positionArray=new Float32Array(c*3),this.normalArray=new Float32Array(c*3),this.uvArray=null,this.colorArray=null,o.setIndex(Lo(this.indexArray,1)),o.setAttribute("position",Lo(this.positionArray,3)),o.setAttribute("normal",Lo(this.normalArray,3)),this._enableUvs=!1,this._enableColors=!1,this._maxIndexCount=a,this._maxVertexCount=c,this._vertexCount=0,this._indexCount=0,this._overflow=!1,this._paletteWeight=null,this._paletteDirty=!1,this._planeValues=new Float32Array(0),this._wordsPerRow=0,this._bits0=new Uint32Array(0),this._bits1=new Uint32Array(0),this._packedSliceOr=0,this._packedSliceAnd=-1,this._edgeX0=new Int32Array(0),this._edgeX1=new Int32Array(0),this._edgeY0=new Int32Array(0),this._edgeY1=new Int32Array(0),this._edgeZ0=new Int32Array(0),this._normalSlice0=new Float32Array(0),this._normalSlice1=new Float32Array(0),this._normalStamp0=new Int32Array(0),this._normalStamp1=new Int32Array(0),this._stamp=0,this._stamp0=0,this._stamp1=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this.init(t),this.enableUvs=i,this.enableColors=s}get enableUvs(){return this._enableUvs}set enableUvs(t){this._enableUvs=!!t,this._enableUvs&&this.uvArray===null&&(this.uvArray=new Float32Array(this._maxVertexCount*2),this.geometry.setAttribute("uv",Lo(this.uvArray,2)))}get enableColors(){return this._enableColors}set enableColors(t){this._enableColors=!!t,this._enableColors&&(this.colorArray===null&&(this.colorArray=new Float32Array(this._maxVertexCount*3),this.geometry.setAttribute("color",Lo(this.colorArray,3))),this.palette===null&&this.size3>0&&(this.palette=new Float32Array(this.size3*3),this._paletteWeight=new Float32Array(this.size3)))}init(t){if(t===this.resolution&&this.size3>0){this.reset(),this.geometry.setDrawRange(0,0);return}let e=t,i=e*e,s=i*e;this.resolution=e,this.size=e,this.size2=i,this.size3=s,this.halfsize=e*.5,this.delta=e>0?2/e:0,this.yd=e,this.zd=i,this.field=new Float32Array(s),this._planeValues=new Float32Array(e),this._enableColors&&s>0?(this.palette=new Float32Array(s*3),this._paletteWeight=new Float32Array(s)):(this.palette=null,this._paletteWeight=null),this._paletteDirty=!1;let r=Math.max(0,e-2),o=r+31>>>5,a=r*(o+1);this._wordsPerRow=o,this._bits0=new Uint32Array(a),this._bits1=new Uint32Array(a),this._edgeX0=new Int32Array(i),this._edgeX1=new Int32Array(i),this._edgeY0=new Int32Array(i),this._edgeY1=new Int32Array(i),this._edgeZ0=new Int32Array(i),this._normalSlice0=new Float32Array(i*3),this._normalSlice1=new Float32Array(i*3),this._normalStamp0=new Int32Array(i),this._normalStamp1=new Int32Array(i),this._stamp=0,this._blurBuffer=null,this._blurRow0=null,this._blurRow1=null,this._vertexCount=0,this._indexCount=0,this.geometry.setDrawRange(0,0)}addBall(t,e,i,s,r,o){if(s===0||r<=0)return;let a=Math.sign(s),c=Math.abs(s),l=c/r,h=l-1e-6;if(h<=0)return;let f=this.size,d=this.size2,u=1/f,p=Math.sqrt(l),_=f*p,g=t*f,m=e*f,v=i*f,w=Math.max(1,Math.floor(g-_)),S=Math.min(f-1,Math.ceil(g+_)),I=Math.max(1,Math.floor(m-_)),T=Math.min(f-1,Math.ceil(m+_)),y=Math.max(1,Math.floor(v-_)),x=Math.min(f-1,Math.ceil(v+_));if(w>=S||I>=T||y>=x)return;let b=this.field,M=this._enableColors&&a>0,A=r*a,P=0,R=0,E=0,U=0,k=null,O=null;if(M){let z=wy(t,e,i,o,Sy);P=z.r,R=z.g,E=z.b,U=1/p,k=this.palette,O=this._paletteWeight,this._paletteDirty=!0}for(let z=y;z<x;z++){let D=z*u-i,G=D*D,N=h-G;if(N<=0)continue;let q=z*d;for(let J=I;J<T;J++){let W=J*u-e,it=W*W,ct=N-it;if(ct<=0)continue;let Mt=Math.sqrt(ct),$=Math.max(w,Math.floor((t-Mt)*f)),yt=Math.min(S,Math.ceil((t+Mt)*f)),Xt=q+J*f,ft=it+G;if(M)for(let _t=$;_t<yt;_t++){let dt=_t*u-t,j=dt*dt+ft;if(j<h){let nt=Xt+_t;b[nt]+=c/(1e-6+j)-r;let st=Math.sqrt(j)*U,vt=1-st*st*st*(st*(st*6-15)+10),ut=nt*3;k[ut]+=P*vt,k[ut+1]+=R*vt,k[ut+2]+=E*vt,O[nt]+=vt}}else for(let _t=$;_t<yt;_t++){let dt=_t*u-t,j=dt*dt+ft;j<h&&(b[Xt+_t]+=s/(1e-6+j)-A)}}}}addPlaneX(t,e){let i=this._computePlaneValues(t,e);if(i===0)return;let s=this.size,r=this.size2,o=this.field,a=this._planeValues;for(let c=0;c<s;c++){let l=c*r;for(let h=0;h<s;h++){let f=l+h*s;for(let d=0;d<i;d++)o[f+d]+=a[d]}}}addPlaneY(t,e){let i=this._computePlaneValues(t,e);if(i===0)return;let s=this.size,r=this.size2,o=this.field,a=this._planeValues;for(let c=0;c<s;c++){let l=c*r;for(let h=0;h<i;h++){let f=a[h],d=l+h*s;for(let u=0;u<s;u++)o[d+u]+=f}}}addPlaneZ(t,e){let i=this._computePlaneValues(t,e);if(i===0)return;let s=this.size2,r=this.field,o=this._planeValues;for(let a=0;a<i;a++){let c=o[a],l=a*s,h=l+s;for(let f=l;f<h;f++)r[f]+=c}}setCell(t,e,i,s){this.field[this.size2*i+this.size*e+t]=s}getCell(t,e,i){return this.field[this.size2*i+this.size*e+t]}blur(t=1){let e=this.size;if(e<=1||t===0)return;let i=this.size2,s=e-1,r=this.field;this._blurBuffer===null&&(this._blurBuffer=new Float32Array(this.size3),this._blurRow0=new Float32Array(e),this._blurRow1=new Float32Array(e));let o=this._blurBuffer,a=this._blurRow0,c=this._blurRow1;for(let l=0;l<e;l++){let h=l*i;for(let f=0;f<e;f++){let d=h+f*e;o[d]=(r[d]+r[d+1])*.5;for(let u=1;u<s;u++){let p=d+u;o[p]=(r[p-1]+r[p]+r[p+1])*lc}o[d+s]=(r[d+s-1]+r[d+s])*.5}}for(let l=0;l<e;l++){let h=l*i;for(let d=0;d<e;d++){let u=o[h+d];a[d]=u,o[h+d]=(u+o[h+e+d])*.5}for(let d=1;d<s;d++){let u=h+d*e,p=u+e;for(let g=0;g<e;g++){let m=o[u+g];c[g]=m,o[u+g]=(a[g]+m+o[p+g])*lc}let _=a;a=c,c=_}let f=h+s*e;for(let d=0;d<e;d++)o[f+d]=(a[d]+o[f+d])*.5}for(let l=0;l<e;l++){let h=l*i;if(l>0&&l<s){let f=h-i,d=h+i;if(t===1)for(let u=0;u<i;u++)r[h+u]=(o[f+u]+o[h+u]+o[d+u])*lc;else for(let u=0;u<i;u++)r[h+u]+=t*((o[f+u]+o[h+u]+o[d+u])*lc-r[h+u])}else{let f=h+(l===0?i:-i);if(t===1)for(let d=0;d<i;d++)r[h+d]=(o[h+d]+o[f+d])*.5;else for(let d=0;d<i;d++)r[h+d]+=t*((o[h+d]+o[f+d])*.5-r[h+d])}}}reset(){this.field.fill(0),this.palette!==null&&(this._enableColors||this._paletteDirty)&&(this.palette.fill(0),this._paletteWeight.fill(0),this._paletteDirty=!1)}update(){let t=this.size,e=this.geometry;if(t<4){e.setDrawRange(0,0);return}this._stamp>1073741823-t&&(this._normalStamp0.fill(0),this._normalStamp1.fill(0),this._stamp=0),this._vertexCount=0,this._indexCount=0,this._overflow=!1;let i=this.size2,s=t-2,r=t-3,o=r+31>>>5,a=r&31,c=a===0?-1:4294967295>>>32-a|0,l=this._wordsPerRow+1,h=this.delta,f=this._bits0,d=this._bits1;this._packSlice(1,f);let u=this._packedSliceOr,p=this._packedSliceAnd;this._stamp0=++this._stamp;t:for(let m=1;m<s;m++){this._packSlice(m+1,d);let v=this._packedSliceOr,w=this._packedSliceAnd;if(this._stamp1=++this._stamp,(u|v)!==0&&(p&w)!==-1){let I=m*i,T=m*h-1;for(let y=1;y<s;y++){let x=(y-1)*l,b=x+l,M=y*t,A=I+M,P=y*h-1;for(let R=0;R<o;R++){let E=f[x+R],U=f[b+R],k=d[x+R],O=d[b+R],z=E>>>1|f[x+R+1]<<31,D=U>>>1|f[b+R+1]<<31,G=k>>>1|d[x+R+1]<<31,N=O>>>1|d[b+R+1]<<31,q=E|U|k|O|z|D|G|N,J=E&U&k&O&z&D&G&N,W=R===o-1?c:-1,it=q&~J&W;if(it===0)continue;let ct=(R<<5)+1;for(;it!==0;){let Mt=it&-it,$=31-Math.clz32(Mt);it^=Mt;let yt=E>>>$&1|(z>>>$&1)<<1|(D>>>$&1)<<2|(U>>>$&1)<<3|(k>>>$&1)<<4|(G>>>$&1)<<5|(N>>>$&1)<<6|(O>>>$&1)<<7,Xt=ct+$;if(!this._polygonizeCell(Xt,y,m,Xt*h-1,P,T,A+Xt,M+Xt,yt))break t}}}}let S=f;f=d,d=S,u=v,p=w,this._swapSlices()}this._bits0=f,this._bits1=d;let _=this._indexCount,g=this._vertexCount;e.setDrawRange(0,_),_>0&&(Do(e.index,_),Do(e.getAttribute("position"),g*3),Do(e.getAttribute("normal"),g*3),this._enableUvs&&Do(e.getAttribute("uv"),g*2),this._enableColors&&Do(e.getAttribute("color"),g*3)),this._overflow&&console.warn("THREE.MarchingCubes: Geometry buffers too small for rendering. Please create an instance with a higher poly count.")}_swapSlices(){let t=this._edgeX0;this._edgeX0=this._edgeX1,this._edgeX1=t;let e=this._edgeY0;this._edgeY0=this._edgeY1,this._edgeY1=e;let i=this._normalSlice0;this._normalSlice0=this._normalSlice1,this._normalSlice1=i;let s=this._normalStamp0;this._normalStamp0=this._normalStamp1,this._normalStamp1=s,this._stamp0=this._stamp1}_computePlaneValues(t,e){if(t<=0||e<=0)return 0;let i=this.size,s=1/i,r=this._planeValues,o=Math.min(Math.ceil(i*Math.sqrt(t/e)),i),a=0;for(let c=0;c<o;c++){let l=c*s,h=t/(1e-4+l*l)-e;if(h<=0)break;r[a++]=h}return a}_packSlice(t,e){let i=this.field,s=this.size,r=s-2,o=this._wordsPerRow+1,a=r>>>5,c=r&31,l=c===0?0:~(4294967295>>>32-c|0),h=this.isolation,f=t*this.size2,d=0,u=-1;for(let p=1;p<=r;p++){let _=f+p*s+1,g=(p-1)*o;for(let m=0;m<a;m++){let v=Ty(i,_+(m<<5),h);e[g+m]=v,d|=v,u&=v}if(c>0){let m=_+(a<<5),v=0;for(let w=0;w<c;w++)i[m+w]<h&&(v|=1<<w);e[g+a]=v,d|=v,u&=v|l}}this._packedSliceOr=d,this._packedSliceAnd=u}_polygonizeCell(t,e,i,s,r,o,a,c,l){let h=Ay[l],f=this.yd,d=this.zd,u=this.delta,p=s+u,_=r+u,g=o+u,m=a+1,v=a+f,w=m+f,S=a+d,I=m+d,T=v+d,y=c+1,x=c+f,b=y+f,M=t>1,A=e>1,P=i>1,R=this._edgeX0,E=this._edgeX1,U=this._edgeY0,k=this._edgeY1,O=this._edgeZ0;if(h&1&&(pn[0]=A||P?R[c]:R[c]=this._emitEdge(a,c,s,r,o,0,!1)),h&2&&(pn[1]=P?U[y]:U[y]=this._emitEdge(m,y,p,r,o,1,!1)),h&4&&(pn[2]=P?R[x]:R[x]=this._emitEdge(v,x,s,_,o,0,!1)),h&8&&(pn[3]=M||P?U[c]:U[c]=this._emitEdge(a,c,s,r,o,1,!1)),h&16&&(pn[4]=A?E[c]:E[c]=this._emitEdge(S,c,s,r,g,0,!0)),h&32&&(pn[5]=k[y]=this._emitEdge(I,y,p,r,g,1,!0)),h&64&&(pn[6]=E[x]=this._emitEdge(T,x,s,_,g,0,!0)),h&128&&(pn[7]=M?k[c]:k[c]=this._emitEdge(S,c,s,r,g,1,!0)),h&256&&(pn[8]=M||A?O[c]:O[c]=this._emitEdge(a,c,s,r,o,2,!1)),h&512&&(pn[9]=A?O[y]:O[y]=this._emitEdge(m,y,p,r,o,2,!1)),h&1024&&(pn[10]=O[b]=this._emitEdge(w,b,p,_,o,2,!1)),h&2048&&(pn[11]=M?O[x]:O[x]=this._emitEdge(v,x,s,_,o,2,!1)),this._overflow)return!1;let z=this.indexArray,D=this._maxIndexCount,G=l<<4,N=this._indexCount;for(let q=0;cc[G+q]!==-1;q+=3){if(N+3>D)return this._indexCount=N,this._overflow=!0,!1;z[N]=pn[cc[G+q]],z[N+1]=pn[cc[G+q+1]],z[N+2]=pn[cc[G+q+2]],N+=3}return this._indexCount=N,!0}_emitEdge(t,e,i,s,r,o,a){let c=this._vertexCount;if(c>=this._maxVertexCount)return this._overflow=!0,-1;this._vertexCount=c+1;let l=this.yd,h=this.zd,f=this.delta,d=this.field,u=o===2,p=o===0?1:l,_=t+(u?h:p),g=u?e:e+p,m=d[t],v=(this.isolation-m)/(d[_]-m),w=o===0?i+v*f:i,S=o===1?s+v*f:s,I=u?r+v*f:r,T=c*3,y=this.positionArray;y[T]=w,y[T+1]=S,y[T+2]=I;let x=!u&&a,b=u||a,M=x?this._normalSlice1:this._normalSlice0,A=b?this._normalSlice1:this._normalSlice0,P=bp(d,t,l,h,e,M,x?this._normalStamp1:this._normalStamp0,x?this._stamp1:this._stamp0),R=bp(d,_,l,h,g,A,b?this._normalStamp1:this._normalStamp0,b?this._stamp1:this._stamp0),E=M[P]+(A[R]-M[P])*v,U=M[P+1]+(A[R+1]-M[P+1])*v,k=M[P+2]+(A[R+2]-M[P+2])*v,O=E*E+U*U+k*k;if(O>0){let D=1/Math.sqrt(O);E*=D,U*=D,k*=D}let z=this.normalArray;if(z[T]=E,z[T+1]=U,z[T+2]=k,this._enableUvs){let D=c*2;this.uvArray[D]=w,this.uvArray[D+1]=I}if(this._enableColors){let D=this.palette,G=this._paletteWeight,N=G[t],q=G[_],J=N>1?1/N:1,W=q>1?1/q:1,it=t*3,ct=_*3,Mt=D[it]*J,$=D[it+1]*J,yt=D[it+2]*J,Xt=this.colorArray;Xt[T]=Mt+(D[ct]*W-Mt)*v,Xt[T+1]=$+(D[ct+1]*W-$)*v,Xt[T+2]=yt+(D[ct+2]*W-yt)*v}return c}},Ay=new Uint16Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]),cc=new Int8Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);function Ey(n,t){let e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,i=n.size;n.reset(),n.field.fill(-2),n.isolation=0;function s(h,f,d,u){let p=[h,f,d].map(v=>(v*.8+1)*i/2),_=u*i*.4+3,g=p.map(v=>Math.max(1,Math.floor(v-_))),m=p.map(v=>Math.min(i-2,Math.ceil(v+_)));for(let v=g[2];v<=m[2];v++)for(let w=g[1];w<=m[1];w++)for(let S=g[0];S<=m[0];S++){let I=S+i*(w+i*v),T=n.field[I],y=u-2.5/i*Math.hypot(S-p[0],w-p[1],v-p[2]),x=Math.min(.09,u*.39);n.field[I]=Math.max(T,y)+Math.max(0,x-Math.abs(T-y))**2/(4*x)}}let r=(e()-.5)*.48,o=[[0,-.19,0,.54],[r,.34,-.09,.435],[-.48,-.21,.06,.31+e()*.09],[.47,-.28,-.06,.34],[-.31,.17,.26,.31],[.28,.04,.31,.35],[r+.15,.52,.09,.255]];for(let[h,f,d,u]of o){s(h,f,d,u);for(let p=0;p<7;p++){let _=e()*Math.PI*2,g=e()*1.95-.65,m=u*(.31+.21*e()),v=u*(.78+.2*e()),w=h+v*Math.cos(_)*Math.cos(g),S=f+v*Math.sin(_)*Math.cos(g),I=d+v*Math.sin(g);s(w,S,I,m);for(let T=0;T<2;T++){let y=_+(e()-.5)*3.6;s(w+m*.89*Math.cos(y),S+m*.89*Math.sin(y),I+m*.22,m*(.38+.19*e()))}S>.26&&m>.125&&(s(w-.43*m,S+.86*m,I+.12*m,m*.48),s(w+.24*m,S+.95*m,I+.16*m,m*.37))}}n.update();let a=new ye,c=n.geometry.index.array.slice(0,n.geometry.drawRange.count),l=c.reduce((h,f)=>Math.max(h,f+1),0);a.setIndex(new ze(c,1));for(let h of["position","normal"])a.setAttribute(h,new ze(n.geometry.attributes[h].array.slice(0,l*3),3));return a.scale(1.15,1.15,1.15)}var wp=`
 uniform vec3 horizon,midAir,zenith,hazeTint,shade,rim;
 uniform float originalDay;
 vec3 air(float y){
  vec3 base=mix(vec3(.659,.845,.986),vec3(.147,.603,.943),smoothstep(-.06,.275,y));
  base=mix(base,vec3(.048,.31,.752),smoothstep(.16,.81,y));
  vec3 original=mix(base,vec3(.71,.836,.948),1.-smoothstep(-.22,.035,y));
  vec3 tint=mix(horizon,midAir,smoothstep(-.025,.26,y));
  tint=mix(tint,zenith,smoothstep(.14,.72,y));
  tint=mix(hazeTint,tint,smoothstep(-.18,.025,y));
  return mix(tint,original,originalDay);
 }`;function Tp(n,t,e=!1){let i=Object.fromEntries(["horizon","midAir","zenith","hazeTint","shade","rim"].map(_=>[_,{value:new B}]));i.originalDay={value:1};let s=new te(new Ke(2,2),new En({uniforms:{...i,unproject:{value:t.projectionMatrixInverse},orientation:{value:t.matrixWorld}},depthWrite:!1,vertexShader:`
   uniform mat4 unproject,orientation;
   varying vec3 sight;
   void main(){
    sight=mat3(orientation)*(unproject*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
   }`,fragmentShader:`
   varying vec3 sight;
   ${wp}
   void main(){
    float y=normalize(sight).y;
    gl_FragColor=vec4(air(y),1.);
   }`}));s.frustumCulled=!1,s.renderOrder=1e3,s.raycast=()=>{},n.add(s);let r=new hc(e?44:64,new Ye,!1,!1,55e3),o=Array.from({length:9},(_,g)=>Ey(r,743+g*831));r.geometry.dispose(),r.material.dispose();let a=new we;n.add(a);let c={...i,pixel:{value:new xt},time:{value:0}},l=[!1,!0].map(_=>new En({uniforms:c,side:_?je:Ln,defines:_?{INK:1}:{},vertexShader:`
   uniform vec2 pixel;
   uniform float time;
   varying vec3 norm,world;
   void main(){
    vec3 p=position;
    vec3 center=modelMatrix[3].xyz;
    float phase=center.x*.31+center.z*.17;
    float wisp=1.-smoothstep(1.2,3.,length(modelMatrix[1].xyz));
    // Shear and taper the windward scraps into the bank.
    float taper=smoothstep(-.89,.48,p.x);
    p.y=mix(p.y,p.y*(.19+.83*taper)+.11*p.x+.06*sin(6.*p.x+phase),wisp);
    p.x+=wisp*(.13*p.y-.22*(1.-taper));
    float lift=sin(time*.037+phase);
    p.y+=.019*lift*(p.y+.65);
    p.x+=.009*sin(time*.032+phase+position.y*3.);
    world=(modelMatrix*vec4(p,1.)).xyz;
    world.x+=sin(time*.024+phase)*mix(.72,.18,smoothstep(7.,30.,center.y))+wisp*(2.7+.45*sin(phase))*sin(time*.032);
    vec3 vn=normalize(normalMatrix*normal);
    norm=vn*mat3(viewMatrix);
    // Compress the distant sky into the camera frustum with minimal parallax.
    vec3 offset=world-vec3(-2.,5.,-1.)-.1*(cameraPosition-vec3(-2.,5.,-1.));
    offset.xz*=1.14;
    gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+offset,1.);
    #ifdef INK
     float sun=dot(norm,normalize(vec3(-.61,.81,.15)));
     float depth=smoothstep(55.,91.,length(world-cameraPosition));
     float width=mix(1.82,.86,smoothstep(-.6,.82,sun))*(1.-.25*depth);
     width*=.94+.12*sin(phase+position.y*14.+position.x*6.);
     width*=.86*smoothstep(.025,.19,normalize(offset).y);
     gl_Position.xy+=normalize(vn.xy+vec2(.00001))*pixel*gl_Position.w*width*(1.-.81*wisp);
    #endif
   }`,fragmentShader:`
   varying vec3 norm,world;
   ${wp}
   void main(){
    vec3 offset=world-vec3(-2.,5.,-1.)-.1*(cameraPosition-vec3(-2.,5.,-1.));
    offset.xz*=1.14;
    float elevation=normalize(offset).y;
    float haze=smoothstep(55.,106.,length(offset)/1.14);
    #ifdef INK
     float sun=smoothstep(-.45,.85,dot(normalize(norm),normalize(vec3(-.61,.81,.15))));
     vec3 ink=mix(vec3(.057,.155,.369),vec3(.135,.354,.644),sun);
     vec3 col=mix(ink,vec3(.39,.59,.803),haze*.77);
    #else
     float height=smoothstep(4.,38.,world.y-.18*(world.x-24.));
     vec3 n=normalize(norm);
     float facing=dot(n,normalize(vec3(-.69,.74,.04)));
     float light=.39*facing+.395*height-.122;
     light-=.13*smoothstep(19.,36.,world.x);
     vec3 shadow=mix(vec3(.455,.658,.838),vec3(.694,.803,.914),smoothstep(-.44,-.09,light));
     // Sky bounce cools the undersides. Keep one crisp transition at the sunlit edge.
     shadow+=vec3(.067,.058,.036)*max(0.,-n.y);
     vec3 silver=mix(vec3(.765,.86,.948),vec3(.845,.909,.973),height);
     vec3 col=mix(shadow,silver,smoothstep(-.12,.094,light));
     col=mix(col,vec3(1.,.988,.961),smoothstep(.105,.149,light));
     col=mix(col,vec3(.752,.852,.95),haze*.32);
     col+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.052;
    #endif
    #ifdef INK
     vec3 tinted=shade*.57+col*.12;
    #else
     vec3 tinted=mix(shade,rim,smoothstep(.62,1.,col.g));
     tinted+=.28*(col-vec3(col.g))+.12*(col.g-.85);
    #endif
    // Let low light soften the ink and sunlit faces together.
    float dim=1.-smoothstep(.40,.81,rim.r);
    tinted=mix(tinted,air(elevation),.36*dim);
    col=mix(tinted,col,originalDay);
    float clarity=.92*smoothstep(.017,.165,elevation);
    gl_FragColor=vec4(mix(air(elevation),col,clarity),1.);
   }`})),h=[[26,29,-78,14,16,13],[23,17,-78,13,18,12],[42,11,-81,17,9,12],[20,23,-72,9,12,8],[28,14,-68,14,11,10],[9,12,-70,10,9,9],[15,8,-62,13,6,7],[36,6,-59,20,5,8],[-5,5,-67,19,3,7],[35,21,-76,6,7,6],[2,9,-68,7,4,5],[-46,9,-74,19,10,11],[76,8,-17,12,8,23],[74,5,6,11,6,14],[-7,15,-72,4.8,1.07,1],[-11,14.3,-74,2.1,.35,.7],[3,23,-81,2.4,.68,1],[15,16,-70,6,6,5],[21,35,-73,7,6,5],[33,28,-73,7,8,6],[16,29,-74,5,5,5],[31,35,-77,6,7,6],[6,16,-72,5,4.6,4],[18,32,-75,4,4,4],[-6.1,15.4,-72.5,1.85,1.14,1],[.4,22.45,-80,1.25,.26,.45],[-63,11,-45,16,8,14],[-68,19,-41,11,12,10],[-62,15,-39,10,8,9],[-72,9,-32,15,6,12],[-56,10,-54,10,7,11]];h.forEach(([_,g,m,v,w,S],I)=>{for(let T of l){let y=new te(o[I%o.length],T);y.position.set(_,g,m),y.scale.set(v,w,S),y.rotation.y=I*.17%1-.5,y.frustumCulled=!1,y.raycast=()=>{},a.add(y)}});let f=h.map(([_,g,m,v,w,S])=>new Tn(new B,Math.max(v,w,S)*1.55+5)),d=new ai,u=new ie,p=new xt;return(_,g,m)=>{if(m&&(Object.values(i).slice(0,6).forEach((v,w)=>v.value.fromArray(m[w])),i.originalDay.value=m[11]),e){d.setFromProjectionMatrix(u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let v=t.position;f.forEach((w,S)=>{let[I,T,y]=h[S];w.center.set(v.x+1.14*(I+2-.1*(v.x+2)),v.y+T-5-.1*(v.y-5),v.z+1.14*(y+1-.1*(v.z+1))),a.children[2*S].visible=a.children[2*S+1].visible=d.intersectsSphere(w)})}_.getDrawingBufferSize(p),c.pixel.value.set(2/p.x,2/p.y),c.time.value=g*.001}}function Ap(n,t,e){let s=Math.cos(.96),r=Math.sin(.96),o=new we;o.rotation.y=.96,n.add(o);function a(M,A,P,R,E,U,k){t(s*M+r*P,A,s*P-r*M,R,E,U,k,.96)}let c=4543322,l=13221800,h=3688010;function f(M,A,P){a(M,A,P,.59,.47,.36,M>4.4?9865075:11315093),a(M-.05,A,P+.19,.35,.34,.025,h);for(let R=-2;R<=2;R++)a(M-.05,A+R*.063,P+.21,.36,.022,.024,10000264);a(M+.21,A,P+.19,.053,.19,.035,7040613)}for(let[M,A,P,R,E]of[[-5,-17,6,2.4,10061430],[4,-20,7,.3,8426897],[-2,-26,10,.86,12759959],[9,-31,8,4,11251875],[-11,-32,7,5,11704192]]){a(M,R-22,A-2,P,44,4,E),a(M,R,A-2,P+.36,.19,4.48,c);let U=A===-20||A===-17,k=M-P*.21,O=U?2.12:1.02;if(a(k,R+O/2,A-2,1.7,O,1.92,U?9864820:10001297),a(k,R+O+.05,A-2,1.94,.12,2.15,c),U)a(k-.22,R+1,A-1,.84,1.88,.1,h),a(k-.22,R+.98,A-.94,.74,1.78,.035,5860713),a(k-.22,R+1.47,A-.91,.54,.37,.03,2438201),a(k+.05,R+.94,A-.9,.1,.05,.05,l),a(k+.74,R+.96,A-.97,.058,1.86,.086,6573630),a(k+.62,R+1.58,A-.91,.33,.34,.12,7763568),a(k-.22,R+1.98,A-.87,1.08,.08,.46,5721928);else{a(k,R+.54,A-1,.98,.58,.1,h);for(let D=-2;D<=2;D++)a(k,R+.54+D*.1,A-.91,1,.043,.14,7765368)}let z=M+P/2;for(let D=0;D<4;D++)a(z-.06,R+.5,A-.95*D,.056,.86,.056,c);for(let D of[R+.54,R+.91])a(z-.06,D,A-1.425,.054,.052,2.91,c);if(a(z+.072,R-10,A-.39,.112,20,.11,7101008),A===-20){for(let D=0;D<2;D++){let G=k+1.35+D*.7;f(G,R+.39,A-1.13);for(let N of[-.2,.2])a(G+N,R+.125,A-1.13,.09,.07,.42,c);a(G+.28,R+.25,A-.89,.055,.31,.06,7825239)}a(k+1.57,R+.14,A-.89,1.66,.075,.077,7825239);for(let D=0;D<=4;D++)a(M-P/2+D*.83,R+.46,A+.06,.039,.78,.04,c);for(let D of[.47,.85])a(M-P/2+1.66,R+D,A+.06,3.36,.037,.04,c)}for(let D=0;D<7;D++){let G=R-1.38-D*2.7;a(M,G-.97,A+.32,P,.16,.91,7371130);let N=A===-20&&(D===1||D===3)?1.06:0;a(M+N/2,G-.04,A+.74,P-N,.055,.055,c),a(M+N/2,G-.58,A+.74,P-N,.57,.079,U?8029309:10787202),a(M+N/2,G-.29,A+.74,P-N,.055,.11,l),a(z+.08,G,A-.39,.16,.11,.18,c),a(z,G,A-2,.08,.87,1.25,h),a(z+.12,G-.47,A-2,.28,.09,1.42,8750714),a(z+.06,G,A-2,.06,.91,.055,l);for(let q=0;q<Math.floor(P/1.4);q++){let J=M-P/2+.78+q*1.4,W=D*7+q+Math.abs(M);if((!N||q)&&a(J-.64,G-.47,A+.74,.052,.93,.052,c),U&&q%2===0)a(J,G+.09,A,.94,2.02,.085,h),a(J,G+.06,A+.058,.81,1.91,.05,W%3?5400935:8543561),a(J,G+.73,A+.09,.57,.27,.04,2701380),a(J+.33,G+.05,A+.11,.096,.055,.07,l),a(J-.57,G+.42,A+.06,.16,.31,.13,11971731);else{let it=U?.91:1.68,ct=G+(U?.44:.04);if(a(J,ct,A,1.11,it,.08,W%9?3491921:12820598),W%3&&a(J-.29,ct,A+.045,.26+.09*(W%4),it-.06,.016,W%2?7965066:10852994),a(J,ct,A+.065,.05,it,.05,E),a(J,ct+it*.29,A+.065,1.11,.04,.04,c),a(J,ct-it*.5,A+.067,1.19,.06,.16,l),U)f(J,G-.59,A+.27);else if(W%4===0){a(J,G+.68,A+.54,1.27,.03,.03,c);for(let Mt of[-1,1])a(J+Mt*.57,G+.68,A+.28,.04,.044,.56,c);a(J-.21,G+.29,A+.55,.48,.8,.031,14407361),a(J+.24,G+.39,A+.55,.31,.59,.03,7967635)}}}}a(M+P*.44,R-10,A+.8,.092,20,.1,7362121);for(let D=0;D<7;D++)a(M+P*.44,R-.37-D*2.7,A+.46,.14,.105,.81,c);for(let D of[M-P*.3,M+P*.29])e(s*D+r*(A+.23),R+.05,s*(A+.23)-r*D,1.22,1.85,-.96,!1)}for(let M of[-5.35,-10.75]){a(-.75,M,-17.34,2.6,.18,.95,c);for(let A=0;A<4;A++)a(1.04,M+.15*(A+1),-17.96-A*.365,1.08,.18,.37,c);for(let A of[-1,1]){for(let P=0;P<5;P++)(A>0||P<4)&&a(-2+P*.63,M+.5,-17.34+A*.44,.045,.95,.045,c),a(1.04+A*.49,M+.5+P*.15,-17.8-P*.365,.045,.95,.045,c);for(let P of[.55,.97]){a(-.75,M+P,-17.34+A*.44,2.56,.046,.05,c),A>0&&(a(1.02,M+P,-16.9,1.03,.046,.05,c),a(1.53,M+P,-17.35,.05,.046,.91,c));let R=new te(new Ge(.05,.046,1.58),new Ee({color:c}));R.rotation.x=.39,R.position.set(1.04+A*.49,M+P+.3,-18.53),o.add(R)}}}let d=[],u=(M,A)=>d.push(...M,...A);for(let[M,A,P]of[[-2.68,-21,6.3],[11,-27,7.8]])for(let R=0;R<10;R++){let E=P-R*1.32,U=.13+R*.088,k=U+.088;for(let O of[-1,1])u([M+O*U,E,A],[M+O*k,E-1.32,A]),u([M+O*U,E,A],[M-O*k,E-1.32,A]);if(R<3)for(let O of[-1,1])u([M,E,A],[M+O*.94,E,A]),u([M+O*.94,E,A],[M,E-.39,A])}for(let M=0;M<3;M++){let A=P=>[-1.74+11.8*P,6.3+1.5*P-6*P*(1-P)-1.32*M,-21-6*P];for(let P=0;P<25;P++)u(A(P/25),A((P+1)/25))}function p(M,A,P){let R=new ye;R.setAttribute("position",new $t(A,3)),M.add(new Xn(R,new li({color:P})))}p(o,d,3557719);let _=[];for(let M=0;M<2;M++){let A=new Pn;A.moveTo(-36,-12);for(let R=-72;R<=72;R++){let E=R*.5;A.lineTo(E,6-M*2+1.32*Math.sin(E*.27+M*3)+.42*Math.cos(E*.91)+.21*Math.sin(R*4))}A.lineTo(36,-12);let P=new te(new fs(A),new Ye({color:M?9285319:10797787,fog:!1,side:Xe}));_.push(P.material.color),P.position.z=-59+M*7,o.add(P)}let g=new we,m=new we,v=[],w=[];g.position.set(1.15,1.2,-35),g.rotation.y=-.28,o.add(g),g.add(m);let S=(M,A,P=0)=>[A*Math.sin(M),A*Math.cos(M),P],I=new Ee({color:9518378});for(let M of[-.35,.35])for(let A of[4.51,4.94,1.04]){let P=new te(new xn(A,.042,6,96),I);P.position.z=M,m.add(P)}function T(M){let A=[];function P(R,E,U,k,O,z,D,G=.002){let N=new $i(k,O,z,1,G);N.translate(R,E,U);let q=new Gt(D),J=new Float32Array(N.attributes.position.count*3);for(let W=0;W<J.length;W+=3)q.toArray(J,W);N.setAttribute("color",new ze(J,3)),A.push(N)}P(0,0,0,.098,.098,.83,c),P(0,-.1,0,.055,.19,.09,c),P(0,-.206,0,.63,.132,.54,M,.062),P(0,-.282,0,.603,.038,.52,15522995),P(0,-.432,0,.53,.28,.46,2176836,.034),P(0,-.668,0,.565,.225,.5,M,.072),P(0,-.558,0,.58,.044,.51,13878167);for(let R of[-.248,0,.248])P(R,-.426,0,.029,.29,.475,12298888);for(let R of[-.124,.124])P(R,-.368,.232,.18,.057,.012,7443355);return Io(A)}let y=[11354928,3567980,12420918,5859722].map(T),x=new Ee({vertexColors:!0});for(let M=0;M<24;M++){let A=M*Math.PI/12;for(let R of[-.35,.35])v.push(...S(A,.35,R),...S(A,5.63,R),...S(A,5.63,R),...S(A+Math.PI/24,4.94,R),...S(A,5.63,R),...S(A-Math.PI/24,4.94,R),...S(A,4.51,R),...S(A+Math.PI/24,4.94,R),...S(A+Math.PI/24,4.94,R),...S(A+Math.PI/12,4.51,R));let P=new te(y[M%4],x);P.position.set(...S(A,5.63)),m.add(P),w.push(P)}p(m,v,c);let b=new te(new an(.47,.47,1.48,20),new Ee({color:9983556}));b.rotation.x=Math.PI/2,g.add(b);for(let M of[-.59,.59])for(let A of[-1,1]){let P=new te(new Ge(.21,8.4,.25),new Ee({color:c}));P.rotation.z=A*.29,P.position.set(A*1.19,-4,M),g.add(P)}return(M,A)=>{A&&_.forEach((P,R)=>{let E=new Gt(R?9285319:10797787);P.copy(n.fog.color).lerp(new Gt().setRGB(...A[2],Be),R?.48:.28).multiplyScalar(R?.56:.82).lerp(E,A[11])}),m.rotation.z=M*13e-6;for(let P of w)P.rotation.z=-m.rotation.z}}function Ep(){let n=document.createElement("div");n.id="fieldAudio",n.innerHTML=`<style>
 #fieldAudio{position:fixed;top:clamp(10px,3vh,26px);right:clamp(10px,3vw,38px);z-index:2;background:#202d2df2;color:#fff5db;border:1px solid #bcad8a;border-radius:9px;box-shadow:0 3px 9px #14212855;padding:4px 12px 6px;width:156px;font:14px serif}
 #fieldAudio button,#fieldAudio label{display:flex;align-items:center;gap:9px;width:100%;padding:0;height:32px;color:inherit}
 #fieldAudio i{margin-left:auto;width:38px;border-radius:12px;padding:3px;background:#647174}
 #fieldAudio i:before{content:'';display:block;width:16px;height:16px;border-radius:50%;background:#fff7de;box-shadow:0 1px 3px #0007}
 #fieldAudio [aria-checked=true] i{background:#e6b36e}
 #fieldAudio [aria-checked=true] i:before{transform:translateX(22px);background:#273534}
 #fieldAudio input{width:106px;padding:0;margin:0;border:none;accent-color:#f3be79;cursor:pointer;height:26px;touch-action:none}
 #fieldAudio output{flex:1;text-align:right;font:13px monospace}
 #fieldAudio small{color:#f6d09e;font:12px sans-serif}
 </style><button type="button" role="switch" aria-label="\u74B0\u5883\u97F3">\u74B0\u5883\u97F3<i></i><span></span></button>
 <label><input aria-label="\u74B0\u5883\u97F3\u306E\u97F3\u91CF" type="range" min="0" max="100" value="55"><output></output></label>
 <small hidden>\u753B\u9762\u306B\u89E6\u308C\u308B\u3068\u518D\u751F</small>`,document.body.append(n);let t=n.querySelector("button"),e=n.querySelector("input"),i=new AudioContext,s,r,o=!0,a=-1,c=55;function l(){t.querySelector("span").textContent=o?"\u5165":"\u5207",t.setAttribute("aria-checked",String(o)),n.querySelector("output").textContent=e.value+"%",n.querySelector("small").hidden=!o||i.state==="running"}function h(){s=i.createGain(),s.gain.value=0,s.connect(i.destination);let _=i.sampleRate;function g(I,T,y,x,b,M=s){let A=i.createBuffer(1,Math.round(_*I),_),P=A.getChannelData(0);for(let k=0;k<P.length;k++)P[k]=(Math.random()*2-1)*b(k/_);let R=i.createBufferSource(),E=i.createBiquadFilter(),U=i.createStereoPanner();R.buffer=A,R.loop=!0,E.type="bandpass",E.frequency.value=T,E.Q.value=y,U.pan.value=x,R.connect(E).connect(U).connect(M),R.start()}let m=(I,T)=>.5+.5*Math.sin(2*Math.PI*I/T);g(24,380,.76,-.35,I=>.068+.095*m(I,8)*m(I,12)),g(21,940,1.2,.45,I=>.018+.042*m(I,7)*m(I,3));async function v(I){try{return await w(I)}catch(T){if(!I.endsWith(".ogg"))throw T;return w(I.slice(0,-4)+".mp3")}}async function w(I){let T=await fetch(I);if(!T.ok)throw new Error("Missing field recording: "+T.status);return i.decodeAudioData(await T.arrayBuffer())}async function S(I,T,y){let x=await v(I),b=x.sampleRate,M=x.length-b;for(let R=0;R<x.numberOfChannels;R++){let E=x.getChannelData(R);for(let U=0;U<b;U++){let k=U/b*Math.PI/2;E[U]=E[M+U]*Math.cos(k)+E[U]*Math.sin(k)}}let A=i.createBufferSource(),P=i.createGain();A.buffer=x,A.loop=!0,A.loopEnd=M/b,P.gain.value=0,P.gain.setTargetAtTime(y,i.currentTime,.5),A.connect(P).connect(T),A.start()}S("trees.ogg",s,.65).catch(console.warn),v("pass.ogg").then(I=>{r=I}).catch(console.warn)}function f(){if(!s)return;let _=e.valueAsNumber/100*.85;s.gain.setTargetAtTime(o&&!document.hidden?_:0,i.currentTime,.09)}document.addEventListener("visibilitychange",f);function d(){i.state==="running"&&!s&&h(),l(),f()}function u(){o&&i.state==="suspended"&&i.resume().catch(l)}i.onstatechange=d,d(),u();for(let _ of["pointerdown","keydown","click"])document.addEventListener(_,g=>{t.contains(g.target)||u()},!0);t.onclick=()=>{o=!o,o&&!e.valueAsNumber&&(e.valueAsNumber=c),u(),l(),f()},e.oninput=()=>{o=e.valueAsNumber>0,o&&(c=e.valueAsNumber),u(),l(),f()};let p=new Map;return(..._)=>{if(!(!r||i.currentTime-a<.08)){a=i.currentTime;for(let g of _){if(!g||p.get(g)===g.trip)continue;let m=9-g.secondsToPass;if(m<0||m>=r.duration)continue;p.set(g,g.trip);let v=i.createBufferSource(),w=i.createGain();v.buffer=r,w.gain.value=0,w.gain.setTargetAtTime(g.west?.34:.52,a,.12),v.connect(w).connect(s),v.start(a,m)}}}}function Rp(n,t,e,i,s,r){function h(x,b,M,A,P){let R=new B(...x),E=new B(...b),U=E.clone().sub(R);t.position.copy(R).lerp(E,.5),t.scale.set(M,A,U.length()),t.quaternion.setFromUnitVectors(new B(0,0,1),U.normalize()),t.updateMatrix(),e.push([t.matrix.clone(),P])}let f=5005922;function d(x,b,M,A,P=0,R=M-1.49){let E=(z,D,G)=>[x+(P?-G:z),D,b+(P?z:G)],U=(z,D,G,N,q,J,W)=>n(...E(z,D,G),P?J:N,q,P?N:J,W),k=[[-.21,.072,8615267],[0,.043,6650235],[.125,.027,3688530]];for(let[z,D,G]of k){let N=M+z*1.8;i([E(z,A,-.09),E(z,A+.06,.124),E(z,A+.23,.17),E(z,A+.61,.17),E(z,N-.61,.17),E(z,N-.23,.17),E(z,N-.06,.14),E(z,N,-.082)],D,G);for(let q=N-.53;q>A+.44;q-=3.25)U(z,q,.17,D*2.42,.098,D*2.42,5327937)}for(let z=M-.8;z>A+.21;z-=1.49){U(-.04,z,.063,.61,.067,.109,6650235);for(let[D,G]of k)U(D,z,.155,2*G+.035,.044,2*G+.064,3688530)}let O=R;U(.42,O,.136,.39,.55,.268,7630689),U(.42,O,.28,.335,.48,.035,10065536),U(.42,O+.086,.305,.214,.076,.027,3688530),U(.42,O+.285,.15,.454,.052,.35,6650235),i([E(.39,O-.24,.15),E(.39,O-.55,.17),E(.24,O-.69,.17),E(.125,O-.68,.17)],.022,3688530)}d(-3.3,-11.02,4.22,-10.3,1,2.1),d(-1.93,-14.7,1.37,-18.55),d(3.02,-18.45,.61,-3.96,0,-2.51),d(14.93,-14.7,1.94,-11.2,0,-.66),d(12.7,-18.87,1.84,-9.7,1,1.11);for(let x=0;x<2;x++){let b=-.57-x*.13;i([[-3.34,b,-10.88],[-3.19,b,-10.88],[-2.7,b-.09,-11.33],[-2.53,b-.17,-12.63],[-2.52,b,-13.99],[-2.21,b,-14.56],[-1.94,b,-14.61]],.022,3688530)}for(let x of[-11.62,-13.36])n(-2.52,-.47,x,.055,.91,.066,6650235);function u(x,b,M,A,P,R=[-1,1]){let E=Math.hypot(M-x,A-b),U=(M-x)/E,k=(A-b)/E,O=Math.ceil(E/1.12),z=(D,G,N)=>[x+(M-x)*D+.49*N*k,P+G,b+(A-b)*D-.49*N*U];n((x+M)/2,P-.08,(b+A)/2,1.06,.16,E,f,Math.atan2(U,k));for(let D of R){for(let G of[-.19,.45,.94])h(z(0,G,D),z(1,G,D),.05,G<0?.14:.05,G<0?3688530:6650235);for(let G=0;G<=O;G++)n(...z(G/O,.46,D),.049,.97,.049,3688530)}for(let D=0;D<O;D++)h(z(D/O,-.17,-1),z(D/O,-.17,1),.07,.085,3688530);if(P<-5&&E>2.4){let D=Math.atan2(U,k);for(let N=1;N<O;N++){n(...z(N/O,.005,0),.95,.012,.021,3688530,D);for(let q of[-.78,.78])n(...z(N/O,.013,q),.058,.018,.053,6650235,D)}n(...z(.5,.006,.65),.156,.014,E,3688530,D);let G=Math.ceil(E/.121);for(let N=0;N<G;N++)n(...z((N+.5)/G,.016,.65),.165,.018,.045,6650235,D);for(let N of[.144,.208])h(z(0,N,-1),z(1,N,-1),.032,.032,N>.17?3688530:7821128);for(let N=0;N<=O;N+=2)n(...z(N/O,.176,-1),.077,.15,.064,6650235,D)}}function p(x,b,M,A=0){let P=(R,E,U,k,O,z)=>n(x+R*Math.cos(A)+U*Math.sin(A),b+E,M-R*Math.sin(A)+U*Math.cos(A),k,O,.052,z,A);P(0,.94,.015,.94,1.93,3688530),P(0,.93,.051,.81,1.81,6387317),P(0,1.35,.083,.49,.43,3162702),P(.28,.84,.11,.118,.045,12103312),n(x+.18*Math.sin(A),1.96+b,M+.18*Math.cos(A),1.19,.075,.46,6650235,A)}for(let[x,b,M,A,P]of[...s,[5.9,-4.1,10.5,-6.47,-9.22]]){p(x,P,b,Math.PI/2),p(M,P,A,-Math.PI/2);let R=Math.min(.74,(M-x)*.23);u(x,b,x+R,b,P),u(M-R,A,M,A,P),u(x+R,b,M-R,A,P);let E=Math.atan2(A-b,M-x-2*R);for(let[U,k,O]of[[x,b,1],[M,A,-1]])if(h([U,P-1.04,k],[U+O*R,P-.17,k],.13,.13,6650235),Math.abs(E)>.01){let z=U+O*R,D=-O*Math.sign(E);n(z,P-.087,k,.88,.15,.88,f);for(let G of[-.12,.45,.94])h([z,P+G,k+D*.49],[z-D*.49*Math.sin(E),P+G,k+D*.49*Math.cos(E)],.06,.06,6650235)}}let _=-16.47,g=-5.58;p(.3,g,_,Math.PI/2),p(12.7,g,_,-Math.PI/2),u(.3,_,12.7,_,g);for(let[x,b,M]of[[_+.32,.114,7951169],[_+.02,.073,6650235]]){n(6.5,g-.37,x,12.52,b*2,b*2,M);for(let A=0;A<6;A++)n(1.12+A*2.14,g-.37,x,.091,b*2.38,b*2.38,3688530)}for(let x=0;x<=8;x++){let b=.66+x*1.46;n(b,g-.547,_+.155,.066,.077,.75,6650235);for(let M of[-.18,.49])n(b,g-.34,_+M,.064,.43,.055,3688530);x<8&&h([b,g-(x%2?.79:.23),_-.46],[b+1.46,g-(x%2?.23:.79),_-.46],.07,.078,6650235)}n(6.5,g-.79,_-.46,12.47,.099,.1,3688530);for(let[x,b]of[[.3,1],[12.7,-1]])h([x,g-1.79,_],[x+1.54*b,g-.2,_],.14,.14,6650235);let m=-13.49;p(-.52,m,-14.7),p(5,m,-4.9,Math.PI),u(-.52,-14.7,5,-4.9,m);for(let[x,b,M]of[[-.52,-14.7,1],[5,-4.9,-1]])n(x,m-.085,b+M*.28,1.17,.16,.61,f),h([x,m-1.64,b],[x+M*.86,m-.17,b+M*1.53],.12,.12,6650235);function v(x,b,M,A,P){p(x,P,b,Math.PI/2),p(M,P,A),u(x,b,M-.49,b,P),u(M,A,M,b-.49,P),n(M,P-.08,b,1.06,.16,1.06,f);for(let R of[-.18,.45,.94])n(M,P+R,b+.49,1.02,.05,.05,6650235),n(M+.49,P+R,b,.05,.05,1.02,6650235);n(M+.49,P+.46,b+.49,.058,.97,.058,3688530),h([x,P-1.56,b],[M,P-.18,b],.118,.13,6650235),h([M,P-1.56,A],[M,P-.18,b],.118,.13,6650235)}v(-3.3,-11.62,-.62,-14.7,-17.62);let w=-12.74;p(8.25,w,-9.91,Math.PI),p(12.7,w,-16.84,-Math.PI/2),u(8.25,-9.91,8.25,-16.35,w),u(8.74,-16.84,12.7,-16.84,w),n(8.25,w-.08,-16.84,1.06,.16,1.06,f);for(let x of[-.18,.45,.94])n(7.76,w+x,-16.84,.05,.05,1,6650235),n(8.25,w+x,-17.33,1,.05,.05,6650235);n(7.76,w+.46,-17.33,.055,.97,.055,3688530),h([8.25,w-2,-9.92],[8.25,w-.18,-12.34],.13,.14,6650235),h([12.71,w-2,-16.84],[8.25,w-.18,-16.84],.13,.14,6650235),r(1.64,g,-15.98,1.57,2.06),r(6.84,g,-15.98,.69,1.16),r(10.78,g,-15.98,1.08,2.6),r(-1.06,-8.72,-13.69,.73,1.73),r(-.78,-2.42,-11.31,.5,2.1),r(3.04,-6.11,-17.47,1.55,2.34),r(1.13,-1.45,-17.42,.8,1.47),r(9.94,w,-16.35,1.75,2.9),r(-.62,-17.62,-11.13,.95,2.7),r(1.81,m,-9.56,1.68,1.94,Math.atan2(9.8,5.52)),r(8.5,-9.22,-4.895,1.23,1.88,Math.atan2(-2.37,3.12)),r(3.21,m,-7.08,.64,2.45,Math.atan2(9.8,5.52));let S=-2.42;p(-3.3,S,-11.8,Math.PI/2),p(-.51,S,-14.7),u(-3.3,-11.8,-1,-11.8,S),u(-.51,-14.7,-.51,-12.29,S),n(-.51,S-.08,-11.8,1.06,.16,1.06,f);for(let x of[.45,.94])n(-.51,S+x,-11.31,1,.05,.05,6650235),n(-.02,S+x,-11.8,.05,.05,1,6650235);n(-.02,S+.46,-11.31,.06,.97,.06,3688530),n(-.09,S+.67,-11.28,.41,.26,.042,12818260);for(let x=-1;x<=1;x++)n(-.09+.104*x,S+.67,-11.252,.049,.21,.015,3688530);h([-.51,S-.18,-11.8],[-.51,S-1.92,-14.74],.14,.14,6650235),h([-.51,S-.18,-11.8],[-3.33,S-1.92,-11.8],.14,.14,6650235),p(13.27,-4.2,-14.7),p(11.42,-4.2,-7.5,Math.PI),u(13.27,-14.68,11.42,-7.51,-4.2);for(let x of[-.19,.14])h([13.27+x,-4.56,-14.78],[11.42+x,-4.56,-7.45],.127,.127,x<0?6650235:7689280);for(let x=1;x<6;x++){let b=x/6,M=13.27-1.85*b,A=-14.68+7.17*b;n(M,-4.66,A,.87,.073,.075,3688530);for(let P of[-1,1])n(M+.38*P,-4.49,A,.052,.356,.054,6650235)}for(let x of[-1,1])h([13.27+x*.43,-5.62,-14.73],[12.87+x*.43,-4.38,-13.15],.1,.1,6650235),h([11.42+x*.43,-5.62,-7.47],[11.82+x*.43,-4.38,-9.04],.1,.1,6650235);p(1.64,-1.45,-18.45),u(.7,-17.91,3.36,-17.91,-1.45,[-1]);for(let x of[.7,3.36]){if(x<1)for(let b of[-1,-.51])n(x,b,-17.93,.046,.05,1.04,6650235);h([x,-2.51,-18.49],[x,-1.61,-17.42],.084,.084,3688530)}for(let x of[-18.17,-17.71]){n(3.63,-3.36,x,.05,5.5,.05,6650235);for(let b of[-1.51,-3.7,-5.84])n(3.63,b,(x-18.53)/2,.052,.06,x+18.53,6650235),n(3.53,b,-18.53,.26,.078,.089,3688530)}for(let x=0;x<16;x++)n(3.63,-1.66-x*.285,-17.94,.046,.038,.5,6650235);n(3.09,-6.18,-17.96,1.76,.14,1.05,3688530);for(let x of[2.25,3.91])n(x,-5.66,-17.47,.047,.94,.047,6650235),h([Math.min(x,3.47),-7.12,-18.49],[x,-6.24,-17.47],.08,.08,3688530);for(let x of[-5.65,-5.2])n(3.08,x,-17.47,1.7,.047,.047,6650235);p(2.84,-6.11,-18.45);let I=-8.72;p(-.55,I,-14.7),u(-1.46,-14.18,.19,-14.18,I,[-1]);for(let x of[-1.46,.19]){n(x,I+.46,-14.62,.052,.97,.052,3688530);for(let b of[.45,.94])n(x,I+b,-14.2,.05,.05,1.04,6650235);h([x,I-1,-14.76],[x,I-.18,-13.7],.092,.095,3688530)}for(let[x,b,M]of[[-.65,-14.7,[-4.68,-10.87,-14.47,-18.07]],[1.56,-18.45,[-7.92,-11.52,-15.12]],[-5.63,-9.3,[-4.07,-7.67,-14.87]]])for(let A of M){n(x,A,b,1.41,.89,.075,3688530);for(let P=-1;P<=1;P++)n(x+P*.444,A,b+.05,.397,.76,.041,P===1?5664113:3755865);n(x,A+.128,b+.084,1.37,.048,.037,6650235),n(x,A-.49,b+.094,1.55,.106,.325,7830900)}function T(x,b,M,A){n(x,4.026,b,M,.098,A,f);for(let P of[-1,1]){let R=M>A;n(x+(R?0:P*(M/2-.07)),3.906,b+(R?P*(A/2-.07):0),R?M:.087,.155,R?.087:A,3688530)}}function y(x,b,M,A){let P=Math.ceil(Math.hypot(M-x,A-b)/.82);for(let R=0;R<=P;R++){let E=x+(M-x)*R/P,U=b+(A-b)*R/P;n(E,4.563,U,.035,1.02,.035,f),n(E,4.109,U,.083,.076,.083,3688530)}for(let R of[4.54,5.07])h([x,R,b],[M,R,A],.042,.042,f)}T(-1.035,-1.29,1.15,.54),T(-2.605,-2.135,4.29,1.15),T(-4.175,-5.615,1.15,5.81),y(-.49,-1.02,-.49,-2.68),y(-1.58,-1.02,-1.58,-1.59),y(-1.58,-1.59,-4.72,-1.59),y(-.49,-2.68,-3.63,-2.68),y(-4.72,-1.59,-4.72,-8.52),y(-3.63,-2.68,-3.63,-8.52);for(let x of[-4.725,-3.625]){n(x,4.12,-5.615,.019,.094,5.81,3688530);for(let b=0;b<8;b++)for(let M of[-1,1])n(x+(x<-4?.052:-.052),4.08,-2.755-b*.815+M*.026,.019,.012,.018,6650235)}for(let x=1;x<=7;x++)n(-4.175,4.076,-2.71-x*.726,1.095,.004,.009,3688530);for(let x of[-6.7,-3.3]){for(let b=0;b<=5;b++)n(x,5.22,-9.3-.68*b,.042,1.01,.042,f);for(let b of[5.22,5.72])n(x,b,-11,.042,.042,3.44,f)}for(let x=1;x<5;x++)n(-6.7+x*.68,5.22,-12.7,.042,1.01,.042,f);for(let x of[5.22,5.72])n(-5,x,-12.7,3.44,.042,.042,f);for(let x=0;x<4;x++)n(-4.175,4.192+x*.161,-8.63-x*.22,1.15,.088,.22,f),n(-4.175,4.235+x*.161,-8.545-x*.22,1.06,.007,.034,11244123);for(let x of[-4.72,-3.63])h([x,3.91,-8.42],[x,4.56,-9.33],.09,.135,3688530),h([x,5.07,-8.52],[x,5.72,-9.35],.042,.042,f),n(x,5.18,-9.35,.041,1.09,.041,f);for(let x of[-2.19,-5.8,-8.38]){n(-4.175,3.79,x,1.32,.13,.15,3688530),n(-4.175,-6.2,x,.24,19.9,.24,6650235);for(let b of[-1,1])h([-4.175,3.09,x],[-4.175+b*.56,3.74,x],.074,.075,f)}n(2,1.74,-18,3.52,.15,1.06,3688530);for(let x of[.32,1.06,2.28,3.52]){let b=x===2.28?3.1:x;h([b,.78,-18.52],[b,1.67,-17.55],.085,.085,6650235),x>.4&&n(x,2.27,-17.5,.046,.95,.046,8931895)}for(let x of[2.18,2.73])n(2.29,x,-17.5,2.46,.035,.035,8931895),n(3.52,x,-18,.04,.04,1,8931895),n(-1.1,x,-14.8,2.51,.036,.036,6650235);for(let x of[-2.35,-1.1,.15])n(x,2.29,-14.8,.04,.93,.04,6650235);for(let x of[-1,1]){let b=x*.37;for(let M=0;M<=2;M++)n(.09+M*.3+b,2.27,-16.4-M*.55,.044,.95,.044,8931895);for(let M of[2.18,2.73])h([.09+b,M,-16.4],[.69+b,M,-17.5],.04,.04,8931895)}h([.09,1.75,-16.4],[.87,1.75,-17.84],.86,.13,6650235);for(let x of[2,2.42]){n(x,3.94,-18.24,.055,4.32,.055,3688530);for(let b of[2.15,3.54,4.91])n(x,b,-18.38,.049,.058,.32,6650235)}for(let x=0;x<12;x++)n(2.21,1.99+x*.3,-18.235,.45,.035,.038,6650235);for(let x of[2,2.42])n(x,6.08,-18.43,.054,.05,.4,3688530),n(x,5.69,-18.62,.054,.8,.05,3688530);for(let x of[-1,1]){for(let b of[-20.87,-20,-19.13])n(2+x*1.012,7.42,b,.043,1.42,.048,8419430);for(let b of[7.12,7.74])for(let M of[1.55,2.45])n(M,b+.12,-19.038,.67,.034,.04,14733999),n(M,b-.1,-19.038,.67,.032,.04,9996392),n(M+x*.33,b,-19.038,.032,.22,.04,11574648)}n(1.39,8.34,-20.4,.105,.4,.105,6650235),n(1.39,8.55,-20.4,.26,.092,.26,3688530);for(let x of[5.88,4.97,3,1,-1,-3,-5,-7])n(.22,x,-19.55,.2,.09,.2,6650235);for(let x of[5.19,5.72]){n(-5,x,-12.65,3.34,.043,.043,3688530);for(let b of[-6.65,-3.35])n(b,x,-11,.045,.045,3.3,3688530)}for(let x of[-6.65,-5.55,-4.45,-3.35])n(x,5.22,-12.65,.045,1,.045,3688530);for(let x of[-6.65,-3.35])for(let b of[-10.4,-11.5])n(x,5.22,b,.045,1,.045,3688530);for(let x of[-7.46,-6.48,-5.5,-4.54])n(10.56,4.43,x,.042,1.04,.042,3688530);for(let x of[4.38,4.93])n(10.56,x,-6,.046,.046,2.98,3688530);for(let x of[4.38,4.93])n(12,x,-7.46,2.92,.046,.046,3688530),n(13.46,x,-6,.046,.046,2.96,3688530);for(let x of[11.53,12.51,13.46])n(x,4.43,-7.46,.042,1.04,.042,3688530);for(let x of[-6.48,-5.5,-4.54])n(13.46,4.43,x,.042,1.04,.042,3688530);n(11.86,4.02,-6.08,1.14,.22,1.32,6650235),n(11.86,4.16,-6.08,1.21,.086,1.39,5463637);for(let x of[-6.53,-5.63])n(12.46,4.19,x,.105,.085,.21,3688530);for(let x of[-6.2,-5.96])n(11.39,4.24,x,.033,.11,.031,3688530);n(11.39,4.29,-6.08,.035,.032,.27,3688530),n(10.35,-17.025,-5.02,.14,41.95,.14,6650235),n(10.32,3.73,-5.02,.3,.31,.34,3688530),n(10.31,3.9,-5.02,.35,.06,.39,6650235),n(10.36,3.57,-5.02,.19,.12,.21,6650235),n(10.445,1.18,-6.44,.06,.07,2.19,6650235),n(10.44,.77,-5.36,.07,.87,.06,6650235),n(10.395,.32,-5.36,.23,.41,.35,7829865),n(10.27,.37,-5.36,.026,.05,.2,12695958);for(let x of[-7.36,-6.74,-6.09,-5.49])n(10.436,1.18,x,.16,.106,.067,3688530);n(11.97,1.18,-7.55,3.09,.065,.068,6650235),n(13.51,1.65,-7.55,.067,.99,.067,6650235);for(let x=-13.47;x>-38;x-=3.6)n(10.43,x,-5.02,.31,.12,.19,3688530);for(let x=2.43;x>-20;x-=3.6){if(n(10.35,x-.75,-5.02,.179,.129,.18,5660245),Math.abs(x+8.37)>.1){n(10.41,x-.12,-6.47,.144,1.14,1.45,3294793);for(let b of[-7.15,-5.79])n(10.31,x,b,.11,1.12,.066,6650235);n(10.31,x+.56,-6.47,.37,.083,1.57,6582891)}n(12.16,x-.45,-4.49,1.61,1.08,.09,3688530);for(let b=-1;b<=1;b++)n(12.16+.51*b,x-.45,-4.43,.461,.94,.04,b===1?5860717:4216669);if(n(12.16,x-.22,-4.397,1.57,.052,.038,6650235),Math.abs(x+11.97)<.1){n(11.65,x-.45,-4.36,.46,.94,.047,3557195);for(let b=0;b<7;b++)n(11.65,x-.06-b*.126,-4.31,.46,.054,.1,8619387)}n(12.16,x-1.02,-4.38,1.79,.093,.34,8750714)}for(let x=2.43;x>-20;x-=3.6)if(n(10.43,x,-5.02,.31,.09,.19,3688530),!(Math.abs(x+8.37)<.1)){n(10.48,x,-6.47,.09,1.05,1.3,3688530);for(let b=-2;b<=2;b++)n(10.4,x+b*.19,-6.47,.15,.06,1.29,6650235);n(10.39,x-.57,-6.47,.28,.1,1.5,6650235)}for(let[x,b,M,A,P]of[[23,-14,5,7,1],[29,-.8,7,10,4],[22,7,4,5,-1],[35,13,6,7,6],[40,-17,9,6,8],[45,1,8,9,2]]){n(x,P-30,b,M,60,A,9279898),n(x,P,b,M+.24,.22,A+.24,6650235),n(x,P+.63,b+.8,M*.58,1.16,A*.45,7634819);for(let R=P-1.6;R>-16;R-=3.35){n(x-M/2,R,b,.09,.89,A*.77,3688530),n(x-M/2,R-.5,b,.48,.12,A*.81,6650235);for(let E=-2;E<=2;E++)n(x-M/2-.06,R,b+E*A*.133,.11,.94,.11,10068123)}}for(let x of[-4.39,-4.1]){n(x,-5,-9.14,.114,18,.12,x<-4.2?6650235:8931895),n(x,4,-9.25,.114,.13,.31,6650235),n(x,-14,-9.25,.114,.13,.31,6650235);for(let b=3.64;b>-14;b-=1.83)n(x,b,-9.19,.156,.086,.28,3688530)}for(let x=0;x<2;x++){let b=.47-x*.31;n(-3.29,b,-10.55,.13,x?.26:.35,x?.26:.35,3688530),n(-3.18,b,-10.55,.08,x?.21:.3,x?.21:.3,6650235),i([[-3.5,b,-10.55],[-2.78,b,-10.55],[-2.52,b,-10.88],[-2.52,b,-14],[-2.21,b,-14.29],[-1.68,b,-14.29],[-1.68,b,-14.9]],x?.088:.135,x?8931895:6650235)}for(let x=0;x<6;x++){let b=-10.87-x*.62;n(-2.52,-.045,b,.73,.085,.098,3688530);for(let M of[-2.85,-2.19])n(M,.36,b,.057,.82,.07,3688530)}for(let x of[-2.85,-2.19])for(let b of[-.05,.76])n(x,b,-12.43,.064,.065,3.28,3688530);h([-3.42,-.08,-10.65],[-2.18,-.08,-10.94],.16,.16,3688530),h([-2.85,-.08,-13.95],[-1.65,-.08,-14.84],.16,.16,3688530),n(-2.05,3,-15.21,.09,.58,.2,6650235),n(-3.29,3.23,-10,.13,.52,.13,6650235);for(let x=0;x<2;x++)n(-2.05,3.11-x*.17,-15.12,.11,.09,.16,12893089),n(-3.22,3.32-x*.17,-10,.18,.09,.11,12893089);for(let x=0;x<2;x++)i([[-3.37,3.32-x*.17,-10],[-2.72,2.68-x*.26,-12.45],[-2.05,3.11-x*.17,-15.16]],.014,3688530);n(5,-4.64,-4,2.47,.14,2.44,6650235);for(let x of[4.56,5.41])n(x,-4.57,-4,.016,.009,2.43,3688530);for(let x of[-4.65,-3.39])n(5,-4.57,x,2.46,.009,.016,3688530);n(4.985,-4.563,-4.02,.815,.018,1.19,3688530),n(4.985,-4.55,-4.02,.756,.018,1.122,5859684);for(let x of[-4.39,-3.65])n(5.36,-4.529,x,.065,.045,.156,7887430);n(4.713,-4.54,-4.02,.088,.018,.221,3688530),n(4.713,-4.528,-4.02,.022,.02,.15,6650235);for(let x of[3.96,4.49,5.48,6.05])for(let b of[-5.02,-4.58,-3.46,-2.99])n(x,-4.562,b,.034,.017,.034,6443842);for(let x of[3.83,5,6.17])for(let b of[-5.1,-4])x===5&&b===-4||n(x,-4.544,b,.108,.069,.108,3688530);n(5,-4.1,-5.1,.051,.96,.051,11305022);for(let x of[-3.63,-4.05])n(5,x,-5.1,2.36,.047,.047,11305022);for(let x of[5.42,5.82])n(x,-4.18,-4.86,.056,.8,.06,6650235),n(x,-4.54,-4.86,.116,.065,.14,3688530);n(5.62,-3.91,-4.857,.54,.73,.232,5332057),n(5.62,-3.91,-4.727,.485,.656,.042,9671556),n(5.62,-3.522,-4.819,.61,.052,.34,4346969),n(5.62,-3.772,-4.696,.207,.107,.024,4278595),n(5.62,-3.772,-4.682,.157,.057,.009,12888696),n(5.793,-3.965,-4.685,.035,.116,.035,3687239);for(let x=0;x<3;x++)n(5.62,-4.064-x*.048,-4.699,.246,.015,.013,5528147);for(let x of[5.53,5.64])n(x,-4.45,-4.86,.043,.37,.048,5661022),n(x,-4.31,-4.86,.078,.078,.094,3753800);for(let x of[3.84,6.16])n(x,-4.77,-4,.112,.14,2.42,3688530);for(let x of[-5.13,-4.02,-2.87])n(5,-4.78,x,2.43,.15,.099,3688530);for(let x of[3.83,5,6.17])n(x,-4.1,-2.91,.053,.97,.053,11305022),n(x,-4.55,-2.91,.128,.092,.127,3688530);for(let x of[-1,1]){let b=5+x*1.17;for(let M of[-5.1,-4])n(b,-4.12,M,.054,.99,.054,11305022);for(let M of[-3.63,-4.05])x===1?n(b,M,-4,.052,.045,2.22,11305022):(n(b,M,-4.55,.06,.045,1.1,11305022),n(b,M,-3,.06,.045,.2,11305022));h([5+x*.84,-5.5,-3.45],[b,-4.69,-2.9],.08,.08,3688530)}for(let x of[-3.63,-4.05])n(5,x,-2.91,2.35,.044,.04,11305022);for(let x=0;x<15;x++)n(3.62,-4.82-x*.295,-3.55,.036,.033,.46,6650235);n(3.8,-9.29,-3.55,1.35,.14,1.47,3688530),n(4.09,-8.42,-3.55,.055,1.64,.77,3887958);for(let x of[-4.22,-2.88])h([4.14,-10.34,x],[3.17,-9.35,x],.09,.09,6650235),n(3.2,-8.77,x,.044,.98,.045,11305022),n(3.67,-8.29,x,.98,.044,.045,11305022);n(3.2,-8.29,-3.55,.045,.045,1.38,11305022);for(let x of[-3.77,-3.33]){n(3.62,-6.51,x,.047,5.55,.047,6650235);for(let b of[-4.64,-6.7,-8.96])n(3.88,b,x,.55,.055,.052,6650235)}}function Cp(n,t){let e=new Ge(.65,.164,1.49,52,10,108),{position:i,uv:s}=e.attributes,r=new B,o=new B,a=new B(.269,.026,.689),c=a.clone().negate(),l=n>0?.364:.425,h=n>0?-.33:-.417,f=T=>Math.exp(-T*T),d=document.createElement("canvas");d.width=512,d.height=1024;let u=d.getContext("2d"),p=u.createImageData(512,1024),_=4781+n*524,g=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296,m=Array.from({length:65536},g);function v(T,y){let x=Math.floor(T),b=Math.floor(y),M=T-x,A=y-b,P=x+b*256&65535;return(1-A)*((1-M)*m[P]+M*m[P+1&65535])+A*((1-M)*m[P+256&65535]+M*m[P+257&65535])}for(let T=0;T<i.count;T++){r.fromBufferAttribute(i,T),o.copy(r).clamp(c,a),r.sub(o).setLength(.056).add(o);let y=-n*r.x,x=r.z,b=ve.smoothstep(r.y,.026,.082),M=f((x-l)/.207)+.62*f((x-h)/.195),A=Math.max(0,.082-r.y)*.65;s.setXY(T,(y+.35+A*ve.smoothstep(y,.24,.31))/.8,.5-(x+A*ve.smoothstep(x,.67,.73))/1.6),r.y-=b*M*(.019*f((y-.015)/.167)+.004),i.setXYZ(T,r.x,r.y,r.z)}e.computeVertexNormals();for(let T=0;T<1024;T++){let y=T/640-.8,x=f((y-l)/.23)+.64*f((y-h)/.21);for(let b=0;b<512;b++){let M=b/640-.35,A=(T*512+b)*4,P=v(b/13,T/19)*.55+v(b/4,T/5)*.3+g()*.15,R=f((M-.306)/.032)*x+f((y-.704)/.026)*f((M-.16)/.15),E=f((y-.739)/.022)*(.8*f((M-.225)/.082)+.38*f((M+.11)/.066)),U=(R+E)*(.35+Math.max(0,P-.42)*4.3)+.27*x*f((M-.048)/.19),k=158+13*P;p.data[A]=k+U*125,p.data[A+1]=k+U*55,p.data[A+2]=k+U*6,p.data[A+3]=255}}u.putImageData(p,0,0),u.lineCap="round";for(let T=0;T<9;T++){let y=345+T*8+g()*9,x=987+g()*16,b=21+g()*58;for(let M of[!1,!0]){let A=u.createLinearGradient(0,x,0,x-b);A.addColorStop(0,"transparent"),A.addColorStop(.38,M?"#ffe4ae99":"#241e1bb0"),A.addColorStop(1,"transparent"),u.strokeStyle=A,u.lineWidth=M?2:3;let P=y+(M?2:0);u.beginPath(),u.moveTo(P,x),u.quadraticCurveTo(P-6,x-b*.6,P-b*.55,x-b),u.stroke()}}for(let T of[l,h])for(let y of[-1,1])for(let x=0;x<5;x++){let b=512+640*T+y*(73+x*11+g()*10),M=418+g()*20,A=M-55-g()*125,P=y*(12+g()*42);for(let R of[!1,!0]){let E=u.createLinearGradient(A,0,M,0);E.addColorStop(0,"transparent"),E.addColorStop(.5,R?"#fffaddac":"#28251c88"),E.addColorStop(1,"transparent"),u.strokeStyle=E,u.lineWidth=R?2.8:4;let U=b+(R?2:0);u.beginPath(),u.moveTo(M,U),u.quadraticCurveTo(M-55,U-P*.82,A,U-P),u.stroke()}}let w=new qn(d);w.anisotropy=4;let S=t.clone();S.map=S.bumpMap=w,S.bumpScale=.002,S.color.multiplyScalar(1.57);let I=new te(e,S);return I.castShadow=I.receiveShadow=!0,I}var $p=matchMedia("(max-width:760px),(max-height:560px),(pointer:coarse)"),yi=$p.matches,gi=new sc({antialias:!yi}),Wt=new qr,me=new rn(49,1,.03,120);document.body.append(gi.domElement);gi.shadowMap.enabled=!0;yi&&(gi.shadowMap.autoUpdate=!1);gi.setPixelRatio(Math.min(devicePixelRatio,yi?1:1.6));onresize=()=>{gi.setSize(innerWidth,innerHeight),me.aspect=innerWidth/innerHeight,me.fov=Math.min(86,Math.max(49,58/me.aspect)),me.updateProjectionMatrix()};onresize();Wt.background=new Gt(9418459);var _u=document.getElementById("waitScene"),Kp=!1,Ip=!1;function Pp(){Kp=!0}var Ry=new or().load("sky-landing.png",Pp,void 0,Pp);Ry.colorSpace=Be;var Cy=Tp(Wt,me,yi);Wt.fog=new Xr(11916786,.026);var Qi=new po(16774878,3.75);Qi.position.set(5,9,2.4);Qi.shadow.bias=-11e-5;Qi.shadow.normalBias=.004;Qi.castShadow=!0;Qi.shadow.mapSize.setScalar(yi?1024:2048);var dc=new lo(13428479,11253447,1.68);Wt.add(Qi,dc);var jp=[];function ko(n,t,e=!1){let i=new Ye(n);return jp.push({material:i,base:i.color.clone(),minimum:t,desk:e}),i}var yu=-1;function Iy(){let n=Date.now(),t=Math.floor(n/1e3);if(t===yu)return;yu=t;let e=ef(n);for(let[o,a]of[[Wt.fog.color,3],[Qi.color,6],[dc.color,7],[dc.groundColor,8]])o.setRGB(...e[a],Be);Qi.intensity=e[9],dc.intensity=e[10];let i=ve.smoothstep(e[9],.32,3.75);for(let{material:o,base:a,minimum:c,desk:l}of jp){let h=l&&xi.visible,f=ve.lerp(c+(h?.12:0),1,i);o.color.copy(a).multiplyScalar(f),h?o.color.b*=.88+.12*i:o.color.r*=.84+.16*i}Tc.material.emissiveIntensity=ve.lerp(xi.visible?.22:.05,1,i);let s=ve.lerp(xi.visible?.72:.59,1,i),r=i===1?"none":"brightness("+s.toFixed(3)+")";return yn.style.filter!==r&&(yn.style.filter=r),e}var pc=new Set,Qp=new li({color:1188148}),Nn=10902339,St=3560796,mc=document.createElement("canvas");mc.width=mc.height=512;var gc=mc.getContext("2d");gc.fillStyle="#ddd";gc.fillRect(0,0,512,512);for(let n=0;n<26e3;n++)gc.fillStyle=n<450?"#672e1866":"#23324024",gc.fillRect(Math.random()*512,Math.random()*512,Math.random()*3,Math.random()*(n<450?13:3));var Lu=new qn(mc);function pe(n,t,e,i,s,r,o=!1){let a=new te(n,new sr({color:s,map:o?Lu:null}));return a.position.set(t,e,i),a.castShadow=a.receiveShadow=!0,a.userData.id=r,Wt.add(a),yi&&pc.add(a),a.add(new Xn(new Kr(n,32),Qp)),a}function tt(n,t,e,i,s,r,o,a,c=0){return pe(c?new $i(i,s,r,2,c):new Ge(i,s,r),n,t,e,o,a,[Nn,St,8886930].includes(o))}function ot(n,t,e,i,s,r,o){return pe(new an(i,i,s,40),n,t,e,r,o)}var bc=16181195,t0=1464403,hn=12224582,Lp=tt(0,-.11,1,4,.22,5,16777215);tt(-2.1,1.9,1,.2,4,5,8886930);tt(-1.96,1.07,1.42,.1,2.14,1.16,St);var e0=5471878;tt(-1.89,1.04,1.42,.06,2.08,1.06,e0,0);tt(-1.85,1.38,1.42,.03,1,.74,St);var Py=tt(-1.83,1.38,1.42,.012,.94,.676,16777215,0);Py.material.map=xe(540,640,n=>{let t=n.createLinearGradient(0,0,0,640);for(let[e,i]of[[0,"#344950"],[.35,"#73969f"],[.53,"#8aabae"],[.56,"#516f73"],[.86,"#354e50"],[1,"#526263"]])t.addColorStop(e,i);n.fillStyle=t,n.fillRect(0,0,540,640);for(let e=0;e<18;e++){let i=e*30;n.fillStyle="#14293788",n.fillRect(i,0,5,640),n.fillStyle="#ddf1e844",n.fillRect(i+6,0,4,640),n.fillStyle="#132e4233",n.fillRect(i+22,0,8,640)}});for(let n of[.34,1.02,1.82]){tt(-1.853,n,.912,.024,.126,.085,St,0),ot(-1.832,n,.887,.018,.15,5463648,0);for(let t of[-.04,.04])ot(-1.832,n+t,.887,.019,.009,hn,0)}tt(-1.8,.025,1.42,.39,.05,1.18,St,0);tt(-1.61,.032,1.42,.024,.045,1.18,10196101,0);tt(-1.81,1.966,1.17,.1,.088,.31,St,0,.008);Ue([[-1.79,2,1.19],[-1.66,2.04,1.4],[-1.922,2.124,1.58]],.012,3687498,0);tt(-1.85,.98,1.854,.021,.188,.09,St,0,.008);ot(-1.818,1.01,1.854,.022,.07,hn,0).rotation.z=Math.PI/2;var n0=pe(new Pi(.044,24,16),-1.772,1.01,1.854,hn,0);n0.clear();n0.scale.x=.8;ot(-1.835,.92,1.854,.016,.014,hn,0).rotation.z=Math.PI/2;tt(-1.826,.92,1.854,.004,.018,.004,2107186,0);tt(-1.72,2.23,1.42,.62,.09,1.35,St);for(let n of[.54,2.23]){ot(-1.91,1.7,n,.054,3.5,n<1?8866102:8751749);for(let t of[.3,2,2.7])ot(-1.91,t,n,.07,.08,St)}var vu=Math.atan2(.16,.27),Mu=Math.hypot(.16,.27)*8;for(let n=0;n<8;n++){let t=2.84+n*.16,e=1-n*.27;tt(-1.035,t,e,1.15,.07,.26,St),tt(-1.035,t+.017,e+.133,1.15,.033,.014,7568761);for(let i of[-1.54,-.53])tt(i,t-.057,e,.088,.044,.224,3425867)}for(let n of[-1.54,-.53])tt(n,3.27,.055,.054,.157,Mu,St).rotation.x=vu,tt(n,3.19,.008,.096,.017,Mu,2834502).rotation.x=vu,tt(n,2.697,1.77,.082,.145,1.5,St);tt(-1.035,2.795,1.825,1.15,.07,1.39,St);for(let n of[1.22,2.47]){tt(-1.23,2.767,n,1.54,.065,.077,St),tt(-1.984,2.94,n,.035,.412,.158,St);for(let t of[2.81,3.09])ot(-1.958,t,n,.016,.025,9671562).rotation.z=Math.PI/2;tt(-1.785,2.949,n,.485,.054,.052,St).rotation.z=-.735}tt(-1.239,3.788,-.89,1.522,.105,.102,St);tt(-1.982,3.646,-.89,.036,.397,.169,St);tt(-1.639,3.606,-.89,.738,.058,.064,St).rotation.z=.39;for(let n of[3.49,3.8])ot(-1.952,n,-.89,.015,.036,9671562).rotation.z=Math.PI/2;for(let n of[1.13,.325,-.755]){let t=2.79+Math.max(0,1.13-n)*.16/.27;tt(-.492,t+.474,n,.037,1.08,.037,St)}for(let n of[3.3,3.79])tt(-.492,n+.64,.055,.043,.04,Mu,St).rotation.x=vu;var i0=[];function ji(n,t,e,i,s,r){let o=tt(n,t,e,i,s,r,10065290);t>2.5&&(o.material.shadowSide=Ln),i0.push(o)}var Ms=1.88,s0=[-1.38,2.5];ji(.77,2.726,.485,2.46,.208,4.27);ji(-1.23,2.646,-.265,1.54,.154,2.77);ji(-1.23,2.655,1.825,1.54,.139,1.39);ji(-.04,2.566,-1.38,3.92,.135,.168);ji(Ms,2.57,.56,.164,.132,4.05);for(let n of s0){ji(Ms,1.267,n,.163,2.534,.174),ji(Ms,2.475,n,.23,.116,.232),ji(Ms,.091,n,.214,.182,.226);for(let t of[.19,2.41])tt(Ms,t,n,.17,.014,.181,5789779);for(let t of[.13,.92,1.09]){let e=t<.2?.119:.094;for(let i of n<0?[1]:[-1,1]){tt(1.905,t,n+i*e,.105,.102,.018,St,4);for(let s of[-.034,.034])ot(1.87,t+s,n+i*(e+.012),.006,.01,10064256,4).rotation.x=Math.PI/2}if(n<0){tt(Ms-e+.004,t,-1.402,.018,.102,.108,St,4);for(let i of[-.034,.034])ot(Ms-e-.008,t+i,-1.366,.006,.01,10064256,4).rotation.z=Math.PI/2}}}for(let n of[3.35,3.84])tt(1.935,n,.435,.043,.043,4.08,St),tt(.75,n,-1.602,2.41,.043,.043,St),tt(-.008,n,2.473,3.93,.043,.043,St);for(let n=0;n<=6;n++)tt(1.935,3.34,-1.602+n*.679,.037,1.02,.037,St);for(let n=0;n<5;n++)tt(-1.94+n*.71,3.34,2.473,.037,1.02,.037,St);for(let n=0;n<3;n++)tt(-.43+n*.68,3.34,-1.602,.037,1.02,.037,St);for(let n of[-.31,-.213]){ot(n,2.556,.625,.017,3.61,8751749).rotation.x=Math.PI/2;for(let t of[-1.128,.91,2.343])ot(n,2.556,t,.022,.054,6844267).rotation.x=Math.PI/2}for(let n of[-.93,-.28,.65,1.58,2.208]){tt(-.262,2.609,n,.228,.026,.041,St);for(let t of[-.31,-.213])tt(t,2.58,n,.028,.05,.024,St),ot(t,2.556,n,.022,.025,5594715).rotation.x=Math.PI/2;for(let t of[-.35,-.174])ot(t,2.592,n,.009,.014,9407097)}for(let n of[-1.212,2.443]){tt(-.262,2.568,n,.232,.108,.153,St),tt(-.262,2.509,n,.208,.011,.135,7831156);for(let t of[-.346,-.178])for(let e of[-.048,.048])ot(t,2.501,n+e,.007,.006,3751483)}Ue([[-.31,2.55,1.24],[-.4,2.55,1.24],[-.485,2.516,1.24],[-.6,2.516,1.24],[-1.85,2.516,1.24],[-2.03,2.516,1.24]],.014,8751749);for(let n of[-.69,-1.46,-1.94])tt(n,2.557,1.24,.03,.063,.033,St),ot(n,2.516,1.24,.021,.03,St).rotation.z=Math.PI/2;ot(-.31,2.574,1.24,.061,.096,5859171);ot(-.31,2.521,1.24,.064,.013,9017486);for(let n of[-.043,.043])ot(-.31,2.512,1.24+n,.007,.007,4606016);tt(1.31,2.614,.73,.486,.019,.486,4608596);tt(1.31,2.606,.73,.457,.014,.457,9738125);for(let n of[1.116,1.504])for(let t of[.536,.924])ot(n,2.597,t,.009,.007,St);tt(1.31,2.596,.916,.08,.008,.024,4343623);tt(-.213,2.58,.01,.096,.085,.125,St);ot(.097,2.579,.01,.012,.54,8751749).rotation.z=Math.PI/2;for(let n of[-.15,.141,.354])ot(n,2.579,.01,.019,.031,5793891).rotation.z=Math.PI/2;tt(.141,2.604,.01,.019,.04,.025,St);var r0=12433315;tt(.44,2.594,.01,.148,.056,1.232,9017486);tt(.44,2.56,.01,.089,.014,1.224,r0);for(let n of[-1,1]){let t=.44+n*.072;tt(t,2.571,.01,.067,.009,1.224,r0).rotation.z=n*.434,tt(.44+n*.103,2.584,.01,.007,.014,1.224,6648171);let e=.01+n*.579;tt(.44,2.536,e,.061,.065,.047,11183508,void 0,.007),ot(.44,2.518,e-n*.025,.023,.01,4409669).rotation.x=Math.PI/2,ot(.44,2.518,e-n*.041,.019,.024,8881018).rotation.x=Math.PI/2;for(let i of[.38,.5])ot(i,2.559,e,.005,.01,5790551)}var Du=ot(.44,2.518,.01,.016,1.054,15657173);Du.rotation.x=Math.PI/2;Du.clear();Du.material.emissive.setHex(5328194);for(let n of[-.493,.513])ot(.44,2.518,n,.0162,.038,11841181).rotation.x=Math.PI/2;var vi="pendant";tt(-1.976,2.015,-.24,.048,.36,.154,St);for(let n of[1.876,2.16])for(let t of[-.283,-.197])ot(-1.946,n,t,.013,.02,7960946).rotation.z=Math.PI/2;tt(-1.47,2.12,-.24,1,.04,.04,Nn);tt(-1.73,1.99,-.24,.51,.029,.032,St).rotation.z=.46;Ue([[-2.02,2.15,-.24],[-1.86,2.165,-.24],[-1.34,2.15,-.24],[-1.025,2.15,-.24],[-1,2.123,-.24],[-1,1.91,-.24]],.008,2697258,vi);for(let n of[-1.82,-1.38,-1.06])tt(n,2.13,-.24,.017,.061,.046,St);ot(-1,2.106,-.24,.024,.064,St,vi);ot(-1,1.904,-.24,.021,.048,hn,vi);ot(-1,1.867,-.24,.043,.057,3949376,vi);Bi(-1,1.879,-.24,.043,.003,hn,vi);function Nu(n,t){let e=pe(new Ii(n.map(([i,s])=>new xt(i,s)),56),-1,0,-.24,t,vi);return e.clear(),e}var o0=[[.204,1.695],[.196,1.706],[.155,1.733],[.101,1.797],[.084,1.829],[.068,1.847],[.043,1.85]],a0=Nu(o0,13596982),l0=Nu(o0.slice().reverse().map(([n,t])=>[n-.003,t-.003]),15129793);Bi(-1,1.695,-.24,.203,.005,3751483,vi);ot(-1,1.813,-.24,.034,.065,15458501,vi);ot(-1,1.782,-.24,.029,.014,hn,vi);var Uu=Nu([[0,1.668],[.023,1.673],[.04,1.688],[.046,1.709],[.042,1.727],[.024,1.761],[.021,1.782]],15590091);Uu.castShadow=!1;var xi=new uo(16761218,1.15,1.94,1.04,.76,2);xi.position.set(-1,1.706,-.24);xi.target.position.set(-.83,.55,-.24);Wt.add(xi,xi.target);function Fu(n){yu=-1,xi.visible=n,a0.material.emissive.setHex(n?5580812:0),l0.material.emissive.setHex(n?16759393:0),Uu.material.emissive.setHex(n?16773566:0)}Fu(!0);var $n=1.92,mi=-1.42,wc=[];for(let[n,t,e]of[[.13,.044,.043],[.92,.038,.036],[1.09,.062,.046]]){let i=new Pn,s=t/2;i.moveTo(-2,-mi+s),i.lineTo($n-.065,-mi+s),i.quadraticCurveTo($n+s,-mi+s,$n+s,-mi-.065),i.lineTo($n+s,-8.5),i.lineTo($n-s,-8.5),i.lineTo($n-s,-mi-.065),i.quadraticCurveTo($n-s,-mi-s,$n-.065,-mi-s),i.lineTo(-2,-mi-s),i.closePath();let r=pe(new us(i,{depth:e,bevelEnabled:!1,curveSegments:8}),0,n-e/2,0,Nn,4);r.rotation.x=-Math.PI/2}function c0(n,t,e){if(!(n===$n&&s0.some(i=>Math.abs(t-i)<.12))){if(!e){tt(n,.525,t,.021,.751,.021,Nn,4);return}tt(n,.54,t,.052,1.056,.052,Nn,4),tt(n,1.056,t,.06,.021,.06,Nn,4),tt(n,.012,t,.133,.024,.133,St,4),tt(n,.046,t,.069,.046,.069,6899772,4),wc.push([n,t])}}for(let n=0;n<=20;n++)c0($n-n*.192,mi,n%4===0);for(let n=1;n<=50;n++)c0($n,mi+n*.1976,n%4===0);var Ly=new an(.009,.009,.009,6),Ou=new Ri(Ly,new Ee({color:9008994}),wc.length*4),Dy=0;for(let[n,t]of wc)for(let e of[-.047,.047])for(let i of[-.047,.047])Ou.setMatrixAt(Dy++,new ie().makeTranslation(n+e,.028,t+i));Ou.userData.id=4;Wt.add(Ou);var Su=4,h0=.022,u0=(1.487-h0)/Su;function Ny(n){let t=u0+h0,e=new Ge(.168,.665,t,8,56,36),i=e.attributes.position,s=new B,r=new B,o=new B(.038,.2865,t/2-.046),a=o.clone().negate();for(let c=0;c<i.count;c++){s.fromBufferAttribute(i,c),r.copy(s).clamp(a,o),s.sub(r).setLength(.046).add(r);let l=s.y-.015,h=s.z,f=Math.hypot(l,h),d=Math.exp(-((Math.abs(l)-Math.abs(h))**2)/9e-5);s.x*n<0&&(s.x+=n*(.019*Math.exp(-f*f/.002)+.003*d*Math.exp(-f*f/.005)-.004*Math.cos(h*Math.PI/t))),i.setXYZ(c,s.x,s.y,s.z)}return e.computeVertexNormals(),e}function f0(n){return xe(1024,320,t=>{let e=718+n*95,i=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=t.createLinearGradient(0,0,0,320);for(let[r,o]of[[0,"#412a22"],[.21,"#79503a"],[.66,"#704531"],[.95,"#593525"],[1,"#a3744c"]])s.addColorStop(r,o);t.fillStyle=s,t.fillRect(0,0,1024,320);for(let r=0;r<530;r++){let o=i()*320;t.beginPath(),t.strokeStyle=r%3?"#311d161e":"#f0be8426",t.lineWidth=i()*2;for(let a=0;a<=1024;a+=8)t.lineTo(a,o+Math.sin(a/123+o*.05)*4+Math.sin(a/68-o*.1)*2+i());t.stroke()}for(let r=0;r<460;r++){let o=i()<.55,a=o?i()<.5?i()**3*46:1024-i()**3*46:i()*1024,c=o?i()*320:318-i()**3*20;t.fillStyle=r%4?"#d7a36b73":"#2f1b16a1",t.fillRect(a,c,o?i()*6:i()*21,1+i()*4)}for(let r=0;r<43;r++){let o=i()*1024,a=306-i()**2*156;t.strokeStyle=r%3?"#d8b08869":"#28181293",t.lineWidth=.8+i()*2,t.beginPath(),t.moveTo(o,a),t.lineTo(o+5+i()*48,a-12+i()*18),t.stroke()}})}for(let n of[-1,1]){let t=n*.81-.26;tt(t,.086,-.39,.51,.172,1.39,3156259,1);let e=tt(t,.248,-.39,.59,.21,1.466,16777215,1,.008);e.material.map=f0(n),tt(t,.334,-.39,.61,.019,1.48,9531208,1,.004);for(let a of[-1,1]){let c=ot(t+a*.248,.246,.344,.008,.004,9467218,1);c.rotation.x=Math.PI/2,tt(t+a*.248,.246,.3465,.011,.0018,.001,3615010,1).rotation.z=.4*a}let i=new Li({color:n===1?3169872:2380612,specular:4539958,shininess:30}),s=Ny(n),r=Cp(n,i);r.position.set(t,.432,-.39),r.userData.id=1,Wt.add(r);for(let a of[-1,1]){let c=-.39+a*.747;Ue([[t-.32,.43,c-a*.05],[t-.3,.468,c],[t,.468,c],[t+.3,.468,c],[t+.32,.43,c-a*.05]],.004,7836011,1)}Ue([[t-n*.32,.454,-1.085],[t-n*.325,.454,-.39],[t-n*.32,.454,.305]],.0045,6850401,1);for(let a=0;a<Su;a++){let c=-.39+(a-(Su-1)/2)*u0,l=new te(s,i);l.position.set(t+n*.26,.77,c),l.rotation.z=-n*.1,l.castShadow=l.receiveShadow=!0,l.userData.id=1,Wt.add(l);let h=new te(new Pi(.012,16,10),i);h.position.set(-n*.069,.015,0),h.scale.x=.52,h.userData.id=1,l.add(h)}let o=t+n*.26;Ue([[o-n*.106,.508,.355],[o-n*.058,1.052,.355],[o,1.092,.355],[o+n*.088,1.068,.355],[o+n*.108,1.01,.355]],.005,8229484,1);for(let a=0;a<3;a++)tt(t,.23+a*.029,.345,.32,.008,.005,3220516,1)}var Uy=[[0,.002],[.269,.002],[.278,.006],[.279,.018],[.275,.025],[.261,.031],[.15,.043],[.104,.052],[.086,.064],[.077,.082],[.077,.099],[.069,.106],[.054,.11],[.05,.122],[.05,.637],[.056,.651],[.083,.668],[.123,.68],[.123,.697],[0,.697]],d0=pe(new Ii(Uy.map(n=>new xt(...n)),64),-.26,0,-.39,3617070,1);d0.clear();d0.material=new Li({color:3748655,specular:2367517,shininess:22});Bi(-.26,.021,-.39,.278,.0016,6904139,1);Bi(-.26,.098,-.39,.076,.002,7430227,1);tt(-.26,.691,-.39,.31,.017,.39,3156777,1,.004);function xe(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"));let s=new qn(i);return s.colorSpace=Be,s.anisotropy=yi?2:8,s}function Fy(n){return n.material.map=xe(512,1024,t=>{t.fillStyle="#9f6040",t.fillRect(0,0,512,1024);for(let e=0;e<840;e++){let i=Math.random()*512;t.strokeStyle=e%3?"#572e2017":"#f4c38928",t.beginPath();for(let s=0;s<1050;s+=16)t.lineTo(i+Math.sin(s/125+i*.04)*3+Math.random(),s);t.stroke()}}),n}var p0=tt(-.26,.737,-.39,.86,.075,1.41,16777215,1,.02);{let{position:n,uv:t}=p0.geometry.attributes;for(let e=0;e<n.count;e++){let i=n.getX(e),s=n.getZ(e),r=.0375-n.getY(e);t.setXY(e,.5+i+Math.sign(i)*r*.8*ve.smoothstep(Math.abs(i),.41,.43),.5-(s+Math.sign(s)*r*.8*ve.smoothstep(Math.abs(s),.685,.705))/1.5625)}}p0.material.map=xe(1024,1600,n=>{let t=24673,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;n.fillStyle="#90553c",n.fillRect(0,0,1024,1600);for(let r=0;r<1900;r++){let o=e()*1024;n.lineWidth=r%6?.5+e()*2:5+e()*15,n.strokeStyle=r%6?r%3?"#431f151a":"#ffc78124":r%12?"#4721150a":"#ffc58808",n.beginPath();for(let a=0;a<=1620;a+=12){let c=6*Math.sin(a/215+o*.035)+3*Math.sin(o*.06-a/129);n.lineTo(o+c+1.4*e(),a)}n.stroke()}let i=n.createLinearGradient(0,1516,0,1600);i.addColorStop(0,"#81452e00"),i.addColorStop(.24,"#81452ee0"),i.addColorStop(1,"#582d22"),n.fillStyle=i,n.fillRect(0,1516,1024,84);for(let r=0;r<24;r++){let o=1533+r*3;n.strokeStyle=r%2?"#ffcf9916":"#36191822",n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(360,o+11,590,o-10,1024,o+3),n.stroke()}function s(r,o,a,c,l){n.save(),n.translate(r,o),n.scale(a,c);let h=n.createRadialGradient(0,0,0,0,0,1);h.addColorStop(0,l),h.addColorStop(1,"#deb17800"),n.fillStyle=h,n.fillRect(-1,-1,2,2),n.restore()}s(305,1020,274,354,"#e5bc853a"),s(765,895,230,294,"#edbd8426");for(let r of[68,956])s(r,1020,32,583,"#ffc98164");s(475,1526,522,21,"#f9ca8677");for(let r=0;r<600;r++){let o=r%3===0,a=o?78+e()*870:(r%2?68:956)+(e()-.5)*22,c=o?1525+(e()-.5)*16:400+e()*1110;n.fillStyle=r%4?"#fbd6a257":"#54291960",n.fillRect(a,c,o?e()*11:e()*3,o?e()*3:e()*10)}for(let r=0;r<23;r++){let o=e()*5;n.lineWidth=.8+e()*2.4,n.strokeStyle=r%3?"#52271628":"#ffe6b837",n.beginPath(),n.arc(520,995,40+e()*3,o,o+.15+e()*.78),n.stroke()}for(let r=0;r<125;r++){let o=100+e()*800,a=620+e()*872;n.lineWidth=.5+e(),n.strokeStyle=r%2?"#ffe6c258":"#46291e59",n.beginPath(),n.moveTo(o,a),n.lineTo(o+45*(e()-.5),a+e()*32),n.stroke()}});function m0(n,t){let e=pe(new Ii(n.map(([i,s])=>new xt(i,s)),64),-.39,.775,-.23,t,1);return e.clear(),e.material.side=Xe,e}var Oy=Wt.children.length;m0([[0,0],[.047,0],[.093,.013],[.095,.017],[.091,.019],[.054,.007],[0,.007]],bc);var Tc=m0([[0,.007],[.031,.007],[.033,.013],[.039,.019],[.046,.044],[.051,.089],[.049,.092],[.046,.09],[.043,.05],[.03,.023],[0,.023]],bc);Tc.receiveShadow=!1;Tc.material=new Li({color:bc,side:Xe,specular:3617066,shininess:58,emissive:5718835});function Bi(n,t,e,i,s,r,o){let a=pe(new xn(i,s,6,64),n,t,e,r,o);return a.clear(),a.rotation.x=Math.PI/2,a}Bi(-.39,.858,-.23,.0505,.0017,t0,1);Bi(-.39,.793,-.23,.09,.0012,t0,1);var By=ot(-.39,.849,-.23,.0455,.002,3546389,1);function zy(){let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d"),e=t.createRadialGradient(128,128,50,128,128,128);e.addColorStop(0,"#321810"),e.addColorStop(.9,"#592917"),e.addColorStop(1,"#b37342"),t.fillStyle=e,t.fillRect(0,0,256,256),t.translate(128,128),t.rotate(-.48),t.fillStyle="#a1b5ca88",t.fillRect(-110,-95,116,23),t.fillRect(14,-95,96,23),t.strokeStyle="#ffe7bd",t.lineWidth=4,t.beginPath(),t.arc(0,0,116,3.55,4.36),t.stroke();for(let s=0;s<19;s++){let r=s*.048+.3,o=114+4*Math.sin(s*17);t.beginPath(),t.arc(o*Math.cos(r),o*Math.sin(r),1.8+Math.cos(s*7),0,2*Math.PI),t.fillStyle="#c68550",t.fill()}let i=new qn(n);return i.colorSpace=Be,new Li({map:i,shininess:45})}By.material=zy();Bi(-.39,.85,-.23,.044,.0012,9458230,1);var ky=Wt.children.slice(Oy);function Gy(n,t,e){let i=Wt.children.length,s=xe(512,192,h=>{h.fillStyle="#b76e4b",h.fillRect(0,0,512,192);let f=81,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let u=0;u<4800;u++){let p=d()*512,_=d()*192;h.fillStyle=_>143+11*Math.sin(p*.053)?"#eee2ba25":u%2?"#64382116":"#fddfa217",h.fillRect(p,_,d()*6,1+d()*4)}}),r=(h,f,d,u)=>{let p=pe(new an(h,f,u,48),n,d,t,16777215);p.material.map=s};ot(n,.017,t,.184,.032,9917755),r(.195,.18,.045,.042),r(.191,.132,.202,.287);let o=pe(new Ii([[.181,.32],[.202,.315],[.207,.38],[.204,.383],[.18,.383],[.176,.378],[.174,.32]].map(([h,f])=>new xt(h,f)),48),n,0,t,16777215);o.material.map=s,ot(n,.347,t,.176,.006,4666153);for(let h=0;h<19;h++){let f=.058+.103*Math.abs(Math.sin(h*22));ot(n+f*Math.cos(h*2.4),.351,t+f*Math.sin(h*2.4),.005+h%4*.002,.006,h%3?6967351:11506538)}let a=(h,f,d)=>[n+h,f,t+d],c=xe(128,256,h=>{let f=h.createLinearGradient(0,0,128,0);for(let[d,u]of[[0,"#abb9a1"],[.47,"#eeeece"],[.54,"#fffde5"],[1,"#c5cfb7"]])f.addColorStop(d,u);h.fillStyle=f,h.fillRect(0,0,128,256),h.strokeStyle="#fffac288",h.lineWidth=1.5;for(let d=0;d<11;d++)for(let u of[-1,1]){let p=244-20*d+u*3;h.beginPath(),h.moveTo(64,p),h.quadraticCurveTo(64+u*46,p-12,64+u*61,p-39),h.stroke()}h.fillStyle="#fff3a9",h.beginPath(),h.moveTo(60,256),h.lineTo(64,3),h.lineTo(68,256),h.fill()});for(let[h,f,d,u]of[[-.065,-.12,1.58,12],[.129,.059,1.25,8],[-.087,.091,.91,5]]){let p=g=>a(h*(.3+.7*g*g)+.022*Math.sin(g*5),.346+(d-.346)*g,f*g);Ue([p(0),p(.32),p(.7),p(1)],.012,6837815);let _=pe(new Pi(.014,10,10),...p(1),11231808);_.scale.set(1,4,.78),_.position.y+=.042,_.rotation.z=-.24;for(let g=0;g<u;g++){let m=.28+.69*g/(u-1),v=g*2.4+d*6,w=(.262+.046*Math.sin(g*7+d)+.035*m)*(g===u-1?.79:1),S=new B(...p(m)),I=new B(Math.cos(v),0,Math.sin(v)),T=new B(-I.z,0,I.x),y=R=>S.clone().addScaledVector(I,.049+w*R).add(new B(0,.041+w*(R*(.47+.58*m)-(1.06-.43*m)*R*R),0));Ue([S.toArray(),S.clone().lerp(y(0),.5).toArray(),y(0).toArray()],.005,8622153);let x=[],b=[],M=[];for(let R=0;R<=16;R++){let E=R/16,U=.315*w*Math.sin(Math.PI*E)**.62*(1-.2*E),k=.58*Math.cos(v)*Math.sin(g*4+d)+.32*(E-.5);for(let O of[-1,-.5,0,.5,1]){let z=y(E).addScaledVector(T,U*O*Math.cos(k)+.012*Math.sin(v+1)*Math.sin(Math.PI*E));z.y+=U*(O*Math.sin(k)-.32*O*O),x.push(...z.toArray()),M.push(.5+.5*O,E)}if(R)for(let O=5*R-5;O<5*R-1;O++)b.push(O,O+1,O+5,O+1,O+6,O+5)}let A=new ye;A.setAttribute("uv",new $t(M,2)),A.setAttribute("position",new $t(x,3)),A.setIndex(b),A.computeVertexNormals();let P=pe(A,0,0,0,g===u-1?9546069:[5404995,6325572,3763528,4683852][g%4]);P.material.side=Xe,P.material.map=c}}let l=new we;l.add(...Wt.children.slice(i)),l.scale.setScalar(e),l.position.set(n*(1-e),0,t*(1-e)),Wt.add(l)}Gy(1.51,-.99,.61);function Vy(n,t){let e=Wt.children.length,i=5471607,s=4216151,r=pe(new an(.101,.113,.169,40),n,.096,t,16777215);r.material.map=xe(512,160,f=>{f.fillStyle="#537d77",f.fillRect(0,0,512,160);let d=528,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296;for(let p=0;p<1600;p++){let _=u()*512;f.fillStyle=p%3?"#dbd5ae28":"#26393333",f.fillRect(_,u()*160,1+u()*3,u()*6),p<320&&(f.fillStyle=p%2?"#784832aa":"#58382999",f.fillRect(_,156-u()**3*(10+9*Math.sin(_*.081)),2+u()*6,4))}});for(let[f,d]of[[.011,.116],[.036,.113],[.151,.106],[.182,.106]])ot(n,f,t,d,.008,f<.02||f>.17?s:7967626);ot(n,.187,t,.095,.005,i),ot(n,.191,t-.023,.058,.006,10854794),ot(n,.195,t-.023,.052,.004,2109234);let o=(f,d,u)=>[n+f,d,t+u],a=.304;for(let f of[-1,1]){let d=(u,p)=>o(f*u,p,0);tt(...d(.105,.151),.014,.058,.044,s,void 0,.005),Ue([d(.118,.155),d(.118,.23),d(.109,.277),d(.087,.3),d(.068,a)],.01,s),c(d(.103,.155),d(.13,.155),.016,.016,7960423),c(d(.13,.155),d(.133,.155),.008,.008,4472628),c(d(.061,a),d(.072,a),.018,.018,9007441)}c(o(-.072,a,0),o(.072,a,0),.009,.009,s),c(o(-.062,a,0),o(.062,a,0),.016,.016,9988937),Ue([o(0,.162,-.094),o(0,.176,-.158),o(0,.108,-.187),o(0,.046,-.106)],.011,i);function c(f,d,u,p,_){let g=new B(...f),m=new B(...d),v=g.clone().lerp(m,.5);pe(new an(p,u,g.distanceTo(m),24),...v.toArray(),_).quaternion.setFromUnitVectors(new B(0,1,0),m.sub(g).normalize())}let l=f=>o(0,.052+.158*f,.08+.318*f);c(l(0),l(1),.03,.012,i),c(l(.96),l(1.1),.015,.04,s),c(l(1.1),l(1.12),.04,.04,9535583),c(o(0,.166,.092),l(.58),.004,.004,s);for(let f=0;f<13;f++){let d=f*Math.PI/6,u=f?.027:0,p=l(1.12),_=[p[0]+u*Math.cos(d),p[1]+u*.896*Math.sin(d),p[2]-u*.445*Math.sin(d)];c(_,[_[0],_[1]+6e-4,_[2]+.0012],.0024,.0024,3554357)}let h=new we;h.position.set(n,0,t),Wt.add(h);for(let f of Wt.children.slice(e,-1))f.position.sub(h.position),h.add(f);h.rotation.y=.87}Vy(1.2,-.69);function Ue(n,t,e,i){let s=pe(new ci(new gn(n.map(r=>new B(...r))),22,t,10),0,0,0,e,i);return s.clear(),s}var Hy=Wt.children.length,Wy=Ue([[-.344,.85,-.23],[-.317,.852,-.23],[-.314,.828,-.23],[-.35,.805,-.23]],.006,bc,1);Wy.material=Tc.material;var Xy=Ue([[-.44,.791,-.19],[-.394,.796,-.158],[-.325,.804,-.11]],.003,12827042,1),br=pe(new Pi(.01),-.337,.803,-.118,12827042,1);br.clear();br.scale.set(2,.22,.61);br.rotation.order="YXZ";br.rotation.y=-.61;br.rotation.z=.09;var Ac=pe(new Ii([[0,0],[.007,7e-4],[.012,.003],[.015,.006],[.0145,.0065],[.011,.004],[.006,.0018],[0,.0013]].map(n=>new xt(...n)),36),-.44,.787,-.19,16777215,1);Ac.scale.set(1.28,1,.83);Ac.rotation.y=-.61;Ac.clear();var qy=new Li({color:11381150,specular:9932670,shininess:43});Ac.material=Xy.material=br.material=qy;var Dp=new bn().setFromAxisAngle(new B(0,1,0),1.12);for(let n of ky.concat(Wt.children.slice(Hy)))n.position.sub(new B(-.39,.775,-.23)).applyQuaternion(Dp).add(new B(-.07,.775,-.805)),n.quaternion.premultiply(Dp);var Un=-1.04,Fn=.766;Fy(ot(Un,.613,Fn,.36,.052,16777215,2));Bi(Un,.605,Fn,.36,.0028,11704161,2);ot(Un,.578,Fn,.242,.021,4666666,2);ot(Un,.31,Fn,.04,.549,3420465,2);for(let n of[.083,.539])ot(Un,n,Fn,.049,.022,8942421,2);pe(new an(.091,.235,.052,48),Un,.045,Fn,3749430,2);ot(Un,.012,Fn,.239,.022,2499881,2);var Yy=Wt.children.length;for(let n of[-.46,-.04])for(let t of[-.94,-.64])ot(n,.787,t,.024,.024,2433574,2);{let e=function(a,c,l,h,f){let d=a.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,f),d.addColorStop(1,f.slice(0,7)+"00"),a.fillStyle=d,a.fillRect(c-h,l-h,h*2,h*2)},i=function(a,c,l,h,f){a.fillStyle=f;for(let d=0;d<7;d++)a.fillRect(c+t()*h,l+t()*h*.22,t()*h*.46+.5,.5+t()*1.7)},n=367,t=()=>(n=n*16807%2147483647)/2147483647,s=tt(-.25,.833,-.79,.54,.07,.41,16777215,2,.009);s.material.map=xe(1536,256,a=>{a.fillStyle="#744431",a.fillRect(0,0,1536,256);for(let c=0;c<800;c++){let l=t()*1536,h=t()*256;a.strokeStyle=c%3?"#30191120":"#ecba842b",a.beginPath();for(let f=0;f<=480;f+=8)a.lineTo(l+f,h+Math.sin((l+f)/80+h*.04)*3+t());a.stroke()}for(let c=0;c<55;c++)e(a,t()*1536,t()*256,20+110*t(),c%3?"#42211430":"#cc875330");for(let c=0;c<280;c++){let l=t()*1536,h=c%4?t()**4*25:252-t()**4*20;i(a,l,h,2+t()**3*36,c%4?"#dfaa7080":"#452014b0")}for(let c=0;c<65;c++)i(a,t()*1536,t()*256,3+t()*15,"#edb97852")});let r=tt(-.25,.873,-.79,.525,.012,.398,16777215,2),o=r.material.clone();r.material=Array.from({length:6},(a,c)=>c===2?o:r.material.clone());for(let a of r.material)a!==o&&a.color.setHex(3685177);o.map=xe(1575,1194,a=>{a.fillStyle="#464b49",a.fillRect(0,0,1575,1194);for(let c=0;c<440;c++)e(a,t()*1575,t()*1194,10+100*t(),c%2?"#110e0a08":"#d5c7a008");for(let c=0;c<42e3;c++)a.fillStyle=c%3?"#15161122":"#f6ebbe32",a.fillRect(t()*1575,t()*1194,t()*3,1);for(let[c,l]of[[1373,1017],[1369,855],[1358,207],[128,1113]])e(a,c,l,125,"#d8bf8866"),e(a,c,l,84,"#191712b0");for(let c=0;c<150;c++){let l=t()*6.28;a.strokeStyle=c%3?"#eee0b425":"#191b1936",a.beginPath(),a.arc(1373,1017,65+t()**2*52,l,l+.05+t()*.85),a.stroke()}a.fillStyle="#e5d9b99a",a.font="bold 18px monospace",a.fillText("33",1244,995),a.fillText("45",1466,995);for(let c=-4;c<=4;c++)a.save(),a.translate(1373,1017),a.rotate(c*.21),a.fillRect(-2,-94,3,c%4?7:15),a.restore();for(let c=0;c<340;c++){let l=t()*1575,h=c%4?1191-t()**3*16:t()**4*14;i(a,l,h,1+t()**4*26,c%4?"#d8cfaf98":"#77493098")}for(let c=0;c<120;c++){let l=t()*1575,h=t()*1194;a.strokeStyle="#e0d8bb44",a.beginPath(),a.moveTo(l,h),a.lineTo(l+t()*50,h+t()*18-9),a.stroke()}for(let[c,l]of[[47,42],[1526,42],[1526,1143],[46,1143]])e(a,c,l,32,"#141410ba"),a.fillStyle="#292d2c",a.beginPath(),a.arc(c,l,14,0,7),a.fill(),a.fillStyle="#968e78",a.beginPath(),a.arc(c-1,l-2,11,0,7),a.fill(),a.save(),a.translate(c,l),a.rotate(t()*3),a.fillStyle="#322f29",a.fillRect(-10,-2,20,4),a.restore()})}ot(-.304,.891,-.79,.174,.024,12102544,2);for(let n of[.884,.896])Bi(-.304,n,-.79,.174,.0012,6512211,2);ot(-.304,.906,-.79,.172,.007,1645858,2);var bu=ot(-.304,.911,-.79,.169,.003,16777215,2),yr=ot(-.304,.913,-.79,.052,9e-4,16777215,2);yr.clear();function Zy(n,t){bu.material.map?.dispose(),yr.material.map?.dispose(),bu.material.map=xe(1024,1024,e=>{e.translate(512,512);let i=e.createConicGradient(.5,0,0);["#101521","#46515c","#101521","#151826","#101521","#46515c","#101521","#151826","#101521"].forEach((s,r)=>i.addColorStop(r/8,s)),e.fillStyle=i,e.fillRect(-512,-512,1024,1024),e.fillStyle=n.vinyl+"85",e.fillRect(-512,-512,1024,1024);for(let s=165;s<503;s+=4)e.beginPath(),e.arc(0,0,s,0,7),e.strokeStyle=s%84<9?"#080c1b":"#ffffff38",e.stroke()}),yr.material.map=xe(512,512,e=>{e.translate(256,256),e.fillStyle=n.label,e.fillRect(-256,-256,512,512),e.strokeStyle="#ffd69b",e.lineWidth=3;for(let i of[229,238,52])e.beginPath(),e.arc(0,0,i,0,7),e.stroke();e.textAlign="center",e.fillStyle="#ffe4b3",e.font="bold 54px serif",e.fillText("VOL. "+String(t+1).padStart(2,"0"),0,-98),e.font="29px serif",e.fillText("33 \u2153   STEREO",0,128),e.fillRect(-200,-4,120,8),e.fillRect(80,-4,120,8)})}var Jy=ot(-.304,.92,-.79,.005,.016,13682086,2),Ki=Symbol("Jazz24");for(let n of[bu,yr,Jy])n.userData.id=Ki;ot(-.06,.905,-.92,.033,.055,2107700,2);ot(-.06,.938,-.92,.023,.014,hn,2);var Go=12237747;ot(-.06,.949,-.92,.017,.014,Go,2);ot(-.06,.958,-.92,.009,.005,3422522,2);Ue([[-.04,.947,-.98],[-.06,.947,-.92],[-.102,.943,-.828],[-.122,.941,-.767],[-.166,.94,-.728]],.0046,Go,2);function g0(n,t,e,i,s,r,o){let a=ot(n,t,e,i,s,r,2);a.rotation.order="YXZ",a.rotation.y=o,a.rotation.x=Math.PI/2}for(let[n,t,e,i]of[[.04,.021,.029,Go],[.055,.02,.004,3355441],[.021,.017,.008,3750199]])g0(-.06+n*.316,.947,-.92-n*.949,t,e,i,-.322);g0(-.16,.94,-.733,.008,.015,3750712,-.88);var $y=tt(-.18,.938,-.716,.024,.006,.041,2700088,2,.002);$y.rotation.y=-.88;for(let n of[-.005,.005])ot(-.18+n,.942,-.716+n*1.2,.002,.002,Go,2);Ue([[-.177,.94,-.711],[-.168,.943,-.698],[-.162,.952,-.692]],.0018,Go,2);tt(-.185,.928,-.712,.016,.014,.021,12093507,2,.002).rotation.y=-.88;Ue([[-.184,.921,-.713],[-.19,.9126,-.708]],.0012,3487796,2);ot(-.057,.906,-.803,.007,.055,2303780,2);tt(-.057,.933,-.803,.024,.005,.013,2369064,2);for(let n of[-1,1])tt(-.057+n*.01,.94,-.803,.004,.015,.013,2369064,2);ot(-.055,.881,-.65,.024,.003,2828580,2);var Ky=ot(-.055,.891,-.65,.022,.021,16777215,2);Ky.material.map=xe(512,128,n=>{n.fillStyle="#ae8952",n.fillRect(0,0,512,128);for(let t=0;t<512;t+=8)n.fillStyle="#5a402a99",n.fillRect(t,6,3,116),n.fillStyle="#efce8980",n.fillRect(t+3,6,1,116)});var jy=ot(-.055,.9015,-.65,.021,6e-4,16777215,2);jy.material.map=xe(256,256,n=>{let t=n.createRadialGradient(100,85,4,128,128,128);["#c4a36c","#ad8856","#927044","#d5b579"].forEach((e,i)=>t.addColorStop([0,.66,.94,1][i],e)),n.fillStyle=t,n.fillRect(0,0,256,256);for(let e=15;e<128;e+=3)n.strokeStyle="#fff3bd20",n.beginPath(),n.arc(128,128,e,e*.4,e*.4+3),n.stroke()});tt(-.055,.902,-.65,.003,.002,.019,2696229,2);tt(-.056,.884,-.704,.026,.007,.01,16743987,2);for(let n of Wt.children.slice(Yy))n.position.add(new B(Un+.25,-.136,Fn+.79));var gr=[],x0=(()=>{let n=Un-.236,t=Fn+.172;ot(n,.746,t,.018,.006,2369576,2),ot(n,.753,t,.012,.009,hn,2),pe(new Pi(.009,12,8),n,.76,t,5461846,2);let e=new B(n,.76,t),i=new B(-.43,1,.32).normalize(),s=.78,r=a=>e.clone().addScaledVector(i,a*s);for(let[a,c,l,h]of[[0,.034,.006,3487802],[.033,.039,.0064,hn],[.039,.116,.0037,12039333],[.112,.12,.0045,6580070],[.12,.194,.0024,13749434],[.193,.201,.004,3685691]])ot(...r((a+c)/2).toArray(),l,(c-a)*s,h,2).quaternion.setFromUnitVectors(new B(0,1,0),i);ot(n+.031,.745,t,.006,.004,1646371,2);let o=ot(n+.031,.748,t,.004,.003,5847082,2);return o.material.emissive.setHex(16749376),o})(),xc=new we,_c=[];{let e=function(f,d,u,p,_,g,m,v=.001){let w=tt(n+f,d,t+u,p,_,g,m,Ki,v);return gr.push(w),w},i=function(f,d,u,p,_,g){let m=ot(n+f,d,t+u,p,_,g,Ki);return gr.push(m),m},n=Un-.025,t=Fn+.265;e(0,.648,0,.154,.018,.103,5723727,.004),e(0,.654,0,.155,.003,.104,2434853);let s=e(0,.66,0,.155,.01,.104,16777215,.003);s.material.map=xe(512,352,f=>{f.fillStyle="#d2cbb5",f.fillRect(0,0,512,352);for(let d=0;d<2400;d++)f.fillStyle=d%3?"#433c2c30":"#fff8d990",f.fillRect(Math.random()*512,(d%2?0:352)+(d%2?1:-1)*Math.random()**3*50,Math.random()*7,1)}),e(0,.666,-.003,.142,.004,.071,4671555),e(0,.668,-.003,.139,.003,.068,1645856);let r=e(0,.669,-.003,.135,.002,.064,16777215);r.material.map=xe(400,180,f=>{let d=f.createLinearGradient(0,0,400,180);["#243339","#465458","#2f4149","#192830","#263337"].forEach((u,p)=>d.addColorStop(p/4,u)),f.fillStyle=d,f.fillRect(0,0,400,180)});let o=Bo(n,.6653,t-.044,.116,.009,0,f=>{f.scale(1,6),f.fillStyle="#333834",f.font="bold 31px monospace",f.fillText("FIELD RECEIVER",5,31),f.fillStyle="#b9aa78",f.fillRect(300,0,125,41),f.fillStyle="#544932",f.fillText("FR-08",313,32)});o.material.alphaTest=.4,o.userData.id=Ki,gr.push(o),i(-.065,.666,-.044,.004,.002,2632488),i(-.065,.6675,-.044,.0028,.002,16756034).material.emissive.setHex(15040544),i(.065,.666,-.044,.005,.003,3422266),i(.065,.668,-.044,.003,.002,7631977);for(let f=0;f<3;f++){let d=-.058+f*.019;e(d,.666,.041,.018,.003,.014,2237479),e(d,.669,.041,.016,.005,.012,f===1?14778425:5658451);let u=Bo(n+d,.6716,t+.041,.012,.008,0,p=>{p.fillStyle="#eee6ce",p.font="190px sans-serif",p.textAlign="center",p.fillText(["\u25C0\u25C0","\u25B6","\u25B6\u25B6"][f],256,202)});u.userData.id=Ki,gr.push(u)}for(let f=0;f<11;f++)e(-.005+f*.0035,.6655,.041,.0016,.001,.011,3422005,0);e(.053,.666,.041,.031,.002,.003,2633003),e(.048,.668,.041,.006,.005,.011,5592144),e(.048,.6706,.041,.001,5e-4,.009,13941641,0);let c=2368808,l=[Un+.292,.642,Fn+.207];tt(-.41,.076,.229,.057,.059,.073,3487288,void 0,.005),tt(-.41,.095,.229,.058,.002,.074,c),tt(-.41,.106,.229,.038,.001,.043,6907998),Ue([[-.41,.076,.263],[-.41,.076,.289]],.005,c);let h=new gn([l,[-.737,.64,.968],[-.726,.628,.964],[-.718,.594,.955],[-.707,.369,.895],[-.683,.037,.738],[-.658,.004,.687],[-.57,.004,.618],[-.43,.004,.514],[-.406,.005,.39],[-.41,.069,.313],[-.41,.076,.288]].map(f=>new B(...f)));pe(new ci(h,180,.0026,9),0,0,0,c).clear(),i(.078,.652,-.022,.0055,.004,hn).rotation.z=Math.PI/2,Wt.add(xc);for(let[f,d,u,p]of[[-.005,.0026,.01,12433058],[-.01,.002,.001,c],[.002,.0048,.004,4671819],[.012,.005,.017,c],[.024,.0035,.009,4472892]]){let _=ot(0,0,0,d,u,p,2);xc.add(_),_.rotation.z=Math.PI/2,_.position.x=f}for(let f of[!1,!0]){let d=new B(n+(f?.064:.08),f?.644:.652,t+(f?.009:-.022)),u=f?.34:0,p=Ue([l,[Un+.267,.642,Fn+.223],[n+.209,.642,t-.022],[n+.18,.642,t-.006],[n+.158,.642,t+.002],[n+.142,.643,t+(f?.002:-.004)],[d.x+.052*Math.cos(u),.646,d.z-.052*Math.sin(u)+.004],[d.x+.039*Math.cos(u),d.y-.001,d.z-.039*Math.sin(u)],[d.x+.028*Math.cos(u),d.y,d.z-.028*Math.sin(u)]],.0026,c,2);_c.push({end:d,angle:u,wire:p})}}var wu;function Qy(n){if(wu===n)return;wu=n;for(let e of gr)e.visible=n,e.userData.id=n?Ki:void 0;let t=_c[n?0:1];for(let e of _c)e.wire.visible=e===t;xc.position.copy(t.end),xc.rotation.y=t.angle}var Ss=[[.38,1.51,3.84,.07,1.14,0],[.55,1.235,-.39,-.34,.885,-.41],[-.69,1.27,1.38,-1.04,.74,.766],[.285,1.31,.033,-.142,.797,-.008],[2.15,1.57,-.48,2.74,1.79,-2.86]];Ss.push([-4.16,5.57,-2.17,-3.12,5.22,-7.14]);var Bu=Ss.push([.65,.65,.907,.58,.24,.632])-1,Vo=Ss.push([.43,1.154,-.332,-.161,.928,-.395])-1,{port:t3,screen:zu}=Sp(Wt,xe,Vo),_0=new Gt(1053977),e3=new Gt(2108982),Np=new Ye({color:_0}),Up=zu.material,y0=0;function n3(n){let t=Pe===Vo,e=t?Qe.matches?2e3:n-y0:0,i=e<1100;if(zu.material=i?Np:Up,i?Np.color.copy(_0).lerp(e3,ve.smoothstep(e,270,480)):Up.color.setScalar(.03+.97*ve.smoothstep(e,1100,1520)),!t||e<480||Fi){_i.hidden=!0;return}_i.classList.toggle("booting",e<1580),_i.classList.toggle("prompt",i),s3()}var _i=document.createElement("div");_i.id="desktop";_i.innerHTML=`
 <a href="https://github.com/edamame52525/" target="_blank" rel="noopener noreferrer">
 <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#263346" d="M1 2h29v24H1z"/><path fill="#d6d9cf" d="M2 3h27v21H2zM10 26h11v2h5v2H5v-2h5z"/><path fill="#173343" d="M5 6h21v15H5z"/><path stroke="#a9efb8" fill="none" stroke-width="2" d="m8 10 4 4-4 4m7-1h7"/></svg>
 <span>GitHub</span></a>
 <a href="https://edamame52525.hatenablog.com" target="_blank" rel="noopener noreferrer">
 <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#293951" d="M5 1h22v30H5z"/><path fill="#fff2ce" d="M6 2h20v27H6z"/><path fill="#4789ad" d="M6 2h5v27H6z"/><path stroke="#736c58" d="M14 9h9m-9 4h9m-9 4h6"/><path fill="#b74838" d="M19 23h5v8l-3-2-2 2z"/></svg>
 <span>\u306F\u3066\u306A\u30D6\u30ED\u30B0</span></a>`;document.body.append(_i);var du=new ie,i3=new ie().makeScale(9e-4,-9e-4,1);function s3(){du.makeScale(innerWidth/2,-innerHeight/2,1),du.multiply(me.projectionMatrix).multiply(me.matrixWorldInverse).multiply(zu.matrixWorld).multiply(i3);let n=du.elements,t=n[15];if(_i.hidden=t<.03,!_i.hidden){for(let e=0;e<16;e++)n[e]/=t;n[2]=n[6]=n[14]=0,n[10]=1,_i.style.transform="matrix3d("+n.join(",")+")"}}var Pe=0,yc=new xt,Fo=new mo,r3=new B,Fp=r3.clone(),No=Ss[0].slice(),v0=document.querySelector("aside"),{playing:Tu,toggle:o3,unit:Op}=Mp(v0,Zy),xr=0,_r=0,mn=null,uc=0,fc=0,Bp=!1,Fi=0,pi=0,Au=!1,vr=!1,a3=vp(()=>Mr(1),()=>{vr=!0},p3),yn=document.getElementById("scraps"),zp=yn.querySelector(".paper"),kp=yn.querySelector(".spine"),pu=new ie,Gp=new ie;function l3(){let n=yn.offsetWidth,t=yn.offsetHeight;if(!n||!t||innerWidth<=760||innerHeight<=510){yn.style.transform="",zp.style.clipPath="",kp.style.opacity="";return}let e=1.44,i=Math.cos(e),s=Math.sin(e);Gp.set(i*.352/n,s*.242/t,0,cn.position.x,0,0,.242/t,.814,-s*.352/n,i*.242/t,0,cn.position.z,0,0,0,1),pu.makeScale(innerWidth/2,-innerHeight/2,1),pu.multiply(me.projectionMatrix).multiply(me.matrixWorldInverse).multiply(Gp);let r=pu.elements,o=r[15];for(let f=0;f<16;f++)r[f]/=o;r[2]=r[6]=r[14]=0,r[10]=1,yn.style.transform="matrix3d("+r.join(",")+")",yn.style.setProperty("--fold",Math.PI-Sr.rotation.z+"rad");let a=i*(me.position.x-cn.position.x)-s*(me.position.z-cn.position.z),c=me.position.y-.814,l=Sr.rotation.z,h=.18*(c*Math.cos(l)-a*Math.sin(l))/(c-.18*Math.sin(l));zp.style.clipPath=h>0?"inset(0 0 0 "+Math.min(100,100*h/.176)+"%)":"",kp.style.opacity=String(ve.smoothstep(l,Math.PI*.5,Math.PI*.57))}var Oo=document.querySelector("#places");function Ho(n){Oo.setAttribute("aria-expanded",String(n))}Oo.onclick=()=>Ho(Oo.getAttribute("aria-expanded")!=="true");$p.addEventListener("change",()=>Ho(!1));function Mr(n){Ho(!1),_i.hidden=!0,n===Vo&&(y0=performance.now()),vr=!1,Au=!1,document.body.classList.toggle("reading",n===3),xr=_r=0,Pe=n,v0.hidden=n!==2,document.querySelectorAll("[data-v]").forEach(t=>t.style.color=+t.dataset.v===n?"#ffc67e":"")}document.querySelector('[data-v="pc"]').dataset.v=Vo;document.querySelectorAll("[data-v]").forEach(n=>n.onclick=()=>Mr(+n.dataset.v));function M0(n){return yc.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Fo.setFromCamera(yc,me),Fo.intersectObjects(Wt.children,!1).find(e=>e.object.visible)?.object.userData.id}var vn=gi.domElement;vn.style.touchAction="none";vn.style.cursor="grab";vn.onpointerdown=n=>{if(Oo.getAttribute("aria-expanded")==="true"){Ho(!1);return}Pe!==3&&(!n.isPrimary||n.button!==0||(vn.setPointerCapture(n.pointerId),mn={id:n.pointerId,x:n.clientX,y:n.clientY,yaw:xr,pitchOffset:_r,moved:!1}))};vn.onpointermove=n=>{if(!mn){let r=M0(n);vn.style.cursor=r!=null?"pointer":"grab",vn.title=r===Ki?Tu()?"\u4E00\u6642\u505C\u6B62":"\u76E4\u3092\u56DE\u3059":"";return}if(n.pointerId!==mn.id)return;let t=n.clientX-mn.x,e=n.clientY-mn.y;if(!mn.moved&&Math.hypot(t,e)<6)return;mn.moved=!0,vn.style.cursor="grabbing";let i=1.7/Math.min(innerWidth,innerHeight),s=Pe===1?.28:Pe===5?b0():Pe===4?1.26:1.12;xr=ve.clamp(mn.yaw+t*i,Pe===5?w0():-.58,s),_r=ve.clamp(mn.pitchOffset+e*i,Pe===4?S0():-.32,Pe===4?.79:Pe===5||Pe===1?.52:.29)};function S0(){let n=Math.atan(Math.tan(ve.degToRad(me.fov/2))/.86);return Math.max(-.97,n-1.31)}function b0(){let n=Math.atan(me.aspect*Math.tan(ve.degToRad(me.fov/2)));return ve.clamp(1.1-n*.24,.88,1.1)}function w0(){let n=Math.atan(me.aspect*Math.tan(ve.degToRad(me.fov/2)));return Math.min(0,n-.09-1.166)}vn.onpointerup=n=>{if(mn?.id===n.pointerId){if(!mn.moved){let t=M0(n);t===Ki?(Pe!==2&&Mr(2),o3()):t===vi?Fu(!xi.visible):Mr(t===Pe?0:t??(Pe?0:4))}mn=null,vn.style.cursor="grab"}};vn.onlostpointercapture=n=>{n.pointerId===mn?.id&&(mn=null,vn.style.cursor="grab")};onkeydown=n=>{if(n.key==="Escape"&&Oo.getAttribute("aria-expanded")==="true"){Ho(!1);return}n.key==="Escape"&&(yn.open?vr=!0:Mr(0)),n.code==="KeyL"&&!n.repeat&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.target.closest("input,textarea,[contenteditable]")&&Fu(!xi.visible)};Mr(0);var mu=0,Uo=0,Vp=-1/0,Hp=-1/0;function c3(n){if(yi){if(document.hidden||n-Vp<32)return;Vp=n,(n-Hp>500||pi>0&&pi<1||wu!==Op.hidden)&&(gi.shadowMap.needsUpdate=!0,Hp=n)}if(y3(Date.now()),n>=qp){let h=new Date;P0(h),E3(h),qp=n+1e3}let t=Math.min(100,n-mu)/1e3;Uo=Qe.matches?0:Uo+((Tu()?100/3:0)-Uo)*(1-Math.exp(-t*4)),gu+=((Pe===3?.027:0)-gu)*(Qe.matches?1:1-Math.exp(-t*6)),ts.position.copy(m3).addScaledVector(g3,gu),yr.rotation.y-=Uo*t*Math.PI/30,x0.material.emissiveIntensity=Qe.matches?Number(Tu()):Uo*.035;let i=Qe.matches?1:1-Math.exp(-Math.min(65,n-mu)*.005);mu=n,Bp!==(Pe===5)?(Fi=Qe.matches?1:Math.min(1,Fi+t*4),Fi===1&&(Bp=Pe===5,No=Ss[Pe].slice(),uc=fc=0)):(Fi=Qe.matches?0:Math.max(0,Fi-t*3),No=No.map((h,f)=>h+(Ss[Pe][f]-h)*i)),Qe.matches&&(Fi=0),(Fi||vn.style.opacity!=="1")&&(vn.style.opacity=String(1-Fi));let s=Pe===3;if(Qy(Op.hidden),s){let h=.125*innerHeight/Math.min(innerWidth*.61,innerHeight*.81)/Math.tan(me.fov*Math.PI/360)+(Qe.matches?0:.185*(1-ve.smoothstep(pi,.71,.99)));Ss[3]=[cn.position.x+.153*h,.814+h,cn.position.z+.026*h,cn.position.x,.814,cn.position.z]}let r=s&&!vr;pi=Qe.matches?Number(r):ve.clamp(pi+(r?t/1.45:-t*1.15),0,1),Sr.rotation.z=Math.PI*ve.smoothstep(pi,.46,1),s&&!Au&&pi>=(innerWidth<=760||innerHeight<=510?1:.46)&&(Au=!0,yn.style.opacity="0",a3());let o=Pe===1?.74:Pe===4?.86:Pe===Vo?Math.min(1.55,me.aspect*3.45):1;me.zoom!==o&&(me.zoom=ve.lerp(me.zoom,o,i),Math.abs(me.zoom-o)<1e-4&&(me.zoom=o),me.updateProjectionMatrix()),me.position.fromArray(No),Fp.fromArray(No,3),me.lookAt(Fp);let a=mn?.moved||Qe.matches?1:1-Math.exp(-t*6);Pe===5&&(xr=ve.clamp(xr,w0(),b0())),Pe===4&&(_r=Math.max(_r,S0())),uc+=(xr-uc)*a,fc+=(_r-fc)*a,me.rotation.reorder("YXZ"),me.rotation.y+=uc,me.rotation.x+=fc,me.updateMatrixWorld(),n3(n);let c=Qe.matches?0:n*.001;Hu.forEach((h,f)=>{let d=c*2.4-f*.56,u=.6+.4*Math.sin(c*1.17);h.rotation.set(-.18+u*.26*Math.sin(d),.17*Math.sin(d*.8),-.22+u*(.17*Math.sin(d)+.045*Math.sin(d*2.6)))});let l=Iy();R3(Qe.matches?0:n,l),Cy(gi,Qe.matches?0:n,l),D3(n),gi.render(Wt,me),Kp&&!Ip&&(Ip=!0,requestAnimationFrame(()=>{_u.classList.add("ready"),setTimeout(()=>_u.remove(),750)})),s&&yn.open&&(l3(),yn.style.opacity=String(ve.smoothstep(pi,.56,.64)),vr&&(pi<=.55||innerWidth<=760||innerHeight<=510)&&yn.close())}var Wo=13813415;function ku(n,t,e,i,s,r,o){let a=s/r;tt(n,t,e,.009,s,i,1648942).clear();for(let c=0;c<r;c++){let l=tt(n+.011,t+s/2-(c+.38)*a,e,a*.79,a*.17,i,o);l.rotation.z=-.54,l.clear()}for(let c of[-1,1])tt(n+.01,t,e+c*i/2,.028,s+.016,.012,o),tt(n+.012,t+c*s/2,e,.035,.009,i,o)}tt(-1.78,1.17,-.81,.39,.65,1.02,Wo);tt(-1.57,1.17,-.94,.035,.55,.56,St);var h3=ot(-1.542,1.17,-.94,.253,.03,2372410);h3.rotation.z=Math.PI/2;var wr=new Pn;wr.moveTo(.025,-.029);wr.bezierCurveTo(.094,-.03,.16,-.134,.207,-.097);wr.bezierCurveTo(.249,-.054,.232,.074,.191,.087);wr.bezierCurveTo(.125,.12,.115,.036,.025,.028);wr.closePath();var u3=new us(wr,{depth:.008,bevelEnabled:!1});for(let n=0;n<3;n++){let t=pe(u3,-1.521,1.17,-.94,5335145);t.rotation.order="XYZ",t.rotation.y=Math.PI/2,t.rotation.x=n*Math.PI*2/3+.28,t.clear()}ot(-1.51,1.17,-.94,.06,.023,3623248).rotation.z=Math.PI/2;ot(-1.496,1.17,-.94,.021,.008,9080969).rotation.z=Math.PI/2;for(let n=1;n<=6;n++)pe(new xn(.042*n,.004,5,44),-1.493,1.17,-.94,Wo).rotation.y=Math.PI/2;for(let n=0;n<4;n++)tt(-1.48,1.17,-.94,.012,.54,.009,Wo).rotation.x=n*Math.PI/4;ku(-1.581,1.142,-.478,.198,.29,9,Wo);for(let n of[.925,1.414])for(let t of[-1.19,-.69])ot(-1.546,n,t,.011,.013,7894632).rotation.z=Math.PI/2;tt(-1.57,1.383,-.48,.032,.055,.165,Nn);for(let n of[-1.16,-.44])tt(-1.73,.82,n,.53,.05,.058,St),tt(-1.78,.675,n,.45,.036,.039,St).rotation.z=.63;var f3=xe(256,128,n=>{n.fillStyle="#dfcda6",n.fillRect(0,0,256,128);for(let t=0;t<64;t++)n.fillStyle=t%3?"#70513b42":"#ffffd448",n.fillRect(0,t*53%128,256,t%7?1:3)}),d3=Wt.children.length,vc=.002;for(let[n,t,e,i,s,r,o,a]of[[.435,.321,.069,-1.103,.608,-.14,3360853,!0],[.402,.293,.042,-1.12,.608,-.04,10835510,!1],[.382,.284,.058,-1.098,.63,.15,5531749,!0],[.374,.275,.026,-1.115,.628,.09,11704425,!1],[.341,.263,.051,-1.105,.615,.25,3031889,!0]]){let h=function(f,d,u,p,_,g,m,v=0){let w=tt(i+f*Math.cos(r)+u*Math.sin(r),c+d,s-f*Math.sin(r)+u*Math.cos(r),p,_,g,m,Bu,v);return w.rotation.y=r,w},c=vc+e/2,l=e<.04?.002:.004;for(let f of[-1,1]){let d=h(0,f*(e-l)/2,0,n,l,t,o);if(f===1&&o===3031889){d.material.map=xe(768,592,u=>{u.fillStyle="#fcf8ec",u.fillRect(0,0,768,592);for(let p=0;p<768;p+=4)u.fillStyle="#131c3136",u.fillRect(p,0,1,592),u.fillStyle="#47372823",u.fillRect(0,p,768,1);u.fillStyle="#0d1a3388",u.fillRect(0,535,768,6),u.fillStyle="#fff9da99",u.fillRect(0,542,768,3)});for(let u of[-1,1])h(u*.157,e/2+1e-4,-.009,8e-4,2e-4,.217,9795656).clear(),h(0,e/2+1e-4,-.009+u*.1085,.314,2e-4,8e-4,9795656).clear()}}if(h(0,0,0,n-.012,e-2*l,t-.01,16777215).material.map=f3,a){h(0,0,t/2-.004,n,e,.018,o,.007);for(let f of[-1,1])for(let d of[.026,.035])h(f*(n/2-d),0,t/2+.005,.003,e-.009,.0015,11769185).clear();h(-n*.1,0,t/2+.005,n*.32,e*.44,.002,12232578).clear(),h(-n*.1,0,t/2+.006,n*.23,.003,.002,6837047).clear()}else h(n*.19,.002,t/2,.039,.0015,.063,13023130);vc+=e}var T0=-1.08,A0=.64;tt(T0,vc+.001,A0,.201,.002,.147,15655364,Bu).rotation.y=-.12;var Xo=pe(new Ke(.184,.115),T0+8e-4,vc+.0024,A0-.006,16777215,Bu);Xo.rotation.order="YXZ";Xo.rotation.set(-Math.PI/2,-.12,0);Xo.clear();Xo.castShadow=!1;var Ec=new or().load("sky-landing.png");Ec.colorSpace=Be;Ec.repeat.set(.53,.53);Ec.offset.set(.26,.26);Xo.material=ko({map:Ec,color:14600098},.095,!0);for(let n of Wt.children.slice(d3))n.position.x+=1.665;var E0=Wt.children.length,R0=tt(-.095,.794,.084,.17,.036,.24,16777215,3);R0.rotation.y=.22;R0.material.map=xe(256,256,n=>{n.fillStyle="#efe0bf",n.fillRect(0,0,256,256);for(let t=0;t<60;t++)n.fillStyle="#59352638",n.fillRect(0,Math.random()*256,256,2)});for(let n of[.7765,.814])tt(-.095,n,.084,.18,.003,.25,2377540,3).rotation.y=.22;tt(-.182,.795,.103,.009,.04,.25,1654330,3,.003).rotation.y=.22;function Bo(n,t,e,i,s,r,o){let a=pe(new Ke(i,s),n,t,e,16777215,3);return a.rotation.order="YXZ",a.rotation.x=-Math.PI/2,a.rotation.y=r,a.material.map=xe(512,256,o),a.castShadow=!1,a}var C0=Bo(-.095,.81565,.084,.18,.25,.22,n=>{n.fillStyle="#254844",n.fillRect(0,0,512,256),n.fillStyle="#132f32",n.fillRect(0,0,53,256),n.fillStyle="#70836d",n.fillRect(52,0,2,256),n.fillStyle="#132e2e",n.fillRect(61,0,5,256);for(let t=0;t<512;t+=3)n.fillStyle="#efe3ae12",n.fillRect(t,0,1,256),n.fillStyle="#03191c18",n.fillRect(0,t,512,1);for(let t=0;t<430;t++){let e=(t%2?512:0)+(t%2?-1:1)*Math.random()**3*41,i=(t%3?256:0)+(t%3?-1:1)*Math.random()**2*23;n.fillStyle="#dab77955",n.fillRect(e,i,1+Math.random()*5,1)}});C0.clear();Bo(-.101,.816,.047,.118,.058,.22,n=>{n.fillStyle="#ddc9a0",n.fillRect(0,0,512,256),n.strokeStyle="#594935",n.lineWidth=5,n.strokeRect(12,12,488,232),n.textAlign="center",n.font="italic 116px Georgia,serif",n.fillStyle="#43372a",n.fillText("note",256,160)});var gu=0,ts=Bo(-.034,.797,.189,.047,.094,.13,n=>{n.scale(2,1),n.fillStyle="#dfaf81",n.fillRect(0,0,256,256),n.strokeStyle="#875535",n.lineWidth=2,n.strokeRect(9,9,238,239),n.translate(128,0),n.scale(1,.55),n.textAlign="center",n.fillStyle="#51382a",n.font="bold 50px serif",n.fillText("\u5165 \u5834 \u5238",0,239),n.font="bold 44px monospace",n.fillText("08.31",0,312),n.fillRect(-98,338,196,2),n.font="35px monospace",n.fillText("No. 0047",0,402),n.setTransform(2,0,0,1,0,0),n.globalCompositeOperation="destination-out",n.beginPath(),n.ellipse(254,190,24,12,0,0,Math.PI*2),n.fill()});ts.clear();ts.material.alphaTest=.5;ts.castShadow=!0;var Wp=new bn().setFromAxisAngle(new B(0,1,0),1.22),Eu=new B(-.11,0,-.053);for(let n of Wt.children.slice(E0))n.position.sub(new B(-.095,0,.084)).applyQuaternion(Wp).add(Eu),n.quaternion.premultiply(Wp);var cn=new we,Sr=new we;cn.position.set(Eu.x-.09*Math.cos(1.44),.813,Eu.z+.09*Math.sin(1.44));cn.rotation.y=1.44;Wt.add(cn);cn.add(Sr);var Xp=Wt.children.slice(E0);for(let n of[Xp[2],C0,Xp[5]])Sr.attach(n);var Rc=new te(new Ke(.175,.242),new sr({color:15721673}));Rc.receiveShadow=!0;Rc.rotation.x=Math.PI/2;Rc.position.set(.088,-7e-4,0);Sr.add(Rc);var I0=new B(Math.cos(.055),0,Math.sin(.055));function Ru(n){return new B(.025,.782-cn.position.y,-.161).addScaledVector(I0,n-.115).applyQuaternion(cn.quaternion).add(cn.position)}function p3(n){if(vr||pi<.95)return null;yc.set(n.clientX/innerWidth*2-1,1-n.clientY/innerHeight*2),Fo.setFromCamera(yc,me);let t=n.pointerType==="touch"?.014:.009;return Fo.ray.distanceSqToSegment(Ru(.0235),Ru(.207))<=t*t?"pencil":Fo.intersectObject(ts,!1).length?"ticket":null}function qo(n,t,e,i,s){let r=pe(new an(e,i,t,6),0,0,0,s,3);r.position.copy(Ru(n)),r.quaternion.setFromUnitVectors(new B(0,1,0),I0).premultiply(cn.quaternion)}qo(.104,.157,.007,.007,14650167);qo(.192,.019,.0017,.007,14925446);qo(.204,.006,3e-4,.002,2828841);qo(.026,.005,.0072,.0072,2638139);qo(.03,.002,.0072,.0072,hn);var m3=ts.position.clone(),g3=new B(0,-1,0).applyQuaternion(ts.quaternion);{tt(-1.973,.278,.54,.054,.172,.113,12630179,void 0,.006);for(let e of[.524,.556])tt(-1.944,.316,e,.006,.028,.006,2566449);tt(-1.914,.238,.54,.073,.057,.063,5459007,void 0,.007);let t=e=>{let i=new gn(e.map(s=>new B(...s)));pe(new ci(i,100,.007,8),0,0,0,2566449).clear()};t([[-1.88,.238,.54],[-1.82,.198,.54],[-1.76,.026,.52],[-1.61,.008,.477],[-1.22,.009,.439],[-.81,.009,.46],[-.614,.009,.314],[-.539,.019,.229]]),tt(-.372,.023,.229,.341,.044,.084,13879209,void 0,.009);for(let e of[-.49,-.41,-.33,-.25]){tt(e,.045,.229,.066,.005,.064,11840663,void 0,.002);for(let i of[-.015,.015])tt(e+i,.048,.229,.006,.002,.022,2566449)}tt(-.49,.071,.229,.054,.051,.044,2566449,void 0,.006),tt(-.329,.079,.113,.092,.067,.271,3421754,void 0,.007),tt(-.329,.114,.108,.063,.003,.11,6185053),t([[-1.305,.7,.856],[-1.384,.668,.857],[-1.42,.62,.853],[-1.4,.361,.802],[-1.361,.03,.625],[-1.242,.009,.505],[-1.04,.008,.481],[-.852,.009,.497],[-.614,.011,.394],[-.49,.142,.27],[-.49,.093,.229]]),t([t3.toArray(),[-.45,.782,-.287],[-.57,.782,-.339],[-.669,.782,-.332],[-.706,.765,-.322],[-.715,.707,-.318],[-.657,.619,-.301],[-.52,.102,-.193],[-.49,.018,-.115],[-.406,.012,-.08],[-.329,.064,-.018]])}function ws(n,t,e,i=-1.88){let s=new gn(n.map(([o,a,c=0])=>new B(i+c,o,a))),r=pe(new ci(s,56,t,10),0,0,0,e);r.children[0].geometry.dispose(),r.clear()}var Yo=2107186,Oi=8751749;for(let n=0;n<2;n++){let t=.31-n*.185,e=2.53-n*.165;ws([[0,t],[e-.18,t],[e-.06,t-.025],[e,t-.15],[e,-1.21],[e,-1.3],[e,-1.385,-.035],[e,-1.42,-.16]],n?.032:.051,n?Oi:12433056),ot(-1.992,e,-1.42,n?.057:.079,.035,St).rotation.z=Math.PI/2;for(let i of[.19,.76,1.74,2.23])ot(-1.88,i,t,n?.043:.065,.066,n?St:Oi),tt(-1.96,i,t,.12,.044,.06,St);for(let i of[-.47,-1.22])ot(-1.88,e,i,n?.042:.067,.06,Nn).rotation.x=Math.PI/2}tt(-1.915,1.39,.22,.17,.39,.37,St);tt(-1.813,1.39,.22,.04,.35,.33,9017486);ku(-1.787,1.31,.22,.216,.115,3,9017486);tt(-1.79,1.47,.22,.01,.069,.148,15123603);for(let n=0;n<3;n++){let t=.31-.07*n;ot(-1.795,1.603,t,.026,.054,St),ws([[1.61,t,-.015],[1.69,t,-.015],[1.88,t,.008],[2.36,.52-.041*n,.07],[2.55,.56-.048*n],[2.62,.55-.048*n]],.011+n*.002,Yo,-1.78)}tt(-1.761,1.88,.24,.139,.038,.252,St);tt(-1.693,1.911,.24,.018,.076,.252,St);tt(-1.857,1.88,.215,.29,.03,.04,St);for(let n=0;n<3;n++)ot(-1.772,1.88,.31-n*.07,.022,.054,5593429);ot(-1.824,1.183,.26,.029,.058,St);ws([[1.18,.26,-.034],[1.08,.26,-.034],[.84,.29],[.63,.07,.04],[.72,-.19],[1.05,-.272],[1.05,-.34]],.016,Yo,-1.79);ot(-1.79,1.05,-.296,.035,.074,5331290).rotation.x=Math.PI/2;ws([[2.55,-1.38],[2.08,-1.385,.05],[1.73,-1.401,.1],[1.49,-1.409,.13],[1.398,-1.389,.13],[1.39,-1.32,.13]],.019,Yo,-1.84);ot(-1.71,1.39,-1.34,.036,.049,St).rotation.x=Math.PI/2;ot(-1.71,1.39,-1.37,.026,.017,5066834).rotation.x=Math.PI/2;var Zo=-.746,x3=Wt.children.length;tt(-1.768,1.5,Zo,.204,.01,.55,6309688);for(let n of[-1,1]){let t=tt(-1.768+n*.045,1.673,Zo,.009,.35,.55,6506808);t.rotation.z=n*.262}for(let n=-5;n<=5;n++)pe(new xn(.018,.0025,5,18),-1.768,1.84,Zo+n*.045,n%3?5260855:7755837).clear();var qp=0,Yp="",Cu=xe(1080,680,()=>{}),Gu=new te(new Ke(.54,.34),ko({map:Cu},.21));Gu.position.set(-1.714,1.673,Zo);Gu.rotation.set(0,Math.PI/2,.262,"ZXY");Wt.add(Gu);var Zp=new B(-1.768,1.495,Zo);for(let n of Wt.children.slice(x3))n.position.sub(Zp).multiplyScalar(.78).add(Zp),n.scale.multiplyScalar(.78);function P0(n){let t=n.getFullYear(),e=n.getMonth(),i=n.getDate(),s=n.toDateString();if(Yp===s)return;Yp=s;let r=new Date(t,e,1).getDay(),o=new Date(t,e+1,0).getDate(),a=Math.ceil((r+o)/7),c=464/a,l=Cu.image.getContext("2d"),h=l.createLinearGradient(0,0,0,680);h.addColorStop(0,"#aa9271"),h.addColorStop(.11,"#e5d8b9"),h.addColorStop(.9,"#d9c8a6"),h.addColorStop(1,"#c2a57c"),l.fillStyle=h,l.fillRect(0,0,1080,680);let f=812,d=()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296;for(let[g,m,v]of[[0,42,165],[1068,674,183],[93,692,112],[1080,232,78]]){let w=l.createRadialGradient(g,m,0,g,m,v);w.addColorStop(0,"#89542662"),w.addColorStop(1,"#89542600"),l.fillStyle=w,l.fillRect(0,0,1080,680)}for(let g=0;g<12e3;g++)l.fillStyle=g%2?"#71452b14":"#fff6d822",l.fillRect(d()*1080,d()*680,d()*6,d()*3);for(let g=-5;g<=5;g++)l.fillStyle="#5e422e",l.beginPath(),l.arc(540+g*90,24,9,0,Math.PI*2),l.fill();l.textAlign="center",l.textBaseline="middle";let u="#963f30",p="#3c362d",_="#425960";l.fillStyle=p,l.font="bold 54px Georgia,serif",l.fillText(t,121,84),l.font="bold 76px serif",l.fillText(e+1+" \u6708",540,81),l.font="bold 34px serif",l.fillText("\u9244\u9053\u901A\u4FE1",934,88),l.fillRect(36,128,1008,4);for(let g=0;g<7;g++){let m=108+144*g;l.fillStyle=g===0?u:g===6?_:p,l.font="bold 37px serif",l.fillText("\u65E5\u6708\u706B\u6C34\u6728\u91D1\u571F"[g],m,163);for(let v=0;v<a;v++){let w=1+g+v*7-r,S=194+(v+.5)*c;l.fillStyle="#75695677",l.fillRect(m-70,S-c/2,140,2),!(w<1||w>o)&&(l.fillStyle=g===0?u:g===6?_:p,l.font="bold 62px Georgia,serif",l.fillText(w,m,S+3),l.save(),l.translate(m,S),l.strokeStyle="#a33426dc",l.lineWidth=7,l.lineCap="round",w<i?(l.rotate(.12*Math.sin(w*7)),l.beginPath(),l.moveTo(-38,-27),l.quadraticCurveTo(4,5,39,27),l.moveTo(36,-28),l.quadraticCurveTo(1,-4,-39,29),l.stroke()):w===i&&(l.beginPath(),l.ellipse(0,0,49,c*.42,-.06,0,Math.PI*2),l.stroke()),l.restore())}}Cu.needsUpdate=!0}P0(new Date);function _3(){let n=new we;n.position.set(-.525,.775,-.805),n.rotation.y=1.21,Wt.add(n);function t(c,l,h,f,d,u,p,_=.001){let g=tt(c,l,h,f,d,u,p,void 0,_);return n.add(g),g}for(let c of[-1,1]){t(c*.072,.006,0,.031,.012,.064,3157033);let l=ot(c*.111,.054,-.008,.016,.012,5324857);n.add(l),l.rotation.z=Math.PI/2}let e=t(0,.063,0,.214,.108,.087,16777215,.013);e.material.map=xe(512,256,c=>{c.fillStyle="#bbab8c",c.fillRect(0,0,512,256);for(let l=0;l<850;l++)c.fillStyle=l%3?"#4b33251f":"#fff2c33d",c.fillRect(l*193%512,l*l*17%251,1+l%6,1+l%3)}),t(0,.064,.043,.194,.085,.009,4470577,.005),t(0,.064,.048,.184,.076,.004,1579290);let i=new we;n.add(i),i.position.set(0,.064,.051);let s=new Map;function r(c,l){let h=c*2+Number(l);if(!s.has(h)){let f=xe(256,112,d=>{d.fillStyle=l?"#302f2b":"#242421",d.fillRect(0,0,256,112),d.font="bold 188px Arial",d.textAlign="center",d.fillStyle="#f7eac9",d.fillText(String(c).padStart(2,"0"),128,l?179:67)});s.set(h,ko({map:f},.31,!0))}return s.get(h)}let o=[-.044,.044].map(c=>{let l=new we;l.position.set(c,0,6e-4),i.add(l);function h(u,p){let _=new te(new Ke(.082,.033));return _.position.set(u===l?0:c,p?.017:-.017,0),u.add(_),_}let f=h(l,!0),d=h(l,!0);return d.rotation.x=Math.PI,{pivot:l,front:f,back:d,upper:h(i,!0),lower:h(i,!1)}});for(let c of[.056,.072])t(0,c,.052,.003,.003,.001,14730388,0);let a=-1;return c=>{let l=Math.floor(c/6e4);if(l!==a){let h=new Date(c);o.forEach((f,d)=>{let u=d?h.getMinutes():h.getHours();f.pivot.visible=!Qe.matches&&l===a+1&&f.n!==u,f.pivot.visible?(f.front.material=f.upper.material,f.back.material=r(u,!1)):f.lower.material=r(u,!1),f.upper.material=r(u,!0),f.n=u}),a=l}for(let h of o)if(h.pivot.visible){let f=Math.min(1,c%6e4/420);h.pivot.rotation.x=Math.PI*f*f,f===1&&(h.lower.material=h.back.material,h.pivot.visible=!1)}}}var y3=_3();tt(-1.81,2.544,-1.39,.38,.095,.095,St);for(let n of[.16,1.91,2.8])tt(-1.998,n,-.4,.005,.008,2.2,4740183);var v3=tt(0,-.11,6,4,.22,5,16777215);tt(-2.1,1.9,6,.2,4,5,8886930);tt(-2.1,4.9,3.5,.2,2,10,8886930);for(let n of[.16,1.91,2.8,3.88])tt(-1.997,n,4.6,.008,.012,7.8,4740183);tt(-1.96,.07,5.2625,.08,.14,6.475,St);for(let n of[.54,2.23,2.68,3.08]){let t=n===.54||n===2.68?8866102:Oi;n>2.3&&ot(-1.91,1.72,n,.056,3.46,t);for(let e of[.3,2,2.7])n>2.3&&ot(-1.91,e,n,.071,.07,St),tt(-1.97,e,n,.1,.08,.21,St);ws([[3.43,n],[3.61,n],[3.71,n,-.032],[3.74,n,-.18]],.054,t,-1.91),ot(-1.988,3.74,n,.098,.038,St).rotation.z=Math.PI/2,ot(-1.955,3.74,n,.069,.04,Oi).rotation.z=Math.PI/2}tt(-1.749,2.609,.55,.142,.344,.244,St);for(let n of[.455,.64])tt(-1.907,2.602,n,.191,.08,.024,St);tt(-1.664,2.609,.55,.031,.309,.215,9017486);for(let n of[2.49,2.73])for(let t of[.476,.624])ot(-1.644,n,t,.009,.014,St).rotation.z=Math.PI/2;var L0=[1.04,1.8,3.23,4.56,5.81];for(let n of L0){tt(-1.82,2.39,n,.38,.04,.065,St),tt(-1.65,2.587,n,.04,.414,.045,St),tt(-1.987,2.39,n,.032,.151,.119,St);for(let t of[2.338,2.442])ot(-1.963,t,n,.012,.021,Oi).rotation.z=Math.PI/2}for(let n=0;n<3;n++){let t=2.492+n*.112,e=[[t,.66]];ot(-1.707,t,.687,.027,.058,Oi).rotation.x=Math.PI/2;for(let i of L0){let s=e[e.length-1][1];e.push([t-(i-s)*(.054-.009*n),(s+i)/2],[t,i]),ot(-1.707,t,i,.026,.069,6515557).rotation.x=Math.PI/2,tt(-1.679,t,i,.044,.031,.039,St)}e.push([t,5.98],[t,6.09,-.058],[t,6.14,-.33]),ws(e,.013,Yo,-1.707),ot(-1.986,t,6.14,.041,.052,St).rotation.z=Math.PI/2}ot(-1.91,1.12,2.68,.094,.19,St);for(let n of[.99,1.25]){ot(-1.91,n,2.68,.117,.052,Nn);for(let t=0;t<8;t++)ot(-1.91+.094*Math.cos(t*.7854),n,2.68+.094*Math.sin(t*.7854),.012,.076,St)}ot(-1.754,1.12,2.68,.034,.244,hn).rotation.z=Math.PI/2;var D0=pe(new xn(.145,.016,8,40),-1.62,1.12,2.68,Nn);D0.rotation.y=Math.PI/2;D0.clear();for(let n=0;n<3;n++)tt(-1.62,1.12,2.68,.017,.278,.017,Nn).rotation.x=n*Math.PI/3+.2;ot(-1.61,1.12,2.68,.034,.04,St).rotation.z=Math.PI/2;ot(-1.8,1.62,2.68,.024,.22,hn).rotation.z=Math.PI/2;ot(-1.7,1.62,2.68,.117,.077,St).rotation.z=Math.PI/2;var Vu=pe(new er(.101,48),-1.66,1.62,2.68,16777215);Vu.rotation.y=Math.PI/2;Vu.clear();Vu.material.map=xe(256,256,n=>{n.fillStyle="#ded4b7",n.fillRect(0,0,256,256),n.translate(128,128),n.textAlign="center",n.fillStyle="#31393a",n.font="bold 22px serif",n.fillText("MPa",0,66);for(let t=0;t<=40;t++)n.save(),n.rotate((t-20)*.115),n.fillStyle=t>33?"#953120":"#303737",n.fillRect(-2,-117,4,t%5?11:22),t%10===0&&(n.translate(0,-77),n.rotate(-(t-20)*.115),n.font="bold 20px serif",n.fillText((t/40).toString(),0,7)),n.restore();n.rotate(-.64),n.fillStyle="#843425",n.fillRect(-3,-98,6,122),n.beginPath(),n.arc(0,0,12,0,7),n.fill()});tt(-1.91,1.43,3.82,.18,1.22,.91,St);tt(-1.808,1.43,3.82,.04,1.16,.855,9017486);ku(-1.782,1.147,3.82,.55,.337,7,9017486);tt(-1.773,1.53,3.52,.064,.15,.037,St);for(let n=0;n<2;n++){let t=3.65+n*.26,e=.36+n*.118,i=-1.904;ws([[.82,t],[e+.098,t],[e+.026,t+.025],[e,t+.11],[e,5.56],[e,5.71,-.032],[e,5.75,-.16]],.023+n*.009,Oi,i);for(let s of[4.16,4.88,5.46])tt(-1.961,e,s,.085,.093,.043,St),ot(i,e,s,.033+n*.009,.044,St).rotation.x=Math.PI/2}tt(-1.838,.87,1.42,.035,.042,1.045,St);tt(-1.844,.17,1.42,.027,.216,.974,7700862,0);for(let n of[.968,1.87])for(let t of[.09,.244])ot(-1.827,t,n,.008,.008,St,0).rotation.z=Math.PI/2;for(let n of[3.65,3.91])ot(-1.904,.82,n,.056,.064,St),ot(-1.904,.777,n,.045,.033,hn);for(let n of[1.01,1.84])ot(-1.78,n,4.234,.019,.124,St);tt(-1.876,2.063,3.82,.277,.036,.976,St);tt(-1.74,2.035,3.82,.017,.056,.977,St);ot(-1.731,1.555,3.52,.024,.024,hn).rotation.z=Math.PI/2;tt(-1.717,1.555,3.52,.008,.025,.005,Yo);for(let n of[2.23,2.68,3.08,.54])ot(-1.91,.066,n,.086,.132,St),ot(-1.91,.137,n,.095,.021,Oi);for(let n of[1.11,1.74])tt(-1.85,2.1,n,.55,.044,.044,St).rotation.z=.45;var Mc=document.createElement("canvas");Mc.width=Mc.height=512;var N0=Mc.getContext("2d"),Iu=N0.createImageData(512,512),xu=913;function Re(){return xu=Math.imul(xu,1664525)+1013904223>>>0,xu/4294967296}for(let n=8;n<=512;n*=2){let t=Float32Array.from({length:n*n},Re),e=(i,s)=>t[i%n+n*(s%n)];for(let i=0;i<512*512;i++){let s=i%512*n/512,r=Math.floor(i/512)*n/512,o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a;Iu.data[i*4]+=((1-l)*((1-c)*e(o,a)+c*e(o+1,a))+l*((1-c)*e(o,a+1)+c*e(o+1,a+1)))*[64,52,42,34,26,21,16][Math.log2(n)-3],Iu.data[i*4+3]=255}}N0.putImageData(Iu,0,0);var zo=new qn(Mc);zo.wrapS=zo.wrapT=Ws;zo.anisotropy=4;function Pu(n){n.uniforms.wear={value:zo},n.vertexShader=`varying vec3 site;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
site=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`uniform sampler2D wear; varying vec3 site;
`+n.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 q=vec2(site.z+site.x*.87,site.y+site.x*.38-site.z*.27);
 float patchiness=texture2D(wear,q*.56).r;
 float pits=texture2D(wear,q*2.9).r;
 float drip=texture2D(wear,vec2(q.x*1.8,site.y*.18)).r;
 float seam=exp(-abs(site.y-1.91)*5.)+exp(-abs(site.y-.16)*7.);
 float wall=1.-step(-1.994,site.x);
 float stain=smoothstep(.51,.72,drip+seam*.048);
 float damage=-.035-.012*wall+patchiness*.69+pits*.31+stain*.043+seam*.031*wall;
 vec3 paint=diffuseColor.rgb*(1.05-.38*stain+.65*(pits-.5));
 // Let worn primer inherit the surrounding paint instead of outlining every chip.
 vec3 oxide=mix(vec3(.068,.044,.034),vec3(.213,.096,.054),smoothstep(.42,.68,pits));
 float erosion=smoothstep(.598,.632,damage);
 paint=mix(paint,vec3(.26,.225,.172),.34*erosion);
 diffuseColor.rgb=mix(paint,oxide,.83*smoothstep(.626,.651,damage));
 if(site.y>1.09 && site.y<1.114 && (site.x>1.88 || site.z< -1.38)){
  float across=site.x>1.88?site.x-1.92:site.z+1.42;
  float rubbed=smoothstep(.012,.031,abs(across))*
    smoothstep(.41,.63,texture2D(wear,vec2((site.x+site.z)*.36,across*8.)).r+.12*(pits-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.245,.154),.68*rubbed);
 }
 `)}for(let n of i0)n.material.onBeforeCompile=t=>{Pu(t),t.fragmentShader=t.fragmentShader.replace("#include <alphamap_fragment>",`
  vec2 form=vec2(site.x+site.y*.56,site.z+site.y);
  vec2 joint=abs(fract(form/vec2(.91,1.82)+.5)-.5);
  float line=1.-smoothstep(.001,.006,min(joint.x,joint.y));
  float damp=texture2D(wear,form*.36).r;
  float edge=smoothstep(1.16,1.61,max(site.x,-site.z));
  float ceiling=step(2.49,site.y)*step(site.y,2.63);
  diffuseColor.rgb=mix(vec3(.315,.344,.35),vec3(.145,.173,.192),ceiling)*(1.+.78*(pits-.5)+.8*(damp-.5)-.2*line-.33*edge*smoothstep(.47,.64,damp));
  if(site.y>2.55 && site.y<2.625){
   vec2 tie=mod(form+vec2(.225,.45),vec2(.455,.91))-vec2(.2275,.455);
   float hole=1.-smoothstep(.009,.019,length(tie));
   float flecks=texture2D(wear,site.xz*3.6).r;
   float tide=length((site.xz-vec2(1.74,-1.29))*vec2(1.1,1.65))+.47*(damp-.5)+.14*(flecks-.5);
   float rim=1.-smoothstep(.003,.036,abs(tide-.71));
   float contact=exp(-abs(site.x+.26)*12.)+exp(-abs(site.x-.44)*11.)*(1.-smoothstep(.49,.7,abs(site.z)));
   diffuseColor.rgb*=1.+.6*(flecks-.5)-.42*hole-.22*rim-.19*contact;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.097,.082,.065),.43*(1.-smoothstep(.62,.73,tide)));
  }
  if(site.y<2.496){
   float u=site.x-1.88;
   float v=site.z-(site.z<0.?-1.38:2.5);
   float run=texture2D(wear,vec2((u+v)*3.4,site.y*.23)).r;
   float mark=length(vec2(min(abs(u),abs(v)),mod(site.y+.01,.61)-.305));
   float lip=1.-smoothstep(.014,.02,mark);
   float pit=1.-smoothstep(.009,.014,mark);
   float jointY=1.-smoothstep(.001,.004,abs(site.y-1.22));
   float splash=1.-smoothstep(.08,.39,site.y+.21*(pits-.5));
   float streak=smoothstep(.48,.68,run+damp*.06);
   vec3 cement=vec3(.33,.347,.342)*(1.+.72*(pits-.5)-.3*streak-.18*jointY+.16*lip-.55*pit);
   diffuseColor.rgb=mix(cement,vec3(.116,.129,.105),splash*.68);
  }
  #include <alphamap_fragment>
 `)};for(let n of Wt.children)n.material?.color&&(n.isMesh&&[St,Nn,Oi,Wo,9017486,e0,7700862,12433056,8866102].includes(n.material.color.getHex())&&(n.material.onBeforeCompile=Pu),n.isMesh&&n.material.color.getHex()===8886930&&(n.material.map=null,n.material.onBeforeCompile=t=>{Pu(t),t.fragmentShader=t.fragmentShader.replace("#include <alphamap_fragment>",`
    vec2 wallUV=site.zy;
    float coarse=texture2D(wear,wallUV*.27).r;
    float dust=texture2D(wear,wallUV*4.7).r;
    float foot=1.-smoothstep(.05,.69,site.y+coarse*.42-.2);
    float tide=1.-smoothstep(.72,.745,site.y+.035*dust+.07*coarse);
    float flake=smoothstep(.59,.619,coarse*.72+dust*.28+foot*.07+seam*.024);
    vec3 plaster=mix(vec3(.38,.411,.406),vec3(.12,.216,.222),tide);
    plaster=mix(plaster,vec3(.28,.267,.236),flake);
    float runoff=smoothstep(.53,.69,drip+.035*seam);
    vec2 holes=fract((wallUV+vec2(.18,.28))/vec2(.87,.625))-.5;
    float hole=1.-smoothstep(.015,.025,length(holes*vec2(1.,.72)));
    diffuseColor.rgb=plaster*(1.+.72*(dust-.5)+.38*(coarse-.5)-.28*runoff-.36*foot-.43*hole);
    #include <alphamap_fragment>
   `)}));function M3(){let n=document.createElement("canvas");n.width=1200,n.height=1500;let t=n.getContext("2d");t.fillStyle="#989896",t.fillRect(0,0,1200,1500),t.globalCompositeOperation="soft-light";for(let r of[18,57,180,512]){let o=document.createElement("canvas");o.width=o.height=r;let a=o.getContext("2d");for(let c=0;c<r*r;c++){let l=86+Re()*84;a.fillStyle="rgb("+l+","+l+","+l+")",a.fillRect(c%r,Math.floor(c/r),1,1)}t.globalAlpha=.52,t.drawImage(o,0,0,1200,1500)}t.globalCompositeOperation="source-over",t.globalAlpha=1;for(let r=0;r<58e3;r++)t.fillStyle=Re()<.5?"#21303b30":"#fff6df35",t.fillRect(Re()*1200,Re()*1500,Re()*3,Re()*2);function e(r,o,a,c){t.beginPath(),t.moveTo(r,o);for(let l=0;l<c;l++){let h=a+Re()*1.7-.85;r+=Math.cos(h)*6,o+=Math.sin(h)*6,t.lineTo(r,o)}t.strokeStyle="#36363888",t.lineWidth=1.4,t.stroke()}for(let r of[410,1e3])t.fillStyle="#414245aa",t.fillRect(0,r,1200,3),t.fillStyle="#ede4d199",t.fillRect(0,r+3,1200,1),e(1199,r,3.7,62),e(1055,r-96,4.7,14);e(982,0,1.3,55),e(0,710,.33,60),t.filter="blur(13px)",t.fillStyle="#141f31aa";for(let r of[279,765])t.fillRect(r-94,103,188,449);t.fillRect(0,0,18,1500),t.fillRect(0,0,1200,20),t.fillRect(1182,0,18,1500),t.fillRect(204,565,130,145),t.beginPath(),t.arc(522,333,91,0,7),t.fill(),t.filter="none";function i(r,o){let a=t.createRadialGradient(r,o,4,r,o,40);a.addColorStop(0,"#793716ce"),a.addColorStop(1,"#81391a00"),t.fillStyle=a,t.fillRect(r-40,o-40,80,80)}for(let[r,o]of wc)o<3.5&&i((r+2)*300,(o+1.5)*300);let s=new qn(n);s.colorSpace=Be,s.anisotropy=yi?2:8,Lp.material.map=s,Lp.material.needsUpdate=!0,v3.material.map=s}M3();var Cc=[],Jo=[],Ne=[],ne=new ke;function Q(n,t,e,i,s,r,o,a=0){ne.position.set(n,t,e),ne.rotation.set(0,a,0),ne.scale.set(i,s,r),ne.updateMatrix(),Ne.push([ne.matrix.clone(),o])}function S3(n,t,e,i,s){let a=s===2?11971474:10266790,c=t+e*.5;if(s===1)for(let l=-1;l<=1;l++){let h=n+l*e/3,f=1.4-.44*l;Q(h,i+f/2,t,e/3,f,e*.78,a),Q(h,i+f-.3,t+e*.39,e*.28,.39,.05,4215899),Q(h,i+f,t,e/3+.09,.11,e*.85,6781561)}else if(s===2)for(let l of[-1,1]){let h=n+l*e*.23,f=l<0?3.28:2.15;Q(h,i+.47,t,.87,.91,.98,6781561),Q(h,i+f*.5,t,.48,f,.52,9004377),Q(h,i+f-.18,t,.49,.34,.53,5852743),Q(h,i+f+.05,t,.364,.04,.39,2699057),Q(h,i+1.03,t,.545,.14,.59,6311230);for(let d of[.04,.55])Q(h,i+f-d,t,.56,.12,.6,4215899)}else{Q(n,i+.64,t,e*.83,1.17,e*.8,4215899);for(let l=-2;l<=2;l++)Q(n+e*.197*l,i+.66,t+e*.405,.11,1.21,.12,a);Q(n,i+1.3,t,e+.46,.18,e+.4,6781561)}for(let l=0;l<5;l++){let h=i-1.46-l*3.6;if(s===2){Q(n,h,c,e*.43,1.68,.09,4215899);for(let f=-2;f<=2;f++)Q(n,h+f*.31,c+.11,e*.46,.092,.19,6781561)}else{Q(n,h,c,e*.89,1.1,.08,4215899);for(let f=-3;f<=3;f++)Q(n+e*f*.136,h,c+.06,.076,1.14,.08,a);Q(n,h-.63,c+.1,e+.08,.13,.39,6781561)}Q(n-Math.sign(n)*e*.5,h,t,.08,s===2?1.7:.9,e*.62,4215899)}for(let l of[-1,1])Q(n+l*e*.46,i-9,c+.08,.18,18,.22,a),s===2&&Q(n-Math.sign(n)*e*.5,i-9,t+e*.36*l,.29,18,.21,a)}function Ts(n,t,e,i,s=0){let r=Re()<.5?11384244:12697521,o=[r,12885873,11102800,7509388],a=n===12?7443595:n===-1?12889476:n===-5?9936270:t<-24&&o[s]||r;Q(n,i/2-35,t,e,70+i,e,a);for(let c=i;c>-32;c-=3.6)Q(n,c,t,e+.04,.055,e+.04,6911876);for(let c=0;c<12;c++){let l=n+e*(Re()-.5),h=Re()*7;Re()}if(Q(n,i,t,e+.3,.24,e+.3,6714486),s)S3(n,t,e,i,s);else if(t<-24){let c=Math.sin(n*3)>0?1:-1,l=n+c*e*.19,h=Math.sin(n+t)>.1,f=h?1.38:.8;if(Q(l,i+.1+f/2,t,e*.42,f,e*.48,8884114),Q(l,i+.14+f,t,e*.45,.09,e*.53,4478301),h){Q(l,i+.87,t+e*.24,e*.31,.61,.08,3689817);for(let u=0;u<3;u++)Q(l,i+.68+u*.18,t+e*.24+.06,e*.32,.047,.12,8885394);let d=n-c*e*.32;if(Q(d,i+.46,t,.26,.82,.26,5727595),Q(d,i+.89,t,.42,.09,.42,3755352),e>3){for(let u of[.52,1.01])Q(n,i+u,t+e*.48,e,.047,.05,4608347);for(let u=-2;u<=2;u++)Q(n+e*u*.245,i+.57,t+e*.48,.052,.94,.052,4608347)}}else if(Math.cos(t*2)>0){Q(l,i+1.95,t,.056,2,.056,3491156);for(let d=0;d<3;d++)Q(l,i+2.8-d*.17,t,.87-d*.15,.038,.04,3491156)}for(let d=0;d<5;d++){let u=i-1.44-d*3.6,p=Math.sin(t*5)>.2,_=e*(p?.38:.62),g=n+(p?e*.14:0);if(Q(g,u,t+e/2,_,p?1.37:.91,.07,3887193),Q(g,u-(p?.73:.5),t+e/2,_+.19,.095,.32,7830649),p)Q(g,u,t+e/2+.05,_,.085,.06,a);else for(let m of[-1,1])Q(g+m*_/6,u,t+e/2+.05,.065,.93,.05,a);if(e>3.2&&Q(n-Math.sign(n)*e/2,u,t,.08,.61,e*.46,5268074),h&&d%2===0){Q(n,u-.7,t+e/2+.28,e*.83,.105,.68,5399916),Q(n,u-.21,t+e/2+.58,e*.82,.05,.046,4477274);for(let m of[-.4,0,.4])Q(n+e*m,u-.44,t+e/2+.58,.043,.49,.042,4477274)}}if(t>-47){let d=n-e*.425;Q(d,i-9,t+e/2+.11,.106,18,.105,6846073);for(let u=0;u<5;u++)Q(d,i-.35-3.6*u,t+e/2+.08,.156,.11,.24,4280150)}}for(let c=0;c<22;c++){let l=n+e*(Re()-.5),h=.2+Re()**4*2;if(t<-32)continue;let f=Re()*6.28,d=n===5&&t===-4,u=new B(l,d?i+.09:i+.11,d?-2.79:t+e/2+.06);for(let p=0;p<h;p+=.043){let _=(.06+Re()*.087)*(1-.52*p/h),g=Math.sin(p*6+f),m=Re()<.5?-1:1,v=new B(l+.074*g,i+(d?.041:.23)-p,(d?-2.748:t+e/2+.227)+.017*Math.cos(p*4+f)),w=d&&(h<.42||l>5.34)||n===-5&&l>-4.75&&l<-3.6||n===2&&l>1.84&&l<2.58||n===-1&&l<-1.36&&l>-2.02;w||Cc.push(...u.toArray(),...v.toArray()),u=v,ne.position.copy(v),Re(),ne.rotation.set(Re()*.8-.3,Re()*1.6-.8,m*(.55+Re()*.8)),ne.scale.set(_*1.17,_*1.43,_),ne.updateMatrix();let S=p<.14?11712599:Re()<.51?8492605:4546098;w||Jo.push([ne.matrix.clone(),S])}}if(!(t<-24||n===5||n===2)){if(n===-5){for(let[c,l,h]of[[-6.7,-4.72,4],[-3.63,-3.3,1]]){for(let f=0;f<=h;f++)Q(c+(l-c)*f/h,5.22,-9.3,.044,1,.044,4279633);Q((c+l)/2,5.72,-9.3,l-c,.045,.05,4279633)}return}if(n!==-1){for(let c=0;c<=6;c++)Q(n-e/2+c*e/6,i+.5,t+e/2,.044,.92,.044,4279633);Q(n,i+.94,t+e/2,e,.045,.05,4279633)}}}var U0=[],Jp;for(let n=0;n<3;n++)for(let t=-5;t<=7;t++){let e=t*8+Re()*3,i=-26-n*12-Re()*5;n===0&&e>4&&(i-=7);let s=2+Re()*3,r=Re()*13-5,o=[1,0,2,0,3,0,1,2][(t+8+n*3)%8],a=o===1?5.75:o===3?5.1:s;if(Ts(e,i,a,r,o),n===0&&[0,3,5].includes(t)||n===1&&[1,4].includes(t)){let c=Jp;U0.push([c.x+c.w/2,c.z,e-a/2,i,Math.min(c.height,r)-3.13])}Jp={x:e,z:i,w:a,height:r}}Ts(-5,-11,3.4,4.6);Ts(-1,-16,2.6,1.7);Ts(2,-20,3.1,5.2);Ts(12,-6,3,3.8);Ts(8.25,-8.91,2,-6);Ts(5,-4,1.8,-4.7);Q(7.77,-5.82,-9.28,.78,.14,.69,6318440);Q(7.77,-5.58,-9.28,.56,.36,.49,3359561);for(let n of[-5.67,-5.57,-5.47])Q(7.77,n,-9.28,.63,.036,.56,7436915);Q(7.77,-5.36,-9.28,.75,.09,.68,8750971);for(let[n,t,e,i,s]of[[-18,-63,12,7,6],[-3,-64,9,6,3],[6,-61,6,8,8],[15,-68,10,7,5],[30,-62,9,6,9],[48,-52,13,7,4]]){Q(n,s-32,t,e,64,i,8950935),Q(n,s,t,e+.27,.23,i+.27,5728372),Q(n-e*.19,s+.62,t,e*.43,1.18,i*.54,7372419);for(let r=0;r<4;r++){let o=s-1.5-r*3.1;Q(n,o,t+i/2,e*.88,.86,.08,4808040);for(let a=-2;a<=2;a++)Q(n+a*e*.158,o,t+i/2+.05,.14,.93,.09,9871779)}}var F0=new gn([[13,6],[8,-2],[5.7,-10],[6,-17],[10,-23],[19,-26],[36,-27]].map(([n,t])=>new B(n,-1.65,t))),O0=new gn([[60,-8],[39,-7.99],[23,-7.98],[19,-8.9],[14,-11.34],[9,-11.98],[5.5,-11.64],[2,-11.16],[-1.7,-8.12],[-5.7,-6.52],[-9,-5.85],[-13,-4.1],[-16,-1.3],[-20,4],[-29,17]].map(([n,t])=>new B(n,-7.88,t))),B0=[];function z0(n,t,e){for(let i=0;i<t;i++){let h=function(f,d,u,p,_,g=c+.02){e&&g>c&&g<1&&(g=Math.max(g,c+l*(Math.abs(f)+u/2)+.008)),Q(o.x+f*Math.cos(a),o.y+d,o.z-f*Math.sin(a),u,p,g,_,a)},s=n.getPointAt(i/t),r=n.getPointAt((i+1)/t),o=s.clone().lerp(r,.5),a=Math.atan2(r.x-s.x,r.z-s.z),c=r.distanceTo(s),l=e?Math.max(...[i-1,i+1].filter(f=>f>=0&&f<t).map(f=>{let d=n.getPointAt((f+1)/t).sub(n.getPointAt(f/t));return Math.abs(Math.tan((Math.atan2(d.x,d.z)-a)/2))*2})):0;h(0,-.24,3.08,.43,e?5464925:4216673,c*1.29),h(0,-.012,2.43,.066,6841951,c*1.24),h(0,.034,2.14,.082,i%3?7623490:5850427,.225);for(let f of[-1,1]){h(f*.61,.12,.055,.099,7358262,c*1.14),h(f*.61,.174,.085,.028,13157548,c*1.14),h(f*.61,.083,.21,.034,3552312,.157),h(f*1.39,-.014,.27,.109,9735547,c*1.27),h(f*1.542,-.228,.047,.39,2112578,.068),h(f*1.547,-.348,.061,.043,12161121,.04),h(f*1.48,.69,.042,.052,7426113,c*1.28),Ne[Ne.length-1][2]=2,h(f*1.48,-.45,.18,.08,2440266,c*1.28),i%2===0&&(e||f<0||i%12!==0)&&(h(f*1.48,.34,.042,.72,7754560,.04),Ne[Ne.length-1][2]=2,h(f*1.48,.053,.103,.043,5784890,.112));let d=Math.sin(i*.66+f*2+(e?3:0))+.67*Math.cos(i*1.39);if(d>.44){let u=(p,_,g)=>new B(o.x+f*p*Math.cos(a)+g*Math.sin(a),o.y+_,o.z-f*p*Math.sin(a)+g*Math.cos(a));for(let p=0;p<14;p++){let _=(p/14-.5)*c*(.56+.36*d),g=u(1.455+.052*Math.sin(5*p+i),.04,_);if(Q(g.x,g.y,g.z,.087,.024+.016*Math.sin(p),.076,p%3?5727028:8094782,a),Math.sin(p*7+i)>.48){let m=.05+.098*Math.abs(Math.sin(i+p));ne.position.copy(g),ne.rotation.set(.46*Math.cos(p),a,.58*Math.sin(i+p)),ne.scale.set(.014,m,.011),ne.translateY(m*.5),ne.updateMatrix(),Ne.push([ne.matrix.clone(),p%2?9015880:7307839])}}for(let p=0;p<3;p++){let _=.164*(p-1),g=3+Math.floor(17*d*Math.pow(Math.sin(i*7+p*2),2)),m=u(1.48,.052,_);for(let v=0;v<g;v++){let w=u(1.591+.019*Math.cos(v*.6),.042-v*.047,_+.046*Math.sin(v*.47+p));Cc.push(...m.toArray(),...w.toArray()),m=w,ne.position.copy(w),ne.rotation.set(.18,a+f*1.57,(v%2?1:-1)*(.77+.26*Math.cos(v)));let S=.115-.058*v/g;ne.scale.set(S,S*1.36,S),ne.updateMatrix(),Jo.push([ne.matrix.clone(),v<2?10988620:v%3?6453556:4282671])}}}}if(i%12===0){h(0,-35.52,1.5,68.9,10331813,1.44),h(0,-.893,3.18,.396,9936281,1.8),h(0,-1.217,2.04,.29,8752780,1.57);let f=(u,p,_,g,m,v,w)=>Q(o.x-u*Math.cos(a)-_*Math.sin(a),p+(e?o.y+1.65:0),o.z+u*Math.sin(a)-_*Math.cos(a),g,m,v,w,a),d=i%24?6581870:7955539;f(-1.42,-2.756,-.21,.298,.052,.318,4279886),f(-1.42,-2.82,-.21,.202,.103,.205,d),f(-1.28,-3.11,-.21,.046,.18,.182,4607305),f(-.87,-21.555,-.21,.137,36.89,.14,d),f(-1.14,-3.11,-.21,.68,.144,.14,d),f(-1.42,-2.94,-.21,.15,.43,.14,d);for(let u=-3.34;u>-39;u-=2.25)f(-.812,u,-.21,.242,.073,.198,3491146),f(-.87,u-.14,-.21,.165,.072,.166,6378057);for(let u of[-1,1])h(u*.984,-.572,.59,.246,2637379,.86),h(u*.984,-.638,.68,.042,10643013,.918);if(e)continue;h(1.42,1.94,.093,4,4278352,.093),h(.56,3.86,1.88,.065,4278352,.08),h(1.42,.015,.214,.056,3491144,.32),h(1.42,.119,.13,.17,5464158,.13),h(1.465,.69,.107,.087,5264980,.097);for(let u of[-1,1])f(-1.42,o.y+.06,u*.117,.055,.034,.046,8484454);h(.74,4.14,1.47,.044,4278352,.06),h(1.42,4.04,.073,.27,4278352,.07)}e||(h(0,3.82,.024,.024,2439238),B0.push([o.x,o.y+4.14-.27*Math.sin(Math.PI*(i%12)/12),o.z]),i%3===0&&h(0,3.98-.135*Math.sin(Math.PI*(i%12)/12),.014,.32-.27*Math.sin(Math.PI*(i%12)/12),3753558,.014))}}z0(F0,96,!1);z0(O0,168,!0);var b3=pe(new ci(new gn(B0.map(n=>new B(...n))),240,.009,5),0,0,0,3753558);b3.clear();Q(-1.1,1.77,-16,2.65,.16,2.54,6846072);Q(-1.1,2.53,-16,2.05,1.44,1.65,12891536);Q(-1.1,3.31,-16,2.38,.15,2,3233371);Q(-1.68,2.5,-15.17,.67,1.33,.08,2636094);Q(-1.68,2.5,-15.12,.57,1.25,.042,5400676);Q(-1.68,2.78,-15.09,.41,.39,.025,9544338);Q(-1.48,2.39,-15.065,.095,.035,.055,12032355);Q(-.75,2.68,-15.17,1.13,.75,.085,2571589);for(let n=0;n<3;n++){let t=-1.11+n*.36;Q(t,2.68,-15.12,.322,.66,.023,[4283747,15382391,5467248][n]),Q(t,2.91,-15.1,.34,.036,.03,4543062)}Q(-.75,2.29,-15.09,1.23,.065,.19,7829349);for(let n of[-2.04,-.19])Q(n,3.1,-15.04,.043,.16,.29,4674641);Q(-1.83,3.45,-16,.27,.15,.29,6711135);Q(-1.83,3.98,-16,.04,1.38,.045,4278352);for(let n=0;n<3;n++)Q(-1.83,4.58-n*.14,-16,.81-n*.13,.03,.03,4278352);function k0(n,t,e,i,s,r=0,o=!0){let a=Math.round(1e3*n+100*t+10*e),c=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=Math.cos(r),h=Math.sin(r),f=(d,u,p)=>new B(n+l*d-h*p,t+u,e+h*d+l*p);for(let d=0;d<Math.ceil(i*13);d++){let u=(c()-.5)*i,p=6.28*c(),_=o?c()<.32?.94:c()<.5?.45:0:0,g=s*(.16+.84*c()**2)*(1-.64*Math.abs(u/i)),m=f(u,_,0);for(let v=0;v<g+_;v+=.059){let w=u+.068*Math.sin(p+v*5)+.083*v*Math.cos(p),S=o?.082+.035*Math.sin(p+v*7):.043-.225*ve.smoothstep(v,.14,.46),I=f(w,_-v,S);Cc.push(...m.toArray(),...I.toArray()),m=I,ne.position.copy(I),ne.rotation.set(c()*.78-.34,-r+c()*1.9-.95,(c()<.5?-1:1)*(.44+c()*.88));let T=(.106+.093*c())*(1-.53*v/(g+_));ne.scale.set(T,T*1.34,T),ne.updateMatrix(),Jo.push([ne.matrix.clone(),c()<.18?10135883:c()<.45?6520374:4020788])}}}Rp(Q,ne,Ne,Ue,U0,k0);var Hu=[];function w3(n,t,e){function a(E,U,k,O,z,D,G,N=0){ne.position.set(n+E,t+U,e+k),ne.rotation.set(0,0,N),ne.scale.set(O,z,D),ne.updateMatrix(),Ne.push([ne.matrix.clone(),G])}let c=(E,U,k,O,z,D)=>ot(n+E,t+U,e+k,O,z,D),l=109,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;function f(E,U,k,O=!1){return xe(E,U,z=>{z.fillStyle=k,z.fillRect(0,0,E,U);for(let G=0;G<E*U/14;G++)z.fillStyle=G%3?"#17191a13":"#72362618",z.fillRect(h()*E,h()*U,O?3:11,O?12:3);for(let G=0;G<E/(O?7:10);G++){let N=O||G%3?h()*E:E/2+(G%2?1:-1)*(203.2+(h()-.5)*85),q=O?G%3===0?99:G%3===1?0:510:h()*5,J=(O?165:U)*(.09+.87*h()**2);for(let W=0;W<32;W++){let it=h(),ct=N+(h()-.5)*(1-it)*19;z.fillStyle=W%3?"#191b1d20":"#241d1b31",z.fillRect(ct,q+(q>500?-1:1)*it*J,1+h()*5,1+h()*J*.19)}}let D=z.createLinearGradient(0,0,0,U);D.addColorStop(0,"#16171992"),D.addColorStop(.22,"#20181300"),D.addColorStop(.88,"#20181300"),D.addColorStop(1,"#18191b70"),z.fillStyle=D,z.fillRect(0,0,E,U)})}function d(E,U,k,O,z=!1,D=!1){let G=new Ge(U,k,O,z?36:1);if(z){let q=G.attributes.position;for(let J=0;J<q.count;J++)q.setY(J,q.getY(J)+.078*(q.getX(J)/1.25)**4);G.computeVertexNormals()}let N=pe(G,n,t+E,e,16777215);N.material.map=f(Math.round(U*320),48,D?"#383535":"#a44532")}let u=531,p=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296;function _(E,U,k,O,z=0){for(let D=0;D<19;D++){let G=(p()-.5)*O;a(E+G*Math.cos(z),U+G*Math.sin(z)+p()*.013,k+(p()-.5)*.105,.026+p()*.067,.013+p()*.035,.025+p()*.064,[4674356,6911289,8554309,5267001][D%4],z)}}for(let E=0;E<4;E++)a(0,.019,-E*.37,.87,.047,.36,E%2?10066059:9013113),_(E%2?.34:-.35,.043,-E*.37+.13,.23);for(let E of[-1,1]){let U=E*.635;a(U,.068,0,.33,.146,.33,9013113),c(U,.32,0,.107,.38,3157552),c(U,.51,0,.111,.035,5260860),_(U,.139,.128,.24);let k=c(U,1.39,0,.09,1.8,16777215);k.material.map=f(128,512,"#a44532",!0),c(U,2.26,0,.13,.073,7419176)}d(2.35,2.42,.14,.23,!0),d(2.462,2.51,.09,.3,!0,!0),d(1.99,1.83,.126,.105),a(0,2.16,.063,.203,.35,.083,13015378),a(0,2.16,.111,.17,.32,.02,3157552);let g=xe(128,128,E=>{E.translate(64,64),E.fillStyle="#d1aa63";for(let U=0;U<3;U++)E.rotate(2*Math.PI/3),E.beginPath(),E.arc(0,-32,21,0,Math.PI*2),E.fill(),E.beginPath(),E.moveTo(0,-53),E.quadraticCurveTo(47,-52,51,6),E.quadraticCurveTo(35,-23,3,-13),E.fill()});function m(E,U,k){let O=new te(new Ke(k,k),ko({map:g,alphaTest:.45},.13));return O.position.set(n,t+E,e+U),Wt.add(O),O}m(2.16,.123,.16);let v=E=>1.788+.248*E*E,w=[],S=[];for(let E=0;E<3;E++){let U=Array.from({length:321},(D,G)=>{let N=G/250-.64,q=N*80+Math.sin(N*12)*.84+Math.sin(N*39)*.29+E*2*Math.PI/3,J=.017-.005*(N/.64)**2+.002*Math.sin(N*53+E);return new B(n+N,t+v(N)+J*Math.cos(q),e+.104+J*Math.sin(q))}),k=new ci(new gn(U),320,.016,7),O=[],z=new Gt([10059866,8612424,11179112][E]);for(let D=0;D<=320;D++){let G=.85+.14*Math.sin(D*.091)+.12*Math.sin(D*.24+E)-.27*(D/160-1)**6;for(let N=0;N<=7;N++)O.push(...z.clone().multiplyScalar(G*(.73+h()*.52)).toArray())}k.setAttribute("color",new $t(O,3)),Wt.add(new te(k,new Ee({vertexColors:!0})));for(let D=0;D<46;D++){let G=3+Math.floor(h()*311),N=U[G],q=U[G+3],J=.008+h()**3*.042,W=(h()-.64)*J,it=new Gt(D%3?7955528:11836786);w.push(N.x,N.y,N.z+.012,q.x,q.y,q.z+.016,q.x,q.y,q.z+.016,q.x+J,q.y+W,q.z+.022);for(let ct=0;ct<4;ct++)S.push(...it.toArray())}}let I=new ye;I.setAttribute("position",new $t(w,3)),I.setAttribute("color",new $t(S,3)),Wt.add(new Xn(I,new li({vertexColors:!0,transparent:!0,opacity:.68})));for(let E of[-1,1])for(let U=0;U<3;U++){let k=pe(new xn(.101,.011,8,32),n+E*.635,t+1.867+U*.021,e,U===1?6902584:9534035);k.rotation.x=Math.PI/2+.04*E,k.clear()}let T=new Pn;T.moveTo(-.024,0);for(let[E,U]of[[.024,0],[.024,-.058],[.066,-.058],[.066,-.116],[.108,-.116],[.108,-.185],[.054,-.185],[.054,-.14],[.012,-.14],[.012,-.082],[-.024,-.082]])T.lineTo(E,U);T.closePath();let y=new fs(T);for(let E of[-.45,-.16,.16,.45]){let U=new te(y,new Ee({color:16775913,side:Xe}));U.position.set(n+E,t+v(E),e+.116),Wt.add(U),Hu.push(U)}let x=Ne.length,b=Wt.children.length;a(0,.019,-1.23,1.66,.047,.52,9013113);let M=new ie().makeScale(1,1,.75).setPosition(0,0,(e-1.48)*.25),A=new Set;for(let E of[-1,1]){_(E*.67,.047,-1.04,.27),_(E*.56,.218,-1.56,.32);for(let U=0;U<7;U++)a(E*.524,.969,-2.59+U*.106,.025,.79,.101,U%2?7357235:6307120);for(let U of[.63,1.24])a(E*.54,U,-2.27,.048,.068,.84,9261364)}a(0,.108,-2.13,1.48,.22,1.3,9013113),a(0,.355,-2.23,1.04,.28,.88,5453871),a(0,.51,-2.14,1.34,.098,1.14,9261364),a(0,.99,-2.27,1.04,.88,.77,4468521);for(let E of[-1,1]){a(E*.201,.955,-1.87,.38,.72,.057,9261364);for(let z=0;z<5;z++)a(E*(.077+z*.062),1.108,-1.835,.033,.29,.025,3157552);for(let z of[.696,1.22])a(E*.33,z,-1.822,.151,.041,.03,13015378);a(E*.47,.98,-1.83,.11,.93,.14,10836021);for(let z of[-1.56,-1.83,-2.28,-2.66])a(E*.43,1.444,z,1.02,.087,.064,9261364,-E*.455);let U=tt(n+E*.43,t+1.524,e-2.15,1.02,.061,1.48,16777215);U.rotation.z=-E*.455,U.material.map=xe(256,384,z=>{z.fillStyle="#395854",z.fillRect(0,0,256,384);for(let D=0;D<15e3;D++)z.fillStyle=D%2?"#192f3226":"#a8b89c17",z.fillRect(p()*256,p()*384,p()*18,p()*3);for(let D=0;D<65;D++){let G=p()**3*220,N=p()*384,q=4+p()*27;for(let J=0;J<95;J++){let W=G+(p()+p()-1)*q;z.fillStyle=["#263f32aa","#526334cc","#7b8042aa","#a6a55499"][J%4],z.beginPath(),z.arc(E<0?W:256-W,N+(p()+p()-1)*q*1.6,p()*4,0,Math.PI*2),z.fill()}}}),a(E*.43,1.496,-1.405,1.03,.072,.055,7684913,-E*.455),a(E*.43,1.55,-1.397,1.04,.034,.062,7574404,-E*.455);let k=E*.632,O=Ne.length;for(let[z,D,G,N]of[[.08,.3,.16,9013113],[.32,.13,.33,7632489],[.52,.27,.08,9013113],[.66,.19,.2,14667423],[.79,.35,.06,5857875],[.85,.22,.067,9013113],[.92,.082,.097,9013113]])a(k,z,-1.22,D,G,D,N);for(let z of[-.085,0,.085])a(k+z,.66,-1.125,.024,.2,.025,3157552);for(let[z]of Ne.slice(O))A.add(z)}a(0,1.76,-2.15,.129,.115,1.61,3428431),a(0,1.356,-1.68,1.26,.102,.17,9261364);for(let E=0;E<6;E++)a(0,1.422+E*.033,-1.72,.86-E*.136,.036,.14,5584170);a(0,1.493,-1.608,.075,.21,.088,9261364);for(let[E]of Ne.slice(x+1))!A.has(E)&&E.elements[14]<e-1.3&&E.premultiply(M);for(let E of Wt.children.slice(b))E.applyMatrix4(M);c(0,1.211,-1.607,.082,.19,13015378),c(0,1.14,-1.607,.105,.043,9594163),c(0,.942,-1.607,.027,.363,14927511),c(0,.758,-1.607,.049,.109,10632231);let P=tt(n,t+.256,e-1.213,.664,.42,.41,16775663);P.material.map=xe(512,320,E=>{E.drawImage(f0(-1).image,0,0,512,320);for(let U=0;U<74;U++){let k=p()*512,O=30+p()**2*130,z=E.createLinearGradient(0,320-O,0,320);z.addColorStop(0,"#25231c00"),z.addColorStop(1,"#25231c99"),E.fillStyle=z,E.fillRect(k,320-O,3+p()*21,O)}});for(let E of[.103,.454]){a(0,E,-1.213,.746,.075,.47,E>.4?9988423:6702899);for(let U=0;U<21;U++){let k=(p()-.5)*.68;a(k,E+.031-p()*.012,-.977,.012+p()*.053,.004+p()*.009,.003,U%4?12819050:5717036)}}a(0,.496,-1.213,.66,.015,.39,3157552);for(let E=-4;E<=4;E++)a(E*.073,.514,-1.213,.037,.034,.41,[9529416,12029024,10909264][(E+4)%3]);for(let E of[-.288,.288]){a(E,.274,-1.003,.044,.313,.033,4405554);for(let U of[.17,.38])a(E,U,-.984,.018,.018,.009,9991505)}m(.28,-1,.174).material.color.setHex(13944750);let R=new ie().makeTranslation(-5.57,t,-11.49).multiply(new ie().makeRotationY(1.12)).multiply(new ie().makeTranslation(-n,-t,2.15-e));for(let[E]of Ne.slice(x))E.premultiply(R);for(let E of Wt.children.slice(b))E.applyMatrix4(R)}w3(-4.32,4.72,-9.64);function Ui(...n){Q(...n),Ne[Ne.length-1][2]=1}function T3(){Q(15,-33.8,-17,4.6,72,4.6,10327168),Q(15,2.2,-17,5,.24,5,4544346);for(let u=1.9;u>-18;u-=3.6){Q(15,u,-17,4.7,.14,4.7,7106922),Q(15-2.31,u-1.35,-17,.07,.84,3.23,3229522),Q(15-2.39,u-1.82,-17,.29,.11,3.49,5858145),Q(15+.59,u-1.21,-17+2.32,1.45,1.16,.08,4544346);for(let p=-2;p<=2;p++)Q(15+.59,u-1.21+p*.205,-17+2.4,1.56,.058,.14,8753289);for(let p of[-1,0,1])Q(15-2.37,u-1.35,-17+p,.17,.89,.09,9736064)}let s=xe(1024,256,u=>{let p=386,_=()=>(p=Math.imul(p,1664525)+1013904223>>>0)/4294967296;u.fillStyle="#76978e",u.fillRect(0,0,1024,256);for(let m=0;m<900;m++)u.fillStyle=m%3?"#264c4414":"#f5dfae18",u.fillRect(_()*1024,_()*236,_()*7,_()*65);for(let m=0;m<16;m++){u.fillStyle="#2b494765",u.fillRect(m*64,0,1.5,256),u.fillStyle="#e1c49d",u.fillRect(m*64,48,64,17);for(let v=0;v<22;v++)u.fillStyle=v%3?"#6e422443":"#394b314f",u.fillRect(m*64+_()*12,0,_()*4,_()**3*89)}function g(m,v,w,S){let I=Array.from({length:28},(T,y)=>{let x=y*Math.PI/14,b=.58+_()*.67;return[Math.cos(x)*w*b,Math.sin(x)*S*b]});for(let T of[0,-1024,1024])if(!(m+T+w*1.6<0||m+T-w*1.6>1024))for(let[y,x]of[[1.13,"#aa9c80"],[1,"#904f31"],[.68,"#583e32"]]){u.beginPath();for(let[b,M]of I)u.lineTo(m+T+b*y,v+M*y);u.closePath(),u.fillStyle=x,u.fill()}}for(let m of[3,87,173,254]){let v=u.createLinearGradient(0,m,0,m+16);v.addColorStop(0,"#263329aa"),v.addColorStop(1,"#36463100"),u.fillStyle=v,u.fillRect(0,m,1024,16);for(let w=0;w<16;w++){let S=w*64;if(u.fillStyle="#393734",u.fillRect(S+3,m+4,3,3),_()<.36)continue;let I=4+_()*18;for(let T=0;T<17;T++){let y=S+(_()-.5)*I*1.6,x=5+_()**2*62,b=u.createLinearGradient(0,m,0,m+x);b.addColorStop(0,"#863a1d62"),b.addColorStop(1,"#90401f00"),u.fillStyle=b,u.fillRect(y,m,1+_()*5,x)}(w*7+Math.floor(m/12))%5<3&&(g(S,m+1,I,I*.41),g(S+I*.9,m+2,I*.41,I*.22))}}for(let[m,v,w,S]of[[902,51,16,9],[807,124,9,16],[939,175,27,8],[879,8,20,10],[1019,93,14,12],[845,213,21,10],[966,65,8,5]]){for(let I=0;I<9;I++){let T=S+11+_()**2*55,y=u.createLinearGradient(0,v,0,v+T);y.addColorStop(0,"#75341873"),y.addColorStop(1,"#87472200"),u.fillStyle=y,u.fillRect(m+(_()-.5)*w,v,1+_()*3,T)}g(m,v,w,S);for(let I=0;I<26;I++)g(m+(_()-.5)*w*3,v+(_()-.5)*S*3,_()*4,_()*3)}for(let m=0;m<1100;m++)u.fillStyle=m%2?"#38452363":"#4b533479",u.fillRect(_()*1024,255-_()**3*21,_()*8,_()*9)}),r=ot(15,4.4,-17,1.9,4,16777215);r.material.map=s;for(let u of[2.37,3.74,5.08,6.4])ot(15,u,-17,1.96,.093,u===3.74?6899768:4544346);pe(new an(.36,2,.52,40),15,6.69,-17,5794920),ot(15,7.09,-17,.2,.33,4544346),ot(15,7.27,-17,.34,.09,9854016);for(let u of[-.24,.24])Q(12.89,4.72,-17+u,.045,4.9,.045,8605755),Ue([[12.89,7.16,-17+u],[12.97,7.26,-17+u],[13.25,7.25,-17+u],[13.34,7.12,-17+u],[13.34,6.51,-17+u]],.024,8605755);ot(13.94,6.73,-17,.35,.31,4544346),ot(13.94,6.9,-17,.38,.05,7890515);for(let u of[13.83,14.05])Q(u,6.98,-17,.028,.12,.03,4544346);Q(13.94,7.04,-17,.25,.03,.03,4544346);for(let u of[2.76,3.29]){for(let p of[12.54,17.46])Ui(p,u,-17,.046,.046,4.94,8605755);Ui(15,u,-19.46,4.94,.046,.046,8605755),Ui(15.5,u,-14.54,3.94,.046,.046,8605755)}for(let u=0;u<=5;u++){let p=u*.984;for(let _ of[12.54,17.46])Ui(_,2.8,-19.46+p,.047,1,.047,4544346);if(u>0&&u<5)for(let _ of[-19.46,-14.54])Ui(12.54+p,2.8,_,.047,1,.047,4544346)}for(let u of[14.03,14.3]){Q(u,-15.22,-14.61,.123,.125,.36,u===14.03?4544346:8605755),Q(u,-6.5,-14.53,.123,17.47,.125,u===14.03?4544346:8605755);for(let p=1.6;p>-15;p-=2.4)Q(u,p,-14.6,.17,.085,.26,4544346)}for(let u=0;u<=14;u++)Q(12.89,2.55+u*.28,-17,.045,.043,.55,4544346);for(let u of[2.6,4.1,5.6,6.4])Q(13.01,u,-17,.32,.059,.53,4544346);for(let u of[4.88,3.49])ot(15,u,-15.08,.18,.12,6047546).rotation.x=Math.PI/2,ot(15,u,-14.97,.132,.11,4544346).rotation.x=Math.PI/2;Ue([[15,4.88,-15.15],[15,4.88,-14.51],[15,4.72,-14.34],[15,3.73,-14.34],[15,3.49,-14.54],[15,3.49,-15.22]],.091,8605755);let o=new B(13.03,2.23,-7.44),a=new B(13.03,2.23,-14.54),c=o.distanceTo(a),l=o.clone().lerp(a,.5),h=c/8,f=2572102,d=8425866;for(let u=0;u<8;u++){let p=o.z-(u+.5)*h;for(let _=-5;_<=5;_++)Q(l.x,2.29,p+_*h/11,.98,.055,.042,u===5?8680802:6716280)}for(let u=-3;u<=3;u++)Q(l.x+u*.126,2.255,l.z,.024,.063,c,f);for(let u=0;u<=8;u++)Q(l.x,2.2,o.z-u*h,1.09,.126,.081,4544346);Q(l.x,1.1,a.z-.12,1.27,.29,.39,6318436),Q(l.x,1.1,o.z,1.23,.29,.25,6318436);for(let u of[-1,1]){let p=l.x+u*.5;Q(p,2.09,l.z,.06,.32,c,f);for(let _ of[1.94,2.245])Q(p,_,l.z,.164,.044,c,4544346);Ui(p,2.35,l.z,.029,.16,c,7754823);for(let _ of[2.76,3.29])Ui(p,_,l.z,.043,.046,c,8605755);for(let _=0;_<=8;_++){let g=o.z-_*h;if(Ui(p,2.8,g,.046,1,.046,4544346),Ui(p,2.32,g,.116,.17,.126,5728615),Q(p+u*.04,2.09,g,.048,.28,.067,4544346),_===4||_===1||_===7){Q(p+u*.065,2.09,g,.044,.27,.24,6845808);for(let m of[-.079,.079])for(let v of[-.077,.077])Q(p+u*.093,2.09+v,g+m,.027,.037,.037,f)}}for(let _ of[-1,1]){let g=l.z+_*c*.5;Q(p,1.51,g,.18,1.2,.16,4544346),ne.position.set(p,1.49,g-_*.63),ne.rotation.set(_*Math.atan2(.94,1.26),0,0),ne.scale.set(.095,.1,Math.hypot(.94,1.26)),ne.updateMatrix(),Ne.push([ne.matrix.clone(),4544346])}}for(let[u,p,_]of[[-.21,.095,6835008],[.15,.061,d]]){let g=l.x+u,m=ot(g,1.79,l.z,p,c+.35,_);m.rotation.x=Math.PI/2,m.material=new Ee({color:_,map:Lu});for(let v of[-2.5,0,2.5])ot(g,1.79,l.z+v,p+.03,.085,f).rotation.x=Math.PI/2}for(let u of[-2.7,-.9,.9,2.7]){Q(l.x,1.66,l.z+u,.88,.062,.078,4544346);for(let p of[-1,1])Q(l.x+p*.42,1.81,l.z+u,.047,.35,.057,4544346)}Q(13,3.03,-7.52,.94,1.49,.06,f),Q(13,3.03,-7.564,.81,1.38,.044,6650225),Q(13,3.32,-7.59,.51,.41,.022,f);for(let u of[12.885,13.115])Q(u,3.32,-7.61,.195,.34,.022,10860199);Q(12.7,2.96,-7.63,.122,.038,.088,12952179),Q(13,2.33,-7.61,1,.036,.25,d),Q(13,3.84,-7.79,1.22,.075,.66,4544346),Q(13.58,2.13,l.z,.047,.051,c,10656383);for(let u of[-8.35,-13.65])Q(13.58,2.96,u,.054,1.71,.054,4544346),Q(13.58,2.47,u,.14,.21,.15,9404771),Q(13.44,3.8,u,.33,.05,.05,4544346),ot(13.31,3.74,u,.11,.095,f),ot(13.31,3.627,u,.074,.142,16768924).material.emissive.setHex(11309648),ot(13.31,3.55,u,.082,.032,4544346)}T3();function Tr(n,t,e,i,s,r,o){let a=i?-Math.PI/2:0,c=Math.cos(a),l=Math.sin(a),h=(u,p,_)=>[n+u*c+_*l,t+p,e-u*l+_*c],f=(u,p,_,g,m,v,w)=>Q(...h(u,p,_),g,m,v,w,a),d=r>.7?6771528:4938588;f(0,0,.28,1.04,.69,.39,s),Ne[Ne.length-1][3]=r,f(0,.35,.28,1.08,.04,.44,r>.7?8549473:8884105);for(let u of[-.37,.37]){f(u,-.39,.27,.06,.08,.58,d),f(u,-.52,.032,.072,.44,.066,d);for(let p=0;p<2;p++)f(u,-.369,.17+p*.22,.095,.054,.085,3358014)}for(let[u,p,_]of[[.302,.483,d],[.254,.502,2636353],[.063,.521,9606529]]){let g=ot(...h(-.136,0,p),u,.027,_);g.rotation.set(Math.PI/2,0,-a),g.clear()}if(o==="radial"){for(let u=0;u<16;u++){let p=u*Math.PI/8;ne.position.set(...h(-.136+.16*Math.cos(p),.16*Math.sin(p),.534)),ne.rotation.set(0,a,p,"YXZ"),ne.scale.set(.218,.014,.018),ne.updateMatrix(),Ne.push([ne.matrix.clone(),9606797])}ne.rotation.set(0,0,0,"XYZ")}else{let u=o==="square";for(let p=-4;p<=4;p++)f(-.136,p*.062,.536,u?.61:2*Math.sqrt(.075-p*p*.003844),.017,.021,r>.7?8418656:9147015);if(u)for(let p=-2;p<=2;p++)f(-.136+p*.145,0,.548,.016,.55,.015,d)}f(.216,0,.48,.017,.65,.018,d),f(.36,.2,.485,.17,.055,.02,r>.7?8866360:4878462),f(.36,.127,.486,.123,.048,.013,14076073);for(let u of[-.48,.484])for(let p of[-.299,.295])f(u,p,.486,.026,.026,.019,d);for(let u=0;u<4;u++)f(.35,-.1-u*.048,.484,.178,.018,.018,d);Ue([h(.49,-.14,.29),h(.67,-.14,.29),h(.78,-.27,.19),h(.78,-.68,.11),h(.78,-.83,-.04)],.035,r>.7?8548441:10986642),Ue([h(.51,-.19,.25),h(.65,-.24,.23),h(.7,-.44,.1),h(.69,-.72,.09),h(.78,-.85,-.04)],.016,3555395),f(.78,-.57,.07,.11,.045,.15,d)}Tr(-1.19,1.19,-14.7,!1,11705205,.96,"square");Tr(2.18,1.12,-18.45,!1,11254194,.37,"radial");Tr(10.5,.39,-6.68,!0,12037776,.78,"round");Tr(11.86,-10.03,-4.5,!1,10131589,.84,"square");Tr(12.7,-.51,-16.19,!0,14407621,.16,"radial");Tr(12.7,-.51,-17.74,!0,8885644,.86,"square");function A3(){for(let[l,h,f,d,u,p]of[[32,-15,6,5,5,8819865],[32,-22,6,8,3,8887191],[36,-3,7,5,5,11841435],[43,-11,6,7,12,11769977],[43,-5,6,5,2,8819865],[48,-19,8,6,6,10258812],[45,4,8,7,8,9477271]]){let _=l-f/2,g=l===43;if(g){Q(l,(u-3.34)/2,h,f,u+3.34,d,p),Q(l,-33.6,h,f,50,d,p);let m=h<-8?-14.5:-2.5,v=h<-8?-10.25:-5.75;Q(l,-5.97,(m+v)/2,f,5.26,Math.abs(m-v),p)}else Q(l,u-29,h,f,58,d,p);Q(l,u,h,f+.36,.25,d+.4,4675157),Q(l,u+.42,h-.4,f*.59,.72,d*.45,6912375);for(let m=u-(u===12?6:1.8);m>-26;m-=3.25)if(!(g&&m<-2.67&&m>-9.3)){Q(_,m,h,.09,1.12,d*.79,3426649),Q(_-.1,m-.61,h,.36,.12,d*.84,4675157);for(let v=-2;v<=2;v++)Q(_-.07,m,h+v*d*.145,.11,1.14,.084,p);Q(l,m,h+d/2,f*.69,1.12,.08,3426649);for(let v=-1;v<=1;v++)Q(l+v*f*.19,m,h+d/2+.05,.096,1.14,.1,p)}Q(_-.11,u-15,g&&h<-8?-14.15:h+d*.45,.16,30,.16,7362635)}let e=26,i=46,s=(e+i)/2;Q(33,-1.92,-8,14,2.84,6.2,9996660),Q(25.94,-1.8,-8,.15,1.58,5.8,3426649);for(let l=-4;l<=4;l++)Q(25.83,-1.8,-8+l*.7,.14,1.64,.068,4675157);for(let l of[-.51,-2.68])Q(25.84,l,-8,.77,.15,6.47,4675157);Q(33,-8.63,-8,14,.52,6.2,4675157),Q(s,-3.39,-8,20,.1,4.5,2371120);for(let l=0;l<=5;l++)Q(e+l*4,-3.52,-8,.48,.28,5.2,4675157);for(let l=0;l<=6;l++)Q(26.2,.02,-11+l,.06,1.04,.06,4675157);for(let l of[.07,.54])Q(26.2,l,-8,.06,.06,6,4675157);for(let l=0;l<5;l++){let h=e+2+l*4;Q(h,-5.23,-10.12,1.83,.29,.16,4675157);let f=new te(new Ge(1.62,.13,.07),new Ye({color:16770476,fog:!1}));f.position.set(h,-5.24,-10.02),Wt.add(f)}for(let l of[-1,1]){Q(33,-6,-8+l*2.68,14,4.74,.86,5330772),Q(s,-5.88,-8+l*2.23,20,4.9,.08,2569015),Q(s,-7.79,-8+l*1.9,20,.32,.65,6777190),Q(s,-7.61,-8+l*1.67,20,.04,.12,12427358);for(let h=0;h<6;h++){let f=e+h*4;if(Q(f,-5.95,-8+l*2.33,.43,5.08,.43,h?4675157:10064767),h<5&&Q(f+2,-3.51,-8+l*1.67,2.55,.12,.18,16770728),!h)for(let d=0;d<5;d++)Q(f-.23,-7.51+d*.26,-8+l*2.33,.035,.13,.42,d%2?3749940:12882758)}}let r=ot(39.93,9.22,-11,2.16,.18,4675157);r.rotation.z=Math.PI/2;let o=xe(1024,1024,l=>{let h=405,f=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;l.translate(512,512);let d=l.createRadialGradient(-32,-50,90,0,0,512);for(let[u,p]of[[0,"#e3d9bc"],[.75,"#d6c9a9"],[.92,"#b6a17d"],[1,"#63594c"]])d.addColorStop(u,p);l.fillStyle=d,l.fillRect(-512,-512,1024,1024);for(let u=0;u<120;u++){let p=f()*944-472,_=-Math.sqrt(512**2-p*p),g=l.createLinearGradient(p,_,p,_+45+f()**3*320);g.addColorStop(0,"#4b311f68"),g.addColorStop(1,"#65402c00"),l.fillStyle=g,l.fillRect(p,_,3+f()*21,420)}l.fillStyle=l.strokeStyle="#252c2c",l.lineWidth=4,l.beginPath(),l.arc(0,0,474,0,Math.PI*2),l.stroke(),l.textAlign="center",l.textBaseline="middle";for(let u=0;u<60;u++){let p=u*Math.PI/30,_=u%5===0;l.save(),l.rotate(p),l.fillRect(_?-10:-3,-472,_?20:6,_?52:25),l.restore(),_&&(l.font="bold 116px Arial,sans-serif",l.fillText(u/5||12,340*Math.sin(p),5-340*Math.cos(p)))}l.font="bold 33px serif",l.fillText("\u9244 \u9053 \u901A \u4FE1",0,-166);for(let u=0;u<6500;u++){let p=f()*Math.PI*2,_=500*(1-f()**4);l.fillStyle=u%3?"#54351c29":"#faebc94a",l.fillRect(_*Math.cos(p),_*Math.sin(p),f()*8,f()*9)}}),a=new te(new er(2,96),ko({map:o},.25));a.position.set(39.78,9.22,-11),a.rotation.y=-Math.PI/2,Wt.add(a);for(let[l,h,f]of[[2.11,.094,4739146],[1.99,.046,4340788]]){let d=pe(new xn(l,h,8,80),39.77,9.22,-11,f);d.rotation.y=-Math.PI/2,d.clear()}for(let l of[-14,-8])Q(39.94,9.1,l,.34,5.7,.35,8746850);Q(39.9,6.65,-11,.52,.22,7,4675157),Q(43,13.9,-11,.09,2.6,.09,4675157);for(let l of[14.4,14.8,15.15])Q(43,l,-11,.07,.06,1.6,4675157);for(let l=0;l<12;l++){let h=l*Math.PI/6,f=-11+2.11*Math.sin(h),d=9.22+2.11*Math.cos(h);if(Q(39.67,d,f,.065,.081,.081,l%3?8942934:6703928),l>=4&&l<=8){let u=.22+.63*Math.sin(l*7)**2;Q(39.987,d-u/2,f,.038,u,.085,7954506)}}ot(39.52,9.22,-11,.155,.14,3421494).rotation.z=Math.PI/2,ot(39.43,9.22,-11,.083,.05,11176285).rotation.z=Math.PI/2;let c=[1.03,1.58].map((l,h)=>{let f=h?.067:.098,d=new Pn;d.moveTo(-f,-.24),d.lineTo(-f,l-.16),d.lineTo(0,l),d.lineTo(f,l-.16),d.lineTo(f,-.24),d.closePath();let u=new us(d,{depth:.055,bevelEnabled:!1});u.rotateY(-Math.PI/2);let p=pe(u,39.7-h*.071,9.22,-11,1383713);return pc.delete(p),p.clear(),p});return l=>{c[0].rotation.x=(l.getHours()+l.getMinutes()/60)*Math.PI/6,c[1].rotation.x=l.getMinutes()*Math.PI/30}}var E3=A3(),R3=Ap(Wt,Q,k0),bs=new Ri(new Ge,new Ee({map:Lu}),Ne.length);bs.geometry.setAttribute("railFinish",new Ei(Float32Array.from(Ne,n=>n[2]||0),1));bs.geometry.setAttribute("cabinetAge",new Ei(Float32Array.from(Ne,n=>n[3]||0),1));Ne.forEach(([n,t],e)=>{bs.setMatrixAt(e,n),bs.setColorAt(e,new Gt(t))});bs.material.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",`
  #ifdef FOG_EXP2
   float clearAir=smoothstep(-9.,5.,pos.y)*smoothstep(16.,43.,length(pos.xz));
   float mist=fogDensity*vFogDepth*(1.-.39*clearAir);
   gl_FragColor.rgb=mix(fogColor,gl_FragColor.rgb,exp(-mist*mist));
  #else
   #include <fog_fragment>
  #endif
 `),n.uniforms.grit={value:zo};let t=`varying vec3 pos; varying vec3 block; varying float paintedRail; varying vec3 cabinet; varying vec2 wallSeed; varying vec2 pierXZ;
`;n.vertexShader=`attribute float railFinish; attribute float cabinetAge;
`+t+n.vertexShader.replace("#include <begin_vertex>",`
 #include <begin_vertex>
 paintedRail=railFinish;
 cabinet=vec3(position.xy,cabinetAge);
 pos=(instanceMatrix*vec4(position,1.)).xyz;
 wallSeed=fract(instanceMatrix[3].xz*mat2(.317,.753,.611,.413));
 pierXZ=position.xz*vec2(1.5,1.44);
 block=vec3(instanceMatrix[3].y+.5*instanceMatrix[1].y-pos.y,instanceMatrix[1].y,min(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)));
 `),n.fragmentShader=t+`uniform sampler2D grit;
`+n.fragmentShader.replace("#include <map_fragment>",`
 bool deckFace=abs(normalize(cross(dFdx(pos),dFdy(pos))).y)>.95;
 vec2 uvw=deckFace?pos.xz:vec2(pos.x+pos.z*.83,pos.y);
 float st=texture2D(grit,uvw*vec2(.22,.028)).r;
 float gritValue=texture2D(grit,uvw*.46).r;
 // Fine construction seams, form-tie holes and uneven runoff.
 if(abs(pos.y)>0.01 && vColor.r>.27 && vColor.b>.25){
  vec2 unit=uvw/vec2(1.8,1.2);
  vec2 joint=abs(fract(unit+.5)-.5);
  float fade=1.-smoothstep(.016,.07,fwidth(unit.x)+fwidth(unit.y));
  float line=1.-smoothstep(.001,.012,min(joint.x,joint.y));
  float pit=1.-smoothstep(.025,.053,length(fract(unit*2.)-.5));
  float stain=smoothstep(.53,.76,st+gritValue*.07);
  float repairMask=smoothstep(.69,.73,texture2D(grit,uvw*.16).r+gritValue*.11);
  diffuseColor.rgb*=1.-fade*(.24*line+.42*pit)-.34*stain+.17*repairMask;
 }
 diffuseColor.rgb*=.99+.91*(st-.5)+.72*(gritValue-.5);
 if(cabinet.z>0.){
  float dirt=texture2D(grit,uvw*vec2(1.46,.59)).r;
  float edge=smoothstep(.34,.5,max(abs(cabinet.x),abs(cabinet.y)));
  float runoff=1.-smoothstep(.0,.18,abs(cabinet.x-.21));
  float stain=smoothstep(.41,.67,dirt+.13*edge+.08*runoff);
  diffuseColor.rgb*=1.-.22*cabinet.z*stain;
  float rust=smoothstep(.65,.8,dirt+.09*edge+.046*runoff+.09*max(0.,-cabinet.y));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.075,.035),rust*cabinet.z*cabinet.z*.68);
 }
 if(pos.y< -3.58 && pos.y> -4.57 && pos.x>3.75 && pos.x<6.25 && pos.z> -5.21 && pos.z< -2.8 && vColor.r>.32){
  float scale=texture2D(grit,uvw*vec2(1.24,2.3)).r;
  float oxide=smoothstep(.56,.69,scale+.074*(1.-smoothstep(-4.55,-4.32,pos.y)));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.066,.029),oxide*.72);
 }
 if(pos.y< -2.32 && pos.y> -10. && block.z>1.38 && block.z<1.83){
  float flow=texture2D(grit,uvw*vec2(.46,.054)).r;
  float wet=smoothstep(.48,.7,flow+.13*(gritValue-.5))*(.3+.7*smoothstep(-6.,-2.7,pos.y));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.108,.147,.075),wet*.68);
 }
 if(paintedRail>1.5){
  float base=1.-smoothstep(-1.61,-1.43,pos.y);
  float chip=texture2D(grit,uvw*vec2(1.56,2.65)).r+.33*(gritValue-.5);
  float rust=smoothstep(.54,.69,chip+.074*base);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.116,.046,.019),rust*.83);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.236,.168),smoothstep(.66,.76,chip)*.81);
 }else if(paintedRail>.5){
  vec2 apron=abs(pos.xz-vec2(15.,-17.));
  float run=pos.z> -14.51?(pos.z+14.54)/.8875:(min(apron.x,apron.y)+.492)/.984;
  float joint=1.-smoothstep(.02,.126,abs(fract(run+.5)-.5));
  float base=1.-smoothstep(2.34,2.55,pos.y);
  float touch=smoothstep(3.278,3.307,pos.y);
  vec2 axis=vec2(pos.z+pos.x*.91,pos.y+.21*pos.x);
  float flake=texture2D(grit,axis*vec2(.52,2.4)).r;
  float pits=texture2D(grit,axis*3.3).r;
  float damage=.65*flake+.35*pits+.055*joint+.028*touch;
  float exposed=smoothstep(.586,.65,damage);
  float oxide=smoothstep(.53,.63,pits+.07*base+.08*joint-.11*touch);
  vec3 bare=mix(vec3(.24,.218,.178),vec3(.15,.073,.043),oxide);
  diffuseColor.rgb=mix(diffuseColor.rgb,bare,exposed*.52);
  diffuseColor.rgb*=1.-.055*base-.07*joint;
 }
 // Damp caps and patchy runoff on concrete. Skip the rails and viaduct.
 if(abs(block.y-68.9)<.01 && abs(block.z-1.44)<.01){
  vec2 q=uvw+wallSeed*12.;
  float run=texture2D(grit,q*vec2(.82,.064)).r;
  float mottle=texture2D(grit,q*.29).r;
  float outlet=length(pierXZ-vec2(.75,.21));
  float leak=1.-smoothstep(.04,.56,outlet+.21*(run-.5));
  float humid=leak*.66+.34*(1.-smoothstep(.25,3.2,block.x));
  float stain=smoothstep(.35,.69,run+.17*(mottle-.5))*humid;
  diffuseColor.rgb*=1.-.51*stain;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.105,.049),.59*smoothstep(.43,.75,stain+.36*(gritValue-.5)));
  vec2 repairDist=abs(vec2(pierXZ.x+.14,block.x-3.1-2.6*wallSeed.y));
  float margin=max(repairDist.x-.32,repairDist.y-.48)+.1*(gritValue-.5);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.265,.295,.282),.56*(1.-smoothstep(-.012,.015,margin))*step(.71,pierXZ.y));
 }
 if(block.z>1.6 && (block.y>30. || abs(block.y-.24)<.001)){
  float streak=texture2D(grit,uvw*vec2(.67,.081)).r;
  float colony=texture2D(grit,uvw*.23).r;
  float damp=.52*colony+.31*streak+.17*gritValue;
  float exposure=.5+.5*sin((pos.y+block.x)*4.7);
  float drain=0.;
  if(block.y>30. && pos.z> -24.){
   float pipeDistance=min(length(pos.xz-vec2(.45,-19.55)),length(pos.xz-vec2(10.5,-5.02)));
   drain=1.-smoothstep(.08,.52,pipeDistance+.18*(streak-.5));
  }
  float reach=.18+(.85+1.36*exposure)*smoothstep(.46,.65,damp)+drain*4.;
  float wet=1.-smoothstep(.04,reach+.13,block.x);
  float moss=wet*smoothstep(.408,.57,damp+.15*(gritValue-.5)+.1*drain);
  if(block.y>30. && block.x>2.8 && !deckFace){
   // Long damp patches cross storeys. Only a few seams collect enough water to sprout.
   vec2 p=uvw+wallSeed*17.;
   float shade=texture2D(grit,mat2(.093,.019,-.014,.057)*p).r;
   float drift=texture2D(grit,p*vec2(.19,.072)).r-.5;
   float trail=texture2D(grit,vec2(p.x*.47+drift*.18,p.y*.047)).r;
   float patchiness=.4*shade+.31*trail+.17*colony+.12*gritValue;
   float depth=block.x+(pos.x>12.6 && pos.z< -14. && pos.z> -20.? .3:0.);
   float ledge=texture2D(grit,vec2(p.x*.137,wallSeed.y+floor(depth/3.6)*.391)).r;
   float drop=mod(depth,3.6);
   float flow=smoothstep(.47,.695,ledge+.38*(trail-.5));
   float seep=flow*(1.-smoothstep(.0,.16+2.85*flow,drop))*smoothstep(.0,.15,drop);
   float dampWall=patchiness+.13*seep+.105*drain+.044*(wallSeed.x-.5);
   wet=max(wet,.46*smoothstep(.46,.64,dampWall)+.19*seep);
   float fleck=.21*(gritValue-.5)+.11*(streak-.5);
   moss=max(moss,.86*smoothstep(.548,.662,dampWall+fleck));
  }
  diffuseColor.rgb*=1.-wet*.19;
  vec3 growth=mix(vec3(.035,.103,.029),vec3(.22,.353,.076),smoothstep(.36,.68,gritValue));
  diffuseColor.rgb=mix(diffuseColor.rgb,growth,moss*.9);
 }
 bool lowerDeck=pos.x>3.75 && pos.x<6.43 && pos.z> -6.71 && pos.z< -2.77 && pos.y> -4.571 && pos.y< -4.538;
 if(lowerDeck && deckFace){
  vec2 q=pos.xz-vec2(5.,-4.);
  float rim=smoothstep(.72,1.23,max(abs(q.x),abs(q.y)));

  float pooling=texture2D(grit,pos.xz*.27).r+.19*rim+.23*(gritValue-.5);
  vec3 patina=mix(vec3(.056,.098,.049),vec3(.155,.21,.064),smoothstep(.41,.68,gritValue));
  diffuseColor.rgb=mix(diffuseColor.rgb,patina,.76*smoothstep(.565,.755,pooling));
  diffuseColor.rgb*=1.-.41*rim-.21*smoothstep(.42,.65,st);
 }
 if((abs(pos.y-4.075)<.0005 && pos.x<-.45 && pos.z < -1.) || (lowerDeck && deckFace)){
  vec2 grid=pos.xz*22.;
  vec2 cell=fract(grid)-.5;
  float s=mod(floor(grid.x)+floor(grid.y),2.)*2.-1.;
  vec2 ridge=vec2(cell.x+s*cell.y,cell.y-s*cell.x);
  float detail=1.-smoothstep(.16,.6,fwidth(grid.x)+fwidth(grid.y));
  float relief=(1.-smoothstep(.08,.145,abs(ridge.x)))*(1.-smoothstep(.34,.58,abs(ridge.y)));
  float mottling=texture2D(grit,pos.xz*.84).r;
  diffuseColor.rgb*=1.+detail*relief*(.18+ridge.x*3.4)+1.35*(mottling-.5);
 }
 `)};Wt.add(bs);bs.raycast=()=>{};var Ar=new ye;Ar.setAttribute("position",new $t([0,0,0,-.41,-.18,0,-.5,-.48,0,0,-1,0,.5,-.48,0,.41,-.18,0,0,-.42,.17],3));Ar.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);Ar.computeVertexNormals();var Sc=new Ri(Ar,new Ee({side:Xe}),Jo.length);Jo.forEach(([n,t],e)=>{Sc.setMatrixAt(e,n),Sc.setColorAt(e,new Gt(t))});Sc.raycast=()=>{};Wt.add(Sc);var G0=new ye;G0.setAttribute("position",new $t(Cc,3));Wt.add(new Xn(G0,new li({color:4610345})));var Qe=matchMedia("(prefers-reduced-motion: reduce)"),C3=fu(Wt,F0,xe,Ar),I3=new gn([...O0.points].reverse()),P3=fu(Wt,I3,xe,Ar,!0),L3=Ep();function D3(n){L3(C3(n,Qe.matches),P3(n,Qe.matches))}_u.classList.add("prepared");gi.setAnimationLoop(c3);for(let n of[1.17,2.83])for(let t of[-20.8,-19.2])tt(n,5.92,t,.09,1.44,.09,St);for(let n of[-1,1])tt(2,5.92,-19.19,.059,2.1,.06,St).rotation.z=n*.875,tt(1.17,5.92,-20,.06,2.06,.058,St).rotation.x=n*.86;tt(2,6.65,-20,2.12,.15,2.01,St);tt(2,7.42,-20,2,1.47,1.9,13352354,void 0,.1);for(let n of[6.81,7.45,8.04])tt(2,n,-20,2.04,.04,1.94,7826259);for(let n of[1.11,2,2.89])tt(n,7.4,-19.04,.045,1.37,.04,7826259);ot(2.48,8.19,-20,.31,.12,St);var N3=xe(128,128,n=>{n.fillStyle="#475958",n.fillRect(0,0,128,128),n.fillStyle="#d4cdb6",n.font="bold 98px sans-serif",n.textAlign="center",n.fillText("7",64,99)}),V0=new te(new Ke(.38,.38),new Ee({map:N3}));V0.position.set(2.45,7.74,-19.012);Wt.add(V0);Ue([[1.35,6.68,-19.55],[1.35,6.29,-19.55],[1.31,6.19,-19.55],[1.22,6.15,-19.55],[.36,6.15,-19.55],[.26,6.11,-19.55],[.22,6,-19.55],[.22,5.7,-19.55]],.075,9735548);ot(.22,-15.1475,-19.55,.075,41.705,9735548);for(let n=5;n>-36;n-=2)tt(.36,n,-19.55,.34,.084,.19,St);tt(-1.12,3.19,-15.03,2.31,.05,.47,4809050).rotation.x=.17;if(yi){for(let n of[a0,l0,Uu,yr,x0,ts,...gr,..._c.map(t=>t.wire),...Hu])pc.delete(n);xp(Wt,pc,Qp)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
